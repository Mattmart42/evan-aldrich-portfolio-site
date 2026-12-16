# Stage Layer (`src/layers/`)

Fixed, full-viewport background `<canvas>` behind page content (`z-index: var(--z-stage)`, `pointer-events: none`), DPR-aware and resize-aware via `ResizeObserver`.

## Lifecycle Guarantees

- Runs a single `requestAnimationFrame` loop only while a scene is registered and the tab is visible (`document.hidden === false`).
- Automatically pauses when the tab is hidden or when no scene is registered.
- Under `prefers-reduced-motion: reduce`, renders a single static frame (and re-renders on resize) instead of looping.
- Context-agnostic: a scene's `init({ canvas, width, height, dpr })` can create a 2D context, raw WebGL, or a Three.js renderer.

## Writing & Registering a Scene

```ts
import { registerScene, unregisterScene, type StageScene } from '@/layers';

const myScene: StageScene = {
  id: 'my-scene',
  init({ canvas, width, height, dpr }) {
    // Initialize 2D / WebGL / Three.js context
  },
  resize(width, height, dpr) {
    // Update viewport / camera
  },
  update({ time, dt, scrollProgress, pointer, audioLevel, spectrum }) {
    // Draw frame
  },
  dispose() {
    // Clean up GPU buffers, listeners, or context
  },
};

registerScene(myScene);
// Later:
unregisterScene(myScene);
```

See `src/layers/scenes/signalScene.ts` for a complete Canvas2D example driven by `audioLevel`, `spectrum`, `waveform`, and `scrollProgress`.
