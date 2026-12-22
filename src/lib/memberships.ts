import { offerPrice } from './offers';
import type { MembershipPlan } from './schemas/memberships';
import type { Offer } from './schemas/offers';

/**
 * Plan prices and the join between offers and plans (specs/006-memberships-offers/data-model.md →
 * Derived, research §3–§4). Pure functions, no React.
 */

/** "Starting from": the lowest regular price. */
export function startingFrom(plans: readonly Pick<MembershipPlan, 'regularPrice'>[]): number {
  return Math.min(...plans.map((plan) => plan.regularPrice));
}

/** The price per month, in whole pounds (10,000 over 12 months → 833). Shown only when months > 1. */
export function perMonth(plan: Pick<MembershipPlan, 'regularPrice' | 'months'>): number {
  return Math.round(plan.regularPrice / plan.months);
}

/** The saving as a whole percent, from the prices shown (2,500 → 2,000 = 20). */
export function savePercent(regularPrice: number, price: number): number {
  return Math.round(((regularPrice - price) / regularPrice) * 100);
}

/** One plan as an offer shows it. */
export interface OfferedPlan {
  regularPrice: number;
  /** What the member pays during the offer. */
  price: number;
  /** True when `price` is below the regular price: show "Was" and "Save N%". */
  discounted: boolean;
  savePercent: number;
  bonusMonths: number;
  bonusNeedsGroup: boolean;
}

/**
 * The plans an offer covers, by plan id, priced from the plans' regular prices. Skips an entry whose
 * plan isn't in the list or whose new price isn't below the regular price, so a bad edit never shows
 * a price for a plan the studio doesn't sell, or a "discount" that costs more (spec Edge Cases).
 * A plan missing from the result shows at its regular price (006 Clarifications).
 */
export function resolveOfferPlans(
  offer: Pick<Offer, 'plans'>,
  plans: readonly MembershipPlan[],
): Map<string, OfferedPlan> {
  const regularPrices = new Map(plans.map((plan) => [plan.id, plan.regularPrice]));
  const result = new Map<string, OfferedPlan>();
  for (const entry of offer.plans) {
    const regularPrice = regularPrices.get(entry.planId);
    if (regularPrice === undefined) continue;
    if (entry.discount.type === 'price' && entry.discount.price >= regularPrice) continue;
    const price = offerPrice({ regularPrice, discount: entry.discount });
    result.set(entry.planId, {
      regularPrice,
      price,
      discounted: price < regularPrice,
      savePercent: savePercent(regularPrice, price),
      bonusMonths: entry.bonusMonths,
      bonusNeedsGroup: entry.bonusNeedsGroup,
    });
  }
  return result;
}
