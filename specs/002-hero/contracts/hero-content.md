# Contract: Hero content

The hero's eyebrow, headline, intro and photo are a data record, so the admin dashboard's website-content screen can edit them later (user decision 2026-12-21).

- Schema: `src/lib/schemas/hero.ts` (`heroContentSchema`, see `data-model.md`). Text fields are `{ ar, en }`.
- Read only through `useHeroContent()` (TanStack Query, `queryKeys.heroContent`) → `fetchHeroContent()` in `src/lib/api/hero.ts`. Components never import `hero.json`.
- Moving to Supabase replaces only the body of `fetchHeroContent()`; the schema still parses the result. That later step needs a table, a migration and RLS (public read, admin write), and photo upload to storage producing the same `photo.sources` shape.
- Interface text (button labels, hours wording) is not part of this record; it stays in the translation files.
