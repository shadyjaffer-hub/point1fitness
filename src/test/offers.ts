import type { Offer } from '../lib/schemas/offers';

/** "YYYY-MM-DD", `days` days from now (UTC). Keep margins of a day or more around Cairo time. */
export function dateFromToday(days: number): string {
  return new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);
}

/**
 * A valid offer for tests: live by default (started two days ago, ends in ten days). Its plan ids
 * match makeMemberships() (src/test/memberships.ts).
 */
export function makeOffer(overrides: Partial<Offer> = {}): Offer {
  return {
    id: 'winter',
    name: { en: 'Winter offer', ar: 'عرض الشتا' },
    startDate: dateFromToday(-2),
    endDate: dateFromToday(10),
    barText: { en: 'Save up to 50% on memberships', ar: 'وفّر لحد 50% على الاشتراكات' },
    showCountdown: true,
    terms: { en: 'Bonus months need two people.', ar: 'الشهور الهدية لاتنين.' },
    plans: [
      {
        planId: '1-month',
        discount: { type: 'price', price: 2000 },
        bonusMonths: 0,
        bonusNeedsGroup: false,
      },
      {
        planId: '3-months',
        discount: { type: 'price', price: 3000 },
        bonusMonths: 1,
        bonusNeedsGroup: true,
      },
    ],
    ...overrides,
  };
}
