/**
 * Experience feature flags.
 *
 * All flags default to `false` so the production site matches V1 visually and behaviorally
 * until the human turns features on. The playground ignores these flags and demos each
 * capability directly.
 */
export type ExperienceConfig = {
  /** Enable Lenis smooth scrolling synced with GSAP ScrollTrigger (no-op under reduced motion). */
  smoothScroll: boolean;
  /** Show the audio EnterGate dialog on load instead of unlocking on first pointer/key gesture. */
  enterGate: boolean;
  /** Mount the MuteToggle control in the Header. */
  muteToggle: boolean;
  /** Mount the fixed background StageLayer canvas behind page content. */
  stageLayer: boolean;
  /** Publish smoothed `--audio-level` (0..1) on `:root` while audio is running and unmuted. */
  audioReactiveVars: boolean;
  /** Publish normalized `--pointer-x` and `--pointer-y` (0..1) on `:root`. */
  pointerVars: boolean;
};

export const experienceConfig: ExperienceConfig = {
  smoothScroll: false,
  enterGate: false,
  muteToggle: false,
  stageLayer: false,
  audioReactiveVars: false,
  pointerVars: false,
};
