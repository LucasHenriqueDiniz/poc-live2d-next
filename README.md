# Live2D in Next.js

<img src=".github/viewer.webp" alt="The viewer with Mao, a girl in a witch hat, in the middle of a motion. On the right, buttons with her motions and expressions" width="100%" />

**[Open it](https://live2d-next.vercel.app)** · Live2D's sample characters in a Next.js page. They follow the pointer, react when you click them, and play any motion or expression you pick.

It is a proof of concept of how to show a Live2D model in React and clean everything up when the visitor leaves the page.

## Running it

With Node 20 or newer:

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The models come from the internet, so it needs a connection.

## How it works

- [`useLive2D.ts`](src/components/useLive2D.ts) does all the work: it loads the Cubism Core, draws the model with [pixi-live2d-display](https://github.com/guansss/pixi-live2d-display) on PixiJS 6, fits it to the space there is, and destroys everything when the page closes.
- [`Viewer.tsx`](src/components/Viewer.tsx) is the interface. The buttons are made from what the model file declares, so another model needs no new code.
- [`models.ts`](src/lib/models.ts) has the list. To try another Cubism 3 or 4 model, add its name and the address of its `.model3.json`.

Two things to know before copying this: the Cubism Core has to be on the page *before* `pixi-live2d-display` is imported, and the import has to be `pixi-live2d-display/cubism4`, or it also asks for the old Cubism 2 runtime.

## Live2D's files are not here

The Cubism Core and the models belong to Live2D Inc., and their licence does not allow handing them out. The page loads both from Live2D: the Core from [their server](https://docs.live2d.com/en/cubism-sdk-manual/cubism-core-api-reference/) and the models from their [CubismWebSamples](https://github.com/Live2D/CubismWebSamples) repository. Read the [terms of the sample models](https://www.live2d.com/en/learn/sample/model-terms/) before using them in your project.

This content uses sample data owned and copyrighted by Live2D Inc.
