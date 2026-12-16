# evan-aldrich-portfolio-site

Static portfolio site for a sound designer and audio engineer, built with Vite, React, TypeScript (strict), CSS Modules, and custom-property design tokens.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local dev server (`http://localhost:5173`, playground at `/playground.html`) |
| `npm run build` | Typecheck and build production bundle to `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run typecheck` | Run `tsc --noEmit` across `src/` and `vite.config.ts` |
| `npm run lint` | Run ESLint |

## To change X, edit Y

| To change | Edit |
| --- | --- |
| Copy, bio, email, links, labels | `src/content/site.ts` |
| Video clips | `src/content/site.ts` (`siteContent.clips`) |
| Awards and honors | `src/content/site.ts` (`siteContent.awards`) |
| Portrait photo | `src/assets/images/` + `siteContent.person.photo` in `src/content/site.ts` |
| Colors and light/dark theme tokens | `src/styles/tokens.css` |
| Typography, spacing, radii, motion tokens | `src/styles/tokens.css` |
| Section order or visibility | `src/site/sections.ts` |
| Experience flags (`smoothScroll`, `enterGate`, `muteToggle`, `stageLayer`, `audioReactiveVars`, `pointerVars`) | `src/experience/config.ts` |
| SEO title, description, canonical URL, OG image | `src/content/meta.json` (plus `public/robots.txt` and `public/sitemap.xml`) |

## Adding a clip

Add one object to `siteContent.clips` in `src/content/site.ts`:

```ts
{
  id: 'clip-04',
  title: 'Project Title',
  role: 'Sound Designer',
  year: 2026,
  description: 'Short description.',
  source: { type: 'youtube', videoId: 'VIDEO_ID', start: 30 },
}
```

## Adding an award

Add one object to `siteContent.awards` in `src/content/site.ts`:

```ts
{
  id: 'award-05',
  title: 'Award Title',
  project: 'Project Title',
  org: 'Organization',
  year: 2026,
  result: 'win', // 'win' | 'nominee' | 'honor'
  url: 'https://example.com/award',
}
```

## How `AGENTS.md`, `briefs/`, and `DESIGN.md` work

- `AGENTS.md`: Permanent standing rules, architecture map, and workflow for humans and agents.
- `briefs/`: One-time build briefs (e.g., `BUILD_V1.md`, `BUILD_V2.md`).
- `DESIGN.md`: Human-owned creative direction (layout, color, typography, motion, sound).

## Module documentation

- [Motion (`src/motion/README.md`)](src/motion/README.md) — `MotionProvider`, `useReveal`, `useScrollProgress`, `usePointerVars`, `readMotionTokens`
- [Stage layer (`src/layers/README.md`)](src/layers/README.md) — `StageLayer`, `registerScene`, `unregisterScene`, `signalScene`
- [Audio engine (`src/audio/README.md`)](src/audio/README.md) — `audioEngine`, `AudioProvider`, `useAudio`, `EnterGate`, `MuteToggle`, iOS/YouTube notes
- [Audio assets (`public/audio/README.md`)](public/audio/README.md) — recommended formats, file sizes, LUFS targets, naming

## Deployment (Cloudflare)

Cloudflare's current recommended path for new static sites is **Cloudflare Workers with Static Assets** (Pages remains supported for existing projects).

### Cloudflare Workers Static Assets (Recommended)

1. Connect your GitHub repository in the Cloudflare dashboard (**Workers & Pages -> Create -> Workers -> Import a repository**).
2. Set the build configuration:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy --assets=./dist` (or add a `wrangler.jsonc` with `"assets": { "directory": "./dist" }` and run `npx wrangler deploy`)
   - **Node version:** `22` (matches `.nvmrc`)

### Cloudflare Pages (Alternative)

1. Connect your GitHub repository in **Workers & Pages -> Create -> Pages**.
2. Set **Build command** to `npm run build`, **Build output directory** to `dist`, and environment variable `NODE_VERSION=22`.

## Media in git

Do **not** commit large media files (over ~1 MB) to git. Keep images compressed with explicit dimensions, and host video/audio streams externally or via a media bucket.
