import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { DEFAULT_LANGUAGE, isLanguage } from '../i18n/languages';
import { describeTime } from '../lib/hours';
import type { OpeningHoursEntry, WomenOnlySession } from '../lib/schemas/gym';
import { localize } from '../lib/schemas/localized';

/**
 * Hours as text in the current language, so every section words them the same way
 * (specs/002-hero/contracts/hours.md).
 */
export function useHoursText() {
  const { t, i18n } = useTranslation();
  const language = isLanguage(i18n.resolvedLanguage) ? i18n.resolvedLanguage : DEFAULT_LANGUAGE;

  return useMemo(() => {
    function time(hhmm: string): string {
      const { hour, minute, period } = describeTime(hhmm);
      const periodText = t(`hours.period.${period}`);
      return minute
        ? t('hours.timeWithMinutes', { hour, minute, period: periodText })
        : t('hours.time', { hour, period: periodText });
    }

    function range(from: string, to: string): string {
      return t('hours.range', { from: time(from), to: time(to) });
    }

    function entry(item: OpeningHoursEntry): string {
      const days = localize(item.days, language);
      if ('closed' in item) return t('hours.closed', { days });
      return t('hours.entry', { days, range: range(item.opens, item.closes) });
    }

    function session(item: WomenOnlySession): string {
      return t('hours.entry', {
        days: localize(item.days, language),
        range: range(item.starts, item.ends),
      });
    }

    return { time, range, entry, session };
  }, [t, language]);
}
