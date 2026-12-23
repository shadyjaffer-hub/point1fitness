---

description: "Task list for 012 Online coaching"
---

# Tasks: Online coaching

**Input**: Design documents from `/specs/012-online-coaching/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/online-coaching.md, contracts/lead-form.md, quickstart.md

**Tests**: Included, as in 002–007: schemas, phone rules, sending, form and section states, menu.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story the task belongs to (US1–US5)

---

## Phase 1: Setup

- [X] T001 Run `npm test`, `npm run lint`, `npm run format:check` and `npm run build` from the repository root (`package.json`) and note the baseline, including the home-page chunk sizes
- [X] T002 Set 012 to `In build` in `docs/features.md`. Before this, 007 must be marked `Done` there (its own small docs PR; one feature in progress at a time)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Colours and icons that both the section and the form use

- [X] T003 [P] Add the three new colours in research §9 to the Styling list in `docs/architecture.md` first, then as `--color-orange-on-dark`, `--color-field-border` and `--color-error` in `src/theme/tokens.css` (FR-021)
- [X] T004 [P] Add `CutleryIcon`, `ClipboardIcon`, `ChatIcon` and `AlertIcon` to `src/components/icons/index.tsx`, from the paths in the design canvas; the training benefit reuses `DumbbellIcon`, the tick reuses `CheckIcon`

**Checkpoint**: nothing on the page has changed

---

## Phase 3: User Story 1 - Understand what online coaching is (Priority: P1) 🎯 MVP

**Goal**: The dark panel with heading, intro, price, benefits and steps, after Transformations

**Independent Test**: Both languages show the content; changing the price in the mock changes both

- [X] T005 [P] [US1] Write `onlineCoachingSchema` in `src/lib/schemas/onlineCoaching.ts` per data-model.md `OnlineCoaching.eyebrow`, `OnlineCoaching.headline`, `OnlineCoaching.intro`, `OnlineCoaching.monthlyPrice`, `OnlineCoaching.benefits`, `OnlineCoaching.benefits[].icon`, `OnlineCoaching.benefits[].title`, `OnlineCoaching.benefits[].text`, `OnlineCoaching.steps` and `OnlineCoaching.steps[].text`, with tests in `src/lib/schemas/onlineCoaching.test.ts`: accepts the mock; rejects a missing language, a price of 0 or with decimals, an unknown icon, an empty or duplicate-id list, an unknown key (FR-017)
- [X] T006 [US1] Add the data path: `src/lib/mock/onlineCoaching.json` with the exact copy in spec FR-003, `src/lib/api/onlineCoaching.ts`, `queryKeys.onlineCoaching` in `src/lib/api/queryKeys.ts`, `useOnlineCoaching` and `isOnlineCoachingAbsent` in `src/hooks/useOnlineCoaching.ts`, and a line in `src/lib/mock/README.md` saying the price is a placeholder (contracts/online-coaching.md → Content)
- [X] T007 [P] [US1] Add `onlineCoaching.startingFrom`, `onlineCoaching.currency`, `onlineCoaching.perMonth` and `onlineCoaching.howItWorks` to `src/i18n/en/common.json` and `src/i18n/ar/common.json` (FR-003)
- [X] T008 [US1] Build `src/routes/public/online-coaching/OnlineCoaching.tsx`, `Benefits.tsx`, `Steps.tsx` and `OnlineCoaching.module.css`: `SECTION_IDS.onlineCoaching` added in `src/routes/public/sections.ts`; panel, label, h2, intro, price, benefits list, ordered steps with readable numbers; grid with an empty place for the form card (research §8); loading holds the space with `aria-busy`, absent renders nothing (FR-001, FR-002, FR-004, FR-020; data-model.md → Section states)
- [X] T009 [US1] Render `<OnlineCoaching />` after `<Transformations />` in `src/routes/public/HomePage.tsx` and update its comment
- [X] T010 [US1] Tests in `src/routes/public/online-coaching/OnlineCoaching.test.tsx`: full content in English and Arabic; a changed price, benefit and step show; three numbered steps; loading and failed states; a failed refetch keeps the section

**Checkpoint**: the offer is clear on its own

---

## Phase 4: User Story 2 - Ask a coach to call (Priority: P1)

**Goal**: The form card: send, thank-you, WhatsApp line, send another

**Independent Test**: A valid name and number in each language show the thank-you and hand over the right lead

- [X] T011 [P] [US2] Write `normalizeEgyptianMobile` and `formatEgyptianMobile` in `src/lib/phone.ts` with tests in `src/lib/phone.test.ts`: every accepted format in spec US2 scenario 2, Persian digits, hidden direction marks, `+20 010…`; rejected: short, 12 digits, landline, foreign, 10 digits without the 0, letters (FR-007, SC-002; research §2)
- [X] T012 [US2] Write `leadContactSchema`, `leadInterestSchema` and `leadSchema` in `src/lib/schemas/lead.ts` per data-model.md `Lead.name`, `Lead.phone`, `Lead.interest` and `Lead.locale`, with tests in `src/lib/schemas/lead.test.ts`: spaces-only and 81-character names, phone normalised in the output (FR-006, FR-007, FR-015)
- [X] T013 [US2] Write `submitLead` in `src/lib/api/leads.ts` (checks the lead, saves nothing, with a comment saying the leads work must connect it) and `useSubmitLead` in `src/hooks/useSubmitLead.ts` with tests in `src/hooks/useSubmitLead.test.tsx`: same phone and interest not handed over twice; another number, or another interest, is; a failed lead can be sent again; offline fails instead of waiting (FR-013, FR-015; contracts/lead-form.md; research §4)
- [X] T014 [P] [US2] Add to both `src/i18n/*/common.json`: `onlineCoaching.form.{title,intro,submit,privacy,sent}`; `leadForm.{name,phone,phonePlaceholder,sending,thanks,preferWhatsApp,messageUs,sendAnother}`; `services.onlineCoaching`, plus `onlineCoaching` in `src/lib/schemas/service.ts`; numbers and names isolated per research §3 (FR-005, FR-008, FR-010–FR-013)
- [X] T015 [US2] Build `src/components/lead-form/LeadForm.tsx`, `TextField.tsx`, `LeadSent.tsx`, `WhatsAppLine.tsx` and `LeadForm.module.css` per contracts/lead-form.md: React Hook Form with `leadContactSchema`, left-to-right phone field, name field that stops at the length in data-model.md `Lead.name`, hidden bot field, sending state with `aria-disabled`, sent state with focus on its heading, "Send another request" back to an empty form with focus on the name, 44 px targets, ink focus ring (FR-005, FR-008, FR-010–FR-014, FR-016, FR-021; research §1, §5, §6; data-model.md → Form states)
- [X] T016 [US2] Place `<LeadForm interest="online-coaching">` in `src/routes/public/online-coaching/OnlineCoaching.tsx` between the intro and the benefits: beside the content from 1024 px, right after the price below that (FR-005, research §8)
- [X] T017 [US2] Tests in `src/components/lead-form/LeadForm.test.tsx`: the lead handed over in both languages; sending state and a double tap giving one lead; thank-you text, number format and focus; an English name on the Arabic page, an 80-character name, and a language switch while the thank-you shows; WhatsApp message in both languages and no line without a number; WhatsApp never opened by itself; send another, same number and new number; hidden field filled hands over nothing; nothing in `localStorage`, `sessionStorage`, URL or console; another interest with an extra field works (FR-011–FR-016)

**Checkpoint**: a visitor can ask for a call

---

## Phase 5: User Story 3 - Fix a mistake in the form (Priority: P1)

**Goal**: Clear, announced errors that keep what was typed

**Independent Test**: Empty, name-only and short-number submissions in both languages

- [X] T018 [P] [US3] Add `leadForm.errors.name`, `leadForm.errors.phone` and `leadForm.failed` to both `src/i18n/*/common.json` with the copy in spec US3 (FR-009)
- [X] T019 [US3] Add errors to `src/components/lead-form/TextField.tsx` and the failed state to `LeadForm.tsx` and `LeadForm.module.css`: red border, icon and text tied to the input, focus on the first bad field, alert with the WhatsApp line under it, values kept (FR-009, FR-021; research §5)
- [X] T020 [US3] Tests in `src/components/lead-form/LeadForm.test.tsx`: each error in both languages, nothing sent, text kept, focus, `aria-invalid` and description, clearing while typing, language switch with an error showing; a failed send shows the alert, never the thank-you, and can be sent again

---

## Phase 6: User Story 4 - Jump straight to the section (Priority: P3)

**Goal**: Menu links, with the header always on one row

**Independent Test**: The links lead to `#online-coaching`; without content they go; 959 px shows the button, 960 px one row

