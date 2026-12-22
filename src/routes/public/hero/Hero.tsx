import { useTranslation } from 'react-i18next';
import { WhatsAppButton } from '../../../components/WhatsAppButton';
import { useHeroContent } from '../../../hooks/useHeroContent';
import { DEFAULT_LANGUAGE, isLanguage } from '../../../i18n/languages';
import { localize } from '../../../lib/schemas/localized';
import type { PageSection } from '../sections';
import { HeroHours } from './HeroHours';
import { SeeMembershipsButton } from './SeeMembershipsButton';
import styles from './Hero.module.css';

const TITLE_ID = 'hero-title';

interface HeroProps {
  /** Passed to "See memberships"; defaults to the page's registry. */
  sections?: readonly PageSection[];
}

/**
 * The landing page's first section (002). Content comes from the hero-content record
 * (admin-editable later); hours from gym info. Not in the section menu (FR-002).
 */
export function Hero({ sections }: HeroProps) {
  const { i18n } = useTranslation();
  const language = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : DEFAULT_LANGUAGE;
  const { data: content, isError } = useHeroContent();

  if (!content) {
    // Left out if the first load fails (the shell still works). A failed refresh keeps
    // the content already on screen, so this only checks isError when there is none.
    if (isError) return null;
    return <section className={`${styles.hero} ${styles.loading}`} aria-busy="true" />;
  }

  const { photo } = content;
  return (
    <section className={styles.hero} aria-labelledby={TITLE_ID}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.eyebrow}>{localize(content.eyebrow, language)}</p>
          <h1 id={TITLE_ID} className={styles.title}>
            {localize(content.headline, language)}
          </h1>
          <p className={styles.intro}>{localize(content.intro, language)}</p>
          <div className={styles.actions}>
            <WhatsAppButton variant="hero" />
            <SeeMembershipsButton sections={sections} className={styles.secondary} />
          </div>
          <div className={styles.hours}>
            <HeroHours />
          </div>
        </div>
        <div className={styles.photo}>
          <img
            src={photo.sources[photo.sources.length - 1]?.url}
            srcSet={photo.sources.map((source) => `${source.url} ${source.width}w`).join(', ')}
            sizes="(min-width: 900px) 45vw, 100vw"
            width={photo.width}
            height={photo.height}
            alt={localize(photo.alt, language)}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
