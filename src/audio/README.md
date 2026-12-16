# Audio Engine (`src/audio/`)

Raw Web Audio API singleton (`audioEngine`) plus React bindings (`AudioProvider`, `useAudio`, `useSound`, `useAudioLevel`), accessible controls (`EnterGate`, `MuteToggle`), and YouTube clip ducking.

## Signal Graph

```
source -> perSoundGain -> [StereoPanner] -> busGain (ui | ambient | content) -> busDuckGain -> masterGain -> DynamicsCompressorNode (limiter) -> destination
                                                                                                         └-> AnalyserNode
```

## Lifecycle & Persistence

- No `AudioContext` is created before `audioEngine.unlock()` is called inside a user gesture.
- States: `locked` -> `running` / `suspended`. `muted` is a separate boolean.
- Suspends automatically on `visibilitychange` when the tab is hidden; resumes on return if unmuted.
- Mute and bus volume preferences persist in `localStorage` (`portfolio.audio.v1`, wrapped in `try/catch`). A persisted mute is honored immediately; a persisted unmuted state still requires a fresh user gesture per visit.

## API Summary

- `audioEngine.unlock()` — creates/resumes `AudioContext` inside a gesture.
- `audioEngine.mute()` / `unmute()` / `toggleMute()` — ramped master gain transitions (no clicks).
- `audioEngine.setBusVolume(bus, v)` — sets `ui`, `ambient`, or `content` bus volume (`0..1`).
- `audioEngine.registerSounds(manifest)` & `audioEngine.preload(ids?)` — registers entries and decodes buffers only after unlock.
- `audioEngine.play(id, opts)` — plays with optional `bus`, `volume`, `rate`, `detune`, `pan`, `loop`, `fadeIn`, `detuneSpread`, `volumeSpread`, and `maxVoices` cap. Returns `{ stop({ fadeOut }) }`.
- `audioEngine.duck(bus, amount, ms)` / `unduck(bus?, ms)` — smoothly ducks/restores a bus.
- `audioEngine.getLevel()` / `getSpectrum(bins)` / `getWaveform()` — live analysis from master `AnalyserNode`.
- `audioEngine.getState()` / `subscribe(listener)` — `useSyncExternalStore`-compatible state.
- `audioEngine.debugTone(opts)` — playground-only oscillator test tone.

## Declarative HTML Hooks

When `AudioProvider` has `enableDeclarativeSounds` enabled and the engine is `running` and unmuted:

- `data-sound-click="id"` plays on click.
- `data-sound-hover="id"` plays on pointer enter.

## iOS / Safari Silent-Switch Behavior

On iOS Safari 16.4+, Web Audio defaults to the `ambient` audio session and is silenced by the hardware Ring/Silent switch. Inside `unlock()`, the engine sets `navigator.audioSession.type = 'playback'` (wrapped in feature detection and `try/catch`) so audio plays through the media channel.

**Remaining limits:**
- Older iOS versions (< 16.4) lack `navigator.audioSession` and remain muted by the hardware silent switch.
- iOS still requires an explicit user gesture per page load before `AudioContext.resume()` succeeds.

## YouTube IFrame API & Terms Constraints

- The YouTube IFrame API (`https://www.youtube.com/iframe_api`) is loaded lazily only after the first clip click.
- Embedded players must remain at least `200px × 200px` (`480px × 270px` recommended for 16:9).
- Do not place overlays over the active iframe that obscure YouTube's native player controls or branding, and never separate audio/video streams.
