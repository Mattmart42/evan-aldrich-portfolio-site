import type GsapType from 'gsap';
import type ScrollTriggerType from 'gsap/ScrollTrigger';
import type LenisType from 'lenis';

export type LoadedGsap = {
  gsap: typeof GsapType;
  ScrollTrigger: typeof ScrollTriggerType;
};

let gsapPromise: Promise<LoadedGsap> | null = null;
let lenisPromise: Promise<typeof LenisType> | null = null;

/**
 * Dynamically imports GSAP and ScrollTrigger and registers the plugin once.
 * Keeps GSAP out of the initial bundle when motion features are disabled.
 */
export function loadGsap(): Promise<LoadedGsap> {
  if (!gsapPromise) {
    gsapPromise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([gsapModule, scrollTriggerModule]) => {
        const gsap = gsapModule.default;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        return { gsap, ScrollTrigger };
      },
    );
  }
  return gsapPromise;
}

/**
 * Dynamically imports Lenis only when smooth scrolling is enabled.
 */
export function loadLenis(): Promise<typeof LenisType> {
  if (!lenisPromise) {
    lenisPromise = import('lenis').then((mod) => mod.default);
  }
  return lenisPromise;
}
