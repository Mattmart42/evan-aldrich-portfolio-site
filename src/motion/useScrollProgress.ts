import { useEffect, type RefObject } from 'react';
import { loadGsap } from './gsapLoader';

const DEFAULT_PROGRESS_PROPERTY = '--progress';
const DEFAULT_SCROLL_START = 'top bottom';
const DEFAULT_SCROLL_END = 'bottom top';
const PROGRESS_PRECISION = 4;

export type UseScrollProgressOptions = {
  start?: string;
  end?: string;
  property?: string;
  enabled?: boolean;
  onChange?: (progress: number) => void;
};

/**
 * Writes `--progress` (0 to 1) as a CSS custom property on the target element
 * as it scrolls through the viewport. Under reduced motion, sets `--progress: 1`.
 */
export function useScrollProgress<TElement extends HTMLElement>(
  ref: RefObject<TElement | null>,
  opts: UseScrollProgressOptions = {},
): void {
  const {
    start = DEFAULT_SCROLL_START,
    end = DEFAULT_SCROLL_END,
    property = DEFAULT_PROGRESS_PROPERTY,
    enabled = true,
    onChange,
  } = opts;

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) {
      return;
    }

    let cancelled = false;
    let revertMatchMedia: (() => void) | null = null;

    loadGsap()
      .then(({ gsap, ScrollTrigger }) => {
        if (cancelled || !ref.current) return;

        const mm = gsap.matchMedia();
        revertMatchMedia = () => mm.revert();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
          const trigger = ScrollTrigger.create({
            trigger: element,
            start,
            end,
            onUpdate: (self) => {
              const value = Number(self.progress.toFixed(PROGRESS_PRECISION));
              element.style.setProperty(property, String(value));
              onChange?.(value);
            },
          });

          const initial = Number(trigger.progress.toFixed(PROGRESS_PRECISION));
          element.style.setProperty(property, String(initial));
          onChange?.(initial);

          return () => {
            trigger.kill();
          };
        });

        mm.add('(prefers-reduced-motion: reduce)', () => {
          element.style.setProperty(property, '1');
          onChange?.(1);
        });
      })
      .catch((error: unknown) => {
        if (import.meta.env.DEV) {
          console.warn('useScrollProgress failed to load GSAP:', error);
        }
      });

    return () => {
      cancelled = true;
      revertMatchMedia?.();
      element.style.removeProperty(property);
    };
  }, [ref, start, end, property, enabled, onChange]);
}
