import { perMonth, resolveOfferPlans, savePercent, startingFrom } from './memberships';
import { makeMemberships } from '../test/memberships';
import type { OfferPlan } from './schemas/offers';

const { plans } = makeMemberships();
const entry = (planId: string, discount: OfferPlan['discount'], bonusMonths = 0): OfferPlan => ({
  planId,
  discount,
  bonusMonths,
  bonusNeedsGroup: bonusMonths > 0,
});

describe('startingFrom', () => {
  it('is the lowest regular price, whatever the order', () => {
    expect(startingFrom(plans)).toBe(2500);
    expect(startingFrom([...plans].reverse())).toBe(2500);
  });
});

describe('perMonth', () => {
  it('divides by the months, rounded to whole pounds', () => {
    expect(perMonth({ regularPrice: 6000, months: 3 })).toBe(2000);
    expect(perMonth({ regularPrice: 10000, months: 12 })).toBe(833);
    expect(perMonth({ regularPrice: 2500, months: 1 })).toBe(2500);
  });
});

describe('savePercent', () => {
  it('is a whole percent of the regular price', () => {
    expect(savePercent(2500, 2000)).toBe(20);
    expect(savePercent(10000, 5000)).toBe(50);
    expect(savePercent(6000, 4000)).toBe(33);
    expect(savePercent(2500, 2500)).toBe(0);
  });
});

describe('resolveOfferPlans', () => {
  it('prices a new price from the plan’s regular price', () => {
    const result = resolveOfferPlans(
      { plans: [entry('3-months', { type: 'price', price: 3000 }, 1)] },
      plans,
    );
    expect(result.get('3-months')).toEqual({
      regularPrice: 6000,
      price: 3000,
      discounted: true,
      savePercent: 50,
      bonusMonths: 1,
      bonusNeedsGroup: true,
    });
  });

  it('takes a percentage off, rounded to whole pounds', () => {
    const result = resolveOfferPlans(
      { plans: [entry('1-year', { type: 'percent', percent: 15 })] },
      [{ ...plans[2]!, regularPrice: 9999 }],
    );
    expect(result.get('1-year')).toMatchObject({ price: 8499, discounted: true, savePercent: 15 });
  });

  it('keeps the regular price with no discount (a bonus-only entry)', () => {
    const result = resolveOfferPlans({ plans: [entry('1-month', { type: 'none' }, 1)] }, plans);
    expect(result.get('1-month')).toMatchObject({
      price: 2500,
      discounted: false,
      savePercent: 0,
      bonusMonths: 1,
    });
  });

  it('leaves out plans the offer doesn’t cover', () => {
    const result = resolveOfferPlans({ plans: [entry('1-year', { type: 'none' })] }, plans);
    expect([...result.keys()]).toEqual(['1-year']);
  });

  it('skips an entry for an unknown plan', () => {
    const result = resolveOfferPlans({ plans: [entry('6-months', { type: 'none' })] }, plans);
    expect(result.size).toBe(0);
  });

  it('skips a new price that is not below the regular price', () => {
    const result = resolveOfferPlans(
      {
        plans: [
          entry('1-month', { type: 'price', price: 2500 }),
          entry('3-months', { type: 'price', price: 7000 }),
        ],
      },
      plans,
    );
    expect(result.size).toBe(0);
  });
});
