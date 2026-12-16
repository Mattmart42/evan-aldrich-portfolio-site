import { useEffect, useRef, useState } from 'react';
import { useReveal, useScrollProgress } from '@/motion';
import styles from './MotionLab.module.css';

export function MotionLab() {
  const [revealKey, setRevealKey] = useState(0);
  const [progressValue, setProgressValue] = useState(0);
  const [pointerCoords, setPointerCoords] = useState({ x: '0.5000', y: '0.5000' });

  const revealRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useReveal(revealRef);
  useScrollProgress(progressRef, {
    onChange: setProgressValue,
  });

  useEffect(() => {
    let rafId = 0;
    const updatePointerReadout = () => {
      rafId = 0;
      const computed = document.documentElement.style;
      const x = computed.getPropertyValue('--pointer-x') || '0.5000';
      const y = computed.getPropertyValue('--pointer-y') || '0.5000';
      setPointerCoords((prev) => (prev.x === x && prev.y === y ? prev : { x, y }));
    };

    const handlePointerMove = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePointerReadout);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Reveal (useReveal)</h3>
          <button
            type="button"
            className={styles.button}
            onClick={() => setRevealKey((k) => k + 1)}
          >
            Replay
          </button>
        </div>
        <div key={revealKey} ref={revealRef} className={styles.revealBox}>
          <span>Scroll-triggered reveal target (instant under reduced motion)</span>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Scroll Progress (--progress)</h3>
          <code className={styles.readout}>--progress: {progressValue.toFixed(4)}</code>
        </div>
        <div ref={progressRef} className={styles.progressTrack} data-testid="scroll-progress-box">
          <div className={styles.progressBar} />
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Pointer Vars (--pointer-x / --pointer-y)</h3>
          <code className={styles.readout}>
            {pointerCoords.x}, {pointerCoords.y}
          </code>
        </div>
        <div className={styles.pointerBox}>
          <div className={styles.pointerDot} />
        </div>
      </div>
    </div>
  );
}
