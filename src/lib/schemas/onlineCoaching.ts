import { z } from 'zod';
import { localizedTextSchema } from './localized';

/** The benefit icons drawn in code (src/routes/public/online-coaching/Benefits.tsx). */
export const benefitIconSchema = z.enum(['training', 'nutrition', 'checkIn', 'chat']);

const benefitSchema = z.strictObject({
  id: z.string().min(1),
  icon: benefitIconSchema,
  title: localizedTextSchema,
  text: localizedTextSchema,
});

const stepSchema = z.strictObject({
  id: z.string().min(1),
  text: localizedTextSchema,
});

const uniqueIds = (list: readonly { id: string }[]) =>
  new Set(list.map((item) => item.id)).size === list.length;

/**
 * The online coaching section's content (012): admin-editable later, mock data for now
 * (specs/012-online-coaching/data-model.md). Interface text (form, "How it works") stays in the
 * translation files.
 */
export const onlineCoachingSchema = z.strictObject({
  eyebrow: localizedTextSchema,
  /** May hold a line break. */
  headline: localizedTextSchema,
  intro: localizedTextSchema,
  /** "Starting from", in whole Egyptian pounds. The only place this price lives. */
  monthlyPrice: z.number().int().positive(),
  /** In display order. */
  benefits: z.array(benefitSchema).min(1).refine(uniqueIds, 'Benefit ids must be unique'),
  /** In order; numbered by position. */
  steps: z.array(stepSchema).min(1).refine(uniqueIds, 'Step ids must be unique'),
});

export type OnlineCoaching = z.infer<typeof onlineCoachingSchema>;
export type Benefit = OnlineCoaching['benefits'][number];
export type BenefitIcon = z.infer<typeof benefitIconSchema>;
export type Step = OnlineCoaching['steps'][number];
