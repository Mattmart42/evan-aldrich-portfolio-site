import type { ImageRef } from '@/content/site';
import { Photo } from '@/components/Photo/Photo';
import styles from './Bio.module.css';

export type BioProps = {
  id: string;
  heading: string;
  paragraphs: string[];
  photo: ImageRef;
};

export function Bio({ id, heading, paragraphs, photo }: BioProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className={styles.heading}>
        {heading}
      </h2>
      <div className={styles.layout}>
        <div className={styles.prose}>
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div className={styles.media}>
          <Photo
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
