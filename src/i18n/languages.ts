export const LANGUAGES = ['ar', 'en'] as const;
export type Language = (typeof LANGUAGES)[number];

/**
 * PROVISIONAL. Which language is the default is still open in docs/scope.md.
 * Change this one constant (and the lang/dir on <html> in index.html) once it's decided.
 */
export const DEFAULT_LANGUAGE: Language = 'ar';

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value);
}
