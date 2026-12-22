---
description: "Tasks for 004 Transformations"
---

# Tasks: Transformations

**Input**: Design documents from `specs/004-transformations/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/transformations.md, quickstart.md

**Tests**: Included. The plan and quickstart call for tests of the schema (the admin panel writes this shape later), of the section's states, and of the menu hook, because 005 Offers reuses it.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: US1 = see the transformations, US2 = "Results" in the menus

---

## Phase 1: Setup

- [X] T001 [P] Add translations in both `src/i18n/en/common.json` and `src/i18n/ar/common.json`: `sections.transformations`, `transformations.eyebrow`, `transformations.headline`, `transformations.before`, `transformations.after`, using the values in data-model.md → Interface text. Arabic must have every key English has

---

## Phase 2: Foundational (blocks all stories)

- [X] T002 Move the `imageUrl` refinement and the photo object from `src/lib/schemas/hero.ts` into a new `src/lib/schemas/photo.ts`, exporting `photoSchema` and `Photo` (data-model.md `Photo.sources`, `Photo.width`, `Photo.height`, `Photo.alt`). In `hero.ts`, keep `heroPhotoSchema` (`= photoSchema`) and `HeroPhoto` exported, so 002's code and `src/lib/schemas/hero.test.ts` work unchanged (research.md §3). Run the hero tests to confirm
- [X] T003 [P] Write schema tests in `src/lib/schemas/transformations.test.ts`. They must check: the mock file parses; an entry without `before`/`after` is valid; an entry with a valid `before` photo is valid; an empty list is valid; empty `name`/`result` text, a missing language, an unknown key (e.g. `befor`) and duplicate `id`s are rejected; a photo URL starting `//` or `/\` is rejected (data-model.md `Transformation.id`, `Transformation.name`, `Transformation.result`, `Transformation.before`, `Transformation.after`)
- [X] T004 Create `transformationSchema` (a strict object) and `transformationsSchema` (an array with a unique-`id` refinement) in `src/lib/schemas/transformations.ts`, using `localizedTextSchema` and `photoSchema.optional()`, and export the `Transformation` type (data-model.md `Transformation.id`, `Transformation.name`, `Transformation.result`, `Transformation.before`, `Transformation.after`). Depends on T002. Makes T003 pass once T005 exists
- [X] T005 [P] Create `src/lib/mock/transformations.json` with the three dummy entries and no photos, from data-model.md → Mock values. Keep the result strings' minus sign as "−" (U+2212), not an ASCII hyphen
- [X] T006 Add `transformations: ['transformations'] as const` to `src/lib/api/queryKeys.ts`. Create `fetchTransformations()` in `src/lib/api/transformations.ts`, which parses the mock with `transformationsSchema`, mirroring `src/lib/api/hero.ts`, with a JSDoc pointing to `contracts/transformations.md`. Create `useTransformations()` in `src/hooks/useTransformations.ts`, mirroring `useHeroContent` (depends on T004, T005)
- [X] T007 Add `transformations: 'transformations'` to `SECTION_IDS` in `src/routes/public/sections.ts`, and update the JSDoc there. Do not register it in `PAGE_SECTIONS` yet; that is US2

**Checkpoint**: `npm test` passes, including the new schema tests and the unchanged hero tests.

---

## Phase 3: User Story 1 — See real results from members like me (P1) 🎯 MVP

**Goal**: The section renders after the services strip with its eyebrow, headline and one card per entry, in both languages, laid out as in the design.

**Independent Test**: Open the home page in Arabic and English at 360, 768 and 1280 px (quickstart checks 1–3, 5, 6).

- [X] T008 [P] [US1] Write tests in `src/routes/public/transformations/Transformations.test.tsx`, rendering with a test QueryClient and i18n, as the hero and strip tests do. They must check:
  - the section has `id="transformations"` and is labelled by an `h2` with the headline, under the eyebrow
  - the cards are list items in data order, showing the name, the result and the Before/After labels, in English and after switching to Arabic
  - an entry without photos renders no `<img>`
  - an entry with a `before` photo renders one `<img>` with its alt text in the page language, a `srcset`, `width`/`height` and `loading="lazy"`
  - an empty list or a failed query renders nothing
  - while pending, the heading renders with no cards (FR-003, FR-004, FR-007, FR-009, FR-014; contracts/transformations.md state table)
