---

description: "Task list for 007 Women-only hours"
---

# Tasks: Women-only hours

**Input**: Design documents from `/specs/007-women-only-hours/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/women-only.md, quickstart.md

**Tests**: Included, as in 002–006: schema, pure helpers, hours wording, section states, menu and tile.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story the task belongs to (US1–US3)

---

## Phase 1: Setup

- [X] T001 Run `npm ci`, then `npm test`, `npm run lint`, `npm run format:check` and `npm run build`, from the repository root (`package.json`), and note the baseline, including the home-page chunk sizes

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Sessions record weekdays, and the hero still reads the same

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T002 Before changing anything, add the missing Arabic assertion for the hero's women-only line to `src/routes/public/hero/HeroHours.test.tsx`: "مواعيد السيدات: السبت والحد والتلات · من 5 العصر لـ 8 بالليل · الاتنين والأربع والخميس · من 9 الصبح لـ 1 الضهر"; it must pass on the current code (FR-011)
- [ ] T003 [P] Add `hours.weekday.{sat…fri}` and `hours.dayJoin` to `src/i18n/en/common.json` and `src/i18n/ar/common.json` (research §1–§2)
- [ ] T004 In one step, so types and tests never disagree: change `womenOnlySessionSchema` in `src/lib/schemas/gym.ts` per data-model.md `WomenOnlySession.weekdays`, `WomenOnlySession.starts` and `WomenOnlySession.ends`, exporting a `Weekday` type; move `womenOnlyHours` in `src/lib/mock/gym.json` to the new shape (data-model.md → Mock values); make `session()` in `src/hooks/useHoursText.ts` build its days from weekdays and add `dayList()` (contracts/women-only.md → Hours text) (FR-010, FR-011)
- [ ] T005 Tests: `src/lib/schemas/gym.test.ts` (accepts the mock; rejects no weekdays, a repeated weekday, an unknown weekday, the old `days` key, end equal to or before start) and `src/hooks/useHoursText.test.tsx` (session fixture in the new shape with unchanged expected text; `dayList` in both languages)
- [ ] T006 [P] Update the session shape and functions in `specs/002-hero/contracts/hours.md`

**Checkpoint**: `HeroHours.test.tsx` passes with its expected text untouched

---

## Phase 3: User Story 1 - See when the studio is reserved for women (Priority: P1) 🎯 MVP

**Goal**: The orange block with headline, intro and hours card, after Memberships

**Independent Test**: Both languages show the real sessions; changing the mock changes the card and the intro

- [ ] T007 [P] [US1] Write `countSessions` and `timesOfDay` in `src/lib/womenOnly.ts` with tests in `src/lib/womenOnly.test.ts`: the mock (6; morning, evening), boundaries 11:59, 12:00, 16:59 and 17:00, the same weekday in two entries counted twice, empty list (data-model.md → Derived values)
- [ ] T008 [P] [US1] Add `womenOnly.eyebrow`, `womenOnly.headline` (with its line break), `womenOnly.everyWeek`, `womenOnly.numbers.*`, `womenOnly.times.*` and the plural forms of `womenOnly.intro` to both `src/i18n/*/common.json` (FR-002–FR-004, FR-012; research §3, §7)
- [ ] T009 [P] [US1] Add `isWomenOnlyAbsent` to `src/hooks/useGymInfo.ts` (research §5)
- [ ] T010 [US1] Build `src/routes/public/women-only/WomenOnly.tsx` and `WomenOnly.module.css`: section `id={SECTION_IDS.womenOnly}` named by its h2, label, headline, intro, dark card with a list of sessions; loading holds the space with `aria-busy`, absent renders nothing (FR-001–FR-004, FR-013, FR-014; data-model.md → Section states)
- [ ] T011 [US1] Render `<WomenOnly />` after `<Memberships />` in `src/routes/public/HomePage.tsx` and update its comment
- [ ] T012 [US1] Tests in `src/routes/public/women-only/WomenOnly.test.tsx`: content and order in English and Arabic; the intro at 1, 2, 3, 6 and 11 sessions in both languages, with one and with three times of day; loading, empty and failed states; a failed refetch keeps the section

**Checkpoint**: the section shows the right hours on its own

---

## Phase 4: User Story 2 - Ask about the hours on WhatsApp (Priority: P1)

**Goal**: The white WhatsApp button

**Independent Test**: The button opens WhatsApp in a new tab with the women-only message in the page's language

- [ ] T013 [P] [US2] Add `womenOnly.ask` to both `src/i18n/*/common.json` with the exact copy in spec FR-005; no new WhatsApp message: `services.womenOnlyHours` is reused unchanged (FR-007)
- [ ] T014 [US2] Add the button to `src/routes/public/women-only/WomenOnly.tsx` and `WomenOnly.module.css`: white, ink text, WhatsApp icon, full card width, at least 60 px, label on one line from 360 px (research §6), visible hover and focus, new-tab accessible name (FR-005, FR-006; contracts/women-only.md → WhatsApp button)
- [ ] T015 [US2] Tests in `src/routes/public/women-only/WomenOnly.test.tsx`: number, exact message in both languages, `target`, `rel`, accessible name

---

## Phase 5: User Story 3 - Jump straight to the section (Priority: P2)

**Goal**: Menus and the services tile lead to the section while it is on the page

**Independent Test**: The links point to `#women-only`; with no sessions the menu item goes and the tile opens WhatsApp

