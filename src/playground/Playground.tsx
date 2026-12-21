import { useEffect, useState } from 'react';
import { desktopShortcuts, siteContent, siteLabels } from '@/content/site';
import { sections } from '@/site/sections';
import { AudioProvider, EnterGate } from '@/audio';
import { MotionProvider } from '@/motion';
import { StageLayer } from '@/layers';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import { ClipPlayer } from '@/components/clip/ClipPlayer';
import { DesktopIcons } from '@/components/DesktopIcons';
import { MediaPlayer } from '@/components/MediaPlayer';
import { Paint } from '@/components/Paint';
import { Window } from '@/components/Window';
import {
  Taskbar,
  type StartMenuItem,
  type TaskbarIconName,
  type TaskbarWindowItem,
} from '@/components/Taskbar';
import { MotionLab } from './MotionLab';
import { StageLab } from './StageLab';
import { AudioLab } from './AudioLab';
import styles from './Playground.module.css';

const SECTION_ICON_MAP: Record<string, Exclude<TaskbarIconName, 'start'>> = {
  hero: 'computer',
  reel: 'media',
  bio: 'document',
  awards: 'trophy',
  contact: 'mail',
};

type ThemeMode = 'dark' | 'light';

const COLOR_TOKENS = [
  '--color-bg',
  '--color-surface',
  '--color-text',
  '--color-text-muted',
  '--color-accent',
  '--color-border',
  '--color-focus',
] as const;

const TYPE_TOKENS = [
  '--text-xs',
  '--text-sm',
  '--text-base',
  '--text-lg',
  '--text-xl',
  '--text-2xl',
  '--text-3xl',
  '--text-4xl',
] as const;

const SPACE_TOKENS = [
  '--space-1',
  '--space-2',
  '--space-3',
  '--space-4',
  '--space-5',
  '--space-6',
  '--space-7',
  '--space-8',
  '--space-9',
] as const;

const RADII_AND_BORDER_TOKENS = [
  '--radius-none',
  '--radius-sm',
  '--radius-md',
  '--radius-lg',
  '--border-thin',
  '--border-medium',
  '--shadow-none',
] as const;

const MOTION_TOKENS = [
  '--dur-fast',
  '--dur-base',
  '--dur-slow',
  '--ease-standard',
  '--ease-in',
  '--ease-out',
] as const;

const ALL_TOKENS = [
  ...COLOR_TOKENS,
  ...TYPE_TOKENS,
  ...SPACE_TOKENS,
  ...RADII_AND_BORDER_TOKENS,
  ...MOTION_TOKENS,
] as const;

function applyThemeAttribute(theme: ThemeMode) {
  if (theme === 'dark') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }
}

function readComputedTokens(names: readonly string[]): Record<string, string> {
  const computed = getComputedStyle(document.documentElement);
  const values: Record<string, string> = {};
  for (const name of names) {
    values[name] = computed.getPropertyValue(name).trim();
  }
  return values;
}

