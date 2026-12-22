import { useTranslation } from 'react-i18next';
import { DEFAULT_LANGUAGE, isLanguage } from '../../../i18n/languages';
import type { WomenOnlySession } from '../../../lib/schemas/gym';
import { countSessions, timesOfDay } from '../../../lib/womenOnly';

const NUMBER_WORDS = [
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
] as const;

/** British English lists have no comma before "and": "mornings, afternoons and evenings". */
const LIST_LOCALES = { en: 'en-GB', ar: 'ar' } as const;

/** Builds the section's intro from the sessions, so it can't go out of date (FR-004). */
export function useWomenOnlyIntro() {
  const { t, i18n } = useTranslation();
  const language = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : DEFAULT_LANGUAGE;

  return (sessions: readonly WomenOnlySession[]): string => {
    const count = countSessions(sessions);
    const word = NUMBER_WORDS[count - 1];
    const number = word ? t(`womenOnly.numbers.${word}`) : String(count);
    const times = timesOfDay(sessions).map((time) => t(`womenOnly.times.${time}`));
    return t('womenOnly.intro', {
      sessions: t('womenOnly.sessions', { count, number }),
      times: new Intl.ListFormat(LIST_LOCALES[language], { type: 'conjunction' }).format(times),
    });
  };
}
