import type { SiteLabels } from '@/content/site';
import styles from './MediaPlayer.module.css';

export type MediaPlayerProps = {
  labels: SiteLabels['mediaPlayer'];
};

export function MediaPlayer({ labels }: MediaPlayerProps) {
  return (
    <div className={styles.player}>
      {/* Classic menu bar */}
      <div className={styles.menuBar} role="menubar" aria-label={labels.windowTitle}>
        {labels.menuItems.map((item) => (
          <button key={item} type="button" role="menuitem" className={styles.menuItem}>
            <span className={styles.menuInitial}>{item.slice(0, 1)}</span>
            {item.slice(1)}
          </button>
        ))}
      </div>

      {/* Upper brushed metallic trim bar */}
      <div className={styles.trimBar} aria-hidden="true">
        <div className={styles.trimLeft} />
        <div className={styles.trimRight}>
          <span className={styles.trimIcon}>
            <svg className={styles.glyphSm} viewBox="0 0 12 12" fill="none">
              <rect x="2" y="2" width="8" height="6" stroke="currentColor" strokeWidth="1" />
              <line x1="4" y1="5" x2="8" y2="5" stroke="currentColor" strokeWidth="1" />
            </svg>
          </span>
          <span className={styles.trimIcon}>
            <svg className={styles.glyphSm} viewBox="0 0 12 12" fill="none">
              <rect x="3" y="3" width="6" height="6" stroke="currentColor" strokeWidth="1" />
            </svg>
          </span>
          <span className={styles.trimIcon}>
            <svg className={styles.glyphSm} viewBox="0 0 12 12" fill="none">
              <rect x="2" y="2" width="8" height="8" stroke="currentColor" strokeWidth="1" />
              <polyline points="5,5 9,5 9,9" stroke="currentColor" strokeWidth="1" />
              <line x1="5" y1="9" x2="9" y2="5" stroke="currentColor" strokeWidth="1" />
            </svg>
          </span>
        </div>
      </div>

      {/* Pitch-black video viewport */}
      <div className={styles.screen} />

      {/* Bottom status strip */}
      <div className={styles.statusStrip}>
        <span className={styles.statusText}>{labels.statusReady}</span>
      </div>

      {/* Metallic blue transport deck */}
      <div className={styles.deck} role="group" aria-label={labels.controlsLabel}>
        <div className={styles.seekRow} aria-label={labels.seekLabel} role="presentation">
          <svg className={styles.seekArrow} viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <polygon points="6,3 2,6 6,9" />
            <polygon points="10,3 6,6 10,9" />
          </svg>
          <div className={styles.seekTrack}>
            <div className={styles.seekThumb} />
          </div>
          <svg className={styles.seekArrow} viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <polygon points="2,3 6,6 2,9" />
            <polygon points="6,3 10,6 6,9" />
          </svg>
        </div>

        <div className={styles.transportRow}>
          <div className={styles.transportGroup}>
            <button type="button" className={styles.playButton} aria-label={labels.playLabel}>
              <svg className={styles.glyphMd} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <polygon points="5,3 13,8 5,13" />
              </svg>
            </button>
            <button type="button" className={styles.stopButton} aria-label={labels.stopLabel}>
              <svg className={styles.glyphSm} viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <rect x="3" y="3" width="6" height="6" />
              </svg>
            </button>
          </div>

          <div className={styles.transportGroup}>
            <button type="button" className={styles.pillButton} aria-label={labels.previousLabel}>
              <svg className={styles.glyphSm} viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <rect x="2" y="3" width="1.5" height="6" />
                <polygon points="10,3 4,6 10,9" />
              </svg>
            </button>
            <button type="button" className={styles.pillButton} aria-label={labels.nextLabel}>
              <svg className={styles.glyphSm} viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <polygon points="2,3 8,6 2,9" />
                <rect x="8.5" y="3" width="1.5" height="6" />
              </svg>
            </button>
          </div>

          <div className={styles.volumeGroup} aria-label={labels.volumeLabel}>
            <button type="button" className={styles.pillButton} aria-label={labels.muteLabel}>
              <svg className={styles.glyphSm} viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <polygon points="2,4.5 4.5,4.5 7.5,2 7.5,10 4.5,7.5 2,7.5" />
                <path d="M9,4 Q10.5,6 9,8" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
            <div className={styles.volumeTrack} aria-hidden="true">
              <div className={styles.volumeWedge} />
              <div className={styles.volumeThumb} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
