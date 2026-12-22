import mock from '../mock/onlineCoaching.json';
import { onlineCoachingSchema } from './onlineCoaching';

const [benefit] = mock.benefits;
const [step] = mock.steps;

describe('onlineCoachingSchema', () => {
  it('accepts the mock data', () => {
    expect(onlineCoachingSchema.parse(mock)).toEqual(mock);
  });

  it.each([
    ['a missing language', { headline: { en: 'Train' } }],
    ['an empty text', { intro: { en: 'Text', ar: '' } }],
    ['a price of 0', { monthlyPrice: 0 }],
    ['a price with decimals', { monthlyPrice: 1500.5 }],
    ['a price as text', { monthlyPrice: '1,500' }],
    ['no benefits', { benefits: [] }],
    ['an unknown icon', { benefits: [{ ...benefit, icon: 'star' }] }],
    ['a repeated benefit id', { benefits: [benefit, benefit] }],
    ['no steps', { steps: [] }],
    ['a repeated step id', { steps: [step, step] }],
    ['an unknown key', { price: 1500 }],
  ])('rejects %s', (_label, change) => {
    expect(onlineCoachingSchema.safeParse({ ...mock, ...change }).success).toBe(false);
  });
});
