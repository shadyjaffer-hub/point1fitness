import { Link, useRouteError } from 'react-router';
import { useTranslation } from 'react-i18next';
import { classifyError } from '../lib/errors';
import styles from './RouteErrorBoundary.module.css';

type Props = {
  /** Where "Back to the start" goes: the entry page of this route group. */
  homePath: string;
};

/** Error boundary for one route group, so a broken screen doesn't take down the whole app. */
export function RouteErrorBoundary({ homePath }: Props) {
  const error = useRouteError();
  const { t } = useTranslation();
  const kind = classifyError(error);

  return (
    <section className={styles.boundary} role="alert">
      <h1>{t(`errors.${kind}.title`)}</h1>
      <p>{t(`errors.${kind}.body`)}</p>
      <div className={styles.actions}>
        {kind === 'unknown' && (
          <button type="button" className={styles.button} onClick={() => window.location.reload()}>
            {t('errors.retry')}
          </button>
        )}
        <Link className={styles.link} to={homePath}>
          {t('errors.backToStart')}
        </Link>
      </div>
    </section>
  );
}
