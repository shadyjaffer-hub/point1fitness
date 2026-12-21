import gym from '../mock/gym.json';
import { gymInfoSchema, openingHoursSchema } from './gym';

const days = { en: 'Friday', ar: 'الجمعة' };

describe('gymInfoSchema', () => {
  it('parses the mock data, with the real hours', () => {
    const info = gymInfoSchema.parse(gym);
    expect(info.openingHours).toEqual([
      { days: { en: 'Sat – Thu', ar: 'من السبت للخميس' }, opens: '13:00', closes: '23:00' },
      { days, closed: true },
    ]);
    expect(info.womenOnlyHours).toHaveLength(2);
  });

  it('accepts an empty women-only list', () => {
    expect(gymInfoSchema.safeParse({ ...gym, womenOnlyHours: [] }).success).toBe(true);
  });
});

describe('openingHoursSchema', () => {
  it('accepts an open entry and a closed entry', () => {
    expect(openingHoursSchema.safeParse({ days, opens: '13:00', closes: '23:00' }).success).toBe(
      true,
    );
    expect(openingHoursSchema.safeParse({ days, closed: true }).success).toBe(true);
  });

  it.each([
    ['a closed entry with times', { days, closed: true, opens: '13:00', closes: '23:00' }],
    ['an open entry missing a time', { days, opens: '13:00' }],
    ['an unknown key', { days, opens: '13:00', closes: '23:00', note: 'x' }],
    ['closed set to false', { days, closed: false }],
    ['a time that is not HH:MM', { days, opens: '1 PM', closes: '23:00' }],
  ])('rejects %s', (_, entry) => {
    expect(openingHoursSchema.safeParse(entry).success).toBe(false);
  });
});
