---
description: "Tasks for 002 Hero"
---

# Tasks: Hero

**Input**: Design documents from `specs/002-hero/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included. The plan and quickstart call for tests of the schemas, time describer, hours text and the "See memberships" modes, because 007, 009 and the admin panel reuse them.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: US1 = understand the studio and message it, US2 = opening and women-only hours, US3 = see memberships

---

## Phase 1: Setup

- [X] T001 Add the stand-in hero photo at two widths with its source and licence note in `public/images/hero/hero-gym-800.webp`, `public/images/hero/hero-gym-1400.webp` and `public/images/hero/README.md` (research.md §7; done 2026-12-21)
- [X] T002 Set 002 to `In build` in `docs/features.md`

---

## Phase 2: Foundational (blocks all stories)

- [X] T003 Change `openingHoursSchema` into a union of two strict objects (open / closed) and add `womenOnlySessionSchema` and `womenOnlyHours` to `gymInfoSchema`, exporting their types, per data-model.md `OpeningHoursEntry.days`, `OpeningHoursEntry.opens`, `OpeningHoursEntry.closes`, `OpeningHoursEntry.closed`, `WomenOnlySession.days`, `WomenOnlySession.starts`, `WomenOnlySession.ends` and `GymInfo.womenOnlyHours`, in `src/lib/schemas/gym.ts` (research.md §1–2)
- [X] T004 [P] Schema tests: the mock parses; a closed entry with times, an open entry missing a time, and an unknown key are rejected; an empty `womenOnlyHours` is accepted, in `src/lib/schemas/gym.test.ts`
- [X] T005 Replace the dummy hours with the real ones from data-model.md "Mock values" (`openingHours` with Friday closed, new `womenOnlyHours`) in `src/lib/mock/gym.json` (FR-011b)
- [X] T006 [P] Create `heroContentSchema` and its `HeroContent` type per data-model.md `HeroContent.eyebrow`, `HeroContent.headline`, `HeroContent.intro`, `HeroContent.photo.sources`, `HeroContent.photo.width`, `HeroContent.photo.height` and `HeroContent.photo.alt`, reusing `localizedTextSchema`, in `src/lib/schemas/hero.ts` (contracts/hero-content.md)
- [X] T007 [P] Hero schema tests: the mock parses; a missing language, empty `photo.sources` and a non-`https` absolute URL are rejected, in `src/lib/schemas/hero.test.ts`
- [X] T008 Create the hero-content mock with the copy and photo values from data-model.md "Mock values" (Arabic from spec.md Assumptions) in `src/lib/mock/hero.json`
- [X] T009 Add `heroContent` to `src/lib/api/queryKeys.ts`, `fetchHeroContent()` (parse the mock with `heroContentSchema`, as `fetchGymInfo` does) in `src/lib/api/hero.ts`, and `useHeroContent()` in `src/hooks/useHeroContent.ts` (contracts/hero-content.md)
- [X] T010 Create the bare hero band: `<section aria-labelledby="hero-title">` on the dark ink background, with a text column and a photo column (empty for now), rendered first in `src/routes/public/HomePage.tsx`, not added to `PAGE_SECTIONS` (FR-001, FR-002), in `src/routes/public/hero/Hero.tsx` and `src/routes/public/hero/Hero.module.css`

**Checkpoint**: an empty dark band sits under the header; the data layer serves the real hours and the hero content.

---

## Phase 3: User Story 1 — Understand the studio and message it in one tap (P1) 🎯 MVP

**Goal**: The eyebrow, headline, intro and photo come from the hero-content data, and the main button opens WhatsApp with the general message.

**Independent Test**: In each language, on a phone and on desktop, the eyebrow, headline, intro and photo show, and the main button opens a WhatsApp chat with a prefilled message in that language. Changing `hero.json` changes the hero.

- [X] T011 [P] [US1] Hero tests: eyebrow, headline (the only `h1`), intro, photo `srcset` and alt come from the hero-content data in the current language; the main button is a wa.me link with the general message; while the content is loading the band keeps its height and shows no copy; if the content fails to load, the hero isn't rendered; the main button is absent while the WhatsApp number is unavailable (FR-009), in `src/routes/public/hero/Hero.test.tsx`
- [X] T012 [P] [US1] Add a `hero` variant to `WhatsAppButton` (larger orange pill, label `hero.whatsapp`) in `src/components/WhatsAppButton.tsx` and `src/components/WhatsAppButton.module.css`, and add `hero.whatsapp` ("Chat with us on WhatsApp" / "كلمنا على واتساب") to `src/i18n/en/common.json` and `src/i18n/ar/common.json` (research.md §6)
- [X] T013 [US1] Render the eyebrow, headline (`h1#hero-title`), intro and the `hero` WhatsApp button from `useHeroContent()` in `src/routes/public/hero/Hero.tsx`, with a reserved `min-block-size` while loading and nothing on error (spec Edge Cases, research.md §9)
- [X] T014 [US1] Render the photo from the hero-content data as `<img srcset sizes width height alt loading="eager" decoding="async">` inside a panel with a fixed `aspect-ratio`, `object-fit: cover`, rounded corners and the dark-surface background (FR-006, research.md §7), in `src/routes/public/hero/Hero.tsx` and `src/routes/public/hero/Hero.module.css`
- [X] T015 [US1] Lay out the hero per research.md §8 in `src/routes/public/hero/Hero.module.css`: two columns from 900 px (text on the reading-start side), one column below with the photo after the text, `clamp()` headline size so the headline, intro and main button fit above the fold at 360 px, orange eyebrow styled with the `--display-*` tokens (uppercase in English, never in Arabic, FR-017), `--hero-strip-overlap` bottom padding (FR-018), logical properties only

