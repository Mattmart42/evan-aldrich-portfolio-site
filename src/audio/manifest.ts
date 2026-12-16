import type { SoundManifestEntry } from './types';

/**
 * Sound manifest — ships empty in V2.
 *
 * Add entries here when real audio files exist in `public/audio/`.
 * Example:
 * ```ts
 * {
 *   id: 'ui-click',
 *   src: '/audio/ui-click.opus',
 *   bus: 'ui',
 *   gain: 0.5,
 *   maxVoices: 4,
 * }
 * ```
 */
export const audioManifest: SoundManifestEntry[] = [];
