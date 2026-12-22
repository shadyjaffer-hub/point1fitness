import { z } from 'zod';
import { localizedTextSchema } from './localized';
import { photoSchema } from './photo';

/** The hero's photo: the shared photo shape (src/lib/schemas/photo.ts). */
export const heroPhotoSchema = photoSchema;

/**
 * The hero's content: admin-editable later (docs/scope.md, website content), mock data for now.
 * See specs/002-hero/contracts/hero-content.md. Interface text (button labels, hours wording)
 * stays in the translation files.
 */
export const heroContentSchema = z.object({
  eyebrow: localizedTextSchema,
  headline: localizedTextSchema,
  intro: localizedTextSchema,
  photo: heroPhotoSchema,
});

export type HeroContent = z.infer<typeof heroContentSchema>;
export type HeroPhoto = z.infer<typeof heroPhotoSchema>;
