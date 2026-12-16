import { siteContent, siteLabels } from '@/content/site';
import { sections } from '@/site/sections';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import styles from './App.module.css';

export function App() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#main">
        {siteLabels.skipToContent}
      </a>

      <Header
        siteName={siteContent.person.name}
        navAriaLabel={siteLabels.navAriaLabel}
        sections={sections}
      />

      <main id="main" className={styles.main} tabIndex={-1}>
        {sections.map(({ id, label, Component }) => (
          <Component
            key={id}
            id={id}
            label={label}
            content={siteContent}
            labels={siteLabels}
          />
        ))}
      </main>

      <Footer name={siteContent.person.name} note={siteLabels.footerNote} />
    </div>
  );
}
