import { z } from 'zod';
import { localizedTextSchema } from './localized';

/**
 * A site-relative path ("/images/…") or an https URL (later: an admin upload in storage).
 * "//" and "/\" are refused: browsers read both as another site.
 */
const imageUrl = z
  .string()
  .refine((url) => /^\/(?![/\\])\S*$/.test(url) || /^https:\/\/\S+$/.test(url), {
    message: 'Expected a site-relative path or an https URL',
  });

export const heroPhotoSchema = z.object({
  /** The same image at one or more widths, for srcset. */
  sources: z.array(z.object({ url: imageUrl, width: z.int().positive() })).min(1),
  /** Intrinsic size, used to reserve space before the image loads. */
  width: z.int().positive(),
  height: z.int().positive(),
  alt: localizedTextSchema,
});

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
