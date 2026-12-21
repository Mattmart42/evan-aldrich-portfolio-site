import { lazy, Suspense, useRef, useState } from 'react';
import {
  desktopShortcuts,
  siteContent,
  siteLabels,
  type DesktopIconKind,
} from '@/content/site';
import { experienceConfig } from '@/experience/config';
import { AudioProvider } from '@/audio/AudioProvider';
import { audioManifest } from '@/audio/manifest';
import { MotionProvider } from '@/motion/MotionProvider';
import { DesktopIconArt, DesktopIcons } from '@/components/DesktopIcons';
import { MediaPlayer } from '@/components/MediaPlayer';
import { Paint } from '@/components/Paint';
import { Window, type WindowRect } from '@/components/Window';
import {
  Taskbar,
  type StartMenuItem,
  type TaskbarIconName,
  type TaskbarWindowItem,
} from '@/components/Taskbar';
import styles from './App.module.css';

const WINDOW_INITIAL_X = 8;
const WINDOW_INITIAL_Y = 16;
const WINDOW_DESKTOP_INITIAL_X = 132;
const WINDOW_DESKTOP_INITIAL_Y = 36;
const WINDOW_DEFAULT_WIDTH = 416;
const WINDOW_DEFAULT_HEIGHT = 260;
const WMP_DEFAULT_WIDTH = 400;
const WMP_DEFAULT_HEIGHT = 380;
const PAINT_DEFAULT_WIDTH = 540;
const PAINT_DEFAULT_HEIGHT = 440;
const WINDOW_MIN_WIDTH = 260;
const WINDOW_MIN_HEIGHT = 180;
const WINDOW_EDGE_GUTTER = 16;
const WINDOW_CASCADE_STEP = 28;
const WINDOW_CASCADE_SLOTS = 6;
const MOBILE_BREAKPOINT_PX = 640;
const WINDOW_BASE_Z = 20;

const ICON_TO_TASKBAR_MAP: Record<DesktopIconKind, Exclude<TaskbarIconName, 'start'>> = {
  computer: 'computer',
  disc: 'media',
  folder: 'folder',
  notepad: 'document',
  trophy: 'trophy',
  paint: 'folder',
  mail: 'mail',
  recycle: 'recycle',
};

type OpenWindowState = {
  id: string;
  title: string;
  icon: DesktopIconKind;
  minimized: boolean;
  maximized: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
};

const LazyStageLayer = lazy(() =>
  import('@/layers/StageLayer').then((mod) => ({ default: mod.StageLayer })),
);
const LazyEnterGate = lazy(() =>
  import('@/audio/EnterGate').then((mod) => ({ default: mod.EnterGate })),
);
const LazyMuteToggle = lazy(() =>
  import('@/audio/MuteToggle').then((mod) => ({ default: mod.MuteToggle })),
);

