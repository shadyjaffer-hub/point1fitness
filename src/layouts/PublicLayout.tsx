import { Link, NavLink, Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import { LanguageSwitch } from '../components/LanguageSwitch';
import styles from './Layout.module.css';

/** Shell for the public marketing site (no login). */
export default function PublicLayout() {
  const { t } = useTranslation();
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          {t('app.name')}
        </Link>
        <nav className={styles.nav} aria-label={t('nav.main')}>
          <NavLink to="/login" className={styles.navLink}>
            {t('nav.login')}
          </NavLink>
          <LanguageSwitch />
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
