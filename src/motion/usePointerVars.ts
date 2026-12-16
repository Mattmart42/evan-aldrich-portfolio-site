import { useEffect } from 'react';
import { prefersReducedMotion } from './tokens';

const INITIAL_POINTER_VALUE = '0.5';
const POINTER_PRECISION = 4;

/**
 * Writes normalized `--pointer-x` and `--pointer-y` (0 to 1) on `:root`, throttled with rAF.
 * No-ops under `prefers-reduced-motion: reduce` or when `enabled` is false.
 */
export function usePointerVars(enabled: boolean): void {
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) {
      return;
    }

    const root = document.documentElement;
    root.style.setProperty('--pointer-x', INITIAL_POINTER_VALUE);
    root.style.setProperty('--pointer-y', INITIAL_POINTER_VALUE);

    let rafId = 0;
    let latestX = 0.5;
    let latestY = 0.5;

    const flush = () => {
      rafId = 0;
      root.style.setProperty('--pointer-x', latestX.toFixed(POINTER_PRECISION));
      root.style.setProperty('--pointer-y', latestY.toFixed(POINTER_PRECISION));
    };

    const handlePointerMove = (event: PointerEvent) => {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      latestX = Math.min(1, Math.max(0, event.clientX / width));
      latestY = Math.min(1, Math.max(0, event.clientY / height));
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      root.style.removeProperty('--pointer-x');
      root.style.removeProperty('--pointer-y');
    };
  }, [enabled]);
}
