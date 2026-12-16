import { useAudio } from './hooks';
import styles from './MuteToggle.module.css';

export type MuteToggleProps = {
  muteLabel: string;
  unmuteLabel: string;
  soundOnText: string;
  soundOffText: string;
};

export function MuteToggle({
  muteLabel,
  unmuteLabel,
  soundOnText,
  soundOffText,
}: MuteToggleProps) {
  const { lifecycle, muted, unlock, toggleMute } = useAudio();

  const handleClick = async () => {
    if (lifecycle === 'locked') {
      await unlock();
    }
    toggleMute();
  };

  return (
    <button
      type="button"
      className={styles.button}
      aria-pressed={muted}
      aria-label={muted ? unmuteLabel : muteLabel}
      onClick={() => void handleClick()}
    >
      {muted ? soundOffText : soundOnText}
    </button>
  );
}
