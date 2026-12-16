const DEFAULT_DUR_FAST_SEC = 0.12;
const DEFAULT_DUR_BASE_SEC = 0.24;
const DEFAULT_DUR_SLOW_SEC = 0.42;
const BEZIER_ITERATIONS = 10;

export type MotionTokens = {
  durations: {
    fast: number;
    base: number;
    slow: number;
  };
  eases: {
    standard: (t: number) => number;
    in: (t: number) => number;
    out: (t: number) => number;
  };
  raw: {
    durFast: string;
    durBase: string;
    durSlow: string;
    easeStandard: string;
    easeIn: string;
    easeOut: string;
  };
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function parseCssDurationSeconds(raw: string, fallbackSeconds: number): number {
  const trimmed = raw.trim();
  if (!trimmed) return fallbackSeconds;
  if (trimmed.endsWith('ms')) {
    const ms = Number.parseFloat(trimmed.slice(0, -2));
    return Number.isFinite(ms) ? ms / 1000 : fallbackSeconds;
  }
  if (trimmed.endsWith('s')) {
    const sec = Number.parseFloat(trimmed.slice(0, -1));
    return Number.isFinite(sec) ? sec : fallbackSeconds;
  }
  const numeric = Number.parseFloat(trimmed);
  return Number.isFinite(numeric) ? numeric : fallbackSeconds;
}

function sampleCubicBezier(t: number, p1: number, p2: number): number {
  const inv = 1 - t;
  return 3 * inv * inv * t * p1 + 3 * inv * t * t * p2 + t * t * t;
}

export function createCubicBezierEase(raw: string): (t: number) => number {
  const match = raw
    .trim()
    .match(/^cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)$/i);
  if (!match) {
    return (t: number) => t;
  }

  const x1 = Number.parseFloat(match[1]);
  const y1 = Number.parseFloat(match[2]);
  const x2 = Number.parseFloat(match[3]);
  const y2 = Number.parseFloat(match[4]);

  if (![x1, y1, x2, y2].every(Number.isFinite)) {
    return (t: number) => t;
  }

  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;

    let low = 0;
    let high = 1;
    let t = x;
    for (let i = 0; i < BEZIER_ITERATIONS; i++) {
      const currentX = sampleCubicBezier(t, x1, x2);
      if (currentX < x) {
        low = t;
      } else {
        high = t;
      }
      t = (low + high) / 2;
    }
    return sampleCubicBezier(t, y1, y2);
  };
}

/**
 * Reads motion duration and easing tokens from `:root` computed styles at runtime.
 */
export function readMotionTokens(): MotionTokens {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      durations: {
        fast: DEFAULT_DUR_FAST_SEC,
        base: DEFAULT_DUR_BASE_SEC,
        slow: DEFAULT_DUR_SLOW_SEC,
      },
      eases: {
        standard: (t) => t,
        in: (t) => t,
        out: (t) => t,
      },
      raw: {
        durFast: '',
        durBase: '',
        durSlow: '',
        easeStandard: '',
        easeIn: '',
        easeOut: '',
      },
    };
  }

  const styles = getComputedStyle(document.documentElement);
  const durFast = styles.getPropertyValue('--dur-fast').trim();
  const durBase = styles.getPropertyValue('--dur-base').trim();
  const durSlow = styles.getPropertyValue('--dur-slow').trim();
  const easeStandard = styles.getPropertyValue('--ease-standard').trim();
  const easeIn = styles.getPropertyValue('--ease-in').trim();
  const easeOut = styles.getPropertyValue('--ease-out').trim();

  return {
    durations: {
      fast: parseCssDurationSeconds(durFast, DEFAULT_DUR_FAST_SEC),
      base: parseCssDurationSeconds(durBase, DEFAULT_DUR_BASE_SEC),
      slow: parseCssDurationSeconds(durSlow, DEFAULT_DUR_SLOW_SEC),
    },
    eases: {
      standard: createCubicBezierEase(easeStandard),
      in: createCubicBezierEase(easeIn),
      out: createCubicBezierEase(easeOut),
    },
    raw: {
      durFast,
      durBase,
      durSlow,
      easeStandard,
      easeIn,
      easeOut,
    },
  };
}
