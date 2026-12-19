import { lazy, Suspense, useState } from 'react';
import { desktopShortcuts, siteContent, siteLabels } from '@/content/site';
import { experienceConfig } from '@/experience/config';
import { sections } from '@/site/sections';
import { AudioProvider } from '@/audio/AudioProvider';
import { audioManifest } from '@/audio/manifest';
import { MotionProvider } from '@/motion/MotionProvider';
import { DesktopIcons } from '@/components/DesktopIcons';
import {
  Taskbar,
  type StartMenuItem,
  type TaskbarIconName,
  type TaskbarWindowItem,
} from '@/components/Taskbar';
import styles from './App.module.css';

const SECTION_ICON_MAP: Record<string, Exclude<TaskbarIconName, 'start'>> = {
  hero: 'computer',
  reel: 'media',
  bio: 'document',
  awards: 'trophy',
  contact: 'mail',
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
  const [gateDismissed, setGateDismissed] = useState(false);
  const [activeWindowId, setActiveWindowId] = useState<string>(sections[0]?.id ?? 'hero');
  const [selectedIconId, setSelectedIconId] = useState<string | null>(null);

  const isGateOpen = experienceConfig.enterGate && !gateDismissed;
  const hasAudioUi =
    experienceConfig.enterGate ||
    experienceConfig.muteToggle ||
    experienceConfig.audioReactiveVars ||
    audioManifest.length > 0;

  const taskbarWindows: TaskbarWindowItem[] = sections.map((section) => ({
    id: section.id,
    title: section.label,
    icon: SECTION_ICON_MAP[section.id] ?? 'folder',
    active: section.id === activeWindowId,
  }));

  const startMenuItems: StartMenuItem[] = sections.map((section, index) => ({
    id: section.id,
    label: section.label,
    icon: SECTION_ICON_MAP[section.id] ?? 'folder',
    separatorBefore: index === sections.length - 1 && sections.length > 1,
  }));

  const handleSelectWindow = (id: string) => {
    setActiveWindowId(id);
  };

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
            />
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
            onSelectWindow={handleSelectWindow}
            onSelectStartItem={handleSelectWindow}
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