- [ ] T016 [US3] Add `sections.womenOnly` ("Women-only" / "للسيدات") to both `src/i18n/*/common.json` and register `women-only` after `memberships` in `src/routes/public/sections.ts` (FR-008)
- [ ] T017 [US3] Hide it in `src/routes/public/useMenuSections.ts` when `isWomenOnlyAbsent`; tests in `src/routes/public/useMenuSections.test.tsx` for order, loading, sessions, empty and failed (FR-008)
- [ ] T018 [US3] Make `src/routes/public/home/ServicesStrip.tsx` default to `useMenuSections()` instead of `PAGE_SECTIONS`; tests in `src/routes/public/home/ServicesStrip.test.tsx` without the `sections` prop: tile jumps with sessions, opens WhatsApp with the existing message when there are none, is plain text when gym info fails; the "Gym membership" tile opens WhatsApp when the plans fail to load (FR-007, FR-009); refresh the outdated comments in `src/routes/public/home/serviceTiles.test.ts`, `src/routes/public/sections.ts` and `src/routes/public/useMenuSections.ts` and the props note in `specs/003-services-strip/contracts/services-strip.md`

---

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T019 [P] Add the weekdays decision (2026-12-22) to the Key Architectural Decisions Log in `docs/architecture.md`
- [ ] T020 Run `npm test`, `npm run lint`, `npm run format:check` and `npm run build`; fix everything; compare the home-page chunk sizes with T001 (SC-005)
- [ ] T021 Run quickstart.md checks 2–9 in a browser at 320, 360, 390, 768, 1024 and 1280 px in both languages and compare with `specs/007-women-only-hours/design/`, including contrast, heading order, focus and target sizes (FR-013, FR-014, SC-001–SC-004)
- [ ] T022 Set 007 to `In review` in `docs/features.md` and go through `docs/code-review-checklist.md` against the spec (FR-015: nothing outside scope)

---

## Dependencies & Execution Order

- Phase 1 → Phase 2 → US1 → US2 → US3 → Polish.
- Phase 2: T002 first; T003 before T004; T005 after T004; T006 any time.
- US1: T007–T009 before T010; then T011 and T012.
- US2 and US3 each need US1's section, not each other.

## Parallel Examples

- US1: T007, T008 and T009 together.
- After US1: T013–T015 (button) and T016–T018 (links), except that T013 and T016 edit the same translation files.

## Implementation Strategy

MVP = Phases 1–3: the hours are visible. US2 adds the button, US3 the links. All ship in one PR, per the feature workflow.
