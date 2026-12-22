import { z } from 'zod';
import { LANGUAGES } from '../../i18n/languages';
import { normalizeEgyptianMobile } from '../phone';

export const LEAD_NAME_MAX = 80;

/**
 * What every lead form asks for (specs/012-online-coaching/data-model.md). The same rules serve
 * the form, `submitLead` and, once leads are saved, the server. No wording here: the form picks
 * its messages by field, in the page's language.
 */
export const leadContactSchema = z.object({
  name: z.string().trim().min(1).max(LEAD_NAME_MAX),
  /** Stored as 11 digits, "01012345678", however it was written. */
  phone: z
    .string()
    .transform(normalizeEgyptianMobile)
    .pipe(z.string().regex(/^01\d{9}$/)),
});

/** What the lead is about. The call-back form (010) adds its own. */
export const leadInterestSchema = z.enum(['online-coaching']);

export const leadSchema = leadContactSchema.extend({
  interest: leadInterestSchema,
  /** The page's language when it was sent, so the coach knows which one to speak. */
  locale: z.enum(LANGUAGES),
});

export type LeadContact = z.infer<typeof leadContactSchema>;
export type LeadInterest = z.infer<typeof leadInterestSchema>;
export type Lead = z.infer<typeof leadSchema>;
