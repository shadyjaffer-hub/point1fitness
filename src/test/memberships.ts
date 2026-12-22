import type { Memberships } from '../lib/schemas/memberships';

/** Valid memberships for tests: the three plans from the design and two perks. */
export function makeMemberships(overrides: Partial<Memberships> = {}): Memberships {
  return {
    plans: [
      {
        id: '1-month',
        name: { en: '1 month', ar: 'شهر' },
        months: 1,
        regularPrice: 2500,
        bestValue: false,
      },
      {
        id: '3-months',
        name: { en: '3 months', ar: '3 شهور' },
        months: 3,
        regularPrice: 6000,
        bestValue: false,
      },
      {
        id: '1-year',
        name: { en: '1 year', ar: 'سنة' },
        months: 12,
        regularPrice: 10000,
        bestValue: true,
      },
    ],
    perks: [
      {
        id: 'inbody',
        title: { en: 'Unlimited InBody scans', ar: 'تحليل InBody غير محدود' },
        description: { en: 'Track your body.', ar: 'تابع جسمك.' },
      },
      { id: 'parking', title: { en: 'Parking', ar: 'باركنج' } },
    ],
    ...overrides,
  };
}
