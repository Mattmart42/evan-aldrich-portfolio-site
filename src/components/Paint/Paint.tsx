import type { SiteLabels } from '@/content/site';
import { PaintToolIcon } from './PaintToolIcons';
import styles from './Paint.module.css';

const ACTIVE_TOOL_INDEX = 6; // Classic Pencil selected by default

const PALETTE_TOKENS = [
  '--paint-c1',
  '--paint-c2',
  '--paint-c3',
  '--paint-c4',
  '--paint-c5',
  '--paint-c6',
  '--paint-c7',
  '--paint-c8',
  '--paint-c9',
  '--paint-c10',
  '--paint-c11',
  '--paint-c12',
  '--paint-c13',
  '--paint-c14',
  '--paint-c15',
  '--paint-c16',
  '--paint-c17',
  '--paint-c18',
  '--paint-c19',
  '--paint-c20',
  '--paint-c21',
  '--paint-c22',
  '--paint-c23',
  '--paint-c24',
  '--paint-c25',
  '--paint-c26',
  '--paint-c27',
  '--paint-c28',
] as const;

export type PaintProps = {
  labels: SiteLabels['paint'];
};

export function Paint({ labels }: PaintProps) {
  return (
    <div className={styles.paint}>
      {/* Classic Win95 menu bar */}
      <div className={styles.menuBar} role="menubar" aria-label={labels.windowTitle}>
        {labels.menuItems.map((item) => (
          <button key={item} type="button" role="menuitem" className={styles.menuItem}>
            <span className={styles.menuInitial}>{item.slice(0, 1)}</span>
            {item.slice(1)}
          </button>
        ))}
      </div>

      {/* Main workspace: toolbox + pasteboard/canvas + scrollbars */}
      <div className={styles.workspace}>
        <aside className={styles.toolbox} aria-label={labels.toolsLabel}>
          <div className={styles.toolGrid}>
            {labels.toolNames.map((name, index) => {
              const isActive = index === ACTIVE_TOOL_INDEX;
              return (
                <button
                  key={name}
                  type="button"
                  className={isActive ? styles.toolButtonActive : styles.toolButton}
                  aria-label={name}
                  aria-pressed={isActive}
                  title={name}
                >
                  <PaintToolIcon index={index} className={styles.toolIcon} />
                </button>
              );
            })}
          </div>
          <div className={styles.toolOptions} aria-hidden="true" />
        </aside>

        <div className={styles.canvasFrame}>
          <div className={styles.viewportRow}>
            <div className={styles.pasteboard}>
              <div className={styles.canvasSheet} aria-hidden="true">
                <span className={styles.handleRight} />
                <span className={styles.handleBottom} />
                <span className={styles.handleCorner} />
              </div>
            </div>

            <div className={styles.vScrollbar} aria-hidden="true">
              <div className={styles.scrollArrow}>▲</div>
              <div className={styles.scrollTrackV}>
                <div className={styles.scrollThumbV} />
              </div>
              <div className={styles.scrollArrow}>▼</div>
            </div>
          </div>

          <div className={styles.hScrollbarRow} aria-hidden="true">
            <div className={styles.hScrollbar}>
              <div className={styles.scrollArrow}>◀</div>
              <div className={styles.scrollTrackH}>
                <div className={styles.scrollThumbH} />
              </div>
              <div className={styles.scrollArrow}>▶</div>
            </div>
            <div className={styles.scrollCorner} />
          </div>
        </div>
      </div>

      {/* Bottom 28-color palette bar */}
      <div className={styles.paletteBar} aria-label={labels.paletteLabel}>
        <div className={styles.activeColorsWell} aria-hidden="true">
          <div className={styles.bgChip} />
          <div className={styles.fgChip} />
        </div>
        <div className={styles.swatchGrid}>
          {PALETTE_TOKENS.map((token) => (
            <button
              key={token}
              type="button"
              className={styles.swatch}
              style={{ backgroundColor: `var(${token})` }}
              aria-label={token}
            />
          ))}
        </div>
      </div>

      {/* 3-pane classic Win95 status bar */}
      <div className={styles.statusBar}>
        <span className={styles.statusPaneMain}>{labels.statusHelp}</span>
        <span className={styles.statusPaneSide} aria-hidden="true" />
        <span className={styles.statusPaneSide} aria-hidden="true" />
      </div>
    </div>
  );
}
