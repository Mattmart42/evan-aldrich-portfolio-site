# Audio Assets (`public/audio/`)

Place final audio files in this directory and register them in `src/audio/manifest.ts`. Keep large media files (> ~1 MB) out of git or host them on an external bucket/CDN.

## Recommended Formats & Browser Support

| Format | Extension | Use Case | Browser Support |
| --- | --- | --- | --- |
| **Opus in WebM/Ogg** (primary) | `.opus` / `.webm` | UI SFX, ambience, loops | Chrome, Firefox, Edge, Safari 17+ (iOS 17+) |
| **AAC in M4A** (fallback) | `.m4a` | Legacy Safari / broad mobile fallback | Universal across Safari, iOS, Chrome, Edge |
| **MP3** | `.mp3` | Simple universal fallback when size is small | Universal (avoid for seamless loops due to encoder padding) |

> Prefer `.opus` or `.m4a` over `.mp3` for loops: MP3 introduces frame padding at start/end that can cause audible seams even with `AudioBufferSourceNode.loop = true`.

## File Size & Budget Targets

- **UI one-shots** (clicks, hovers): `< 40 KB` per file, `< 0.5s`.
- **Transitions / stingers**: `< 150 KB` per file.
- **Ambient loops**: `< 500 KB`–`1 MB` per loop (mono or joint-stereo at 64–96 kbps Opus).

## Loudness Targets

- **Ambient beds:** `-24 LUFS` integrated, true peak `<= -2 dBTP` (leaves headroom for content and UI).
- **UI sounds:** `-18 LUFS` to `-16 LUFS`, true peak `<= -1 dBTP`.
- **Safety:** The engine applies a master gain (`0.6`) and `DynamicsCompressorNode` limiter (`-3 dB` threshold), but clean source levels prevent pumping.

## Naming Conventions

Use lowercase kebab-case grouped by bus:

- `ui-<action>.opus` (e.g., `ui-hover.opus`, `ui-click.opus`)
- `amb-<scene>.opus` (e.g., `amb-room-tone.opus`)
- `sfx-<name>.opus` (e.g., `sfx-reel-enter.opus`)
