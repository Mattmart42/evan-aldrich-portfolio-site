export type AudioBusName = 'ui' | 'ambient' | 'content';

export type AudioLifecycle = 'locked' | 'running' | 'suspended';

export type SoundManifestEntry = {
  id: string;
  src: string;
  bus: AudioBusName;
  gain?: number;
  loop?: boolean;
  maxVoices?: number;
};

export type PlayOptions = {
  bus?: AudioBusName;
  volume?: number;
  rate?: number;
  detune?: number;
  pan?: number;
  loop?: boolean;
  fadeIn?: number;
  detuneSpread?: number;
  volumeSpread?: number;
};

export type SoundHandle = {
  stop: (opts?: { fadeOut?: number }) => void;
};

export type AudioEngineState = {
  lifecycle: AudioLifecycle;
  muted: boolean;
  busVolumes: Record<AudioBusName, number>;
  duckedBuses: Partial<Record<AudioBusName, number>>;
};

export type DebugToneOptions = {
  frequency?: number;
  durationMs?: number;
  bus?: AudioBusName;
  volume?: number;
};
