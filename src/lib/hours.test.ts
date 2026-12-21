import { describeTime } from './hours';

describe('describeTime', () => {
  it.each([
    ['00:00', 12, null, 'lateNight'],
    ['09:00', 9, null, 'morning'],
    ['12:00', 12, null, 'noon'],
    ['13:00', 1, null, 'noon'],
    ['17:00', 5, null, 'afternoon'],
    ['20:00', 8, null, 'evening'],
    ['23:00', 11, null, 'evening'],
    ['09:30', 9, '30', 'morning'],
  ])('%s → %s %s %s', (input, hour, minute, period) => {
    expect(describeTime(input)).toEqual({ hour, minute, period });
  });

  it('throws on anything but HH:MM', () => {
    expect(() => describeTime('9:00')).toThrow();
    expect(() => describeTime('24:00')).toThrow();
  });
});
