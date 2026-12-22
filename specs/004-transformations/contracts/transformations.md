# Contract: Transformations

## Content

- Schema: `src/lib/schemas/transformations.ts` (`transformationsSchema`; see `data-model.md`). Photos use the shared `photoSchema` (`src/lib/schemas/photo.ts`).
- Read only through `useTransformations()` (TanStack Query, `queryKeys.transformations`), which calls `fetchTransformations()` in `src/lib/api/transformations.ts`. Components never import `transformations.json`.
- Moving to Supabase replaces only the body of `fetchTransformations()`, and the schema still parses the result. The admin's later website-content screen writes the same shape.
- The eyebrow, headline, Before/After labels and menu label are interface text in the translation files, not part of the record.

## Section

- `SECTION_IDS.transformations` = `transformations`, registered in `PAGE_SECTIONS` after `services`, label `sections.transformations`.
- `HomePage` renders `<Transformations />` right after `<ServicesStrip />`.
- The section renders `<section id="transformations" aria-labelledby=…>` with an `h2` headline.

| Query state | Section | Menu item ("Results") |
|---|---|---|
| pending | eyebrow + headline + reserved space | shown |
| success, ≥ 1 entry | eyebrow + headline + all cards, in order | shown |
| success, 0 entries | not rendered | hidden |
| error | not rendered | hidden |

## `useMenuSections()` — `src/routes/public/useMenuSections.ts`

- Returns `PAGE_SECTIONS` minus any section whose content has settled as absent. For now that applies only to `transformations`, using the table above.
- `SiteHeader` and `SiteFooter` use it when no `sections` prop is given. Passing `sections` still overrides it, as tests do.
- **005 Offers** adds its own "only while an offer runs" condition here.
- `ServicesStrip` and `SeeMembershipsButton` keep reading the static `PAGE_SECTIONS`. They are unaffected.
