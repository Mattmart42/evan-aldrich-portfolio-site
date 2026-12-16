import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { audioEngine } from './engine';
import type { AudioBusName, AudioEngineState, PlayOptions, SoundHandle } from './types';

export type UseAudioResult = AudioEngineState & {
  unlock: () => ReturnType<typeof audioEngine.unlock>;
  mute: () => void;
  unmute: () => void;
  toggleMute: () => boolean;
  setBusVolume: (bus: AudioBusName, volume: number) => void;
  duck: (bus: AudioBusName, amount: number, ms?: number) => void;
  unduck: (bus?: AudioBusName, ms?: number) => void;
};

export function useAudio(): UseAudioResult {
  const state = useSyncExternalStore(audioEngine.subscribe, audioEngine.getState, audioEngine.getState);

  const unlock = useCallback(() => audioEngine.unlock(), []);
  const mute = useCallback(() => audioEngine.mute(), []);
  const unmute = useCallback(() => audioEngine.unmute(), []);
  const toggleMute = useCallback(() => audioEngine.toggleMute(), []);
  const setBusVolume = useCallback((bus: AudioBusName, volume: number) => {
    audioEngine.setBusVolume(bus, volume);
  }, []);
  const duck = useCallback((bus: AudioBusName, amount: number, ms?: number) => {
    audioEngine.duck(bus, amount, ms);
  }, []);
  const unduck = useCallback((bus?: AudioBusName, ms?: number) => {
    audioEngine.unduck(bus, ms);
  }, []);

  return {
    ...state,
    unlock,
    mute,
    unmute,
    toggleMute,
    setBusVolume,
    duck,
    unduck,
  };
}

export function useSound(id: string, defaultOpts?: PlayOptions): (opts?: PlayOptions) => SoundHandle {
  const optsRef = useRef(defaultOpts);
  useEffect(() => {
    optsRef.current = defaultOpts;
  }, [defaultOpts]);

  return useCallback(
    (overrideOpts?: PlayOptions) => audioEngine.play(id, { ...optsRef.current, ...overrideOpts }),
    [id],
  );
}

export function useAudioLevel(callback: (level: number) => void, enabled = true): void {
  const callbackRef = useRef(callback);
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) return;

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
        callbackRef.current(0);
        return;
      }
      callbackRef.current(audioEngine.getLevel());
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
        callbackRef.current(0);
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
    };
  }, [enabled]);
}
