"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Application } from "pixi.js";
import type { Cubism4ModelSettings, Live2DModel } from "pixi-live2d-display/cubism4";
import { CUBISM_CORE, modelUrl, type SampleModel } from "@/lib/models";

export interface MotionGroup {
  name: string;
  motions: string[];
}

type Status = "loading" | "ready" | "error";

let core: Promise<void> | undefined;

/** The Cubism Core has to be on the page before pixi-live2d-display is imported. */
function loadCore() {
  core ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = CUBISM_CORE;
    script.onload = () => resolve();
    script.onerror = () => {
      core = undefined;
      script.remove();
      reject(new Error("Cubism Core did not load"));
    };
    document.head.appendChild(script);
  });
  return core;
}

const fileName = (path: string) => path.split("/").pop()!.replace(/\.(motion3|exp3)\.json$/, "");

/** Puts one model on the canvas, sized to its parent, and gives back what can be done with it. */
export function useLive2D(sample: SampleModel) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<Live2DModel | null>(null);
  const frames = useRef<{ visible: boolean } | null>(null);
  const zoom = useRef(1);
  const fit = useRef<() => void>(() => {});
  const [status, setStatus] = useState<Status>("loading");
  const [groups, setGroups] = useState<MotionGroup[]>([]);
  const [expressions, setExpressions] = useState<string[]>([]);

  useEffect(() => {
    let app: Application | undefined;
    let cancelled = false;
    let observer: ResizeObserver | undefined;

    async function start() {
      await loadCore();
      const [PIXI, live2d, extra] = await Promise.all([
        import("pixi.js"),
        import("pixi-live2d-display/cubism4"),
        import("pixi-live2d-display/extra"),
      ]);
      const stage = canvas.current?.parentElement;
      if (cancelled || !canvas.current || !stage) return;

      live2d.Live2DModel.registerTicker(PIXI.Ticker);
      app = new PIXI.Application({
        view: canvas.current,
        resizeTo: stage,
        backgroundAlpha: 0,
        antialias: true,
        autoDensity: true,
        resolution: window.devicePixelRatio || 1,
      });

      const loaded = await live2d.Live2DModel.from(modelUrl(sample));
      if (cancelled) {
        loaded.destroy();
        return;
      }
      const { width, height } = loaded.internalModel;
      const settings = loaded.internalModel.settings as Cubism4ModelSettings;
      loaded.anchor.set(0.5, 0.5);
      app.stage.addChild(loaded);

      fit.current = () => {
        if (!app?.renderer) return;
        const { clientWidth, clientHeight } = stage;
        loaded.scale.set(Math.min(clientWidth / width, clientHeight / height) * 0.96 * zoom.current);
        loaded.position.set(clientWidth / 2, clientHeight / 2);
      };
      observer = new ResizeObserver(() => {
        app?.resize();
        fit.current();
      });
      observer.observe(stage);
      fit.current();

      const hitAreas = new extra.HitAreaFrames();
      hitAreas.visible = false;
      loaded.addChild(hitAreas);
      frames.current = hitAreas;

      const motions = settings.motions ?? {};
      loaded.on("hit", (areas: string[]) => {
        const group = areas.map((area) => `Tap${area}`).find((name) => motions[name]);
        if (group) void loaded.motion(group);
      });

      model.current = loaded;
      setGroups(Object.entries(motions).map(([name, files]) => ({ name, motions: files.map((f) => fileName(f.File)) })));
      setExpressions((settings.expressions ?? []).map((e) => e.Name));
      setStatus("ready");
    }

    start().catch((error) => {
      console.error(error);
      if (!cancelled) setStatus("error");
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      model.current = null;
      frames.current = null;
      app?.destroy(false, { children: true });
    };
  }, [sample]);

  const play = useCallback((group: string, index: number) => {
    // 3 is the "force" priority: a click replaces the motion that is playing.
    void model.current?.motion(group, index, 3);
  }, []);
  const express = useCallback((name: string) => void model.current?.expression(name), []);
  const setZoom = useCallback((value: number) => {
    zoom.current = value;
    fit.current();
  }, []);
  const showHitAreas = useCallback((visible: boolean) => {
    if (frames.current) frames.current.visible = visible;
  }, []);

  return { canvas, status, groups, expressions, play, express, setZoom, showHitAreas };
}
