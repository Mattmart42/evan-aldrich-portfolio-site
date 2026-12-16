import type {
  AudioBusName,
  AudioEngineState,
  AudioLifecycle,
  DebugToneOptions,
  PlayOptions,
  SoundHandle,
  SoundManifestEntry,
} from './types';

const STORAGE_KEY = 'portfolio.audio.v1';
const DEFAULT_MASTER_GAIN = 0.6;
const DEFAULT_BUS_VOLUMES: Record<AudioBusName, number> = {
  ui: 0.7,
  ambient: 0.5,
  content: 0.8,
};
const DEFAULT_RAMP_SEC = 0.04;
const MUTE_RAMP_SEC = 0.05;
const DEFAULT_STOP_FADE_SEC = 0.04;
const DEFAULT_DUCK_MS = 200;
const DEFAULT_UNDUCK_MS = 300;
const DEFAULT_MAX_VOICES = 4;
const ANALYSER_FFT_SIZE = 256;
const ANALYSER_SMOOTHING = 0.8;
const LEVEL_SMOOTHING = 0.25;
const LIMITER_THRESHOLD_DB = -3;
const LIMITER_KNEE_DB = 6;
const LIMITER_RATIO = 12;
const LIMITER_ATTACK_SEC = 0.003;
const LIMITER_RELEASE_SEC = 0.15;
const DEBUG_TONE_DEFAULT_HZ = 440;
const DEBUG_TONE_DEFAULT_MS = 220;
const DEBUG_TONE_DEFAULT_VOL = 0.2;
const MIN_GAIN = 0.0001;

type PersistedAudioPrefs = {
  muted?: boolean;
  busVolumes?: Partial<Record<AudioBusName, number>>;
};

type BusNodes = {
  gain: GainNode;
  duckGain: GainNode;
};

type ActiveVoice = {
  stop: (fadeSec?: number) => void;
};

