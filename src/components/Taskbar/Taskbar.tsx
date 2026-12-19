import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { TaskbarIcon, type TaskbarIconName } from './TaskbarIcons';
import styles from './Taskbar.module.css';

const MS_PER_MINUTE = 60_000;
const CLOCK_MIN_DELAY_MS = 250;

export type TaskbarWindowItem = {
  id: string;
  title: string;
  icon?: Exclude<TaskbarIconName, 'start'>;
  active?: boolean;
  minimized?: boolean;
};

export type StartMenuItem = {
  id: string;
  label: string;
  icon?: Exclude<TaskbarIconName, 'start'>;
  href?: string;
  separatorBefore?: boolean;
};

export type TaskbarProps = {
  startLabel: string;
  brandBanner: string;
  ariaLabel: string;
  startMenuLabel: string;
  openWindowsLabel: string;
  clockLabel: string;
  windows: TaskbarWindowItem[];
  startMenuItems?: StartMenuItem[];
  onSelectWindow?: (id: string) => void;
  onSelectStartItem?: (id: string) => void;
  traySlot?: ReactNode;
  showClock?: boolean;
  position?: 'fixed' | 'static';
};

function formatClock(date: Date): { short: string; full: string; iso: string } {
  const short = new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);

  const full = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(date);

  return { short, full, iso: date.toISOString() };
}

export function Taskbar({
  startLabel,
  brandBanner,
  ariaLabel,
  startMenuLabel,
  openWindowsLabel,
  clockLabel,
  windows,
  startMenuItems = [],
  onSelectWindow,
  onSelectStartItem,
  traySlot,
  showClock = true,
  position = 'fixed',
}: TaskbarProps) {
  const menuId = useId();
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState(() => formatClock(new Date()));

  const rootRef = useRef<HTMLDivElement>(null);
  const startButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showClock) return;

    let timerId = 0;

    const scheduleNextTick = () => {
      const now = new Date();
      setClock(formatClock(now));
      const msUntilNextMinute =
        MS_PER_MINUTE - (now.getSeconds() * 1000 + now.getMilliseconds());
      timerId = window.setTimeout(
        scheduleNextTick,
        Math.max(CLOCK_MIN_DELAY_MS, msUntilNextMinute),
      );
    };

    const now = new Date();
    const initialDelay =
      MS_PER_MINUTE - (now.getSeconds() * 1000 + now.getMilliseconds());
    timerId = window.setTimeout(
      scheduleNextTick,
      Math.max(CLOCK_MIN_DELAY_MS, initialDelay),
    );

    return () => {
      window.clearTimeout(timerId);
    };
  }, [showClock]);

  useEffect(() => {
    if (!menuOpen) return;

    const firstMenuItem = menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]');
    firstMenuItem?.focus();

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (rootRef.current && target instanceof Node && !rootRef.current.contains(target)) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        startButtonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
    );
    if (items.length === 0) return;

    const currentIndex = items.findIndex((el) => el === document.activeElement);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[(currentIndex + 1) % items.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[(currentIndex - 1 + items.length) % items.length]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  const handleStartItemSelect = (id: string) => {
    setMenuOpen(false);
    onSelectStartItem?.(id);
  };

  const barClassName =
    position === 'static' ? `${styles.taskbar} ${styles.static}` : `${styles.taskbar} ${styles.fixed}`;

  return (
    <div ref={rootRef} className={barClassName} role="region" aria-label={ariaLabel}>
      {menuOpen && (
        <div
          id={menuId}
          ref={menuRef}
          className={styles.startMenu}
          role="menu"
          aria-label={startMenuLabel}
          onKeyDown={handleMenuKeyDown}
        >
          <div className={styles.menuSidebar} aria-hidden="true">
            <span className={styles.menuBannerText}>{brandBanner}</span>
          </div>
          <ul className={styles.menuList} role="none">
            {startMenuItems.map((item) => (
              <li
                key={item.id}
                role="none"
                className={item.separatorBefore ? styles.menuItemWithSeparator : undefined}
              >
                {item.href ? (
                  <a
                    role="menuitem"
                    href={item.href}
                    className={styles.menuItem}
                    onClick={() => handleStartItemSelect(item.id)}
                  >
                    <TaskbarIcon name={item.icon ?? 'folder'} className={styles.icon} />
                    <span className={styles.menuItemLabel}>{item.label}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    className={styles.menuItem}
                    onClick={() => handleStartItemSelect(item.id)}
                  >
                    <TaskbarIcon name={item.icon ?? 'folder'} className={styles.icon} />
                    <span className={styles.menuItemLabel}>{item.label}</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.startArea}>
        <button
          ref={startButtonRef}
          type="button"
          className={menuOpen ? `${styles.startButton} ${styles.pressed}` : styles.startButton}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <TaskbarIcon name="start" className={styles.icon} />
          <span className={styles.startLabel}>{startLabel}</span>
        </button>
      </div>

      <span className={styles.divider} aria-hidden="true" />

      <div className={styles.taskList} role="group" aria-label={openWindowsLabel}>
        {windows.map((win) => (
          <button
            key={win.id}
            type="button"
            className={win.active ? `${styles.taskButton} ${styles.taskActive}` : styles.taskButton}
            aria-current={win.active ? 'true' : undefined}
            title={win.title}
            onClick={() => onSelectWindow?.(win.id)}
          >
            <TaskbarIcon name={win.icon ?? 'folder'} className={styles.icon} />
            <span className={styles.taskTitle}>{win.title}</span>
          </button>
        ))}
      </div>

      {(traySlot || showClock) && (
        <div className={styles.tray}>
          {traySlot}
          {showClock && (
            <time
              className={styles.clock}
              dateTime={clock.iso}
              title={clock.full}
              aria-label={clockLabel}
            >
              {clock.short}
            </time>
          )}
        </div>
      )}
    </div>
  );
}
