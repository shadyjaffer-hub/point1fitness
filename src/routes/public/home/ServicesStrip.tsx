import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { SECTION_IDS, type PageSection } from '../sections';
import { useMenuSections } from '../useMenuSections';
import { ServiceTile } from './ServiceTile';
import { SERVICE_TILES } from './serviceTiles';
import styles from './ServicesStrip.module.css';

interface ServicesStripProps {
  /** Defaults to the sections really on the page (useMenuSections); tests pass test-only sections. */
  sections?: readonly PageSection[];
}

/** "I'm interested in": five fixed service tiles below the hero (specs/003-services-strip). */
export function ServicesStrip({ sections }: ServicesStripProps) {
  const { t } = useTranslation();
  const headingId = useId();
  const onPage = useMenuSections();

  return (
    <section id={SECTION_IDS.services} aria-labelledby={headingId} className={styles.section}>
      <div className={styles.card}>
        <h2 id={headingId} className={styles.heading}>
          {t('servicesStrip.heading')}
        </h2>
        <ul className={styles.list}>
          {SERVICE_TILES.map((tile) => (
            <li key={tile.service}>
              <ServiceTile tile={tile} sections={sections ?? onPage} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