type NavigatorWithAudioSession = Navigator & {
  audioSession?: {
    type: 'auto' | 'playback' | 'transient' | 'transient-solo' | 'ambient' | 'play-and-record';
  };
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function loadPersistedPrefs(): PersistedAudioPrefs {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as PersistedAudioPrefs;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function savePersistedPrefs(prefs: PersistedAudioPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage may be blocked (private mode / quota); ignore quietly.
  }
}

function configureIosAudioSession(): void {
  if (typeof navigator === 'undefined') return;
  if ('audioSession' in navigator) {
    try {
      const nav = navigator as NavigatorWithAudioSession;
      if (nav.audioSession) {
        nav.audioSession.type = 'playback';
      }
    } catch {
      // Non-fatal if browser restricts audioSession assignment.
    }
  }
}

function createAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  return Ctor ? new Ctor() : null;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private limiter: DynamicsCompressorNode | null = null;
  private analyser: AnalyserNode | null = null;
  private buses: Record<AudioBusName, BusNodes> | null = null;

  private readonly manifest = new Map<string, SoundManifestEntry>();
  private readonly bufferCache = new Map<string, AudioBuffer>();
  private readonly pendingLoads = new Map<string, Promise<AudioBuffer | null>>();
  private readonly queuedPreloads = new Set<string>();
  private readonly activeVoices = new Map<string, Set<ActiveVoice>>();
  private readonly listeners = new Set<() => void>();

  private waveformBuffer: Float32Array<ArrayBuffer> | null = null;
  private frequencyBuffer: Uint8Array<ArrayBuffer> | null = null;
  private spectrumOut: Uint8Array = new Uint8Array(0);
  private smoothedLevel = 0;
  private debugAliasId: string | null = null;
  private visibilityBound = false;

  private state: AudioEngineState;

  constructor() {
    const persisted = loadPersistedPrefs();
    this.state = {
      lifecycle: 'locked',
      muted: Boolean(persisted.muted),
      busVolumes: {
        ui: clamp(persisted.busVolumes?.ui ?? DEFAULT_BUS_VOLUMES.ui, 0, 1),
        ambient: clamp(persisted.busVolumes?.ambient ?? DEFAULT_BUS_VOLUMES.ambient, 0, 1),
        content: clamp(persisted.busVolumes?.content ?? DEFAULT_BUS_VOLUMES.content, 0, 1),
      },
      duckedBuses: {},
    };
  }

  private emit(nextPartial?: Partial<AudioEngineState>): void {
    if (nextPartial) {
      this.state = {
        ...this.state,
        ...nextPartial,
      };
    } else {
      this.state = { ...this.state };
    }
    for (const listener of this.listeners) {
      listener();
    }
  }

  private persist(): void {
    savePersistedPrefs({
      muted: this.state.muted,
      busVolumes: this.state.busVolumes,
    });
  }

  private ensureGraph(): AudioContext | null {
    if (this.ctx) return this.ctx;

    configureIosAudioSession();
    const ctx = createAudioContext();
    if (!ctx) return null;

    const masterGain = ctx.createGain();
    const initialMaster = this.state.muted ? 0 : DEFAULT_MASTER_GAIN;
    masterGain.gain.setValueAtTime(initialMaster, ctx.currentTime);

    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.setValueAtTime(LIMITER_THRESHOLD_DB, ctx.currentTime);
    limiter.knee.setValueAtTime(LIMITER_KNEE_DB, ctx.currentTime);
    limiter.ratio.setValueAtTime(LIMITER_RATIO, ctx.currentTime);
    limiter.attack.setValueAtTime(LIMITER_ATTACK_SEC, ctx.currentTime);
    limiter.release.setValueAtTime(LIMITER_RELEASE_SEC, ctx.currentTime);

    const analyser = ctx.createAnalyser();
    analyser.fftSize = ANALYSER_FFT_SIZE;
    analyser.smoothingTimeConstant = ANALYSER_SMOOTHING;

    const createBus = (bus: AudioBusName): BusNodes => {
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(this.state.busVolumes[bus], ctx.currentTime);

      const duckGain = ctx.createGain();
      const duckAmount = this.state.duckedBuses[bus] ?? 0;
      duckGain.gain.setValueAtTime(clamp(1 - duckAmount, 0, 1), ctx.currentTime);

      gain.connect(duckGain);
      duckGain.connect(masterGain);
      return { gain, duckGain };
    };

    const buses: Record<AudioBusName, BusNodes> = {
      ui: createBus('ui'),
      ambient: createBus('ambient'),
      content: createBus('content'),
    };

    masterGain.connect(limiter);
    limiter.connect(analyser);
    analyser.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.limiter = limiter;
    this.analyser = analyser;
    this.buses = buses;
    this.waveformBuffer = new Float32Array(new ArrayBuffer(analyser.fftSize * 4));
    this.frequencyBuffer = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));

    ctx.addEventListener('statechange', () => {
      const lifecycle: AudioLifecycle = ctx.state === 'running' ? 'running' : 'suspended';
      if (this.state.lifecycle !== lifecycle) {
        this.emit({ lifecycle });
      }
    });

    this.bindVisibilityListener();
    return ctx;
  }

  private bindVisibilityListener(): void {
    if (this.visibilityBound || typeof document === 'undefined') return;
    this.visibilityBound = true;

    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) {
        if (this.ctx.state === 'running') {
          void this.ctx.suspend().catch(() => {});
        }
      } else if (!this.state.muted && this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
    });
  }

  private rampMaster(targetGain: number, rampSec: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const param = this.masterGain.gain;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(clamp(targetGain, 0, 1), now + Math.max(rampSec, 0.005));
  }

  public getState = (): AudioEngineState => {
    return this.state;
  };

  public subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  /**
   * Must be called inside a user-gesture handler. Lazily creates and resumes the AudioContext.
   */
  public async unlock(): Promise<AudioLifecycle> {
    const ctx = this.ensureGraph();
    if (!ctx) return 'locked';

    configureIosAudioSession();

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Browser may still restrict resume if called outside a gesture.
      }
    }

    const lifecycle: AudioLifecycle = ctx.state === 'running' ? 'running' : 'suspended';
    this.emit({ lifecycle });

    if (lifecycle === 'running' && this.queuedPreloads.size > 0) {
      const queued = Array.from(this.queuedPreloads);
      this.queuedPreloads.clear();
      void this.preload(queued);
    }

    return lifecycle;
  }

  public mute(): void {
    if (!this.state.muted) {
      this.emit({ muted: true });
      this.persist();
    }
    this.rampMaster(0, MUTE_RAMP_SEC);
  }

  public unmute(): void {
    if (this.state.muted) {
      this.emit({ muted: false });
      this.persist();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    this.rampMaster(DEFAULT_MASTER_GAIN, MUTE_RAMP_SEC);
  }

  public toggleMute(): boolean {
    if (this.state.muted) {
      this.unmute();
    } else {
      this.mute();
    }
    return this.state.muted;
  }

  public setBusVolume(bus: AudioBusName, volume: number): void {
    const next = clamp(volume, 0, 1);
    const nextBusVolumes = { ...this.state.busVolumes, [bus]: next };
    this.emit({ busVolumes: nextBusVolumes });
    this.persist();

    if (this.ctx && this.buses) {
      const now = this.ctx.currentTime;
      const param = this.buses[bus].gain.gain;
      param.cancelScheduledValues(now);
      param.setValueAtTime(param.value, now);
      param.linearRampToValueAtTime(next, now + DEFAULT_RAMP_SEC);
    }
  }

  public registerSounds(entries: readonly SoundManifestEntry[]): void {
    for (const entry of entries) {
      this.manifest.set(entry.id, entry);
    }
  }

  public async preload(ids?: readonly string[]): Promise<void> {
    const targetIds = ids ? Array.from(ids) : Array.from(this.manifest.keys());
    if (targetIds.length === 0) return;

    // Never fetch or decode audio before unlock.
    if (!this.ctx || this.state.lifecycle === 'locked') {
      for (const id of targetIds) {
        this.queuedPreloads.add(id);
      }
      return;
    }

    await Promise.all(targetIds.map((id) => this.loadBuffer(id)));
  }

  private async loadBuffer(id: string): Promise<AudioBuffer | null> {
    const cached = this.bufferCache.get(id);
    if (cached) return cached;

    const existingPromise = this.pendingLoads.get(id);
    if (existingPromise) return existingPromise;

    const entry = this.manifest.get(id);
    const ctx = this.ctx;
    if (!entry || !ctx) return null;

    const loadPromise = fetch(entry.src)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((buf) => ctx.decodeAudioData(buf))
      .then((decoded) => {
        this.bufferCache.set(id, decoded);
        this.pendingLoads.delete(id);
        return decoded;
      })
      .catch((error: unknown) => {
        this.pendingLoads.delete(id);
        if (import.meta.env.DEV) {
          console.warn(`[audio] Failed to load "${id}":`, error);
        }
        return null;
      });

    this.pendingLoads.set(id, loadPromise);
    return loadPromise;
  }

  public play(id: string, opts: PlayOptions = {}): SoundHandle {
    const noopHandle: SoundHandle = { stop: () => {} };

    if (this.debugAliasId && id === this.debugAliasId) {
      return this.debugTone({ bus: opts.bus, volume: opts.volume });
    }

    const entry = this.manifest.get(id);
    if (!entry) {
      if (import.meta.env.DEV) {
        console.warn(`[audio] Unknown sound id "${id}"`);
      }
      return noopHandle;
    }

    if (!this.ctx || !this.buses || this.state.lifecycle !== 'running' || this.state.muted) {
      return noopHandle;
    }

    const buffer = this.bufferCache.get(id);
    if (!buffer) {
      void this.loadBuffer(id);
      return noopHandle;
    }

    const ctx = this.ctx;
    const busName = opts.bus ?? entry.bus;
    const busNode = this.buses[busName].gain;
    const maxVoices = entry.maxVoices ?? DEFAULT_MAX_VOICES;

    let voiceSet = this.activeVoices.get(id);
    if (!voiceSet) {
      voiceSet = new Set();
      this.activeVoices.set(id, voiceSet);
    }

    if (voiceSet.size >= maxVoices) {
      const oldest = voiceSet.values().next().value;
      if (oldest) {
        oldest.stop(DEFAULT_STOP_FADE_SEC);
        voiceSet.delete(oldest);
      }
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = opts.loop ?? Boolean(entry.loop);
    if (typeof opts.rate === 'number') {
      source.playbackRate.setValueAtTime(opts.rate, ctx.currentTime);
    }

    const detuneSpread = opts.detuneSpread ?? 0;
    const detuneJitter = detuneSpread > 0 ? (Math.random() * 2 - 1) * detuneSpread : 0;
    source.detune.setValueAtTime((opts.detune ?? 0) + detuneJitter, ctx.currentTime);

    const volumeSpread = opts.volumeSpread ?? 0;
    const volumeFactor = volumeSpread > 0 ? 1 + (Math.random() * 2 - 1) * volumeSpread : 1;
    const targetVolume = clamp((opts.volume ?? entry.gain ?? 1) * volumeFactor, 0, 1);

    const perSoundGain = ctx.createGain();
    const fadeIn = Math.max(opts.fadeIn ?? DEFAULT_RAMP_SEC, 0.005);
    const now = ctx.currentTime;
    perSoundGain.gain.setValueAtTime(MIN_GAIN, now);
    perSoundGain.gain.linearRampToValueAtTime(Math.max(targetVolume, MIN_GAIN), now + fadeIn);

    if (typeof opts.pan === 'number' && typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(clamp(opts.pan, -1, 1), now);
      source.connect(perSoundGain);
      perSoundGain.connect(panner);
      panner.connect(busNode);
    } else {
      source.connect(perSoundGain);
      perSoundGain.connect(busNode);
    }

    let stopped = false;
    const voice: ActiveVoice = {
      stop: (fadeSec = DEFAULT_STOP_FADE_SEC) => {
        if (stopped) return;
        stopped = true;
        const stopAt = ctx.currentTime + Math.max(fadeSec, 0.005);
        perSoundGain.gain.cancelScheduledValues(ctx.currentTime);
        perSoundGain.gain.setValueAtTime(Math.max(perSoundGain.gain.value, MIN_GAIN), ctx.currentTime);
        perSoundGain.gain.linearRampToValueAtTime(MIN_GAIN, stopAt);
        try {
          source.stop(stopAt + 0.005);
        } catch {
          // Source may already be stopped.
        }
        voiceSet.delete(voice);
      },
    };

    voiceSet.add(voice);
    source.addEventListener('ended', () => {
      stopped = true;
      voiceSet.delete(voice);
      source.disconnect();
      perSoundGain.disconnect();
    });

    source.start(now);

    return {
      stop: (stopOpts) => voice.stop(stopOpts?.fadeOut),
    };
  }

  public duck(bus: AudioBusName, amount: number, ms = DEFAULT_DUCK_MS): void {
    const clampedAmount = clamp(amount, 0, 1);
    const nextDucked = { ...this.state.duckedBuses, [bus]: clampedAmount };
    this.emit({ duckedBuses: nextDucked });

    if (this.ctx && this.buses) {
      const now = this.ctx.currentTime;
      const target = clamp(1 - clampedAmount, 0, 1);
      const param = this.buses[bus].duckGain.gain;
      param.cancelScheduledValues(now);
      param.setValueAtTime(param.value, now);
      param.linearRampToValueAtTime(target, now + Math.max(ms / 1000, 0.01));
    }
  }

  public unduck(bus?: AudioBusName, ms = DEFAULT_UNDUCK_MS): void {
    const targets: AudioBusName[] = bus ? [bus] : ['ui', 'ambient', 'content'];
    const nextDucked = { ...this.state.duckedBuses };
    for (const targetBus of targets) {
      delete nextDucked[targetBus];
    }
    this.emit({ duckedBuses: nextDucked });

    if (this.ctx && this.buses) {
      const now = this.ctx.currentTime;
      const dur = Math.max(ms / 1000, 0.01);
      for (const targetBus of targets) {
        const param = this.buses[targetBus].duckGain.gain;
        param.cancelScheduledValues(now);
        param.setValueAtTime(param.value, now);
        param.linearRampToValueAtTime(1, now + dur);
      }
    }
  }

  public getLevel(): number {
    if (!this.analyser || !this.waveformBuffer || this.state.lifecycle !== 'running' || this.state.muted) {
      this.smoothedLevel = 0;
      return 0;
    }

    this.analyser.getFloatTimeDomainData(this.waveformBuffer);
    let sumSq = 0;
    for (let i = 0; i < this.waveformBuffer.length; i++) {
      const sample = this.waveformBuffer[i];
      sumSq += sample * sample;
    }
    const rms = Math.sqrt(sumSq / this.waveformBuffer.length);
    const normalized = clamp(rms * 2.5, 0, 1);
    this.smoothedLevel += (normalized - this.smoothedLevel) * LEVEL_SMOOTHING;
    return this.smoothedLevel;
  }

  public getSpectrum(bins = 32): Uint8Array {
    if (this.spectrumOut.length !== bins) {
      this.spectrumOut = new Uint8Array(bins);
    }

    if (!this.analyser || !this.frequencyBuffer || this.state.lifecycle !== 'running' || this.state.muted) {
      this.spectrumOut.fill(0);
      return this.spectrumOut;
    }

    this.analyser.getByteFrequencyData(this.frequencyBuffer);
    const srcLen = this.frequencyBuffer.length;
    const step = Math.max(1, Math.floor(srcLen / bins));

    for (let i = 0; i < bins; i++) {
      let sum = 0;
      const start = i * step;
      const end = Math.min(start + step, srcLen);
      for (let j = start; j < end; j++) {
        sum += this.frequencyBuffer[j];
      }
      this.spectrumOut[i] = Math.round(sum / Math.max(1, end - start));
    }

    return this.spectrumOut;
  }

  public getWaveform(): Float32Array {
    if (!this.analyser || !this.waveformBuffer || this.state.lifecycle !== 'running' || this.state.muted) {
      if (this.waveformBuffer) {
        this.waveformBuffer.fill(0);
        return this.waveformBuffer;
      }
      return new Float32Array(0);
    }

    this.analyser.getFloatTimeDomainData(this.waveformBuffer);
    return this.waveformBuffer;
  }

  /**
   * Playground-only helper to bind a synthetic id (e.g. `data-sound-click="debug-tone"`)
   * to `debugTone()`.
   */
  public registerDebugAlias(id: string | null): void {
    this.debugAliasId = id;
  }

  /**
   * Playground-only code-generated oscillator routed through the normal bus -> master -> limiter chain.
   */
  public debugTone(opts: DebugToneOptions = {}): SoundHandle {
    const noopHandle: SoundHandle = { stop: () => {} };
    if (!this.ctx || !this.buses || this.state.lifecycle !== 'running' || this.state.muted) {
      return noopHandle;
    }

    const ctx = this.ctx;
    const bus = opts.bus ?? 'ui';
    const frequency = opts.frequency ?? DEBUG_TONE_DEFAULT_HZ;
    const durationSec = Math.max((opts.durationMs ?? DEBUG_TONE_DEFAULT_MS) / 1000, 0.04);
    const volume = clamp(opts.volume ?? DEBUG_TONE_DEFAULT_VOL, 0, 1);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    const attackEnd = now + Math.min(0.02, durationSec * 0.25);
    const releaseStart = now + Math.max(attackEnd - now, durationSec - 0.04);
    const stopAt = now + durationSec;

    gain.gain.setValueAtTime(MIN_GAIN, now);
    gain.gain.linearRampToValueAtTime(Math.max(volume, MIN_GAIN), attackEnd);
    gain.gain.setValueAtTime(Math.max(volume, MIN_GAIN), releaseStart);
    gain.gain.linearRampToValueAtTime(MIN_GAIN, stopAt);

    osc.connect(gain);
    gain.connect(this.buses[bus].gain);

    let stopped = false;
    const stop = (stopOpts?: { fadeOut?: number }) => {
      if (stopped) return;
      stopped = true;
      const fadeSec = Math.max(stopOpts?.fadeOut ?? DEFAULT_STOP_FADE_SEC, 0.005);
      const t = ctx.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(Math.max(gain.gain.value, MIN_GAIN), t);
      gain.gain.linearRampToValueAtTime(MIN_GAIN, t + fadeSec);
      try {
        osc.stop(t + fadeSec + 0.005);
      } catch {
        // Already stopped.
      }
    };

    osc.addEventListener('ended', () => {
      stopped = true;
      osc.disconnect();
      gain.disconnect();
    });

    osc.start(now);
    osc.stop(stopAt + 0.01);

    return { stop };
  }
}

export const audioEngine = new AudioEngine();
