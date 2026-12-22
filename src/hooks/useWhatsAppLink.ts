import type { ParseKeys } from 'i18next';
import { useTranslation } from 'react-i18next';
import { buildWhatsAppLink } from '../lib/whatsapp';
import type { Service } from '../lib/schemas/service';
import { useGymInfo } from './useGymInfo';

export interface WhatsAppLinkOptions {
  /**
   * Use this message instead of the general/service one, e.g. the classes tile's
   * "send me this week's schedule" (specs/003-services-strip/contracts/services-strip.md).
   */
  messageKey?: ParseKeys;
  /** Values for `messageKey`'s placeholders, e.g. `{ offer: 'Winter offer' }` (005). */
  values?: Record<string, string>;
}

/**
 * WhatsApp link to the studio with a prefilled message in the current language, naming the
 * service when one is given. `undefined` while the studio's number isn't available: render nothing.
 */
export function useWhatsAppLink(
  service?: Service,
  { messageKey, values }: WhatsAppLinkOptions = {},
): string | undefined {
  const { t } = useTranslation();
  const { data } = useGymInfo();
  if (!data) return undefined;

  // i18next's key typing can't pair a union of keys with options, so the keyed call is untyped
  // here; messageKey itself is still checked against the translation files.
  const translateKey = t as unknown as (key: string, options?: Record<string, string>) => string;
  const message = messageKey
    ? translateKey(messageKey, values)
    : service
      ? t('whatsapp.message.service', { service: t(`services.${service}`) })
      : t('whatsapp.message.general');
  return buildWhatsAppLink(data.whatsapp, message);
}
