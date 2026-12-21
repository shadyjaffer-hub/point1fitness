import { z } from 'zod';
import { localizedTextSchema } from './localized';

const timeOfDay = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Expected HH:MM (24-hour)');

/**
 * One line of the opening hours: either open with both times, or closed with neither
 * (specs/002-hero/contracts/hours.md). Strict, so half-filled entries fail to parse.
 */
export const openingHoursSchema = z.union([
  z.strictObject({
    days: localizedTextSchema,
    opens: timeOfDay,
    closes: timeOfDay,
  }),
  z.strictObject({
    days: localizedTextSchema,
    closed: z.literal(true),
  }),
]);

/** A weekly time slot when the whole studio is reserved for women. */
export const womenOnlySessionSchema = z.strictObject({
  days: localizedTextSchema,
  starts: timeOfDay,
  ends: timeOfDay,
});

/**
 * International number, digits only, no "+" (E.164 without the plus): what wa.me expects.
 * Starts with the country code, so never with 0: Egyptian 010… is written 2010….
 */
export const whatsappNumberSchema = z
  .string()
  .regex(/^[1-9]\d{7,14}$/, 'Expected 8–15 digits, country code first (no leading 0), no "+"');

const profileUrl = z.url({ protocol: /^https$/ });

/** A network without a profile is left out, and the footer doesn't show it. */
export const socialsSchema = z.object({
  instagram: profileUrl.optional(),
  facebook: profileUrl.optional(),
  tiktok: profileUrl.optional(),
});

export const gymInfoSchema = z.object({
  phone: z.string().min(1),
  whatsapp: whatsappNumberSchema,
  socials: socialsSchema,
  openingHours: z.array(openingHoursSchema),
  womenOnlyHours: z.array(womenOnlySessionSchema),
});

export type GymInfo = z.infer<typeof gymInfoSchema>;
export type OpeningHoursEntry = z.infer<typeof openingHoursSchema>;
export type WomenOnlySession = z.infer<typeof womenOnlySessionSchema>;
export type Socials = z.infer<typeof socialsSchema>;
export type SocialNetwork = keyof Socials;
