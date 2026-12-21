import type { MouseEvent, ReactNode } from 'react';
import styles from './Header.module.css';

export type NavSectionItem = {
  id: string;
  label: string;
};

export type HeaderProps = {
  siteName: string;
  navAriaLabel: string;
  sections: NavSectionItem[];
  onSelectSection?: (id: string) => void;
  rightSlot?: ReactNode;
};

export function Header({ siteName, navAriaLabel, sections, onSelectSection, rightSlot }: HeaderProps) {
  const topId = sections[0]?.id;
  const topTarget = topId ? `#${topId}` : '#main';

  const handleSelect = (event: MouseEvent<HTMLAnchorElement>, id: string | undefined) => {
    if (!onSelectSection || !id) return;
    event.preventDefault();
    onSelectSection(id);
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          className={styles.brand}
          href={topTarget}
          onClick={(event) => handleSelect(event, topId)}
        >
          {siteName}
        </a>
        <div className={styles.controls}>
          <nav aria-label={navAriaLabel}>
            <ul className={styles.navList}>
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    className={styles.navLink}
                    href={`#${section.id}`}
                    onClick={(event) => handleSelect(event, section.id)}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {rightSlot}
        </div>
      </div>
    </header>
  );
}
