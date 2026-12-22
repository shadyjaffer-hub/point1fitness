import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckIcon } from '../../../components/icons';
import type { Language } from '../../../i18n/languages';
import { localize } from '../../../lib/schemas/localized';
import type { Perk } from '../../../lib/schemas/memberships';
import styles from './Memberships.module.css';

/** "Every membership includes" (FR-006): the perks from the data, in order. Nothing when empty. */
export function Perks({ perks, language }: { perks: readonly Perk[]; language: Language }) {
  const { t } = useTranslation();
  const headingId = useId();
  if (perks.length === 0) return null;

  return (
    <div className={styles.perks}>
      <h3 id={headingId} className={styles.perksTitle}>
        {t('memberships.includes')}
      </h3>
      <ul className={styles.perkList} aria-labelledby={headingId}>
        {perks.map((perk) => (
          <li key={perk.id} className={styles.perk}>
            <CheckIcon className={styles.check} />
            <div>
              <p className={styles.perkTitle}>{localize(perk.title, language)}</p>
              {perk.description && (
                <p className={styles.perkText}>{localize(perk.description, language)}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
