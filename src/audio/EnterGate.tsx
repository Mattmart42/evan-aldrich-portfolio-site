import { useEffect, useId, useRef } from 'react';
import { audioEngine } from './engine';
import styles from './EnterGate.module.css';

export type EnterGateProps = {
  open: boolean;
  title: string;
  description: string;
  enterWithSoundLabel: string;
  enterSilentlyLabel: string;
  onDismiss: (choice: 'sound' | 'silent') => void;
};

export function EnterGate({
  open,
  title,
  description,
  enterWithSoundLabel,
  enterSilentlyLabel,
  onDismiss,
}: EnterGateProps) {
  const titleId = useId();
  const descId = useId();
  const soundBtnRef = useRef<HTMLButtonElement>(null);
  const silentBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    soundBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        audioEngine.mute();
        onDismiss('silent');
        return;
      }

      if (event.key === 'Tab') {
        const first = soundBtnRef.current;
        const last = silentBtnRef.current;
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [open, onDismiss]);

  if (!open) return null;

  const handleEnterWithSound = async () => {
    await audioEngine.unlock();
    audioEngine.unmute();
    onDismiss('sound');
  };

  const handleEnterSilently = () => {
    audioEngine.mute();
    onDismiss('silent');
  };

  return (
    <div className={styles.backdrop}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className={styles.dialog}
      >
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        <p id={descId} className={styles.description}>
          {description}
        </p>
        <div className={styles.actions}>
          <button
            ref={soundBtnRef}
            type="button"
            className={styles.primaryButton}
            onClick={() => void handleEnterWithSound()}
          >
            {enterWithSoundLabel}
          </button>
          <button
            ref={silentBtnRef}
            type="button"
            className={styles.secondaryButton}
            onClick={handleEnterSilently}
          >
            {enterSilentlyLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
