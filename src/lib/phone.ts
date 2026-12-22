/** Arabic-Indic (٠–٩) and Persian (۰–۹) digits. */
const EASTERN_DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/g;

/** Spaces, dashes, dots, brackets, and the invisible marks numbers are copied with. */
const SEPARATORS =
  /[\s().\-\u00AD\u061C\u2010-\u2015\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g;

/** Egypt's country code, only when an Egyptian mobile follows (with or without its leading 0). */
const COUNTRY_CODE = /^(?:\+|00)?20(?=0?1\d{9}$)0?/;

/**
 * Turns the ways people write an Egyptian mobile number into the local form, "01012345678"
 * (specs/012-online-coaching/research.md §2). Anything else comes back with its separators
 * removed; the lead schema decides whether the result is valid.
 */
export function normalizeEgyptianMobile(text: string): string {
  return text
    .replace(EASTERN_DIGITS, (digit) => String(digit.charCodeAt(0) & 0xf))
    .replace(SEPARATORS, '')
    .replace(COUNTRY_CODE, '0');
}

/** "01012345678" → "010 1234 5678", with no-break spaces so it never splits across lines. */
export function formatEgyptianMobile(phone: string): string {
  return phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1\u00a0$2\u00a0$3');
}
