import styles from './Hero.module.css';

export type HeroProps = {
  id: string;
  name: string;
  tagline: string;
};

export function Hero({ id, name, tagline }: HeroProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
      <h1 id={`${id}-heading`} className={styles.name}>
        {name}
      </h1>
      <p className={styles.tagline}>{tagline}</p>
    </section>
  );
}
