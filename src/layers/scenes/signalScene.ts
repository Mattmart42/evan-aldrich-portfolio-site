import { audioEngine } from '@/audio/engine';
import type { StageFrame, StageInitContext, StageScene } from '../types';

const LEVEL_BAR_HEIGHT = 4;
const WAVEFORM_AMPLITUDE_RATIO = 0.14;
const SPECTRUM_HEIGHT_RATIO = 0.18;

/**
 * Playground-only Canvas2D demo scene ("signal"):
 * draws a waveform, spectrum bars, audio level bar, and scroll progress indicator.
 */
export function createSignalScene(): StageScene {
  let ctx2d: CanvasRenderingContext2D | null = null;
  let width = 0;
  let height = 0;
  let dpr = 1;

  const readColors = () => {
    const styles = getComputedStyle(document.documentElement);
    return {
      accent: styles.getPropertyValue('--color-accent').trim() || '#d4d4dc',
      border: styles.getPropertyValue('--color-border').trim() || '#323238',
      muted: styles.getPropertyValue('--color-text-muted').trim() || '#a6a6ad',
    };
  };

  return {
    id: 'signal',
    init(initCtx: StageInitContext) {
      ctx2d = initCtx.canvas.getContext('2d');
      width = initCtx.width;
      height = initCtx.height;
      dpr = initCtx.dpr;
    },
    resize(nextW: number, nextH: number, nextDpr: number) {
      width = nextW;
      height = nextH;
      dpr = nextDpr;
    },
    update(frame: StageFrame) {
      if (!ctx2d || width <= 0 || height <= 0) return;

      const { accent, border, muted } = readColors();

      ctx2d.save();
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2d.clearRect(0, 0, width, height);

      // 1. Scroll progress bar along the top edge
      ctx2d.fillStyle = border;
      ctx2d.fillRect(0, 0, width, LEVEL_BAR_HEIGHT);
      ctx2d.fillStyle = accent;
      ctx2d.fillRect(0, 0, width * frame.scrollProgress, LEVEL_BAR_HEIGHT);

      // 2. Audio level bar along the bottom edge
      ctx2d.fillStyle = border;
      ctx2d.fillRect(0, height - LEVEL_BAR_HEIGHT, width, LEVEL_BAR_HEIGHT);
      ctx2d.fillStyle = accent;
      ctx2d.fillRect(0, height - LEVEL_BAR_HEIGHT, width * frame.audioLevel, LEVEL_BAR_HEIGHT);

      // 3. Spectrum bars near the bottom
      const bins = frame.spectrum.length;
      if (bins > 0) {
        const barWidth = width / bins;
        const maxBarHeight = height * SPECTRUM_HEIGHT_RATIO;
        ctx2d.fillStyle = border;
        for (let i = 0; i < bins; i++) {
          const magnitude = frame.spectrum[i] / 255;
          const barHeight = Math.max(2, magnitude * maxBarHeight);
          ctx2d.fillRect(
            i * barWidth,
            height - LEVEL_BAR_HEIGHT - barHeight,
            Math.max(1, barWidth - 2),
            barHeight,
          );
        }
      }

      // 4. Live waveform across the vertical center
      const waveform = audioEngine.getWaveform();
      const midY = height * 0.5;
      const amp = height * WAVEFORM_AMPLITUDE_RATIO;

      ctx2d.strokeStyle = muted;
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();

      if (waveform.length > 1) {
        const step = width / (waveform.length - 1);
        for (let i = 0; i < waveform.length; i++) {
          const x = i * step;
          const y = midY + waveform[i] * amp;
          if (i === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
      } else {
        ctx2d.moveTo(0, midY);
        ctx2d.lineTo(width, midY);
      }
      ctx2d.stroke();

      ctx2d.restore();
    },
    dispose() {
      if (ctx2d && width > 0 && height > 0) {
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx2d.clearRect(0, 0, width, height);
      }
      ctx2d = null;
    },
  };
}
