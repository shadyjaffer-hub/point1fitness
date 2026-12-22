import offers from '../mock/offers.json';
import { offersSchema } from './offers';

const [winter] = offers as [(typeof offers)[number], ...typeof offers];
const [plan] = winter.plans;
const withPlan = (changes: object) => [{ ...winter, plans: [{ ...plan, ...changes }] }];

describe('offersSchema', () => {
  it('parses the mock data', () => {
    expect(offersSchema.safeParse(offers).success).toBe(true);
  });

  it('accepts a one-day offer and each discount type', () => {
    expect(
      offersSchema.safeParse([{ ...winter, startDate: '2026-12-25', endDate: '2026-12-25' }])
        .success,
    ).toBe(true);
    expect(
      offersSchema.safeParse(withPlan({ discount: { type: 'percent', percent: 20 } })).success,
    ).toBe(true);
    expect(
      offersSchema.safeParse(withPlan({ discount: { type: 'none' }, bonusMonths: 1 })).success,
    ).toBe(true);
  });

  it.each([
    ['an end before the start', [{ ...winter, startDate: '2026-12-10', endDate: '2026-12-09' }]],
    ['an impossible date', [{ ...winter, endDate: '2026-02-30' }]],
    ['a badly written date', [{ ...winter, startDate: '1/12/2026' }]],
    ['a new price of zero', withPlan({ discount: { type: 'price', price: 0 } })],
    ['a fractional new price', withPlan({ discount: { type: 'price', price: 2000.5 } })],
    ['an empty plan id', withPlan({ planId: '' })],
    ['a regular price on the entry (it lives in the plans list)', withPlan({ regularPrice: 2500 })],
    ['0% off', withPlan({ discount: { type: 'percent', percent: 0 } })],
    ['100% off', withPlan({ discount: { type: 'percent', percent: 100 } })],
    ['negative bonus months', withPlan({ bonusMonths: -1 })],
    [
      'an entry with no discount and no bonus (it changes nothing)',
      withPlan({ discount: { type: 'none' }, bonusMonths: 0 }),
    ],
    ['no plans', [{ ...winter, plans: [] }]],
    ['the same plan twice', [{ ...winter, plans: [plan, plan] }]],
    ['duplicate offer ids', [winter, winter]],
    ['an unknown key', [{ ...winter, endsOn: '2026-12-31' }]],
    ['an unknown discount type', withPlan({ discount: { type: 'free' } })],
    ['an empty name', [{ ...winter, name: { en: '', ar: 'x' } }]],
  ])('rejects %s', (_label, data) => {
    expect(offersSchema.safeParse(data).success).toBe(false);
  });
});
