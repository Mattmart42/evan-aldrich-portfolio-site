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
const DEFAULT_MIN_WIDTH = 260;
const DEFAULT_MIN_HEIGHT = 180;

export type WindowRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

const RESIZE_HANDLES: { dir: ResizeDirection; className: string }[] = [
  { dir: 'n', className: styles.resizeN },
  { dir: 's', className: styles.resizeS },
  { dir: 'e', className: styles.resizeE },
  { dir: 'w', className: styles.resizeW },
  { dir: 'ne', className: styles.resizeNE },
  { dir: 'nw', className: styles.resizeNW },
  { dir: 'se', className: styles.resizeSE },
  { dir: 'sw', className: styles.resizeSW },
];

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
  size?: { width: number; height: number };
  minSize?: { width: number; height: number };
  zIndex?: number;
  statusText?: string;
  flushBody?: boolean;
  labels: WindowLabels;
  boundsRef?: RefObject<HTMLElement | null>;
  mode?: 'floating' | 'static';
  onFocus?: () => void;
  onMove?: (pos: { x: number; y: number }) => void;
  onResize?: (rect: WindowRect) => void;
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

type ResizeOrigin = {
  pointerId: number;
  dir: ResizeDirection;
  startClientX: number;
  startClientY: number;
  startX: number;
  startY: number;
  startWidth: number;
  startHeight: number;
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
  size,
  minSize,
  zIndex,
  statusText,
  flushBody = false,
  labels,
  boundsRef,
  mode = 'floating',
  onFocus,
  onMove,
  onResize,
  onMinimize,
  onToggleMaximize,
  onClose,
  children,
}: WindowProps) {
  const titleId = useId();
  const windowRef = useRef<HTMLElement>(null);
  const dragRef = useRef<DragOrigin | null>(null);
  const resizeRef = useRef<ResizeOrigin | null>(null);

  const isDraggable = mode === 'floating' && !maximized && Boolean(onMove);
  const isResizable = mode === 'floating' && !maximized && Boolean(onResize);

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

  const handleResizePointerDown = (
    dir: ResizeDirection,
    event: PointerEvent<Element>,
  ) => {
    if (!isResizable || event.button !== 0) return;
    event.stopPropagation();
    onFocus?.();

    const winRect = windowRef.current?.getBoundingClientRect();
    resizeRef.current = {
      pointerId: event.pointerId,
      dir,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startX: position.x,
      startY: position.y,
      startWidth: size?.width ?? winRect?.width ?? DEFAULT_MIN_WIDTH,
      startHeight: size?.height ?? winRect?.height ?? DEFAULT_MIN_HEIGHT,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleResizePointerMove = (event: PointerEvent<Element>) => {
    const resize = resizeRef.current;
    if (!resize || resize.pointerId !== event.pointerId || !onResize) return;
    event.stopPropagation();

    const dx = event.clientX - resize.startClientX;
    const dy = event.clientY - resize.startClientY;
    const minW = minSize?.width ?? DEFAULT_MIN_WIDTH;
    const minH = minSize?.height ?? DEFAULT_MIN_HEIGHT;

    const boundsRect = boundsRef?.current?.getBoundingClientRect();
    const maxBoundsW = boundsRect ? boundsRect.width : Number.POSITIVE_INFINITY;
    const maxBoundsH = boundsRect ? boundsRect.height : Number.POSITIVE_INFINITY;

    let nextX = resize.startX;
    let nextY = resize.startY;
    let nextWidth = resize.startWidth;
    let nextHeight = resize.startHeight;

    if (resize.dir.includes('e')) {
      const maxWidth = Math.max(minW, maxBoundsW - resize.startX);
      nextWidth = clamp(resize.startWidth + dx, minW, maxWidth);
    }
    if (resize.dir.includes('s')) {
      const maxHeight = Math.max(minH, maxBoundsH - resize.startY);
      nextHeight = clamp(resize.startHeight + dy, minH, maxHeight);
    }
    if (resize.dir.includes('w')) {
      const rightEdge = resize.startX + resize.startWidth;
      const maxLeft = Math.max(0, rightEdge - minW);
      nextX = clamp(resize.startX + dx, 0, maxLeft);
      nextWidth = Math.max(minW, rightEdge - nextX);
    }
    if (resize.dir.includes('n')) {
      const bottomEdge = resize.startY + resize.startHeight;
      const maxTop = Math.max(0, bottomEdge - minH);
      nextY = clamp(resize.startY + dy, 0, maxTop);
      nextHeight = Math.max(minH, bottomEdge - nextY);
    }

    onResize({
      x: Math.round(nextX),
      y: Math.round(nextY),
      width: Math.round(nextWidth),
      height: Math.round(nextHeight),
    });
  };

  const handleResizePointerEnd = (event: PointerEvent<Element>) => {
    const resize = resizeRef.current;
    if (!resize || resize.pointerId !== event.pointerId) return;
    resizeRef.current = null;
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
          width: !maximized && size ? `${size.width}px` : undefined,
          height: !maximized && size ? `${size.height}px` : undefined,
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
      {isResizable &&
        RESIZE_HANDLES.map(({ dir, className }) => (
          <div
            key={dir}
            data-resize={dir}
            aria-hidden="true"
            className={className}
            onPointerDown={(event) => handleResizePointerDown(dir, event)}
            onPointerMove={handleResizePointerMove}
            onPointerUp={handleResizePointerEnd}
            onPointerCancel={handleResizePointerEnd}
          />
        ))}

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

      <div className={flushBody ? styles.bodyFlush : styles.body}>{children}</div>

      {statusText && (
        <div className={styles.statusBar}>
          <span className={styles.statusText}>{statusText}</span>
          {isResizable && (
            <svg
              className={styles.resizeGrip}
              viewBox="0 0 12 12"
              shapeRendering="crispEdges"
              aria-hidden="true"
              onPointerDown={(event) => handleResizePointerDown('se', event)}
              onPointerMove={handleResizePointerMove}
              onPointerUp={handleResizePointerEnd}
              onPointerCancel={handleResizePointerEnd}
            >
              <line x1="11" y1="2" x2="2" y2="11" stroke="var(--win-highlight)" strokeWidth="1" />
              <line x1="11" y1="3" x2="3" y2="11" stroke="var(--win-shadow)" strokeWidth="1" />
              <line x1="11" y1="6" x2="6" y2="11" stroke="var(--win-highlight)" strokeWidth="1" />
              <line x1="11" y1="7" x2="7" y2="11" stroke="var(--win-shadow)" strokeWidth="1" />
              <line x1="11" y1="10" x2="10" y2="11" stroke="var(--win-highlight)" strokeWidth="1" />
            </svg>
          )}
        </div>
      )}
    </section>
  );
}
