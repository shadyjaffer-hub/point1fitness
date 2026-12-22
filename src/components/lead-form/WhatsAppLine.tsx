import { useTranslation } from 'react-i18next';
import { useWhatsAppLink } from '../../hooks/useWhatsAppLink';
import type { Service } from '../../lib/schemas/service';
import styles from './LeadForm.module.css';

/** "Prefer WhatsApp? Message us". Left out while the studio's number is unavailable. */
export function WhatsAppLine({ service }: { service: Service }) {
  const { t } = useTranslation();
  const href = useWhatsAppLink(service);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsApp}
      aria-label={`${t('leadForm.preferWhatsApp')} ${t('leadForm.messageUs')} ${t('newTab')}`}
    >
      <span>{t('leadForm.preferWhatsApp')}</span>{' '}
      <span className={styles.underlined}>{t('leadForm.messageUs')}</span>
    </a>
  );
}
