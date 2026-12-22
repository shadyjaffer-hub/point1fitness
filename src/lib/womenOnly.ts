import type { WomenOnlySession } from './schemas/gym';

/** Parts of the day the women-only intro names; words live in womenOnly.times.*. */
export type TimeOfDay = 'morning' | 'afternoon' | 'evening';

const TIMES_OF_DAY: readonly TimeOfDay[] = ['morning', 'afternoon', 'evening'];

/** Sessions a week: every weekday of every entry counts once (specs/007-women-only-hours FR-004). */
export function countSessions(sessions: readonly WomenOnlySession[]): number {
  return sessions.reduce((total, session) => total + session.weekdays.length, 0);
}

/**
 * By start time: before 12:00, before 17:00, or later. Not describeTime's periods, which word
 * clock times (5 PM is "العصر" there but an evening session here; research §4).
 */
function timeOfDay(starts: string): TimeOfDay {
  if (starts < '12:00') return 'morning';
  if (starts < '17:00') return 'afternoon';
  return 'evening';
}

/** The times of day the sessions start in, each once, from morning to evening. */
export function timesOfDay(sessions: readonly WomenOnlySession[]): TimeOfDay[] {
  const present = new Set(sessions.map((session) => timeOfDay(session.starts)));
  return TIMES_OF_DAY.filter((time) => present.has(time));
}
