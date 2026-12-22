import memberships from './memberships.json';
import offers from './offers.json';
import { resolveOfferPlans } from '../memberships';
import { membershipsSchema } from '../schemas/memberships';
import { offersSchema } from '../schemas/offers';

/**
 * The checks that need both records (specs/006-memberships-offers/research §3): every offer entry
 * refers to a real plan, and no entry would be skipped on the page.
 */
describe('mock offers against mock plans', () => {
  const plans = membershipsSchema.parse(memberships).plans;
  const parsedOffers = offersSchema.parse(offers);
  const planIds = new Set(plans.map((plan) => plan.id));

  it.each(parsedOffers.map((offer) => [offer.id, offer] as const))(
    '%s refers only to existing plans, with every entry shown',
    (_id, offer) => {
      for (const entry of offer.plans) expect(planIds).toContain(entry.planId);
      expect(resolveOfferPlans(offer, plans).size).toBe(offer.plans.length);
    },
  );
});
