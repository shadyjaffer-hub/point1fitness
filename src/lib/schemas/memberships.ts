import { z } from 'zod';
import { localizedTextSchema } from './localized';

/**
 * A membership plan (006): the one place regular prices live. Offers refer to plans by `id`
 * (specs/006-memberships-offers/data-model.md). Admin-editable later; mock data for now.
 */
export const membershipPlanSchema = z.strictObject({
  /** Stable id (e.g. "1-month"); offers point at it, so it never changes once used. */
  id: z.string().min(1),
  name: localizedTextSchema,
  /** Length in months: the per-month line shows when this is more than 1. */
  months: z.number().int().min(1),
  /** Whole Egyptian pounds. */
  regularPrice: z.number().int().positive(),
  /** The dark "Best value" card. At most one plan. */
  bestValue: z.boolean(),
});

/** One line of "Every membership includes". */
export const perkSchema = z.strictObject({
  id: z.string().min(1),
  title: localizedTextSchema,
  description: localizedTextSchema.optional(),
});

const uniqueIds = (list: readonly { id: string }[]) =>
  new Set(list.map((item) => item.id)).size === list.length;

/** Plans and perks, each in display order. */
export const membershipsSchema = z
  .strictObject({
    plans: z.array(membershipPlanSchema).min(1),
    perks: z.array(perkSchema),
  })
  .refine((data) => uniqueIds(data.plans), {
    message: 'Plan ids must be unique',
    path: ['plans'],
  })
  .refine((data) => uniqueIds(data.perks), {
    message: 'Perk ids must be unique',
    path: ['perks'],
  })
  .refine((data) => data.plans.filter((plan) => plan.bestValue).length <= 1, {
    message: 'At most one plan can be marked best value',
    path: ['plans'],
  });

export type MembershipPlan = z.infer<typeof membershipPlanSchema>;
export type Perk = z.infer<typeof perkSchema>;
export type Memberships = z.infer<typeof membershipsSchema>;
