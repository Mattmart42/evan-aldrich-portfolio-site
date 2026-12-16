import styles from './Footer.module.css';

export type FooterProps = {
  name: string;
  note: string;
};

export function Footer({ name, note }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.name}>{name}</p>
        <p className={styles.note}>{note}</p>
      </div>
    </footer>
  );
}
