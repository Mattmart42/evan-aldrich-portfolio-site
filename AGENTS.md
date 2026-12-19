# AGENTS.md - Standing rules for this repo

Read this file fully before every task. These rules apply to every session, forever. Files in `briefs/` are one-time jobs; this file is permanent.

## What this project is

A portfolio site for a sound designer/engineer. Content: video clips (YouTube), a portrait photo, bio, contact, awards/honors. The site's function is simple and solved. The point of the project is the **experience**: layout, color, type, motion, visuals, and eventually sound.

The human owner both hand-codes AND directs agents, so this repo must stay readable, hackable, and free of surprises.

**Prime directive: build clean structure; do not impose taste.** Unless asked, keep styling neutral and minimal. Creative decisions belong to the human. Read `DESIGN.md` before any visual, layout, motion, or sound change. If it is blank on the topic, stay neutral and ask.

## Project status

The agent ticks a box only when that brief's acceptance criteria all pass. Never start a phase unless the human asks.

- [x] V1: skeleton (`briefs/BUILD_V1.md`)
- [x] V2: experience infrastructure (`briefs/BUILD_V2.md`)

## Stack

Vite + React + TypeScript (strict). Plain CSS + CSS Modules + custom-property design tokens. Static site: no server code, no secrets in the repo. Hosting: Cloudflare Pages (static).

## Architecture map

```
src/content/site.ts      ALL copy, labels, and data (bio, clips, awards, contact, photo)
src/content/meta.json    SEO/social meta (single source, injected into built HTML)
src/assets/images/       Local image assets (placeholder portrait SVG)
src/styles/tokens.css    ALL design tokens (color, type, space, motion, z-index)
src/styles/base.css      reset + global element styles only
src/site/sections.ts     ordered list of sections; drives nav + render order
src/sections/<Name>/     one folder per section: Name.tsx + Name.module.css
src/components/          shared pieces (Header, Footer, Photo, Taskbar, DesktopIcons, Window, MediaPlayer, Paint, clip/)
src/playground/          dev-only token & section lab (rendered via playground.html)
playground.html          dev-only style/component lab (noindex)
src/experience/config.ts experience feature flags (all false by default)
src/motion/              lazy GSAP/Lenis motion helpers & hooks (README.md)
src/layers/              fixed StageLayer canvas, scene registry, demo scene (README.md)
src/audio/               Web Audio engine, React bindings, EnterGate, MuteToggle (README.md)
public/                  static files (favicon.svg, og-placeholder.svg, robots.txt, sitemap.xml, audio/, cursors/)
briefs/                  one-time build briefs
DESIGN.md                creative direction (human-owned)
```

V2 adds: `src/motion/`, `src/audio/`, `src/layers/`, `src/experience/config.ts`.
Keep this map current whenever you add or move things.

## Hard rules

1. **Tokens only.** No hardcoded colors, font sizes, spacing, radii, shadows, durations, easings, or z-indexes in component CSS. Use `var(--token)`. If a needed token is missing, add it to `tokens.css` first.
2. **Content lives only in `src/content/`.** No copy, names, URLs, or video IDs inside components. Components receive content via props.
3. **No UI libraries or CSS frameworks** (Tailwind, MUI, Chakra, Bootstrap, shadcn, etc.).
4. **Ask before adding any dependency**: name it, say why, and estimate size impact. Dependencies are pre-approved only where a brief says so.
5. **Sections are independent and fully replaceable.** Any section can be rewritten from scratch without breaking another. Sections never import each other. Section CSS is scoped (CSS Modules); no global selectors outside `base.css`.
6. **Neutral by default.** No gradients, shadows, rounded corners, animations, or decorative effects unless asked.
7. **Expose the knobs.** Anything tunable (durations, offsets, intensities, thresholds) is a token or a named constant at the top of the file, never an inline magic number.
8. **One source of truth.** If JS needs a value CSS defines (motion durations, colors), read it from the CSS token at runtime. Do not duplicate it.
9. TypeScript strict. No `any` without a comment. Don't leave dead code behind.

## Working alongside hand edits (important)

The human edits code by hand between your sessions. Assume anything you did not write in this session may be a deliberate choice.

- Run `git status` and `git diff` before starting, and read each file before changing it. If a file you need has uncommitted changes, tell the human before touching it.
- **Minimal diffs.** Don't reformat, rename, reorder, or "clean up" code you weren't asked to change. Match the existing style of the file even if you would do it differently.
- Never delete or overwrite the human's code to make your change fit. Work around it, comment it out with a note, or ask.
- If hand-written code breaks a rule in this file (a hardcoded color, say), leave it alone and mention it in your report. Experiments are allowed; the human will tidy later.
- If a request conflicts with this file, say so and ask. Don't silently comply and don't silently refuse.
- Don't edit `DESIGN.md` or the copy in `src/content/site.ts` unless asked. You may *suggest* DESIGN.md additions in your report.

## Motion rules

- Respect `prefers-reduced-motion`: every animation needs a reduced or no-motion path.
- Animate `transform` and `opacity` where possible; avoid animating layout properties.
- Clean up on unmount (GSAP contexts, listeners, rAF loops, observers).
- Pause expensive loops when the tab is hidden.

## Audio rules

- Nothing plays, and no `AudioContext` is created, before a user gesture. No autoplay, ever.
- Wherever audio can play, there is a visible, accessible mute control.
- Mute/volume preferences persist (wrap storage in try/catch; handle empty or blocked storage).
- Ramp gain on every start, stop, and mute (no clicks or pops). Keep a limiter on the master bus. Default levels are conservative, never loud.
- Sound assets are the owner's creative material. Never add, generate, or substitute sound files unless asked. Code-generated test tones are fine for debugging only.

## Media rules

- Video = YouTube embeds through the facade (poster first, iframe only on click, `youtube-nocookie.com`).
- Don't commit large media (over ~1 MB) without asking. Images need explicit width/height (or aspect-ratio), alt text, and sensible compression.

## Accessibility and performance minimums

- Semantic HTML and landmarks, one `h1`, logical heading order, `lang` set, skip link, visible `:focus-visible` (restyle freely, never remove without a replacement), AA contrast in the default theme, everything keyboard-operable.
- Mobile-first. No horizontal scroll at 375px. Fluid type from tokens.
- Lazy-load below-the-fold media, avoid layout shift, keep the main bundle lean. Flag any change that noticeably grows the bundle.

## Workflow

- Work on a branch (`feat/<topic>` or `design/<topic>`). Small commits, clear messages. Never commit to `main`, force-push, or rewrite history; the human merges.
- Before finishing: run `npm run typecheck`, `npm run build`, and lint if configured; fix what you broke. If a browser tool is available, check the dev server at 375px and 1440px wide and report what you saw.
- Don't deploy, change DNS, or touch hosting settings.
- When a creative request is ambiguous, implement the smallest reasonable interpretation, keep it easy to tweak (rule 7), and state your assumption. For open-ended aesthetic asks, offer 2-3 short options instead of guessing.
- **End every task with a short report:** files changed, what you did, rules you bent or noticed bent, assumptions, open questions.

## Commands

- `npm run dev` — start local Vite dev server
- `npm run build` — run `tsc --noEmit` and build production bundle to `dist/`
- `npm run typecheck` — run TypeScript strict check (`tsc --noEmit`)
- `npm run preview` — preview the production `dist/` build locally
- `npm run lint` — run ESLint across the repo
