import { z } from 'zod';
import { localizedTextSchema } from './localized';

/**
 * A calendar date, "YYYY-MM-DD", that exists (no 2026-02-30). Offer dates are studio-local
 * (Africa/Cairo) days, not instants (specs/005-offers/data-model.md, specs/006-memberships-offers/data-model.md).
 */
export const calendarDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD')
  .refine((value) => {
    const [year = 0, month = 0, day = 0] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }, 'Not a real calendar date');

const egp = z.number().int().positive();

/** New price, a percentage off, or no discount (the admin builder's three choices). */
export const offerDiscountSchema = z.discriminatedUnion('type', [
  z.strictObject({ type: z.literal('price'), price: egp }),
  z.strictObject({ type: z.literal('percent'), percent: z.number().int().min(1).max(99) }),
  z.strictObject({ type: z.literal('none') }),
]);

/**
 * One plan in an offer: which membership plan (by id) and what the offer does to it. Regular
 * prices and plan names live once, in the memberships record (006 Clarifications). The check that
 * a new price is below the plan's regular price needs both records, so it runs where they meet
 * (`resolveOfferPlans` in src/lib/memberships.ts) and in src/lib/mock/mockData.test.ts.
 */
export const offerPlanSchema = z
  .strictObject({
    /** A MembershipPlan id (src/lib/schemas/memberships.ts). */
    planId: z.string().min(1),
    discount: offerDiscountSchema,
    /** 0 = no bonus. */
    bonusMonths: z.number().int().min(0),
    /** The bonus applies only when two or more people join together. */
    bonusNeedsGroup: z.boolean(),
  })
  // An entry that changes nothing would still mark the card as "in the offer" (006 FR-012).
  .refine((plan) => plan.discount.type !== 'none' || plan.bonusMonths > 0, {
    message: 'A plan in an offer needs a discount or bonus months',
    path: ['bonusMonths'],
  });

/** An offer (005; plans by id since 006). Admin-editable later (the offers builder); mock data for now. */
export const offerSchema = z
  .strictObject({
    /** Stable id: a slug in the mock data, a database id later. */
    id: z.string().min(1),
    name: localizedTextSchema,
    /** First day, inclusive. */
    startDate: calendarDateSchema,
    /** Last day, inclusive: the offer runs to the end of this day, Cairo time. */
    endDate: calendarDateSchema,
    /** The offer bar's line, e.g. "Save up to 50% on memberships". */
    barText: localizedTextSchema,
    showCountdown: z.boolean(),
    terms: localizedTextSchema,
    /** In display order. */
    plans: z.array(offerPlanSchema).min(1),
  })
  .refine((offer) => offer.endDate >= offer.startDate, {
    message: 'The end date must not be before the start date',
    path: ['endDate'],
  })
  .refine((offer) => new Set(offer.plans.map((plan) => plan.planId)).size === offer.plans.length, {
    message: 'A plan can appear only once in an offer',
    path: ['plans'],
  });

/** Every offer: scheduled, live and ended. The site shows only the live ones. Ids are unique. */
export const offersSchema = z
  .array(offerSchema)
  .refine((list) => new Set(list.map((offer) => offer.id)).size === list.length, {
    message: 'Offer ids must be unique',
  });

export type Offer = z.infer<typeof offerSchema>;
export type OfferPlan = z.infer<typeof offerPlanSchema>;
export type OfferDiscount = z.infer<typeof offerDiscountSchema>;
