import type { Clip } from '@/content/site';
import { ClipCard } from '@/components/clip/ClipCard';
import styles from './Reel.module.css';

export type ReelProps = {
  id: string;
  heading: string;
  clips: Clip[];
  playPrefix: string;
};

export function Reel({ id, heading, clips, playPrefix }: ReelProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className={styles.heading}>
        {heading}
      </h2>
      <ul className={styles.grid}>
        {clips.map((clip) => (
          <li key={clip.id}>
            <ClipCard clip={clip} playPrefix={playPrefix} />
          </li>
        ))}
      </ul>
    </section>
  );
}
