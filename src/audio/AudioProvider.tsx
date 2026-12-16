import { useEffect, type ReactNode } from 'react';
import { audioEngine } from './engine';
import { audioManifest } from './manifest';

const AUDIO_LEVEL_PRECISION = 4;

export type AudioProviderProps = {
  /** Unlock AudioContext on first pointerdown/keydown (used when EnterGate is disabled). */
  enableGestureUnlock?: boolean;
  /** Write smoothed `--audio-level` (0..1) on `:root` while running, unmuted, and visible. */
  audioReactiveVars?: boolean;
  /** Listen for `[data-sound-click]` and `[data-sound-hover]` delegated interactions. */
  enableDeclarativeSounds?: boolean;
  children: ReactNode;
};

export function AudioProvider({
  enableGestureUnlock = false,
  audioReactiveVars = false,
  enableDeclarativeSounds = false,
  children,
}: AudioProviderProps) {
  useEffect(() => {
    audioEngine.registerSounds(audioManifest);
  }, []);

  useEffect(() => {
    if (!enableGestureUnlock) return;

    let unlocked = false;
    const handleFirstGesture = () => {
      if (unlocked) return;
      unlocked = true;
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      void audioEngine.unlock();
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [enableGestureUnlock]);

  useEffect(() => {
    if (!enableDeclarativeSounds) return;

    let lastHoveredEl: Element | null = null;

    const handleClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('[data-sound-click]') : null;
      if (!target) return;
      const id = target.getAttribute('data-sound-click');
      if (!id) return;
      const state = audioEngine.getState();
      if (state.lifecycle === 'running' && !state.muted) {
        audioEngine.play(id);
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest('[data-sound-hover]') : null;
      if (!target) {
        lastHoveredEl = null;
        return;
      }
      if (target === lastHoveredEl) return;
      lastHoveredEl = target;
      const id = target.getAttribute('data-sound-hover');
      if (!id) return;
      const state = audioEngine.getState();
      if (state.lifecycle === 'running' && !state.muted) {
        audioEngine.play(id);
      }
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('pointerover', handlePointerOver, { passive: true });

    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('pointerover', handlePointerOver);
    };
  }, [enableDeclarativeSounds]);

  useEffect(() => {
    const root = document.documentElement;
    if (!audioReactiveVars) {
      root.style.removeProperty('--audio-level');
      return;
    }

    let rafId = 0;

    const shouldRun = () => {
      const state = audioEngine.getState();
      return (
        state.lifecycle === 'running' &&
        !state.muted &&
        document.visibilityState === 'visible'
      );
    };

    const tick = () => {
      rafId = 0;
      if (!shouldRun()) {
        root.style.setProperty('--audio-level', '0');
        return;
      }
      const level = audioEngine.getLevel();
      root.style.setProperty('--audio-level', level.toFixed(AUDIO_LEVEL_PRECISION));
      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (shouldRun()) {
        if (!rafId) {
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        root.style.setProperty('--audio-level', '0');
      }
    };

    const unsubscribe = audioEngine.subscribe(syncLoop);
    document.addEventListener('visibilitychange', syncLoop);
    syncLoop();

    return () => {
      unsubscribe();
      document.removeEventListener('visibilitychange', syncLoop);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      root.style.removeProperty('--audio-level');
    };
  }, [audioReactiveVars]);

  return <>{children}</>;
}
