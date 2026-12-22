# Research: Transformations

No `NEEDS CLARIFICATION` remained after `/speckit-clarify`. These are the design decisions the plan rests on.

## 1. Where the content lives

- **Decision**: A transformations record in the data layer, the same way as 002's hero content: Zod schema `src/lib/schemas/transformations.ts`, mock `src/lib/mock/transformations.json`, fetch `fetchTransformations()` in `src/lib/api/transformations.ts`, hook `useTransformations()` (TanStack Query, `queryKeys.transformations`). The eyebrow, headline, Before/After labels and menu label go in the translation files (Clarifications).
- **Rationale**: The admin panel edits transformations later (`docs/scope.md`), and 002 already set this pattern. Moving to Supabase then only replaces the body of the fetch function.
- **Alternatives**: Put the cards in the translation files. Rejected: the admin panel can't edit those, and the brief asks for data.

## 2. Record shape: a list, entries with an id

- **Decision**: The record is a JSON array of entries. Each entry has a stable `id` string (a slug for now, a UUID once it lives in the database), `name` and `result` (`{ ar, en }`), and optional `before` and `after` photos.
- **Rationale**: Order in the array is display order (FR-003). The `id` gives React a stable key and gives the admin panel a way to point at an entry, so the code never keys by index. An empty array is valid, and the section then hides (FR-014).
- **Alternatives**: Wrap the list in an object with heading fields. Rejected: the heading is fixed copy (Clarifications Q4). Use a numeric `order` field. Rejected for now: the array order is enough, and the admin's database can add one when it needs to.

## 3. Photos are optional, and the photo schema is shared with the hero

- **Decision**: Move 002's `imageUrl` refinement and photo object (`sources[]`, `width`, `height`, `alt`) from `src/lib/schemas/hero.ts` into `src/lib/schemas/photo.ts` as `photoSchema`. `hero.ts` re-exports it as `heroPhotoSchema`, so 002's code and tests don't change. In a transformation, `before` and `after` are each `photoSchema.optional()`. The mock data has neither (Clarifications Q1).
- **Rationale**: Both features use one photo shape, so one validator also covers the "//" and "/\" off-site path check. Making the photos optional lets the plain frames ship now, and a real photo later is a data change.
- **Alternatives**: A placeholder image file. Rejected: Q1 chose plain frames. A `placeholder: true` flag. Rejected: an absent photo already says that.

## 4. Frame rendering

- **Decision**: Each frame is a fixed-ratio box (`aspect-ratio: 3 / 4`, about the design's proportion) filled with `--color-sand`. A present photo is an `<img>` with `srcset`/`sizes`, `width`/`height` from the data, `loading="lazy"`, `decoding="async"` and `object-fit: cover`. The "Before" / "After" label sits in the frame's bottom start corner. Without a photo the label is the only content, so screen readers just read "Before"/"After", and the alt text is on the image when there is one (FR-009).
- **Contrast**: On sand (#e9e4db), the label is `--color-muted` (#5e5850), about 5.6:1, so it passes AA. A label on top of a real photo gets a small light chip behind it, so it stays readable on any image.
- **iOS 15**: `aspect-ratio` works from Safari 15, and `object-fit` is long-standing. No `:dir()`.

## 5. Grid breakpoints

- **Decision**: One column below 640 px, two from 640 px, three from 1024 px (CSS grid, `repeat(n, minmax(0, 1fr))`). Content width is capped like the other sections (`max-inline-size: 75rem`). With fewer cards than columns, cards keep their column width and start from the reading-start side, because grid flows from the start in both directions.
- **Rationale**: At 640 px each of two cards is about 290 px wide, which is enough for two frames and the name/result row. At 1024 px each of three is about 300 px. Below those widths the frames get too narrow to read.

## 6. Menu item when the section is absent (spec Edge Cases)

- **Decision**: Add `useMenuSections()` in `src/routes/public/useMenuSections.ts`. It returns `PAGE_SECTIONS` minus `transformations` when the query has *settled* with no entries or failed. While the query is loading, the item stays. `SiteHeader` and `SiteFooter` use it when no `sections` prop is passed (tests still pass their own). `ServicesStrip` and `SeeMembershipsButton` keep reading the static `PAGE_SECTIONS`, because whether a section is registered doesn't depend on its data.
- **Rationale**: The spec says the menu must not point at a missing anchor. 005 Offers needs the same rule ("added only while an offer runs", 001 contract), so this hook is where 005 adds its condition. The change is small: two default arguments in 001's shell.
- **Alternatives**: Always render an empty anchor. Rejected: "Results" would then scroll to the next section with no results in it. Leave the dead link. Rejected by the spec.

## 7. Loading state

- **Decision**: While the query is pending, render the section with its eyebrow and headline and an empty list area with a reserved minimum height (one card row). On success, render the cards. On empty or error, render nothing (FR-014). Mock data resolves in the same tick, so in practice the loading state lasts one frame. It matters for the later network fetch and for a `#transformations` link opened directly.

## 8. Section id and heading level

- **Decision**: The id is `transformations`, added as `SECTION_IDS.transformations`. The label key is `sections.transformations` ("Results" / "النتائج"). The headline is an `h2` (the hero holds the page's only `h1`) and labels the `<section>` through `aria-labelledby`. Cards are `<li>` in a `<ul>`. The name is a `<p>`/`<strong>` rather than a heading, so the outline stays short.

## 9. Arabic copy

From the AR design: eyebrow "النتائج", headline "ناس التزمت وفرقت.", labels "قبل" / "بعد", menu "النتائج". Mock entries: "سارة م." "8 كيلو أقل · 12 أسبوع", "كريم ع." "5 كيلو عضل زيادة · 16 أسبوع", "نور هـ." "10% دهون أقل · 10 أسابيع".

The design's Arabic results start with "−" or "+" ("−8 كيلو"). Checked in the browser on 2026-12-22: in RTL the leading sign renders on the far side of the digits ("8−"), even with `dir="auto"` on the result. So the fix is in the data: Arabic results start with the number (data-model.md). `dir="auto"` stays, so a result typed in the other script lays out in its own direction.
