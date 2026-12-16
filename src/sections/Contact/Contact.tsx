import styles from './Contact.module.css';

export type ContactProps = {
  id: string;
  heading: string;
  email: string;
  links: { label: string; url: string }[];
  note?: string;
};

export function Contact({ id, heading, email, links, note }: ContactProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className={styles.heading}>
        {heading}
      </h2>
      {note && <p className={styles.note}>{note}</p>}
      <p className={styles.emailWrap}>
        <a className={styles.email} href={`mailto:${email}`}>
          {email}
        </a>
      </p>
      {links.length > 0 && (
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.url}>
              <a
                className={styles.link}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