- [X] T021 [US4] Add `sections.onlineCoaching` to both `src/i18n/*/common.json` and register `online-coaching` after `transformations` in `src/routes/public/sections.ts`; hide it in `src/routes/public/useMenuSections.ts` when `isOnlineCoachingAbsent`; update their comments (FR-018)
- [X] T022 [US4] Tests in `src/routes/public/useMenuSections.test.tsx`: order Services, Results, Online coaching, Memberships, Women-only (the two tests that pin the old order change with the page); loading, failed, failed then loaded
- [X] T023 [US4] Fold the menu below 960 px in `src/layouts/public/SiteHeader.module.css`, keeping the header padding step at 900 px, and correct the width in the comment in `src/layouts/public/SiteHeader.tsx` (FR-019, research §10)

---

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T024 [P] Add to the Key Architectural Decisions Log in `docs/architecture.md`: one shared lead form and `submitLead` for 010 and online coaching, saving nothing until the leads work; sent leads remembered in memory only
- [X] T025 [P] In `docs/features.md` → Later, extend the leads line: connect `submitLead` for the online coaching and call-back forms before the site is promoted
- [X] T026 Run `npm test`, `npm run lint`, `npm run format:check` and `npm run build`; fix everything; compare the home-page chunk sizes with T001 (SC-006)
- [X] T027 Run all checks in `specs/012-online-coaching/quickstart.md` in a browser at 320, 360, 390, 768, 959, 960, 1024 and 1280 px in both languages and compare with `specs/012-online-coaching/design/` (FR-019–FR-021, SC-001, SC-003–SC-005)
- [X] T028 Set 012 to `In review` in `docs/features.md` and go through `docs/code-review-checklist.md` against the spec (FR-022: nothing outside scope)

