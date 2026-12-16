import type { ClipSource, ImageRef } from '@/content/site';
import { YouTubeAdapter } from './adapters/youtube';
import styles from './ClipPlayer.module.css';

export type ClipPlayerProps = {
  title: string;
  playLabel: string;
  source: ClipSource;
  poster?: ImageRef;
};

function renderAdapter({ title, playLabel, source, poster }: ClipPlayerProps) {
  switch (source.type) {
    case 'youtube':
      return <YouTubeAdapter title={title} playLabel={playLabel} source={source} poster={poster} />;
  }
}

export function ClipPlayer(props: ClipPlayerProps) {
  return <div className={styles.player}>{renderAdapter(props)}</div>;
}
