/** Parts of the day, as the studio says them: words for each live in the translation files (hours.period.*). */
export type DayPeriod = 'lateNight' | 'morning' | 'noon' | 'afternoon' | 'evening';

export interface TimeDescription {
  /** 1–12 */
  hour: number;
  /** "30" for 09:30; null on the hour, so "9 AM" rather than "9:00 AM". */
  minute: string | null;
  period: DayPeriod;
}

const HH_MM = /^([01]\d|2[0-3]):([0-5]\d)$/;

function periodOf(hour24: number): DayPeriod {
  if (hour24 < 5) return 'lateNight';
  if (hour24 < 12) return 'morning';
  if (hour24 < 15) return 'noon';
  if (hour24 < 18) return 'afternoon';
  return 'evening';
}

/**
 * Splits a 24-hour "HH:MM" into a 12-hour clock and a part of the day
 * (specs/002-hero/research.md §3). Throws on anything else: the schemas only let HH:MM through.
 */
export function describeTime(hhmm: string): TimeDescription {
  const match = HH_MM.exec(hhmm);
  if (!match) throw new Error(`Expected HH:MM, got "${hhmm}"`);
  const [, hh = '', mm = ''] = match;
  const hour24 = Number(hh);
  const minute = mm === '00' ? null : mm;
  return { hour: hour24 % 12 === 0 ? 12 : hour24 % 12, minute, period: periodOf(hour24) };
}
