# Research: Coaches

No `NEEDS CLARIFICATION` remained after `/speckit-clarify`. These are the decisions the plan rests on.

## 1. Where the coaches live

- **Decision**: A new record in the data layer, the same way as 004's transformations: Zod schema `src/lib/schemas/coaches.ts`, mock `src/lib/mock/coaches.json`, `fetchCoaches()` in `src/lib/api/coaches.ts`, and `useCoaches()` with `queryKeys.coaches`. The label, headline and menu text go in the translation files.
- **Rationale**: The admin panel will edit coaches later (`docs/scope.md`). Moving to Supabase then replaces only the body of the fetch function.
- **Alternatives**: Reuse the transformations record or a generic "people" record. Rejected: the fields differ, and the two are edited separately.
- **Naming**: `Coach` is this public content record. The later table is `team_members` (`docs/architecture.md`), unrelated to a `profiles` row with the coach role.

## 2. Photo

- **Decision**: `photo` is optional and uses the shared `photoSchema` (`src/lib/schemas/photo.ts`). The frame is a fixed 4:5 box filled with `--color-sand`, matching the design (about 194 × 242 px on desktop, 161 × 201 px on phones). The image is lazy, with `srcset`, `width` and `height`, `object-fit: cover`, and `object-position: 50% 20%` so faces stay in the frame.
- **Failed photo**: an `onError` handler drops the image, leaving the plain frame. Local state (`useState`) in the coach card, holding the address that failed, so a corrected address is tried again. No existing section does this; 002 and 004 are not changed here.
- **Alternatives**: Extract one shared photo-frame component from 004. Rejected for now: 004's frame carries a Before/After label and chip, so what is shared is a single `<img>`. Worth revisiting if a third section needs it.

## 3. Grid

- **Decision**: Two columns at every width below 900 px, four from 900 px, with `repeat(n, minmax(0, 1fr))` and `align-items: start`. The gap is 1.25rem between phone columns, 1rem on desktop. Content is capped at 75rem like the other sections.
- **Rationale**: 900 px is where the site switches to its desktop spacing. Four columns there are about 197 px each, matching the design's 920 px screen. At 320 px, two columns are about 134 px each, enough for a wrapped name and role.
- **Partial rows** start at the reading start on their own, because grid follows the text direction.

## 4. The header menu needs a later breakpoint

- **Measured** on 2026-12-23 in Chromium with the real fonts, adding a sixth item to the running page:

  | Width | English, 6 items | Arabic, 6 items |
  |---|---|---|
  | 960 px | wraps to two rows (header 68 → 116 px) | one row |
  | 1000 px | one row, no space to spare | one row |
  | 1024 px | one row, 24 px to spare | one row |

- **Decision**: Move the header's row/panel breakpoint from 960 px to 1024 px (`SiteHeader.module.css`, both media queries and the comment; the doc comment in `SiteHeader.tsx`). Between 960 and 1023 px the menu folds behind the button, as it already does below 960 px.
- **Alternatives**: Smaller gaps or text. Rejected: it squeezes the touch targets and only just fits. A shorter label. Rejected: "Online coaching" was chosen in 012.
- **For later**: the next menu item ("Visit us", 009) will not fit at 1024 px in English. 009 must plan for that.

## 5. Section, list and heading

- **Decision**: `<section id="coaches" aria-labelledby>` with an `h2`. Coaches are `<li>` in a `<ul role="list">` (Safari drops list semantics when bullets are removed; 012 does the same). The name is `<strong>`, then the role in a `<p>`, so each item reads name then role. An empty frame is `aria-hidden`.
- Name and role follow the page direction. `dir="auto"` was tried and removed in review: an Arabic role starting with Latin letters ("CrossFit كوتش") moved to the left side of its frame.

## 6. States

- **Decision**: As in 004. `isCoachesAbsent(query)` = settled with nothing to show. The section and `useMenuSections()` both use it. While loading, the label and headline show above a reserved area about one row high. A failed refresh keeps the coaches already on screen.
- **Phones reserve two rows**, because the four sample coaches take two rows there.

## 7. Copy (from the design screens)

Label "Coaches" / "الكوتشز", headline "Meet the team." / "اتعرف على الفريق.", menu "Coaches" / "الكوتشز". Coaches: see `data-model.md`.
