import { lazy, Suspense, useState } from 'react';
import { siteContent, siteLabels } from '@/content/site';
import { experienceConfig } from '@/experience/config';
import { sections } from '@/site/sections';
import { AudioProvider } from '@/audio/AudioProvider';
import { audioManifest } from '@/audio/manifest';
import { MotionProvider } from '@/motion/MotionProvider';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import styles from './App.module.css';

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

  const isGateOpen = experienceConfig.enterGate && !gateDismissed;
  const hasAudioUi =
    experienceConfig.enterGate ||
    experienceConfig.muteToggle ||
    experienceConfig.audioReactiveVars ||
    audioManifest.length > 0;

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

          <Header
            siteName={siteContent.person.name}
            navAriaLabel={siteLabels.navAriaLabel}
            sections={sections}
            rightSlot={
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
          />

          <main id="main" className={styles.main} tabIndex={-1}>
            {sections.map(({ id, label, Component }) => (
              <Component
                key={id}
                id={id}
                label={label}
                content={siteContent}
                labels={siteLabels}
              />
            ))}
          </main>

          <Footer name={siteContent.person.name} note={siteLabels.footerNote} />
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
