import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import type { Language } from '../../../i18n/languages';
import { localize } from '../../../lib/schemas/localized';
import type { Step } from '../../../lib/schemas/onlineCoaching';
import styles from './OnlineCoaching.module.css';

/**
 * "How it works". The numbers are real text, because browsers don't announce an ordered list's
 * own numbers once its markers are styled away (FR-004).
 */
export function Steps({ steps, language }: { steps: readonly Step[]; language: Language }) {
  const { t } = useTranslation();
  const headingId = useId();
  return (
    <div className={styles.how}>
      <h3 id={headingId} className={styles.eyebrow}>
        {t('onlineCoaching.howItWorks')}
      </h3>
      <ol role="list" aria-labelledby={headingId} className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step.id} className={styles.step}>
            <span className={styles.stepNumber}>{index + 1}</span>{' '}
            <span>{localize(step.text, language)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
