import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type Lenis from 'lenis';
import { loadGsap, loadLenis } from './gsapLoader';
import { prefersReducedMotion } from './tokens';
import { usePointerVars } from './usePointerVars';

const MS_PER_SECOND = 1000;

export type MotionContextValue = {
  lenis: Lenis | null;
  smoothScrollActive: boolean;
};

const MotionContext = createContext<MotionContextValue>({
  lenis: null,
  smoothScrollActive: false,
});

export type MotionProviderProps = {
  smoothScroll?: boolean;
  pointerVars?: boolean;
  children: ReactNode;
};

export function MotionProvider({
  smoothScroll = false,
  pointerVars = false,
  children,
}: MotionProviderProps) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  usePointerVars(pointerVars);

  useEffect(() => {
    if (!smoothScroll || prefersReducedMotion()) {
      return;
    }

    let cancelled = false;
    let activeLenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;
    let gsapRef: Awaited<ReturnType<typeof loadGsap>>['gsap'] | null = null;

    const cleanup = () => {
      if (gsapRef && tickerCallback) {
        gsapRef.ticker.remove(tickerCallback);
      }
      if (activeLenis) {
        activeLenis.destroy();
        activeLenis = null;
      }
      setLenisInstance(null);
    };

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionPreferenceChange = () => {
      if (mediaQuery.matches) {
        cancelled = true;
        cleanup();
      }
    };
    mediaQuery.addEventListener('change', handleMotionPreferenceChange);

    Promise.all([loadGsap(), loadLenis()])
      .then(([{ gsap, ScrollTrigger }, LenisCtor]) => {
        if (cancelled || mediaQuery.matches) {
          return;
        }

        const lenis = new LenisCtor({ autoRaf: false });
        activeLenis = lenis;
        gsapRef = gsap;

        lenis.on('scroll', ScrollTrigger.update);
        tickerCallback = (time: number) => {
          lenis.raf(time * MS_PER_SECOND);
        };
        gsap.ticker.add(tickerCallback);
        gsap.ticker.lagSmoothing(0);
        setLenisInstance(lenis);
      })
      .catch((error: unknown) => {
        if (import.meta.env.DEV) {
          console.warn('MotionProvider failed to initialize smooth scroll:', error);
        }
      });

    return () => {
      cancelled = true;
      mediaQuery.removeEventListener('change', handleMotionPreferenceChange);
      cleanup();
    };
  }, [smoothScroll]);

  return (
    <MotionContext.Provider
      value={{
        lenis: lenisInstance,
        smoothScrollActive: Boolean(lenisInstance),
      }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion(): MotionContextValue {
  return useContext(MotionContext);
}

export function useLenis(): Lenis | null {
  return useContext(MotionContext).lenis;
}