**Checkpoint**: the MVP hero works with copy, photo and WhatsApp in both languages.

---

## Phase 4: User Story 2 — See when the studio is open, including women-only hours (P2)

**Goal**: Two lines under the buttons show the opening hours (with Friday closed) and the women-only sessions, built from the gym-info data.

**Independent Test**: With the mock data the English lines read "Open Sat – Thu · 1 PM – 11 PM · Friday closed" and "Women-only: Sat, Sun, Tue · 5 PM – 8 PM · Mon, Wed, Thu · 9 AM – 1 PM"; Arabic matches `contracts/hours.md`. Editing `gym.json` changes them.

- [X] T016 [P] [US2] Tests for `describeTime` (00:00, 09:00, 12:00, 13:00, 17:00, 20:00, 23:00, 09:30) in `src/lib/hours.test.ts`
- [X] T017 [P] [US2] Tests for `useHoursText` covering every row of the table in `contracts/hours.md`, in both languages, in `src/hooks/useHoursText.test.tsx`
- [X] T018 [US2] Implement `describeTime` per data-model.md "Time description" and research.md §3 in `src/lib/hours.ts`
- [X] T019 [US2] Add the `hours.time`, `hours.timeWithMinutes`, `hours.range`, `hours.closed` and `hours.period.*` keys (research.md §3–4) and the `hero.openLabel` and `hero.womenOnlyLabel` labels to `src/i18n/en/common.json` and `src/i18n/ar/common.json`
- [X] T020 [US2] Implement `useHoursText()` (`time`, `range`, `entry`, `session`) per `contracts/hours.md` in `src/hooks/useHoursText.ts`
- [X] T021 [P] [US2] Tests for `HeroHours`: both lines show the mock values; the women-only line is hidden when `womenOnlyHours` is empty; both lines are hidden while gym info is unavailable, in `src/routes/public/hero/HeroHours.test.tsx`
- [X] T022 [US2] Implement `HeroHours` (label, then entries joined with " · ", each entry an `inline-block` span) in `src/routes/public/hero/HeroHours.tsx`, and place it under the buttons in `src/routes/public/hero/Hero.tsx`, with a `min-block-size` on the hours area so the buttons don't move when the lines appear (FR-011–FR-015, research.md §4, §9)