- [X] T009 [US1] Create `TransformationCard` in `src/routes/public/transformations/TransformationCard.tsx`. It holds two frames in reading order (before, then after). Each frame shows its label and, when a photo is present, an `<img>` with `srcset`/`sizes`, `width`/`height`, `loading="lazy"`, `decoding="async"` and localized alt text. Below the frames is a row with the name (`<strong>`) and the result (`<p dir="auto">`) (research.md §4, §9; data-model.md `Transformation.before`, `Transformation.after`)
- [X] T010 [US1] Create `Transformations` in `src/routes/public/transformations/Transformations.tsx`. It uses `useTransformations()` and renders `<section id={SECTION_IDS.transformations} aria-labelledby>` with the eyebrow, the `h2` headline and a `<ul>` of cards, following the pending, success, empty and error states in `contracts/transformations.md` (research.md §7, §8). Depends on T006, T007, T009; makes T008 pass
- [X] T011 [US1] Style the section in `src/routes/public/transformations/Transformations.module.css`, using logical properties only:
  - section padding and `max-inline-size: 75rem`, as in the strip
  - an eyebrow in `--color-orange-text` with `--display-transform` and `--eyebrow-tracking`; the headline in `--font-display` with `--display-leading`, `--display-transform` and `--display-tracking`, matching the hero's typography at section size
  - white cards with `--radius-card`
  - frames with `aspect-ratio: 3 / 4`, a `--color-sand` fill and a label in `--color-muted` in the bottom start corner; with a photo, a light chip behind the label and `object-fit: cover`
  - a grid with 1 column below 640 px, 2 from 640 px and 3 from 1024 px
  - a reserved `min-block-size` while pending
  - no `:dir()`, and no letter-spacing or uppercase reaching Arabic (all through the tokens)
  - (FR-010, FR-011, FR-012, FR-013; research.md §4, §5)
- [X] T012 [US1] Render `<Transformations />` right after `<ServicesStrip />` in `src/routes/public/HomePage.tsx`

**Checkpoint**: US1 tests pass. Quickstart checks 1–3, 5 (section part) and 6 pass in the browser.

---

## Phase 4: User Story 2 — Jump to the results from the menu (P2)

**Goal**: "Results" / "النتائج" appears in the header and footer menus after "Services" and scrolls to the section. It is hidden when the section has nothing to show.

**Independent Test**: Quickstart checks 4 and 5 (menu part).

- [X] T013 [P] [US2] Write tests in `src/routes/public/useMenuSections.test.tsx`: the result includes `transformations`, right after `services`, while the query is pending and when it has entries; it excludes `transformations` when the query succeeds with `[]` or fails; other sections are untouched (contracts/transformations.md → `useMenuSections()`)
- [X] T014 [US2] Register `{ id: SECTION_IDS.transformations, labelKey: 'sections.transformations' }` in `PAGE_SECTIONS` right after `services`, in `src/routes/public/sections.ts`
- [X] T015 [US2] Create `useMenuSections()` in `src/routes/public/useMenuSections.ts`. It reads `useTransformations()` and returns `PAGE_SECTIONS` without `transformations` once the query is in error, or has succeeded with no entries. The JSDoc says 005 Offers adds its condition here (research.md §6). Depends on T006, T014; makes T013 pass
- [X] T016 [US2] In `src/layouts/public/SiteHeader.tsx` and `src/layouts/public/SiteFooter.tsx`, call `useMenuSections()` unconditionally and use it when no `sections` prop is passed (`sections ?? menuSections`). Leave `ServicesStrip` and `SeeMembershipsButton` on the static `PAGE_SECTIONS`. Run the existing shell tests and give any test that renders the header without a QueryClient one, using the existing test helper if there is one (depends on T015)

**Checkpoint**: US2 tests pass. The menu shows "Results" in both languages, and emptying the mock hides it.

---

## Phase 5: Polish & Cross-Cutting

- [X] T017 Update the `HomePage.tsx` JSDoc and the `sections.ts` comments to mention 004. Check that no component hardcodes copy and that the CSS uses only logical properties (`grep` for `left|right|margin-left|padding-right` in the new files)
- [X] T018 Run `npm run lint`, `npm run format:check`, `npm test` and `npm run build`, and fix anything they report
- [X] T019 Walk through `quickstart.md` checks 1–7 in a browser (Playwright screenshots at 360, 768 and 1280 px in both languages). Confirm in Arabic that "−8" and "+5" keep their sign next to the number; if not, reword the mock data (research.md §9). Measure contrast with a contrast tool: the `--color-orange-text` eyebrow on `--color-ground` and the Before/After label (`--color-muted`) on `--color-sand` must each be at least 4.5:1 (FR-016). Compare against `specs/004-transformations/design/`

---

## Dependencies

- Setup (T001) and Foundational (T002–T007) come before both stories.
- US1 (T008–T012) and US2 (T013–T016) both depend only on Foundational. US2 does not need US1's components, but its menu link only scrolls somewhere once T012 has rendered the section, so do US1 first.
- Polish (T017–T019) comes after both stories.

Within Foundational: T002 → T004 → T006, T005 → T006, while T003 and T007 can run alongside.

## Parallel examples

- **Setup/Foundational**: T001, T003, T005 and T007 touch different files.
- **US1**: write T008 while T009 is in progress, since they are in separate files.
- **US2**: T013 alongside T014.

## Implementation strategy

1. **MVP = Phases 1–3**: the section renders with its cards, and the page is complete without the menu item.
2. **Then US2**: the menu entry and the empty/failed hiding.
3. **Polish**: lint, build, visual check against the design, then the code-review checklist and a PR.
