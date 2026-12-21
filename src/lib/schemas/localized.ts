import { z } from 'zod';
import type { Language } from '../../i18n/languages';

/** Admin-managed text is entered in both languages (docs/scope.md → Website content). */
export const localizedTextSchema = z.object({
  ar: z.string().min(1),
  en: z.string().min(1),
});

export type LocalizedText = z.infer<typeof localizedTextSchema>;

export function localize(text: LocalizedText, language: Language): string {
  return text[language];
}
