import { z } from 'zod';

/** Only used by the temporary setup-check form on the home page. */
export const setupCheckFormSchema = z.object({
  name: z.string().trim().min(2),
});

export type SetupCheckForm = z.infer<typeof setupCheckFormSchema>;
