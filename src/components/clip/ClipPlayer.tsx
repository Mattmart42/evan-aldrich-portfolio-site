import type { ClipSource, ImageRef } from '@/content/site';
import { YouTubeAdapter } from './adapters/youtube';
import styles from './ClipPlayer.module.css';

export type ClipPlayerProps = {
  title: string;
  playLabel: string;
  source: ClipSource;
  poster?: ImageRef;
  onPlay?: () => void;
  onPause?: () => void;
  onEnd?: () => void;
};

function renderAdapter({
  title,
  playLabel,
  source,
  poster,
  onPlay,
  onPause,
  onEnd,
}: ClipPlayerProps) {
  switch (source.type) {
    case 'youtube':
      return (
        <YouTubeAdapter
          title={title}
          playLabel={playLabel}
          source={source}
          poster={poster}
          onPlay={onPlay}
          onPause={onPause}
          onEnd={onEnd}
        />
      );
  }
}

export function ClipPlayer(props: ClipPlayerProps) {
  return <div className={styles.player}>{renderAdapter(props)}</div>;
}
