import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import type { SocialNetwork, Socials } from '../lib/schemas/gym';
import { FacebookIcon, InstagramIcon, TikTokIcon } from './icons';
import styles from './SocialLinks.module.css';

const NETWORKS: readonly { id: SocialNetwork; Icon: ComponentType }[] = [
  { id: 'instagram', Icon: InstagramIcon },
  { id: 'facebook', Icon: FacebookIcon },
  { id: 'tiktok', Icon: TikTokIcon },
];

/** Links to the studio's social profiles. Networks without a profile are left out (FR-010). */
export function SocialLinks({ socials }: { socials: Socials }) {
  const { t } = useTranslation();
  const present = NETWORKS.flatMap(({ id, Icon }) => {
    const url = socials[id];
    return url ? [{ id, Icon, url }] : [];
  });
  if (present.length === 0) return null;

  return (
    <ul className={styles.list} aria-label={t('footer.social')}>
      {present.map(({ id, Icon, url }) => (
        <li key={id}>
          <a
            className={styles.link}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t(`social.${id}`)} ${t('newTab')}`}
          >
            <Icon />
            <span>{t(`social.${id}`)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
