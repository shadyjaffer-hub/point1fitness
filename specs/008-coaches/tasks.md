---

description: "Task list for 008 Coaches"
---

# Tasks: Coaches

**Input**: Design documents from `/specs/008-coaches/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/coaches.md, quickstart.md

**Tests**: Included, as in 002–012 (quickstart.md → Automated tests): schema, section states, photo behaviour and menu.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story the task belongs to (US1–US2)

---

## Phase 1: Setup

- [X] T001 Set 008 to `In build` in `docs/features.md`, then run `npm ci`, `npm test`, `npm run lint`, `npm run format:check` and `npm run build` from the repository root (`package.json`) and note the baseline, including the home-page chunk sizes

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The coaches record, readable through one hook

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T002 [P] Create `coachSchema`, `coachesSchema` and the `Coach` type in `src/lib/schemas/coaches.ts`, with `Coach.id`, `Coach.name`, `Coach.role`, `Coach.photo` and the list rules each as defined in `specs/008-coaches/data-model.md` → Coach; `Coach.photo` reuses `photoSchema` from `src/lib/schemas/photo.ts` (FR-010)
- [X] T003 [P] Create `src/lib/mock/coaches.json` with the four sample coaches in data-model.md → Mock values, no photos, and add a note to `src/lib/mock/README.md` that they are samples the real team must replace before the site is promoted (FR-006)
- [X] T004 Add `coaches` to `src/lib/api/queryKeys.ts`, `fetchCoaches()` in `src/lib/api/coaches.ts` and `useCoaches()` with `isCoachesAbsent()` in `src/hooks/useCoaches.ts`, following the transformations files (contracts/coaches.md → Content; research §6)
- [X] T005 Tests in `src/lib/schemas/coaches.test.ts`: the mock parses; photo optional; empty list accepted; empty name or role, a role with a line break, a missing language, empty id, unknown key, duplicate ids, and `//` and `/\` photo addresses rejected

**Checkpoint**: `useCoaches()` returns the four sample coaches

---

## Phase 3: User Story 1 - See who will coach me (Priority: P1) 🎯 MVP

**Goal**: The section with every coach's frame, name and role, after Women-only hours

**Independent Test**: Both languages show the coaches in data order on phone and desktop; editing the mock changes the section

- [X] T006 [P] [US1] Add `coaches.eyebrow` and `coaches.headline` to `src/i18n/en/common.json` and `src/i18n/ar/common.json` with the copy in data-model.md → Interface text (FR-002, FR-011)
- [X] T007 [P] [US1] Add `SECTION_IDS.coaches` to `src/routes/public/sections.ts`, without registering the section in the menus yet (T013)
- [X] T008 [US1] Build `src/routes/public/coaches/CoachCard.tsx` and its styles in `src/routes/public/coaches/Coaches.module.css`: the 4:5 sand frame, the lazy photo with `srcset`, reserved size and upper-part crop, a failed photo falling back to the plain frame, an empty frame hidden from screen readers, then name and role; no text in an empty frame and no actions (FR-003–FR-008; contracts/coaches.md → Coach card; research §2, §5)
- [X] T009 [US1] Build `src/routes/public/coaches/Coaches.tsx` and its styles in `Coaches.module.css`: section named by its h2, label, headline, `<ul role="list">`; two per row below 900 px, four from 900 px, photos level at the top of a row; loading reserves space with `aria-busy`, absent renders nothing (FR-001–FR-003, FR-012–FR-014; contracts/coaches.md → Section and menu; research §3, §5, §6)
- [X] T010 [US1] Render `<Coaches />` after `<WomenOnly />` in `src/routes/public/HomePage.tsx` and update its comment (FR-001)
- [X] T011 [US1] Tests in `src/routes/public/coaches/Coaches.test.tsx`: names and roles in data order in English and Arabic; no image and no "Coach photo" wording without a photo; a photo is lazy with its size and alt text; a failed photo is removed and the coach stays; more than four coaches all show; loading, empty and failed states; a failed refetch keeps the coaches

**Checkpoint**: the section shows the coaches on its own

---

## Phase 4: User Story 2 - Jump to the coaches from the menu (Priority: P2)

**Goal**: "Coaches" in the header and footer menus while the section is on the page, in a header that still fits

**Independent Test**: Both menu links scroll to the section in both languages; with no coaches the item is gone from both

- [X] T012 [P] [US2] Move the menu-row breakpoint from 960 px to 1024 px in `src/layouts/public/SiteHeader.module.css` (`min-width: 1024px`, `max-width: 1023px`) and update its comment and the doc comment in `src/layouts/public/SiteHeader.tsx`; update the header line in `specs/012-online-coaching/contracts/online-coaching.md` to 1024 px, pointing to `specs/008-coaches/contracts/coaches.md` → Header (FR-009; research §4)
- [X] T013 [US2] Add `sections.coaches` to both `src/i18n/*/common.json`, register `coaches` after `women-only` in `PAGE_SECTIONS` in `src/routes/public/sections.ts`, and update that file's comments (FR-009; data-model.md → Section registry)
- [X] T014 [US2] Leave the item out in `src/routes/public/useMenuSections.ts` when `isCoachesAbsent`, updating its comment; tests in `src/routes/public/useMenuSections.test.tsx` for order, loading, loaded, empty, failed, and back after a successful retry (FR-009)

**Checkpoint**: `HomePage.test.tsx` passes with `coaches` registered, so every menu item has its section

---

## Phase 5: Polish & Cross-Cutting Concerns

- [X] T015 Run `npm test`, `npm run lint`, `npm run format:check` and `npm run build`; fix everything; compare the home-page chunk sizes with T001 (SC-005)
- [X] T016 Run `specs/008-coaches/quickstart.md` checks 1–9 in a browser in both languages and compare with `specs/008-coaches/design/`: section at 320, 390, 768, 900, 920 and 1280 px, header at 1023 and 1024 px, and at 1024 px with a visible 17 px scrollbar in English (one row), page interactive within ~3 s with 4G and mid-range phone throttling on the production build, temporary photo and broken photo; undo every temporary edit to `src/lib/mock/coaches.json` (FR-005–FR-009, FR-012–FR-014, SC-001–SC-005)
- [X] T017 Set 008 to `In review` in `docs/features.md`, add a line to its "Later" list that the sample coaches must be replaced with the real team before the site is promoted, and go through `docs/code-review-checklist.md` against the spec, confirming nothing outside scope was built (FR-004, FR-015)
- [X] T018 Review fixes: name and role follow the page direction in `src/routes/public/coaches/CoachCard.tsx`, with a test in `Coaches.test.tsx` (FR-013); rewrap the comment in `src/routes/public/HomePage.tsx`; add `role` to `team_members` in `docs/architecture.md`

---

## Dependencies & Execution Order

- Phase 1 → Phase 2 → US1 → US2 → Polish.
- Phase 2: T002 and T003 together, then T004, then T005.
- US1: T006 and T007 together, then T008 → T009 → T010 → T011.
- US2: T012 any time after Phase 1; T013 needs US1's section on the page (T010), or `HomePage.test.tsx` fails; T014 after T013.

## Parallel Examples

- Phase 2: T002 (schema) and T003 (mock data).
- US1: T006 (copy) and T007 (section id).
- US2: T012 (header styles) alongside T013.

## Implementation Strategy

MVP = Phases 1–3: visitors see the coaches by scrolling. US2 adds the menu links and the header change. Both ship in one PR, per the feature workflow.
