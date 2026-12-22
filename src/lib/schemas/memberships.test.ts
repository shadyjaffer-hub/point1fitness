import memberships from '../mock/memberships.json';
import { membershipsSchema } from './memberships';

const [plan] = memberships.plans as [(typeof memberships.plans)[number]];
const [perk] = memberships.perks as [(typeof memberships.perks)[number]];
const withPlans = (plans: object[]) => ({ ...memberships, plans });

describe('membershipsSchema', () => {
  it('parses the mock data', () => {
    expect(membershipsSchema.safeParse(memberships).success).toBe(true);
  });

  it('accepts no perks and a perk without a description', () => {
    expect(membershipsSchema.safeParse({ ...memberships, perks: [] }).success).toBe(true);
    expect(
      membershipsSchema.safeParse({ ...memberships, perks: [{ id: 'x', title: perk.title }] })
        .success,
    ).toBe(true);
  });

  it.each([
    ['no plans', withPlans([])],
    ['duplicate plan ids', withPlans([plan, plan])],
    [
      'two best-value plans',
      withPlans([
        { ...plan, id: 'a', bestValue: true },
        { ...plan, id: 'b', bestValue: true },
      ]),
    ],
    ['zero months', withPlans([{ ...plan, months: 0 }])],
    ['fractional months', withPlans([{ ...plan, months: 1.5 }])],
    ['a zero price', withPlans([{ ...plan, regularPrice: 0 }])],
    ['a fractional price', withPlans([{ ...plan, regularPrice: 2500.5 }])],
    ['an empty plan id', withPlans([{ ...plan, id: '' }])],
    ['an empty name', withPlans([{ ...plan, name: { en: '', ar: 'x' } }])],
    ['an unknown plan key', withPlans([{ ...plan, price: 1 }])],
    ['duplicate perk ids', { ...memberships, perks: [perk, perk] }],
    ['an unknown top-level key', { ...memberships, offers: [] }],
  ])('rejects %s', (_label, data) => {
    expect(membershipsSchema.safeParse(data).success).toBe(false);
  });
});
