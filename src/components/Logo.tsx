import type { MouseEvent } from 'react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import logo from '../assets/brand/logo.jpg';
import styles from './Logo.module.css';

/**
 * Studio logo, linking to the top of the home page (FR-006). Cropped from
 * src/assets/brand/logo-source.jpg; swap for a vector version when the studio provides one.
 */
export function Logo() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname !== '/') return; // other pages: normal navigation to the home page
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <Link to="/" className={styles.link} onClick={handleClick}>
      <img className={styles.image} src={logo} alt={t('logo.alt')} width={662} height={334} />
    </Link>
  );
}
