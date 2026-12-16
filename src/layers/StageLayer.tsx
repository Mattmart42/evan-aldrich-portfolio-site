import { useEffect, useRef, useSyncExternalStore } from 'react';
import { audioEngine } from '@/audio/engine';
import { prefersReducedMotion } from '@/motion/tokens';
import { getActiveScene, subscribeScene } from './registry';
import type { StageFrame } from './types';
import styles from './StageLayer.module.css';

const MAX_DPR = 2;
const SPECTRUM_BINS = 32;
const MS_PER_SECOND = 1000;

function getScrollProgress(): number {
  const doc = document.documentElement;
  const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
  if (maxScroll === 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / maxScroll));
}

export function StageLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scene = useSyncExternalStore(subscribeScene, getActiveScene, getActiveScene);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !scene) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

    const applySize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
    };

    applySize();
    scene.init({ canvas, width, height, dpr });

    const pointer = { x: 0.5, y: 0.5 };
    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = width > 0 ? Math.min(1, Math.max(0, event.clientX / width)) : 0.5;
      pointer.y = height > 0 ? Math.min(1, Math.max(0, event.clientY / height)) : 0.5;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const frame: StageFrame = {
      time: 0,
      dt: 0,
      scrollProgress: getScrollProgress(),
      pointer,
      audioLevel: 0,
      spectrum: audioEngine.getSpectrum(SPECTRUM_BINS),
    };

    const renderFrame = (nowMs: number, prevMs: number) => {
      frame.time = nowMs / MS_PER_SECOND;
      frame.dt = Math.max(0, (nowMs - prevMs) / MS_PER_SECOND);
      frame.scrollProgress = getScrollProgress();
      frame.audioLevel = audioEngine.getLevel();
      frame.spectrum = audioEngine.getSpectrum(SPECTRUM_BINS);
      scene.update(frame);
    };

    let rafId = 0;
    let lastMs = performance.now();
    const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId || document.hidden || prefersReducedMotion()) return;
      lastMs = performance.now();
      const tick = (now: number) => {
        rafId = 0;
        if (document.hidden || prefersReducedMotion()) return;
        renderFrame(now, lastMs);
        lastMs = now;
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const resizeObserver = new ResizeObserver(() => {
      applySize();
      scene.resize?.(width, height, dpr);
      if (prefersReducedMotion()) {
        renderFrame(performance.now(), performance.now());
      }
    });
    resizeObserver.observe(canvas);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (prefersReducedMotion()) {
        renderFrame(performance.now(), performance.now());
      } else {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleMotionChange = () => {
      if (reducedMedia.matches) {
        stopLoop();
        renderFrame(performance.now(), performance.now());
      } else if (!document.hidden) {
        startLoop();
      }
    };
    reducedMedia.addEventListener('change', handleMotionChange);

    if (prefersReducedMotion()) {
      renderFrame(performance.now(), performance.now());
    } else if (!document.hidden) {
      startLoop();
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMedia.removeEventListener('change', handleMotionChange);
      scene.dispose();
    };
  }, [scene]);

  return <canvas ref={canvasRef} className={styles.stage} aria-hidden="true" />;
}
