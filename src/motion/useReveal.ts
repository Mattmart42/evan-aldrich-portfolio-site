import { useEffect, type RefObject } from 'react';
import { loadGsap } from './gsapLoader';
import { readMotionTokens } from './tokens';

const DEFAULT_REVEAL_Y = 24;
const DEFAULT_REVEAL_START = 'top 85%';

export type UseRevealOptions = {
  y?: number;
  duration?: number;
  ease?: string | ((t: number) => number);
  start?: string;
  once?: boolean;
  enabled?: boolean;
};

/**
 * Scroll-triggered entrance animation using CSS motion tokens as defaults.
 * Automatically degrades to an instant no-op under `prefers-reduced-motion: reduce`.
 */
export function useReveal<TElement extends HTMLElement>(
  ref: RefObject<TElement | null>,
  opts: UseRevealOptions = {},
): void {
  const {
    y = DEFAULT_REVEAL_Y,
    duration,
    ease,
    start = DEFAULT_REVEAL_START,
    once = true,
    enabled = true,
  } = opts;

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) {
      return;
    }

    let cancelled = false;
    let revertMatchMedia: (() => void) | null = null;

    loadGsap()
      .then(({ gsap }) => {
        if (cancelled || !ref.current) return;

        const tokens = readMotionTokens();
        const resolvedDuration = duration ?? tokens.durations.base;
        const resolvedEase = ease ?? tokens.eases.out;

        const mm = gsap.matchMedia();
        revertMatchMedia = () => mm.revert();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y },
            {
              autoAlpha: 1,
              y: 0,
              duration: resolvedDuration,
              ease: resolvedEase,
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: element,
                start,
                once,
              },
            },
          );
        });

        mm.add('(prefers-reduced-motion: reduce)', () => {
          gsap.set(element, { autoAlpha: 1, y: 0, clearProps: 'transform' });
        });
      })
      .catch((error: unknown) => {
        if (import.meta.env.DEV) {
          console.warn('useReveal failed to load GSAP:', error);
        }
      });

    return () => {
      cancelled = true;
      revertMatchMedia?.();
    };
  }, [ref, y, duration, ease, start, once, enabled]);
}
