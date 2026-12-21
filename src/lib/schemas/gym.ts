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
 * The studio's WhatsApp number, as wa.me expects it: digits only, country code first, no "+".
 * For easy editing an Egyptian mobile number may also be written the local way (01029180407);
 * it is turned into the international form (201029180407). Anything else starting with 0 is
 * rejected, because wa.me would read it as the wrong number.
 */
export const whatsappNumberSchema = z
  .string()
  .regex(
    /^(01\d{9}|[1-9]\d{7,14})$/,
    'Expected an Egyptian mobile (01…, 11 digits) or 8–15 digits with the country code, no "+"',
  )
  .transform((number) => (number.startsWith('0') ? `20${number.slice(1)}` : number));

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
