import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import appStoreAr from '../assets/badges/app-store-ar.svg';
import appStoreEn from '../assets/badges/app-store-en.svg';
import googlePlayAr from '../assets/badges/google-play-ar.svg';
import googlePlayEn from '../assets/badges/google-play-en.svg';
import { DEFAULT_LANGUAGE, isLanguage, type Language } from '../i18n/languages';
import type { Apps } from '../lib/schemas/gym';
import styles from './AppBadges.module.css';

const STORES: readonly {
  id: 'appStore' | 'googlePlay';
  link: keyof Apps;
  art: Record<Language, string>;
}[] = [
  { id: 'appStore', link: 'appStoreUrl', art: { ar: appStoreAr, en: appStoreEn } },
  { id: 'googlePlay', link: 'googlePlayUrl', art: { ar: googlePlayAr, en: googlePlayEn } },
];

interface AppBadgesProps {
  apps: Apps;
  /** Shows "Get the Point 1 coaching app" above the badges; without it, only screen readers get it. */
  showTitle?: boolean;
}

/**
 * Store badges for the coaching app (specs/012-online-coaching, FR-023 to FR-026). A store without
 * a link is left out; with none, nothing renders. For dark grounds.
 */
export function AppBadges({ apps, showTitle = false }: AppBadgesProps) {
  const { t, i18n } = useTranslation();
  const titleId = useId();
  const language = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : DEFAULT_LANGUAGE;
  const present = STORES.flatMap(({ id, link, art }) => {
    const url = apps[link];
    return url ? [{ id, url, src: art[language] }] : [];
  });
  if (present.length === 0) return null;

  return (
    <>
      {showTitle && (
        <p id={titleId} className={styles.title}>
          {t('appBadges.title')}
        </p>
      )}
      <ul
        role="list"
        aria-labelledby={showTitle ? titleId : undefined}
        aria-label={showTitle ? undefined : t('appBadges.title')}
        className={styles.list}
      >
        {present.map(({ id, url, src }) => (
          <li key={id}>
            <a className={styles.link} href={url} target="_blank" rel="noopener noreferrer">
              <img className={styles.badge} src={src} alt={t(`appBadges.${id}.alt`)} />{' '}
              <span className="visually-hidden">{t(`appBadges.${id}.opens`)}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
