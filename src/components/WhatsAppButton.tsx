import { useTranslation } from 'react-i18next';
import { useWhatsAppLink } from '../hooks/useWhatsAppLink';
import type { Service } from '../lib/schemas/service';
import { WhatsAppIcon } from './icons';
import styles from './WhatsAppButton.module.css';

interface WhatsAppButtonProps {
  /** `header`: pill in the site header. `floating`: fixed pill in the bottom corner. */
  variant: 'header' | 'floating';
  service?: Service;
}

export function WhatsAppButton({ variant, service }: WhatsAppButtonProps) {
  const { t } = useTranslation();
  const href = useWhatsAppLink(service);
  if (!href) return null;

  const label = variant === 'floating' ? t('whatsapp.floating') : t('whatsapp.cta');
  const name = variant === 'floating' ? t('whatsapp.floatingLabel') : t('whatsapp.cta');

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
