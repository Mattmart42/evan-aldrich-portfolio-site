import type { StageScene } from './types';

let activeScene: StageScene | null = null;
const listeners = new Set<() => void>();

function notify(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function registerScene(scene: StageScene): void {
  if (activeScene === scene) return;
  activeScene = scene;
  notify();
}

export function unregisterScene(scene?: StageScene): void {
  if (!activeScene) return;
  if (scene && activeScene !== scene) return;
  activeScene = null;
  notify();
}

export function getActiveScene(): StageScene | null {
  return activeScene;
}

export function subscribeScene(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
