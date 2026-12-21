import { useTranslation } from 'react-i18next';
import { useWhatsAppLink } from '../hooks/useWhatsAppLink';
import type { Service } from '../lib/schemas/service';
import { WhatsAppIcon } from './icons';
import styles from './WhatsAppButton.module.css';

interface WhatsAppButtonProps {
  /**
   * `header`: pill in the site header. `floating`: fixed pill in the bottom corner.
   * `hero`: the hero's main call to action (002).
   */
  variant: 'header' | 'floating' | 'hero';
  service?: Service;
}

export function WhatsAppButton({ variant, service }: WhatsAppButtonProps) {
  const { t } = useTranslation();
  const href = useWhatsAppLink(service);
  if (!href) return null;

  const { label, name } = {
    header: { label: t('whatsapp.cta'), name: t('whatsapp.cta') },
    floating: { label: t('whatsapp.floating'), name: t('whatsapp.floatingLabel') },
    hero: { label: t('hero.whatsapp'), name: t('hero.whatsapp') },
  }[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles[variant]}
      aria-label={`${name} ${t('newTab')}`}
    >
      <WhatsAppIcon />
      <span>{label}</span>
    </a>
  );
}
