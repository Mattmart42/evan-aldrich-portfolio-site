import type { Clip } from '@/content/site';
import { ClipPlayer } from './ClipPlayer';
import styles from './ClipCard.module.css';

export type ClipCardProps = {
  clip: Clip;
  playPrefix: string;
};

export function ClipCard({ clip, playPrefix }: ClipCardProps) {
  const metaParts: string[] = [];
  if (clip.role) metaParts.push(clip.role);
  if (typeof clip.year === 'number') metaParts.push(String(clip.year));

  return (
    <article className={styles.card}>
      <ClipPlayer
        title={clip.title}
        playLabel={`${playPrefix} ${clip.title}`}
        source={clip.source}
        poster={clip.poster}
      />
      <div className={styles.body}>
        <h3 className={styles.title}>{clip.title}</h3>
        {metaParts.length > 0 && <p className={styles.meta}>{metaParts.join(' · ')}</p>}
        {clip.description && <p className={styles.description}>{clip.description}</p>}
      </div>
    </article>
  );
}
