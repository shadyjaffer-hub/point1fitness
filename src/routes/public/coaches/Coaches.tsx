import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { isCoachesAbsent, useCoaches } from '../../../hooks/useCoaches';
import { DEFAULT_LANGUAGE, isLanguage } from '../../../i18n/languages';
import { SECTION_IDS } from '../sections';
import { CoachCard } from './CoachCard';
import styles from './Coaches.module.css';

/**
 * "Meet the team", right after Women-only hours (specs/008-coaches). The coaches come from the
 * coaches record (admin-editable later); the heading is interface copy. Loading keeps the heading
 * and reserves space; empty or failed data renders nothing, and useMenuSections hides the menu
 * link to match (contracts/coaches.md).
 */
export function Coaches() {
  const { t, i18n } = useTranslation();
  const language = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : DEFAULT_LANGUAGE;
  const headingId = useId();
  const query = useCoaches();
  const { data: coaches } = query;

  if (isCoachesAbsent(query)) return null;

  return (
    <section
      id={SECTION_IDS.coaches}
      aria-labelledby={headingId}
      aria-busy={coaches ? undefined : true}
      className={styles.section}
    >
      <div className={styles.inner}>
        <p className={styles.eyebrow}>{t('coaches.eyebrow')}</p>
        <h2 id={headingId} className={styles.title}>
          {t('coaches.headline')}
        </h2>
        {coaches ? (
          // role="list": Safari drops list semantics when the bullets are removed.
          <ul role="list" className={styles.list}>
            {coaches.map((coach) => (
              <li key={coach.id} className={styles.coach}>
                <CoachCard coach={coach} language={language} />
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
