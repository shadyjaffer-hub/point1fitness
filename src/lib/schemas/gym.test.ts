import gym from '../mock/gym.json';
import { appsSchema, gymInfoSchema, openingHoursSchema, womenOnlySessionSchema } from './gym';

const days = { en: 'Friday', ar: 'الجمعة' };

describe('gymInfoSchema', () => {
  it('parses the mock data, with the real hours', () => {
    const info = gymInfoSchema.parse(gym);
    expect(info.openingHours).toEqual([
      { days: { en: 'Sat – Thu', ar: 'من السبت للخميس' }, opens: '13:00', closes: '23:00' },
      { days, closed: true },
    ]);
    expect(info.womenOnlyHours).toEqual([
      { weekdays: ['sat', 'sun', 'tue'], starts: '17:00', ends: '20:00' },
      { weekdays: ['mon', 'wed', 'thu'], starts: '09:00', ends: '13:00' },
    ]);
  });

  it('accepts an empty women-only list', () => {
    expect(gymInfoSchema.safeParse({ ...gym, womenOnlyHours: [] }).success).toBe(true);
  });
});

describe('appsSchema', () => {
  const appStoreUrl = 'https://apps.apple.com/app/id6846859378';
  const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.um.point1coaching';

  it('has both stores in the mock data', () => {
    expect(gymInfoSchema.parse(gym).apps).toEqual({ appStoreUrl, googlePlayUrl });
  });

  it('treats a missing or empty link as not set', () => {
    expect(appsSchema.parse({}).googlePlayUrl).toBeUndefined();
    const apps = appsSchema.parse({ appStoreUrl, googlePlayUrl: '' });
    expect(apps.appStoreUrl).toBe(appStoreUrl);
    expect(apps.googlePlayUrl).toBeUndefined();
  });

  it.each([
    ['the stores swapped', { appStoreUrl: googlePlayUrl, googlePlayUrl: appStoreUrl }],
    ['a link that is not secure', { appStoreUrl: 'http://apps.apple.com/app/id6846859378' }],
    ['another site', { googlePlayUrl: 'https://play.google.com.example.com/store' }],
    ['text that is not a link', { appStoreUrl: 'soon' }],
  ])('rejects %s', (_, apps) => {
    expect(appsSchema.safeParse(apps).success).toBe(false);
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

describe('womenOnlySessionSchema', () => {
  const session = { weekdays: ['sat', 'sun'], starts: '09:00', ends: '13:00' };

  it('accepts a session on one or more weekdays', () => {
    expect(womenOnlySessionSchema.safeParse(session).success).toBe(true);
    expect(womenOnlySessionSchema.safeParse({ ...session, weekdays: ['fri'] }).success).toBe(true);
  });

  it.each([
    ['no weekdays', { ...session, weekdays: [] }],
    ['a repeated weekday', { ...session, weekdays: ['sat', 'sun', 'sat'] }],
    ['an unknown weekday', { ...session, weekdays: ['Saturday'] }],
    ['the old days text', { days, starts: '09:00', ends: '13:00' }],
    ['days text next to weekdays', { ...session, days }],
    ['an end equal to the start', { ...session, ends: '09:00' }],
    ['an end past midnight', { ...session, starts: '22:00', ends: '01:00' }],
  ])('rejects %s', (_, entry) => {
    expect(womenOnlySessionSchema.safeParse(entry).success).toBe(false);
  });
});
