import { z } from 'zod';
import { localizedTextSchema } from './localized';
import { photoSchema } from './photo';

/**
 * One before/after case study (004). Admin-editable later (docs/scope.md, website content →
 * transformations); mock data for now. See specs/004-transformations/data-model.md.
 * Strict, so a mistyped key (e.g. "befor") fails instead of silently showing an empty frame.
 */
export const transformationSchema = z.strictObject({
  /** Stable id: a slug in the mock data, a database id later. */
  id: z.string().min(1),
  /** First name and last initial, e.g. "Sara M.". */
  name: localizedTextSchema,
  /** Free text, e.g. "−8 kg · 12 weeks". */
  result: localizedTextSchema,
  /** Absent: the card shows a plain frame (no stand-in images until members consent). */
  before: photoSchema.optional(),
  after: photoSchema.optional(),
});

/** The list, in display order. May be empty (the section then hides). Ids are unique. */
export const transformationsSchema = z
  .array(transformationSchema)
  .refine((list) => new Set(list.map((entry) => entry.id)).size === list.length, {
    message: 'Transformation ids must be unique',
  });

export type Transformation = z.infer<typeof transformationSchema>;
