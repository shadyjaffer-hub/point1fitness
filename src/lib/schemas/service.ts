import { z } from 'zod';

/**
 * Services a WhatsApp message can name. Fixed in code for v1 (docs/scope.md: the services
 * strip stays fixed). Display names live in the translation files under services.<id>.
 */
export const serviceSchema = z.enum([
  'personalTraining',
  'gymMembership',
  'classes',
  'nutritionPlans',
  'womenOnlyHours',
  'onlineCoaching',
  'membership3Months',
  'membership1Year',
  'offers',
  'challenges',
]);

export type Service = z.infer<typeof serviceSchema>;
