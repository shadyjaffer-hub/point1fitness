import { z } from 'zod';
import { localizedTextSchema } from './localized';

const timeOfDay = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Expected HH:MM (24-hour)');

export const openingHoursSchema = z.object({
  days: localizedTextSchema,
  opens: timeOfDay,
  closes: timeOfDay,
});

export const gymInfoSchema = z.object({
  phone: z.string().min(1),
  openingHours: z.array(openingHoursSchema),
});

export type GymInfo = z.infer<typeof gymInfoSchema>;
