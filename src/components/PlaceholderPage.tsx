import { useTranslation } from 'react-i18next';
import type { ParseKeys } from 'i18next';
import styles from './PlaceholderPage.module.css';

type Props = { titleKey: ParseKeys };

/** Stand-in for a screen that a later backlog feature will build. */
export function PlaceholderPage({ titleKey }: Props) {
  const { t } = useTranslation();
  return (
    <section className={styles.page}>
      <h1>{t(titleKey)}</h1>
      <p className={styles.body}>{t('placeholder.body')}</p>
    </section>
  );
}
