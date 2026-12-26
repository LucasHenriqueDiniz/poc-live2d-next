"use client";
import Link from "next/link";
import { useState } from "react";
import { MODELS, type SampleModel } from "@/lib/models";
import { useLive2D } from "./useLive2D";

export default function Viewer({ sample }: { sample: SampleModel }) {
  const { canvas, status, groups, expressions, play, express, setZoom, showHitAreas } = useLive2D(sample);
  const [playing, setPlaying] = useState("");
  const [face, setFace] = useState("");

  return (
    <div className="viewer">
      <nav className="models" aria-label="Models">
        {MODELS.map((m) => (
          <Link key={m.id} href={`/${m.id}`} aria-current={m.id === sample.id ? "page" : undefined}>
            {m.name}
          </Link>
        ))}
      </nav>

      <main className="stage">
        <canvas ref={canvas} aria-label={`${sample.name}, a Live2D model that follows the pointer`} role="img" />
        {status !== "ready" && (
          <p className="notice" role="status">
            {status === "loading" ? `Loading ${sample.name}…` : "The model did not load. Check the connection and reload."}
          </p>
        )}
      </main>

      <aside className="panel">
        <h1>{sample.name}</h1>
        <p className="hint">Move the pointer and it looks at you. Click it for a reaction.</p>

        {groups.map((group) => (
          <section key={group.name}>
            <h2>{group.name}</h2>
            <div className="chips">
              {group.motions.map((name, i) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={playing === `${group.name}/${i}`}
                  onClick={() => {
                    play(group.name, i);
                    setPlaying(`${group.name}/${i}`);
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </section>
        ))}

        {expressions.length > 0 && (
          <section>
            <h2>Expressions</h2>
            <div className="chips">
              {expressions.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={face === name}
                  onClick={() => {
                    express(name);
                    setFace(name);
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2>View</h2>
          <label className="row">
            Zoom
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.05"
              defaultValue="1"
              onChange={(e) => setZoom(Number(e.target.value))}
            />
          </label>
          <label className="row">
            Show hit areas
            <input type="checkbox" onChange={(e) => showHitAreas(e.target.checked)} />
          </label>
        </section>

        <p className="credit">This content uses sample data owned and copyrighted by Live2D Inc.</p>
      </aside>
    </div>
  );
}
