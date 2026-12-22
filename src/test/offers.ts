import type { Offer } from '../lib/schemas/offers';

/** "YYYY-MM-DD", `days` days from now (UTC). Keep margins of a day or more around Cairo time. */
export function dateFromToday(days: number): string {
  return new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);
}

/** A valid offer for tests: live by default (started yesterday, ends in ten days). */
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
        id: '1-month',
        name: { en: '1 month', ar: 'شهر' },
        regularPrice: 2500,
        discount: { type: 'price', price: 2000 },
        bonusMonths: 0,
        bonusNeedsGroup: false,
      },
      {
        id: '3-months',
        name: { en: '3 months', ar: '3 شهور' },
        regularPrice: 6000,
        discount: { type: 'price', price: 3000 },
        bonusMonths: 1,
        bonusNeedsGroup: true,
      },
    ],
    ...overrides,
  };
}
