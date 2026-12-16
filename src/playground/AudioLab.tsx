import { useEffect, useState } from 'react';
import { audioEngine, MuteToggle, useAudio, useAudioLevel, type AudioBusName } from '@/audio';
import { siteLabels } from '@/content/site';
import styles from './AudioLab.module.css';

const SPECTRUM_BINS = 16;
const BUSES: AudioBusName[] = ['ui', 'ambient', 'content'];

export type AudioLabProps = {
  onOpenEnterGate: () => void;
};

export function AudioLab({ onOpenEnterGate }: AudioLabProps) {
  const { lifecycle, muted, busVolumes, duckedBuses, unlock, setBusVolume } = useAudio();
  const [level, setLevel] = useState(0);
  const [spectrum, setSpectrum] = useState<number[]>(() => new Array(SPECTRUM_BINS).fill(0));

  useEffect(() => {
    audioEngine.registerDebugAlias('debug-tone');
    return () => {
      audioEngine.registerDebugAlias(null);
    };
  }, []);

  useAudioLevel((nextLevel) => {
    setLevel(nextLevel);
    const bins = audioEngine.getSpectrum(SPECTRUM_BINS);
    setSpectrum(Array.from(bins));
  }, true);

  const handlePlayDebugTone = async (durationMs: number, bus: AudioBusName, frequency: number) => {
    if (lifecycle === 'locked') {
      await unlock();
    }
    audioEngine.debugTone({ durationMs, bus, frequency, volume: 0.25 });
  };

  const duckedEntries = Object.entries(duckedBuses);

  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <button type="button" className={styles.button} onClick={onOpenEnterGate}>
          Demo EnterGate
        </button>

        <MuteToggle
          muteLabel={siteLabels.audio.muteLabel}
          unmuteLabel={siteLabels.audio.unmuteLabel}
          soundOnText={siteLabels.audio.soundOnText}
          soundOffText={siteLabels.audio.soundOffText}
        />

        <button
          type="button"
          className={styles.button}
          onClick={() => void handlePlayDebugTone(220, 'ui', 440)}
        >
          Play debug tone
        </button>

        <button
          type="button"
          className={styles.button}
          onClick={() => void handlePlayDebugTone(2000, 'ambient', 220)}
        >
          Play 2s ambient tone
        </button>

        <button type="button" className={styles.button} data-sound-click="debug-tone">
          data-sound-click=&quot;debug-tone&quot;
        </button>
      </div>

      <div className={styles.readoutGrid}>
        <div className={styles.readoutCard}>
          <span className={styles.readoutLabel}>Lifecycle</span>
          <code className={styles.readoutValue}>{lifecycle}</code>
        </div>
        <div className={styles.readoutCard}>
          <span className={styles.readoutLabel}>Muted</span>
          <code className={styles.readoutValue}>{String(muted)}</code>
        </div>
        <div className={styles.readoutCard}>
          <span className={styles.readoutLabel}>Ducked buses</span>
          <code className={styles.readoutValue}>
            {duckedEntries.length > 0
              ? duckedEntries.map(([b, amt]) => `${b}:${amt}`).join(', ')
              : 'none'}
          </code>
        </div>
        <div className={styles.readoutCard}>
          <span className={styles.readoutLabel}>--audio-level</span>
          <code className={styles.readoutValue}>{level.toFixed(4)}</code>
        </div>
      </div>

      <div className={styles.sliders}>
        {BUSES.map((bus) => (
          <label key={bus} className={styles.sliderLabel}>
            <span className={styles.sliderHeader}>
              <span>Bus: {bus}</span>
              <code className={styles.readoutValue}>{Math.round(busVolumes[bus] * 100)}%</code>
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={busVolumes[bus]}
              onChange={(e) => setBusVolume(bus, Number.parseFloat(e.target.value))}
            />
          </label>
        ))}
      </div>

      <div className={styles.meters}>
        <div className={styles.meterBlock}>
          <span className={styles.readoutLabel}>Level meter</span>
          <div className={styles.meterTrack}>
            <div
              className={styles.meterFill}
              style={{ transform: `scaleX(${Math.min(1, Math.max(0, level))})` }}
            />
          </div>
        </div>

        <div className={styles.meterBlock}>
          <span className={styles.readoutLabel}>Spectrum ({SPECTRUM_BINS} bins)</span>
          <div className={styles.spectrumGrid}>
            {spectrum.map((val, idx) => (
              <div
                key={idx}
                className={styles.spectrumBar}
                style={{ transform: `scaleY(${Math.max(0.03, val / 255)})` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
