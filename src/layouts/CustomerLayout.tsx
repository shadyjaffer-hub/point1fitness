import { Link, Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import { LanguageSwitch } from '../components/LanguageSwitch';
import styles from './Layout.module.css';

/**
 * Shell for the logged-in customer flow.
 * No auth yet: the route guard arrives with Supabase Auth, and access is enforced by RLS.
 */
export default function CustomerLayout() {
  const { t } = useTranslation();
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to="/app" className={styles.brand}>
          {t('app.name')}
        </Link>
        <span className={styles.area}>{t('nav.memberArea')}</span>
        <nav className={styles.nav} aria-label={t('nav.main')}>
          <LanguageSwitch />
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