export function App() {
  const desktopRef = useRef<HTMLElement>(null);
  const nextZRef = useRef(WINDOW_BASE_Z);

  const [gateDismissed, setGateDismissed] = useState(false);
  const [selectedIconId, setSelectedIconId] = useState<string | null>(null);
  const [openWindows, setOpenWindows] = useState<OpenWindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);

  const isGateOpen = experienceConfig.enterGate && !gateDismissed;
  const hasAudioUi =
    experienceConfig.enterGate ||
    experienceConfig.muteToggle ||
    experienceConfig.audioReactiveVars ||
    audioManifest.length > 0;

  const getNextZ = () => {
    nextZRef.current += 1;
    return nextZRef.current;
  };

  const handleFocusWindow = (id: string) => {
    const zIndex = getNextZ();
    setActiveWindowId(id);
    setOpenWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, minimized: false, zIndex } : win)),
    );
  };

  const handleOpenShortcut = (id: string) => {
    const shortcut = desktopShortcuts.find((item) => item.id === id);
    if (!shortcut) return;

    const zIndex = getNextZ();
    setActiveWindowId(id);

    setOpenWindows((prev) => {
      const existing = prev.find((win) => win.id === id);
      if (existing) {
        return prev.map((win) =>
          win.id === id ? { ...win, minimized: false, zIndex } : win,
        );
      }

      const desktopWidth = desktopRef.current?.clientWidth ?? window.innerWidth;
      const desktopHeight = desktopRef.current?.clientHeight ?? window.innerHeight;
      const isNarrow = desktopWidth < MOBILE_BREAKPOINT_PX;
      const slot = prev.length % WINDOW_CASCADE_SLOTS;

      const baseX = isNarrow ? WINDOW_INITIAL_X : WINDOW_DESKTOP_INITIAL_X;
      const baseY = isNarrow ? WINDOW_INITIAL_Y : WINDOW_DESKTOP_INITIAL_Y;
      const step = isNarrow ? WINDOW_CASCADE_STEP / 2 : WINDOW_CASCADE_STEP;

      const isMediaPlayer = shortcut.id === 'reel';
      const isPaint = shortcut.id === 'paint';
      const preferredWidth = isPaint
        ? PAINT_DEFAULT_WIDTH
        : isMediaPlayer
          ? WMP_DEFAULT_WIDTH
          : WINDOW_DEFAULT_WIDTH;
      const preferredHeight = isPaint
        ? PAINT_DEFAULT_HEIGHT
        : isMediaPlayer
          ? WMP_DEFAULT_HEIGHT
          : WINDOW_DEFAULT_HEIGHT;
      const title = isPaint
        ? siteLabels.paint.windowTitle
        : isMediaPlayer
          ? siteLabels.mediaPlayer.windowTitle
          : shortcut.label;

      const width = Math.min(
        preferredWidth,
        Math.max(WINDOW_MIN_WIDTH, desktopWidth - WINDOW_EDGE_GUTTER),
      );
      const height = Math.min(
        preferredHeight,
        Math.max(WINDOW_MIN_HEIGHT, desktopHeight - WINDOW_EDGE_GUTTER * 2),
      );
      const maxX = Math.max(0, desktopWidth - width);
      const maxY = Math.max(0, desktopHeight - height);
      const x = Math.min(baseX + slot * step, maxX);
      const y = Math.min(baseY + slot * step, maxY);

      return [
        ...prev,
        {
          id: shortcut.id,
          title,
          icon: shortcut.icon,
          minimized: false,
          maximized: false,
          x: Math.round(x),
          y: Math.round(y),
          width: Math.round(width),
          height: Math.round(height),
          zIndex,
        },
      ];
    });
  };

  const handleMoveWindow = (id: string, pos: { x: number; y: number }) => {
    setOpenWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, x: pos.x, y: pos.y } : win)),
    );
  };

  const handleResizeWindow = (id: string, rect: WindowRect) => {
    setOpenWindows((prev) =>
      prev.map((win) =>
        win.id === id
          ? { ...win, x: rect.x, y: rect.y, width: rect.width, height: rect.height }
          : win,
      ),
    );
  };

  const handleMinimizeWindow = (id: string) => {
    setOpenWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, minimized: true } : win)),
    );
    setActiveWindowId((prevActive) => (prevActive === id ? null : prevActive));
  };

  const handleToggleMaximizeWindow = (id: string) => {
    const zIndex = getNextZ();
    setActiveWindowId(id);
    setOpenWindows((prev) =>
      prev.map((win) =>
        win.id === id ? { ...win, maximized: !win.maximized, minimized: false, zIndex } : win,
      ),
    );
  };

  const handleCloseWindow = (id: string) => {
    setOpenWindows((prev) => prev.filter((win) => win.id !== id));
    setActiveWindowId((prevActive) => (prevActive === id ? null : prevActive));
  };

  const handleTaskbarWindowClick = (id: string) => {
    const target = openWindows.find((win) => win.id === id);
    if (!target) return;

    if (!target.minimized && activeWindowId === id) {
      handleMinimizeWindow(id);
    } else {
      handleFocusWindow(id);
    }
  };

  const taskbarWindows: TaskbarWindowItem[] = openWindows.map((win) => ({
    id: win.id,
    title: win.title,
    icon: ICON_TO_TASKBAR_MAP[win.icon],
    active: !win.minimized && win.id === activeWindowId,
    minimized: win.minimized,
  }));

  const startMenuItems: StartMenuItem[] = desktopShortcuts.map((shortcut, index) => ({
    id: shortcut.id,
    label: shortcut.label,
    icon: ICON_TO_TASKBAR_MAP[shortcut.icon],
    separatorBefore: index === desktopShortcuts.length - 1 && desktopShortcuts.length > 1,
  }));

  return (
    <AudioProvider
      enableGestureUnlock={!experienceConfig.enterGate && hasAudioUi}
      audioReactiveVars={experienceConfig.audioReactiveVars}
      enableDeclarativeSounds={hasAudioUi}
    >
      <MotionProvider
        smoothScroll={experienceConfig.smoothScroll}
        pointerVars={experienceConfig.pointerVars}
      >
        {experienceConfig.stageLayer && (
          <Suspense fallback={null}>
            <LazyStageLayer />
          </Suspense>
        )}

        <div className={styles.page} inert={isGateOpen ? true : undefined}>
          <a className="skip-link" href="#main">
            {siteLabels.skipToContent}
          </a>

          <main
            ref={desktopRef}
            id="main"
            className={styles.desktop}
            tabIndex={-1}
            onClick={() => setSelectedIconId(null)}
          >
            <h1 className="sr-only">{siteContent.person.name}</h1>

            <DesktopIcons
              items={desktopShortcuts}
              ariaLabel={siteLabels.desktop.iconsLabel}
              selectedId={selectedIconId}
              onSelect={setSelectedIconId}
              onOpen={handleOpenShortcut}
            />

            {openWindows
              .filter((win) => !win.minimized)
              .map((win) => {
                const isMediaPlayer = win.id === 'reel';
                const isPaint = win.id === 'paint';
                const isFlushApp = isMediaPlayer || isPaint;

                return (
                  <Window
                    key={win.id}
                    id={win.id}
                    title={win.title}
                    icon={win.icon}
                    active={win.id === activeWindowId}
                    maximized={win.maximized}
                    position={{ x: win.x, y: win.y }}
                    size={{ width: win.width, height: win.height }}
                    minSize={{ width: WINDOW_MIN_WIDTH, height: WINDOW_MIN_HEIGHT }}
                    zIndex={win.zIndex}
                    statusText={isFlushApp ? undefined : siteLabels.window.statusReady}
                    flushBody={isFlushApp}
                    labels={siteLabels.window}
                    boundsRef={desktopRef}
                    onFocus={() => handleFocusWindow(win.id)}
                    onMove={(pos) => handleMoveWindow(win.id, pos)}
                    onResize={(rect) => handleResizeWindow(win.id, rect)}
                    onMinimize={() => handleMinimizeWindow(win.id)}
                    onToggleMaximize={() => handleToggleMaximizeWindow(win.id)}
                    onClose={() => handleCloseWindow(win.id)}
                  >
                    {isMediaPlayer ? (
                      <MediaPlayer labels={siteLabels.mediaPlayer} />
                    ) : isPaint ? (
                      <Paint labels={siteLabels.paint} />
                    ) : (
                      <div className={styles.windowContent}>
                        <div className={styles.windowHeader}>
                          <DesktopIconArt name={win.icon} className={styles.windowIcon} />
                          <p className={styles.windowHeading}>{win.title}</p>
                        </div>
                        <p className={styles.windowCopy}>{siteLabels.window.placeholderBody}</p>
                        <div className={styles.windowActions}>
                          <button
                            type="button"
                            className={styles.winButton}
                            onClick={() => handleCloseWindow(win.id)}
                          >
                            {siteLabels.window.okLabel}
                          </button>
                        </div>
                      </div>
                    )}
                  </Window>
                );
              })}
          </main>

          <Taskbar
            startLabel={siteLabels.taskbar.startLabel}
            brandBanner={`${siteContent.person.name} ${siteLabels.taskbar.bannerSuffix}`}
            ariaLabel={siteLabels.taskbar.ariaLabel}
            startMenuLabel={siteLabels.taskbar.startMenuLabel}
            openWindowsLabel={siteLabels.taskbar.openWindowsLabel}
            clockLabel={siteLabels.taskbar.clockLabel}
            windows={taskbarWindows}
            startMenuItems={startMenuItems}
            onSelectWindow={handleTaskbarWindowClick}
            onSelectStartItem={handleOpenShortcut}
            traySlot={
              experienceConfig.muteToggle ? (
                <Suspense fallback={null}>
                  <LazyMuteToggle
                    muteLabel={siteLabels.audio.muteLabel}
                    unmuteLabel={siteLabels.audio.unmuteLabel}
                    soundOnText={siteLabels.audio.soundOnText}
                    soundOffText={siteLabels.audio.soundOffText}
                  />
                </Suspense>
              ) : undefined
            }
            position="static"
          />
        </div>

        {isGateOpen && (
          <Suspense fallback={null}>
            <LazyEnterGate
              open={isGateOpen}
              title={siteLabels.audio.enterGateTitle}
              description={siteLabels.audio.enterGateDescription}
              enterWithSoundLabel={siteLabels.audio.enterWithSound}
              enterSilentlyLabel={siteLabels.audio.enterSilently}
              onDismiss={() => setGateDismissed(true)}
            />
          </Suspense>
        )}
      </MotionProvider>
    </AudioProvider>
  );
}
