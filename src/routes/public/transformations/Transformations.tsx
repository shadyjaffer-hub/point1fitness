import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { isTransformationsAbsent, useTransformations } from '../../../hooks/useTransformations';
import { DEFAULT_LANGUAGE, isLanguage } from '../../../i18n/languages';
import { SECTION_IDS } from '../sections';
import { TransformationCard } from './TransformationCard';
import styles from './Transformations.module.css';

/**
 * Before/after case studies, right after the services strip (specs/004-transformations).
 * Cards come from the transformations record (admin-editable later); the heading is interface
 * copy. Loading keeps the heading and reserves space; empty or failed data renders nothing
 * (contracts/transformations.md), and useMenuSections hides the "Results" link to match.
 */
export function Transformations() {
  const { t, i18n } = useTranslation();
  const language = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : DEFAULT_LANGUAGE;
  const headingId = useId();
  const query = useTransformations();
  const { data: entries, isPending } = query;

  if (isTransformationsAbsent(query)) return null;

  return (
    <section
      id={SECTION_IDS.transformations}
      aria-labelledby={headingId}
      aria-busy={isPending || undefined}
      className={styles.section}
    >
      <div className={styles.inner}>
        <p className={styles.eyebrow}>{t('transformations.eyebrow')}</p>
        <h2 id={headingId} className={styles.title}>
          {t('transformations.headline')}
        </h2>
        {entries ? (
          <ul className={styles.list}>
            {entries.map((entry) => (
              <li key={entry.id}>
                <TransformationCard entry={entry} language={language} />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.placeholder} />
        )}
      </div>
    </section>
  );
}
