# Contract: WhatsApp links

Every WhatsApp link on the public site is built through this. No component writes a `wa.me` URL itself.

## `buildWhatsAppLink(number, message)` — `src/lib/whatsapp.ts`
- `number`: digits only (schema-validated). Throws on anything else.
- `message`: plain text, already in the page language.
- Returns `https://wa.me/<number>?text=<encodeURIComponent(message)>`.

## `useWhatsAppLink(service?)` — `src/hooks/useWhatsAppLink.ts`
- `service`: optional `Service` id.
- Returns the link for the current language, or `undefined` while gym info is unavailable (caller renders nothing).
- Message: `whatsapp.message.service` with the translated service name when given, else `whatsapp.message.general`.
- Re-renders with the new language when the visitor switches.

## Rendering rule
Links open in a new tab (`target="_blank" rel="noopener noreferrer"`) and carry an accessible name from translations.
