import gym from './mock/gym.json';
import { gymInfoSchema, type WomenOnlySession } from './schemas/gym';
import { countSessions, timesOfDay } from './womenOnly';

const mock = gymInfoSchema.parse(gym).womenOnlyHours;
const at = (starts: string, weekdays: WomenOnlySession['weekdays'] = ['sat']) => ({
  weekdays,
  starts,
  ends: '23:00',
});

describe('countSessions', () => {
  it('counts every weekday of every entry', () => {
    expect(countSessions(mock)).toBe(6);
    expect(countSessions([at('09:00')])).toBe(1);
    expect(countSessions([])).toBe(0);
  });

  it('counts a weekday in two entries as two sessions', () => {
    expect(countSessions([at('09:00', ['sat', 'sun']), at('17:00', ['sat'])])).toBe(3);
  });
});

describe('timesOfDay', () => {
  it('names each time once, from morning to evening, whatever the data order', () => {
    expect(timesOfDay(mock)).toEqual(['morning', 'evening']); // the evening entry comes first
    expect(timesOfDay([at('18:00'), at('14:00'), at('09:00'), at('10:00')])).toEqual([
      'morning',
      'afternoon',
      'evening',
    ]);
    expect(timesOfDay([])).toEqual([]);
  });

  it.each([
    ['11:59', 'morning'],
    ['12:00', 'afternoon'],
    ['16:59', 'afternoon'],
    ['17:00', 'evening'],
  ])('puts a %s start in the %s', (starts, expected) => {
    expect(timesOfDay([at(starts)])).toEqual([expected]);
  });
});
