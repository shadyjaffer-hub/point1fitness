import { whatsappNumberSchema } from './schemas/gym';

/**
 * The one way to build a WhatsApp chat link (specs/001-page-shell/contracts/whatsapp-link.md).
 * wa.me opens the app when installed and WhatsApp Web otherwise.
 *
 * @param number digits only, country code first (throws otherwise)
 * @param message prefilled text, already in the page's language
 */
export function buildWhatsAppLink(number: string, message: string): string {
  const digits = whatsappNumberSchema.parse(number);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
