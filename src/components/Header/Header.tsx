import styles from './Header.module.css';

export type NavSectionItem = {
  id: string;
  label: string;
};

export type HeaderProps = {
  siteName: string;
  navAriaLabel: string;
  sections: NavSectionItem[];
};

export function Header({ siteName, navAriaLabel, sections }: HeaderProps) {
  const topTarget = sections[0]?.id ? `#${sections[0].id}` : '#main';

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href={topTarget}>
          {siteName}
        </a>
        <nav aria-label={navAriaLabel}>
          <ul className={styles.navList}>
            {sections.map((section) => (
              <li key={section.id}>
                <a className={styles.navLink} href={`#${section.id}`}>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
