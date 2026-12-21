import { Link, Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import { LanguageSwitch } from '../components/LanguageSwitch';
import styles from './Layout.module.css';

/**
 * Shell for the coach/admin panel.
 * No auth yet: the role guard arrives with Supabase Auth, and access is enforced by RLS.
 */
export default function AdminLayout() {
  const { t } = useTranslation();
  return (
    <div className={styles.shell}>
      <header className={styles.headerDark}>
        <Link to="/admin" className={styles.brand}>
          {t('app.name')}
        </Link>
        <span className={styles.area}>{t('nav.adminPanel')}</span>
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