---

## Phase 8: User Story 5 - Get the coaching app (added 2026-12-23, `feature/012-app-badges`)

**Goal**: Official store badges under the steps and in the footer, driven by the gym data

**Independent Test**: Both links show both badges in both places; an emptied link hides its badge; none hides the row

- [X] T029 [US5] Add `appsSchema` and `apps` to `src/lib/schemas/gym.ts` per data-model.md `GymInfo.apps.appStoreUrl` and `GymInfo.apps.googlePlayUrl`, the two links to `src/lib/mock/gym.json`, a line in `src/lib/mock/README.md`, and tests in `src/lib/schemas/gym.test.ts` (FR-024)
- [X] T030 [P] [US5] Put the four official badge files in `src/assets/badges/`, with a README giving their sources (FR-025)
- [X] T031 [P] [US5] Add `appBadges.*` to both `src/i18n/*/common.json` (FR-023, FR-026)
- [X] T032 [US5] Build `src/components/AppBadges.tsx` and `AppBadges.module.css` with tests in `src/components/AppBadges.test.tsx`: one store, both, neither, language, link attributes and names (FR-023–FR-026)
- [X] T033 [US5] Place it under the steps in `src/routes/public/online-coaching/OnlineCoaching.tsx` and in `src/layouts/public/SiteFooter.tsx`, with tests for both (FR-023)
- [X] T034 [US5] Run all checks and quickstart step 13 in a browser, then go through `docs/code-review-checklist.md`
- [X] T035 [US5] Hold the badge row's space in `OnlineCoaching.tsx` and `OnlineCoaching.module.css` while the gym info loads, with a test (spec → Edge Cases)

---

## Dependencies & Execution Order

- Phase 1 → Phase 2 → US1 → US2 → US3 → US4 → Polish. US5 (Phase 8) came later, after the rest was merged.
- US1: T005 before T006; T006 and T007 before T008; then T009, T010.
- US2: T011 before T012 before T013; T013 and T014 before T015; then T016, T017. The form itself (T011–T015, T017) doesn't need US1; T016 does.
- US3 needs US2's form. US4 needs only US1.
- US5 needs only US1: T029, T030 and T031 before T032; then T033, T034, T035.

## Parallel Examples

- T003 with T004. T005 with T007. T011 with T014. T029 with T030 and T031.
- After US1, US4 can run alongside US2, except that T014, T018 and T021 edit the same translation files.

## Implementation Strategy

MVP = Phases 1–3: the offer is visible. US2 and US3 make the form usable and should ship together. All ship in one PR, per the feature workflow. US5 ships in its own PR (`feature/012-app-badges`), because 012 was already merged.
