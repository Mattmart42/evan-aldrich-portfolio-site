# Motion (`src/motion/`)

Lazy-loaded GSAP + ScrollTrigger + Lenis motion helpers that read timing and easing from CSS tokens (`src/styles/tokens.css`) and respect `prefers-reduced-motion`.

GSAP and Lenis are loaded via dynamic `import()` only when needed, so they stay out of the initial production bundle when `experienceConfig.smoothScroll` and `experienceConfig.pointerVars` are `false`.

## `MotionProvider`

Wrap the app root to coordinate smooth scrolling and pointer variables:

```tsx
<MotionProvider
  smoothScroll={experienceConfig.smoothScroll}
  pointerVars={experienceConfig.pointerVars}
>
  <App />
</MotionProvider>
```

Access the Lenis instance inside a child component:

```ts
const lenis = useLenis();
lenis?.scrollTo('#reel');
```

## `readMotionTokens()`

Reads `--dur-fast/base/slow` and `--ease-standard/in/out` from `:root` at runtime:

```ts
const { durations, eases } = readMotionTokens();
// durations.base -> 0.24 (seconds)
// eases.out      -> easing function for GSAP
```

## `useReveal(ref, opts)`

Scroll-triggered entrance animation. Degrades to instant visibility under `prefers-reduced-motion: reduce`.

```tsx
const cardRef = useRef<HTMLDivElement>(null);
useReveal(cardRef, { y: 24, start: 'top 85%', once: true });
```

## `useScrollProgress(ref, opts)`

Writes `--progress` (`0` to `1`) onto the element's inline style as it scrolls through the viewport:

```tsx
const trackRef = useRef<HTMLDivElement>(null);
useScrollProgress(trackRef);
```

Pair with plain CSS:

```css
.progressBar {
  transform: scaleX(var(--progress, 0));
  transform-origin: left center;
}
```

## `usePointerVars(enabled)`

Writes normalized `--pointer-x` and `--pointer-y` (`0` to `1`) on `:root`, throttled with `requestAnimationFrame`:

```tsx
usePointerVars(true);
```

## Custom GSAP timelines (`@gsap/react`)

For bespoke timelines, dynamically import `loadGsap()` and `@gsap/react`'s `useGSAP` inside your component or playground experiment, and wrap animations in `gsap.matchMedia()` so reduced motion stays respected.
