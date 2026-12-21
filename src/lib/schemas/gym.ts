import { z } from 'zod';
import { localizedTextSchema } from './localized';

const timeOfDay = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Expected HH:MM (24-hour)');

export const openingHoursSchema = z.object({
  days: localizedTextSchema,
  opens: timeOfDay,
  closes: timeOfDay,
});

/** International number, digits only, no "+" (E.164 without the plus): what wa.me expects. */
export const whatsappNumberSchema = z
  .string()
  .regex(/^\d{8,15}$/, 'Expected 8–15 digits, country code first, no "+"');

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
});

export type GymInfo = z.infer<typeof gymInfoSchema>;
export type Socials = z.infer<typeof socialsSchema>;
export type SocialNetwork = keyof Socials;
