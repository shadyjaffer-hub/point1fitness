# Contract: Coaches

## Content

- Schema: `coachesSchema` in `src/lib/schemas/coaches.ts` (see `../data-model.md`).
- Read only through `useCoaches()`, which calls `fetchCoaches()` in `src/lib/api/coaches.ts`. Components never import `coaches.json`.
- Moving to Supabase replaces only the body of `fetchCoaches()`; the schema still parses the result.

## Section and menu

- Id `coaches`, registered in `PAGE_SECTIONS` after `women-only`, label `sections.coaches`.
- `HomePage` renders `<Coaches />` right after `<WomenOnly />`.
- `isCoachesAbsent(query)` is the one rule for both the section and `useMenuSections()`.

| Query state | Section | Menu item |
|---|---|---|
| pending (first load) | label, headline, reserved space, `aria-busy` | shown |
| success, 1 or more coaches | label, headline, every coach in order | shown |
| success, none | not rendered | hidden |
| error, no earlier data | not rendered | hidden |
| error after an earlier success | earlier coaches stay | shown |

## Coach card

| Photo | Frame |
|---|---|
| absent | plain sand frame, hidden from screen readers |
| present | lazy image filling the frame, alt text from the data |
| present, fails to load | same as absent |

Frame size and shape are the same in all three. The card has no link, button or other action.

## Header

The menu is a row from 1024 px (was 960 px) and folds behind the button below that. A feature that adds a menu item checks it still fits at 1024 px in English.
