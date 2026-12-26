// Nothing from Live2D is copied into this repository. The runtime and the sample models are loaded from
// Live2D's own addresses: their licence lets you use the models, not redistribute them.
export const CUBISM_CORE = "https://cubism.live2d.com/sdk-web/cubismcore/live2dcubismcore.min.js";

// Pinned to a commit, so a change in the samples does not break the page.
const SAMPLES =
  "https://cdn.jsdelivr.net/gh/Live2D/CubismWebSamples@cff37ade29cf180753d93e14d96c3e7da1c6dd74/Samples/Resources";

export const MODELS = [
  { id: "hiyori", name: "Hiyori" },
  { id: "haru", name: "Haru" },
  { id: "mao", name: "Mao" },
  { id: "natori", name: "Natori" },
  { id: "rice", name: "Rice" },
  { id: "mark", name: "Mark" },
  { id: "wanko", name: "Wanko" },
] as const;

export type SampleModel = (typeof MODELS)[number];

export const modelUrl = ({ name }: SampleModel) => `${SAMPLES}/${name}/${name}.model3.json`;
