import { useTranslation } from 'react-i18next';
import { buildWhatsAppLink } from '../lib/whatsapp';
import type { Service } from '../lib/schemas/service';
import { useGymInfo } from './useGymInfo';

/**
 * WhatsApp link to the studio with a prefilled message in the current language, naming the
 * service when one is given. `undefined` while the studio's number isn't available: render nothing.
 */
export function useWhatsAppLink(service?: Service): string | undefined {
  const { t } = useTranslation();
  const { data } = useGymInfo();
  if (!data) return undefined;

  const message = service
    ? t('whatsapp.message.service', { service: t(`services.${service}`) })
    : t('whatsapp.message.general');
  return buildWhatsAppLink(data.whatsapp, message);
}
