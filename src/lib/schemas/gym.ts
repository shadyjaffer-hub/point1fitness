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

/** Studio week order. Day names in both languages live in the translation files (hours.weekday.*). */
export const weekdaySchema = z.enum(['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri']);

/**
 * A weekly time slot when the whole studio is reserved for women, on one or more weekdays. The
 * days are data rather than text so sessions can be counted (specs/007-women-only-hours). A
 * session starts and ends on the same day.
 */
export const womenOnlySessionSchema = z
  .strictObject({
    weekdays: z
      .array(weekdaySchema)
      .min(1)
      .refine((days) => new Set(days).size === days.length, 'A weekday is listed twice'),
    starts: timeOfDay,
    ends: timeOfDay,
  })
  // HH:MM strings sort in time order.
  .refine((session) => session.ends > session.starts, {
    path: ['ends'],
    message: 'Must end after it starts, on the same day',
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

/** A link to one store, or not set. Empty text counts as not set, so a link can just be cleared. */
const storeUrl = (hostname: RegExp) =>
  z
    .union([z.literal('').transform(() => undefined), z.url({ protocol: /^https$/, hostname })])
    .optional();

/** The coaching app's store pages. A store without a link gets no badge (012, FR-024). */
export const appsSchema = z.object({
  appStoreUrl: storeUrl(/^apps\.apple\.com$/),
  googlePlayUrl: storeUrl(/^play\.google\.com$/),
});

export const gymInfoSchema = z.object({
  phone: z.string().min(1),
  whatsapp: whatsappNumberSchema,
  socials: socialsSchema,
  apps: appsSchema,
  openingHours: z.array(openingHoursSchema),
  womenOnlyHours: z.array(womenOnlySessionSchema),
});

export type GymInfo = z.infer<typeof gymInfoSchema>;
export type OpeningHoursEntry = z.infer<typeof openingHoursSchema>;
export type Weekday = z.infer<typeof weekdaySchema>;
export type WomenOnlySession = z.infer<typeof womenOnlySessionSchema>;
export type Socials = z.infer<typeof socialsSchema>;
export type Apps = z.infer<typeof appsSchema>;
export type SocialNetwork = keyof Socials;
