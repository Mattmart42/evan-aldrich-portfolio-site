import { useEffect, useSyncExternalStore } from 'react';
import { getActiveScene, registerScene, subscribeScene, unregisterScene } from '@/layers';
import { createSignalScene } from '@/layers/scenes/signalScene';
import styles from './StageLab.module.css';

export function StageLab() {
  const activeScene = useSyncExternalStore(subscribeScene, getActiveScene, getActiveScene);
  const isSignalActive = activeScene?.id === 'signal';

  useEffect(() => {
    return () => {
      unregisterScene();
    };
  }, []);

  const handleToggle = () => {
    if (isSignalActive) {
      unregisterScene(activeScene);
    } else {
      registerScene(createSignalScene());
    }
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.controls}>
        <button
          type="button"
          className={isSignalActive ? styles.buttonActive : styles.button}
          aria-pressed={isSignalActive}
          onClick={handleToggle}
        >
          {isSignalActive ? 'Stop "signal" demo scene' : 'Start "signal" demo scene'}
        </button>
        <code className={styles.status}>
          StageLayer: {activeScene ? `active (${activeScene.id})` : 'idle (no scene)'}
        </code>
      </div>
      <p className={styles.note}>
        Draws a Canvas2D waveform, spectrum, audio level, and scroll progress behind the page.
        Pauses when the tab is hidden and renders a single static frame under reduced motion.
      </p>
    </div>
  );
}
