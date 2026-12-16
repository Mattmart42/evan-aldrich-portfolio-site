import type { Award, AwardResult } from '@/content/site';
import styles from './Awards.module.css';

export type AwardsProps = {
  id: string;
  heading: string;
  awards: Award[];
  resultLabels: Record<AwardResult, string>;
};

export function Awards({ id, heading, awards, resultLabels }: AwardsProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className={styles.heading}>
        {heading}
      </h2>
      <ul className={styles.list}>
        {awards.map((award) => {
          const metaParts: string[] = [];
          if (award.project) metaParts.push(award.project);
          if (award.org) metaParts.push(award.org);
          metaParts.push(String(award.year));

          return (
            <li key={award.id} className={styles.item}>
              <div className={styles.main}>
                <h3 className={styles.title}>
                  {award.url ? (
                    <a
                      className={styles.link}
                      href={award.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {award.title}
                    </a>
                  ) : (
                    award.title
                  )}
                </h3>
                <p className={styles.meta}>{metaParts.join(' · ')}</p>
              </div>
              {award.result && (
                <span className={styles.result}>{resultLabels[award.result]}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
