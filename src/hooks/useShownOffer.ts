import { useMemo } from 'react';
import { resolveOfferPlans, type OfferedPlan } from '../lib/memberships';
import type { LiveOffer } from '../lib/offers';
import type { MembershipPlan } from '../lib/schemas/memberships';
import { useMemberships } from './useMemberships';
import { useLiveOffers } from './useOffers';

export interface ShownOffer {
  offer: LiveOffer;
  /** The plans it changes, by plan id (resolveOfferPlans); never empty. */
  plans: Map<string, OfferedPlan>;
}

/**
 * The one offer the page shows (006 FR-013): the soonest-ending live offer that changes at least
 * one plan. An offer whose every entry is skipped (unknown plan, or a "new price" not below the
 * regular price) would advertise nothing, so it is passed over (spec Edge Cases). Undefined while
 * the plans load, once they have failed (the section isn't on the page, so the bar's link would
 * lead nowhere), or when no such offer is live. The offer bar and the Memberships section both
 * read this, so they always show the same offer.
 */
export function useShownOffer(): ShownOffer | undefined {
  const { offers } = useLiveOffers();
  const { data } = useMemberships();
  return useMemo(() => pickShownOffer(offers, data?.plans), [offers, data]);
}

/** The first offer (in the given order) that changes at least one of the plans. */
export function pickShownOffer(
  offers: readonly LiveOffer[],
  plans: readonly MembershipPlan[] | undefined,
): ShownOffer | undefined {
  if (!plans) return undefined;
  for (const offer of offers) {
    const offered = resolveOfferPlans(offer, plans);
    if (offered.size > 0) return { offer, plans: offered };
  }
  return undefined;
}