export function Playground() {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [gateOpen, setGateOpen] = useState(false);
  const [activeTaskbarId, setActiveTaskbarId] = useState<string>(sections[0]?.id ?? 'hero');
  const [selectedIconId, setSelectedIconId] = useState<string | null>(null);
  const [tokenValues, setTokenValues] = useState<Record<string, string>>(() =>
    readComputedTokens(ALL_TOKENS),
  );

  const previewWindows: TaskbarWindowItem[] = sections.map((section) => ({
    id: section.id,
    title: section.label,
    icon: SECTION_ICON_MAP[section.id] ?? 'folder',
    active: section.id === activeTaskbarId,
  }));

  const previewMenuItems: StartMenuItem[] = sections.map((section, index) => ({
    id: section.id,
    label: section.label,
    icon: SECTION_ICON_MAP[section.id] ?? 'folder',
    separatorBefore: index === sections.length - 1 && sections.length > 1,
  }));

  useEffect(() => {
    applyThemeAttribute(theme);
  }, [theme]);

  const handleThemeChange = (nextTheme: ThemeMode) => {
    applyThemeAttribute(nextTheme);
    setTheme(nextTheme);
    setTokenValues(readComputedTokens(ALL_TOKENS));
  };

  const firstClip = siteContent.clips[0];
  const timedClip = siteContent.clips[1] ?? siteContent.clips[0];

  return (
    <AudioProvider enableGestureUnlock={false} audioReactiveVars={true} enableDeclarativeSounds={true}>
      <MotionProvider smoothScroll={false} pointerVars={true}>
        <StageLayer />

        <div className={styles.page} inert={gateOpen ? true : undefined}>
          <header className={styles.toolbar}>
        <div className={styles.toolbarInner}>
          <h1 className={styles.title}>Design System Playground</h1>
          <div className={styles.themeGroup} role="group" aria-label="Theme switcher">
            <button
              type="button"
              className={theme === 'dark' ? styles.themeButtonActive : styles.themeButton}
              aria-pressed={theme === 'dark'}
              onClick={() => handleThemeChange('dark')}
            >
              Dark (default)
            </button>
            <button
              type="button"
              className={theme === 'light' ? styles.themeButtonActive : styles.themeButton}
              aria-pressed={theme === 'light'}
              onClick={() => handleThemeChange('light')}
            >
              Light
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Color Tokens</h2>
          <div className={styles.swatchGrid}>
            {COLOR_TOKENS.map((token) => (
              <div key={token} className={styles.swatchCard}>
                <div
                  className={styles.swatchColor}
                  style={{ backgroundColor: `var(${token})` }}
                />
                <code className={styles.tokenName}>{token}</code>
                <code className={styles.tokenValue}>{tokenValues[token] ?? ''}</code>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Type Scale</h2>
          <div className={styles.typeList}>
            {TYPE_TOKENS.map((token) => (
              <div key={token} className={styles.typeRow}>
                <div className={styles.tokenMeta}>
                  <code className={styles.tokenName}>{token}</code>
                  <code className={styles.tokenValue}>{tokenValues[token] ?? ''}</code>
                </div>
                <p style={{ fontSize: `var(${token})`, lineHeight: 'var(--leading-tight)' }}>
                  The quick brown fox jumps over the lazy dog
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Spacing Scale</h2>
          <div className={styles.spaceList}>
            {SPACE_TOKENS.map((token) => (
              <div key={token} className={styles.spaceRow}>
                <code className={styles.tokenName}>{token}</code>
                <code className={styles.tokenValue}>{tokenValues[token] ?? ''}</code>
                <div className={styles.spaceBarWrap}>
                  <div className={styles.spaceBar} style={{ width: `var(${token})` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Radii, Borders &amp; Motion Tokens</h2>
          <div className={styles.tokenGrid}>
            {[...RADII_AND_BORDER_TOKENS, ...MOTION_TOKENS].map((token) => (
              <div key={token} className={styles.tokenBox}>
                <code className={styles.tokenName}>{token}</code>
                <code className={styles.tokenValue}>{tokenValues[token] ?? ''}</code>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>ClipPlayer States</h2>
          <div className={styles.clipGrid}>
            {firstClip && (
              <div className={styles.clipSample}>
                <p className={styles.sampleLabel}>YouTube thumbnail facade (default)</p>
                <ClipPlayer
                  title={firstClip.title}
                  playLabel={`${siteLabels.clipPlayPrefix} ${firstClip.title}`}
                  source={firstClip.source}
                />
              </div>
            )}
            {firstClip && (
              <div className={styles.clipSample}>
                <p className={styles.sampleLabel}>Custom local poster facade</p>
                <ClipPlayer
                  title={firstClip.title}
                  playLabel={`${siteLabels.clipPlayPrefix} ${firstClip.title}`}
                  source={firstClip.source}
                  poster={siteContent.person.photo}
                />
              </div>
            )}
            {timedClip && (
              <div className={styles.clipSample}>
                <p className={styles.sampleLabel}>YouTube facade with start offset</p>
                <ClipPlayer
                  title={timedClip.title}
                  playLabel={`${siteLabels.clipPlayPrefix} ${timedClip.title}`}
                  source={timedClip.source}
                />
              </div>
            )}
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Motion Lab</h2>
          <MotionLab />
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Stage Lab</h2>
          <StageLab />
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Audio Lab</h2>
          <AudioLab onOpenEnterGate={() => setGateOpen(true)} />
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Cursors</h2>
          <div className={styles.cursorGrid}>
            <div className={styles.cursorPadDefault}>
              <img
                className={styles.cursorPreviewImg}
                src="/cursors/win-arrow.png"
                alt="Retro arrow cursor preview"
                width={24}
                height={24}
              />
              <code className={styles.cursorPadLabel}>Hover to test arrow (--win-cursor-default)</code>
            </div>
            <div className={styles.cursorPadPointer}>
              <img
                className={styles.cursorPreviewImg}
                src="/cursors/win-pointer.png"
                alt="Retro pointing hand cursor preview"
                width={24}
                height={24}
              />
              <code className={styles.cursorPadLabel}>Hover to test pointer (--win-cursor-pointer)</code>
            </div>
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Desktop Icons</h2>
          <div className={styles.sectionFrame}>
            <p className={styles.sampleLabel}>
              Retro desktop shortcuts — selected: {selectedIconId ?? 'none'}
            </p>
            <div
              className={styles.desktopPreview}
              onClick={() => setSelectedIconId(null)}
            >
              <DesktopIcons
                items={desktopShortcuts}
                ariaLabel={siteLabels.desktop.iconsLabel}
                selectedId={selectedIconId}
                onSelect={setSelectedIconId}
              />
            </div>
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Popup Window</h2>
          <div className={styles.windowPreview}>
            <Window
              id="preview"
              title="My Computer"
              icon="computer"
              active={true}
              mode="static"
              statusText={siteLabels.window.statusReady}
              labels={siteLabels.window}
            >
              <p>{siteLabels.window.placeholderBody}</p>
            </Window>
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Windows Media Player</h2>
          <div className={styles.wmpPreview}>
            <Window
              id="preview-wmp"
              title={siteLabels.mediaPlayer.windowTitle}
              icon="disc"
              active={true}
              mode="static"
              flushBody={true}
              labels={siteLabels.window}
            >
              <MediaPlayer labels={siteLabels.mediaPlayer} />
            </Window>
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Microsoft Paint</h2>
          <div className={styles.paintPreview}>
            <Window
              id="preview-paint"
              title={siteLabels.paint.windowTitle}
              icon="paint"
              active={true}
              mode="static"
              flushBody={true}
              labels={siteLabels.window}
            >
              <Paint labels={siteLabels.paint} />
            </Window>
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Taskbar</h2>
          <div className={styles.sectionFrame}>
            <p className={styles.sampleLabel}>
              Bottom taskbar (static preview) — active: {activeTaskbarId}
            </p>
            <Taskbar
              startLabel={siteLabels.taskbar.startLabel}
              brandBanner={`${siteContent.person.name} ${siteLabels.taskbar.bannerSuffix}`}
              ariaLabel={siteLabels.taskbar.ariaLabel}
              startMenuLabel={siteLabels.taskbar.startMenuLabel}
              openWindowsLabel={siteLabels.taskbar.openWindowsLabel}
              clockLabel={siteLabels.taskbar.clockLabel}
              windows={previewWindows}
              startMenuItems={previewMenuItems}
              onSelectWindow={setActiveTaskbarId}
              onSelectStartItem={setActiveTaskbarId}
              position="static"
            />
          </div>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.panelHeading}>Isolated Sections</h2>
          <div className={styles.sectionStack}>
            <div className={styles.sectionFrame}>
              <p className={styles.sampleLabel}>Header</p>
              <Header
                siteName={siteContent.person.name}
                navAriaLabel={siteLabels.navAriaLabel}
                sections={sections}
              />
            </div>

            {sections.map(({ id, label, Component }) => (
              <div key={id} className={styles.sectionFrame}>
                <p className={styles.sampleLabel}>Section: {id}</p>
                <Component
                  id={`preview-${id}`}
                  label={label}
                  content={siteContent}
                  labels={siteLabels}
                />
              </div>
            ))}

            <div className={styles.sectionFrame}>
              <p className={styles.sampleLabel}>Footer</p>
              <Footer name={siteContent.person.name} note={siteLabels.footerNote} />
            </div>
          </div>
        </section>
      </main>
        </div>

        <EnterGate
          open={gateOpen}
          title={siteLabels.audio.enterGateTitle}
          description={siteLabels.audio.enterGateDescription}
          enterWithSoundLabel={siteLabels.audio.enterWithSound}
          enterSilentlyLabel={siteLabels.audio.enterSilently}
          onDismiss={() => setGateOpen(false)}
        />
      </MotionProvider>
    </AudioProvider>
  );
}
