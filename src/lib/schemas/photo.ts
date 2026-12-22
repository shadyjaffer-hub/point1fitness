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

/**
 * A photo shipped with the site or uploaded later: the hero's (002) and the transformations'
 * before/after photos (004) share this shape.
 */
export const photoSchema = z.object({
  /** The same image at one or more widths, for srcset. */
  sources: z.array(z.object({ url: imageUrl, width: z.int().positive() })).min(1),
  /** Intrinsic size, used to reserve space before the image loads. */
  width: z.int().positive(),
  height: z.int().positive(),
  alt: localizedTextSchema,
});

export type Photo = z.infer<typeof photoSchema>;
