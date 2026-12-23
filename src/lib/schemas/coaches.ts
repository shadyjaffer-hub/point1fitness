import { z } from 'zod';
import { localizedTextSchema } from './localized';
import { photoSchema } from './photo';

/** Line breaks would turn a role into a paragraph; long roles wrap on screen instead. */
const roleSchema = localizedTextSchema.refine(
  (role) => Object.values(role).every((text) => !/[\r\n]/.test(text)),
  { message: 'A role has no line breaks' },
);

/**
 * One coach in "Meet the team" (008). Public marketing content, admin-editable later
 * (docs/scope.md, website content → coaches), not a coach's login account; mock data for now.
 * See specs/008-coaches/data-model.md. Strict, so a mistyped key (e.g. "foto") fails instead of
 * silently showing an empty frame.
 */
export const coachSchema = z.strictObject({
  /** Stable id: a slug in the mock data, a database id later. */
  id: z.string().min(1),
  name: localizedTextSchema,
  /** Free text, e.g. "Head coach · personal training". */
  role: roleSchema,
  /** Absent: a plain frame. Never a stand-in picture of someone else. */
  photo: photoSchema.optional(),
});

/** The list, in display order. May be empty (the section then hides). Ids are unique. */
export const coachesSchema = z
  .array(coachSchema)
  .refine((list) => new Set(list.map((coach) => coach.id)).size === list.length, {
    message: 'Coach ids must be unique',
  });

export type Coach = z.infer<typeof coachSchema>;
