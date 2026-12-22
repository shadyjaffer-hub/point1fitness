import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { DEFAULT_LANGUAGE, isLanguage, type Language } from '../../../i18n/languages';

/**
 * Locales for numbers and dates. Arabic keeps Western digits (0–9), as the rest of the site and
 * the design do (specs/005-offers/research.md §4–§5).
 */
const LOCALES: Record<Language, string> = { en: 'en-GB', ar: 'ar-EG-u-nu-latn' };

export interface OfferFormat {
  language: Language;
  /** 2500 → "2,500". */
  amount: (value: number) => string;
  /** "2026-12-31" → "31 December" / "31 ديسمبر". */
  date: (calendarDate: string) => string;
}

/** Number and date formatting for the offers, in the page's language. */
export function useOfferFormat(): OfferFormat {
  const { i18n } = useTranslation();
  const language = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : DEFAULT_LANGUAGE;

  return useMemo(() => {
    const numbers = new Intl.NumberFormat(LOCALES[language], { maximumFractionDigits: 0 });
    // A calendar date, not an instant: format it in UTC so no time zone shifts the day.
    const dates = new Intl.DateTimeFormat(LOCALES[language], {
      day: 'numeric',
      month: 'long',
      timeZone: 'UTC',
    });
    return {
      language,
      amount: (value) => numbers.format(value),
      date: (calendarDate) => dates.format(new Date(`${calendarDate}T12:00:00Z`)),
    };
  }, [language]);
}

/** 1 → "01". */
export const twoDigits = (value: number) => String(value).padStart(2, '0');