**Checkpoint**: US1 and US2 work together; changing the hours data changes the hero.

---

## Phase 5: User Story 3 — Go on to the memberships (P3)

**Goal**: "See memberships" opens WhatsApp about memberships until 006 registers a `memberships` section, then links to it.

**Independent Test**: With no `memberships` section it's a wa.me link with the gym-membership message. With a test-only `memberships` section it's `#memberships`.

- [X] T023 [P] [US3] Tests for `SeeMembershipsButton` in both modes (default registry vs a test-only `{ id: 'memberships' }` section), including the new-tab accessible name in WhatsApp mode and rendering nothing without a number, in `src/routes/public/hero/SeeMembershipsButton.test.tsx`
- [X] T024 [US3] Implement `SeeMembershipsButton` per `contracts/see-memberships.md` (outline pill style in `Hero.module.css`, label `hero.seeMemberships`) in `src/routes/public/hero/SeeMembershipsButton.tsx`, add `hero.seeMemberships` ("See memberships" / "شوف الاشتراكات") to both translation files, and place it after the main button in `src/routes/public/hero/Hero.tsx`

**Checkpoint**: all three stories work.

---

## Phase 6: Polish and cross-cutting

- [X] T025 [P] Accessibility pass on the hero in both languages: contrast of eyebrow, intro, hours lines and both buttons on the dark band (WCAG 2.1 AA), visible focus, 44×44 px targets, keyboard order (FR-020); fix in `src/routes/public/hero/Hero.module.css`
- [X] T026 [P] Check for physical left/right CSS, uppercase or letter-spacing outside the `--display-*` tokens, and text written in components across `src/routes/public/hero/` and `src/components/WhatsAppButton.*`
- [X] T027 [P] Add decision log entries (hero content as admin-editable data; opening-hours entries can be closed; women-only sessions in gym info) to `docs/architecture.md` → Key Architectural Decisions Log
- [X] T028 Run `npm run lint`, `npm test` and `npm run build`, then the manual checks in `specs/002-hero/quickstart.md` in Chromium at 320 px, 360 px and 1280 px in both languages (including headline and intro wrapping at 320 px), and a Lighthouse mobile performance run (or a size comparison with 001) confirming the photo isn't render-blocking and the ~3 s target holds (SC-007); record results (and build sizes) under a "Results" heading in `specs/002-hero/quickstart.md`

---

## Dependencies

- Phase 1 → Phase 2 → stories. T003 before T004 and T005; T006 before T007 and T008; T008 before T009; T009 and T010 before any story.
- **US1** (T011–T015) needs Phase 2 only.
- **US2** (T016–T022) needs Phase 2. T018 before T020; T019 before T020; T020 before T022. T022 edits `Hero.tsx`, so do it after T013 if both run.
- **US3** (T023–T024) needs Phase 2. T024 edits `Hero.tsx` and `Hero.module.css`, so do it after T013 and T015.
- Polish after the stories you're shipping.

## Parallel examples

- Phase 2: T004, T006 and T007 alongside T005.
- US1: T011 and T012 together, then T013 → T014 → T015.
- US2: T016, T017 and T021 together; T018 and T019 together; then T020 → T022.
- US3: T023 while US2 is in progress.
- Polish: T025, T026 and T027 together, then T028.

## Implementation strategy

1. **MVP**: Phases 1–3. The hero shows the studio with its copy, photo and WhatsApp button from data. That's a shippable improvement on its own.
2. **Increment 2**: US2 adds the hours lines (the real hours are already in the data from Phase 2).
3. **Increment 3**: US3 adds "See memberships".
4. Polish, review against `docs/code-review-checklist.md`, PR.
