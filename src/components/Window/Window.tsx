import {
  useId,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import type { DesktopIconKind } from '@/content/site';
import { DesktopIconArt } from '@/components/DesktopIcons';
import styles from './Window.module.css';

const DRAG_VISIBLE_MARGIN = 64;
const TITLEBAR_VISIBLE_HEIGHT = 28;

export type WindowLabels = {
  minimizeLabel: string;
  maximizeLabel: string;
  restoreLabel: string;
  closeLabel: string;
};

export type WindowProps = {
  id: string;
  title: string;
  icon?: DesktopIconKind;
  active?: boolean;
  maximized?: boolean;
  position?: { x: number; y: number };
  zIndex?: number;
  statusText?: string;
  labels: WindowLabels;
  boundsRef?: RefObject<HTMLElement | null>;
  mode?: 'floating' | 'static';
  onFocus?: () => void;
  onMove?: (pos: { x: number; y: number }) => void;
  onMinimize?: () => void;
  onToggleMaximize?: () => void;
  onClose?: () => void;
  children: ReactNode;
};

type DragOrigin = {
  pointerId: number;
  startClientX: number;
  startClientY: number;
  startX: number;
  startY: number;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function Window({
  id,
  title,
  icon,
  active = true,
  maximized = false,
  position = { x: 0, y: 0 },
  zIndex,
  statusText,
  labels,
  boundsRef,
  mode = 'floating',
  onFocus,
  onMove,
  onMinimize,
  onToggleMaximize,
  onClose,
  children,
}: WindowProps) {
  const titleId = useId();
  const windowRef = useRef<HTMLElement>(null);
  const dragRef = useRef<DragOrigin | null>(null);

  const isDraggable = mode === 'floating' && !maximized && Boolean(onMove);

  const handleContainerClick = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();
  };

  const handleContainerPointerDown = () => {
    onFocus?.();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape' && onClose) {
      event.stopPropagation();
      onClose();
    }
  };

  const handleTitlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    onFocus?.();
    if (!isDraggable || event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest('button')) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startX: position.x,
      startY: position.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleTitlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !onMove) return;

    let nextX = drag.startX + (event.clientX - drag.startClientX);
    let nextY = drag.startY + (event.clientY - drag.startClientY);

    const boundsEl = boundsRef?.current;
    const winEl = windowRef.current;
    if (boundsEl && winEl) {
      const boundsRect = boundsEl.getBoundingClientRect();
      const winRect = winEl.getBoundingClientRect();
      const minX = -Math.max(0, winRect.width - DRAG_VISIBLE_MARGIN);
      const maxX = Math.max(0, boundsRect.width - DRAG_VISIBLE_MARGIN);
      const maxY = Math.max(0, boundsRect.height - TITLEBAR_VISIBLE_HEIGHT);
      nextX = clamp(nextX, minX, maxX);
      nextY = clamp(nextY, 0, maxY);
    }

    onMove({ x: Math.round(nextX), y: Math.round(nextY) });
  };

  const handleTitlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleTitleDoubleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest('button')) return;
    onToggleMaximize?.();
  };

  const rootClassName = [
    styles.window,
    mode === 'static' ? styles.static : styles.floating,
    maximized && mode === 'floating' ? styles.maximized : '',
  ]
    .filter(Boolean)
    .join(' ');

  const inlineStyle =
    mode === 'floating'
      ? {
          zIndex,
          transform: maximized ? undefined : `translate3d(${position.x}px, ${position.y}px, 0)`,
        }
      : undefined;

  return (
    <section
      ref={windowRef}
      id={`window-${id}`}
      role="dialog"
      aria-labelledby={titleId}
      className={rootClassName}
      style={inlineStyle}
      onClick={handleContainerClick}
      onPointerDown={handleContainerPointerDown}
      onKeyDown={handleKeyDown}
    >
      <div
        className={active ? styles.titlebarActive : styles.titlebarInactive}
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={handleTitlePointerEnd}
        onPointerCancel={handleTitlePointerEnd}
        onDoubleClick={handleTitleDoubleClick}
      >
        <div className={styles.titleGroup}>
          {icon && <DesktopIconArt name={icon} className={styles.titleIcon} />}
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
        </div>

        <div className={styles.controls}>
          {onMinimize && (
            <button
              type="button"
              className={styles.ctrlButton}
              aria-label={labels.minimizeLabel}
              title={labels.minimizeLabel}
              onClick={onMinimize}
            >
              <svg
                className={styles.ctrlIcon}
                viewBox="0 0 10 10"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <rect x="2" y="7" width="6" height="2" fill="currentColor" />
              </svg>
            </button>
          )}
          {onToggleMaximize && (
            <button
              type="button"
              className={styles.ctrlButton}
              aria-label={maximized ? labels.restoreLabel : labels.maximizeLabel}
              title={maximized ? labels.restoreLabel : labels.maximizeLabel}
              onClick={onToggleMaximize}
            >
              {maximized ? (
                <svg
                  className={styles.ctrlIcon}
                  viewBox="0 0 10 10"
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                >
                  <rect x="3" y="1" width="6" height="2" fill="currentColor" />
                  <rect x="8" y="1" width="1" height="5" fill="currentColor" />
                  <rect x="1" y="3" width="6" height="2" fill="currentColor" />
                  <rect x="1" y="3" width="1" height="6" fill="currentColor" />
                  <rect x="6" y="3" width="1" height="6" fill="currentColor" />
                  <rect x="1" y="8" width="6" height="1" fill="currentColor" />
                </svg>
              ) : (
                <svg
                  className={styles.ctrlIcon}
                  viewBox="0 0 10 10"
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                >
                  <rect x="1" y="1" width="8" height="2" fill="currentColor" />
                  <rect x="1" y="1" width="1" height="8" fill="currentColor" />
                  <rect x="8" y="1" width="1" height="8" fill="currentColor" />
                  <rect x="1" y="8" width="8" height="1" fill="currentColor" />
                </svg>
              )}
            </button>
          )}
          {onClose && (
            <button
              type="button"
              className={styles.ctrlButton}
              aria-label={labels.closeLabel}
              title={labels.closeLabel}
              onClick={onClose}
            >
              <svg
                className={styles.ctrlIcon}
                viewBox="0 0 10 10"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <line x1="2" y1="2" x2="8" y2="8" stroke="currentColor" strokeWidth="1.75" />
                <line x1="8" y1="2" x2="2" y2="8" stroke="currentColor" strokeWidth="1.75" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className={styles.body}>{children}</div>

      {statusText && (
        <div className={styles.statusBar}>
          <span className={styles.statusText}>{statusText}</span>
        </div>
      )}
    </section>
  );
}
