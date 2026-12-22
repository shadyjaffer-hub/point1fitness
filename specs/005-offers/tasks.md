---

description: "Task list for 005 Offers"
---

# Tasks: Offers

**Input**: Design documents from `/specs/005-offers/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/offers.md, quickstart.md

**Tests**: Included. The spec asks for prices to be "verified by tests" (SC-005), and the plan and quickstart list tests for the date maths, schema, bar, section, tabs, countdown and menu. Tests are written first and must fail before their implementation exists.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1 section + WhatsApp, US2 offer bar, US3 countdown, US4 several offers)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/` at repository root; tests sit next to the code they test (`*.test.ts(x)`), as in 002–004

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Interface text and the shared helpers every story uses

- [X] T001 [P] Add the offers interface text to `src/i18n/en/common.json` and `src/i18n/ar/common.json` (Arabic must have every English key, plus Arabic plural forms): `sections.offers`; `offers.eyebrow` (with `{{date}}`), `offers.was`, `offers.price` (`{{amount}}` + currency), `offers.currency`, `offers.bonus` plurals and `offers.bonusGroup` (research.md §11), `offers.claim`, `offers.tabs`, `offers.countdown.{days,hours,minutes,seconds,label}`, `offers.bar.{endsIn,endsOn,see}` (research.md §6); `whatsapp.message.offer` with `{{offer}}` (research.md §10). Arabic copy from the design screens in `specs/005-offers/design/`, in Egyptian Arabic, ungendered (FR-018)
- [X] T002 [P] Add a global `.visually-hidden` class to `src/theme/global.css` (for the countdown's screen-reader sentence, research.md §6)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Offers data, date maths and the live-offers hook that the bar, the section and the menu all read

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Tests for the foundation ⚠️

- [X] T003 [P] Write `src/lib/schemas/offers.test.ts`: the mock parses; a one-day offer and each discount type are valid; rejected: `Offer.endDate` before `Offer.startDate`, an impossible or badly written date, `OfferPlan.discount` price ≥ `OfferPlan.regularPrice` or ≤ 0, percent 0 or 100, a fractional `OfferPlan.regularPrice`, negative `OfferPlan.bonusMonths`, empty `Offer.plans`, duplicate `OfferPlan.id` in an offer, duplicate `Offer.id`, an unknown key, an unknown discount type, an empty `Offer.name` (data-model.md)
- [X] T004 [P] Write `src/lib/offers.test.ts`: `studioMidnight` at +02:00 (winter) and +03:00 (summer DST), across a month end, and on the spring DST day whose midnight is skipped; `offerWindow` end exclusive at next-day midnight and a one-day offer lasting 24 h; `offerStatus` just before/at start and just before/at end; `liveOffers` order by end with ties in data order; `nextBoundary`; `offerPrice` for price / percent with rounding / none and `isDiscounted`; `countdownParts` with part seconds rounded up, 100+ days, never negative (data-model.md → Derived, research.md §1–§4, §6)

### Implementation for the foundation

- [X] T005 [P] Create `src/lib/schemas/offers.ts`: strict objects for Offer and OfferPlan, the discriminated `discount` union, and refinements per data-model.md `Offer.id`, `Offer.name`, `Offer.startDate`, `Offer.endDate`, `Offer.barText`, `Offer.showCountdown`, `Offer.terms`, `Offer.plans`, `OfferPlan.id`, `OfferPlan.name`, `OfferPlan.regularPrice`, `OfferPlan.discount`, `OfferPlan.bonusMonths`, `OfferPlan.bonusNeedsGroup`; export `offersSchema`, `Offer`, `OfferPlan`, `OfferDiscount`. Makes T003 pass once T006 exists
- [X] T006 [P] Create `src/lib/mock/offers.json` per spec Assumptions: Winter (1–31 Dec 2026, countdown on, three plans at new prices, bonuses on 3 months and 1 year needing 2+ people, terms in both languages), Ramadan (scheduled, 18 Feb – 19 Mar 2027, percent off) and Orange Friday (ended, 1–30 Nov 2026, includes a no-discount plan with a bonus)
- [X] T007 Create `src/lib/offers.ts` with `STUDIO_TIME_ZONE`, `studioMidnight`, `offerWindow`, `offerStatus`, `liveOffers` (returning `LiveOffer` = offer + `endsAt`), `nextBoundary`, `offerPrice`, `isDiscounted`, `countdownParts` (data-model.md → Derived; research.md §1–§4, §6). Depends on T005 for types. Makes T004 pass
- [X] T008 Add `offers: ['offers'] as const` to `src/lib/api/queryKeys.ts`; create `fetchOffers()` in `src/lib/api/offers.ts` parsing the mock with `offersSchema` (mirror `src/lib/api/transformations.ts`); create `useOffers()` and `useLiveOffers()` in `src/hooks/useOffers.ts`. `useLiveOffers` keeps `now` in `useState` and re-arms one `setTimeout` to `nextBoundary` (capped at 60 s; also re-reads the clock on `visibilitychange`/`focus`, added in code review) so offers start and end without a reload (research.md §3; contracts/offers.md). Depends on T006, T007
- [X] T009 [P] Add `offers: 'offers'` to `SECTION_IDS` in `src/routes/public/sections.ts` (registration in `PAGE_SECTIONS` is US1, T018)
- [X] T010 [P] Create `src/test/offers.ts` test helpers: `dateFromToday(days)` and `makeOffer(overrides)` (a valid live offer by default)
- [X] T011 [P] Create `src/routes/public/offers/useOfferFormat.ts`: amounts with `Intl.NumberFormat` (`en-GB`, `ar-EG-u-nu-latn`, no fractions) and end dates formatted as calendar dates in UTC ("31 December" / "31 ديسمبر"), plus `twoDigits` (research.md §4–§5; FR-019). Shared by the section (US1) and the bar (US2)

**Checkpoint**: `npm test` passes, including the new schema and date-maths tests.

---

## Phase 3: User Story 1 - Learn about a running offer and claim it on WhatsApp (Priority: P1) 🎯 MVP

**Goal**: A dark Offers section after Transformations shows the live offer's end date, name, a card per plan with regular and offer prices and bonus, the terms, and a WhatsApp button whose message names the offer.

**Independent Test**: With one live offer, the home page in Arabic and English on phone and desktop shows the section right after Transformations with all of the above; the button opens WhatsApp with the offer named in the page's language.

### Tests for User Story 1 ⚠️

- [X] T012 [P] [US1] Add a test to `src/hooks/useWhatsAppLink.test.tsx`: `messageKey: 'whatsapp.message.offer'` with `values: { offer: 'Winter offer' }` gives "Hi Point 1! I'd like to claim the Winter offer."
- [X] T013 [P] [US1] Write `src/routes/public/offers/Offers.test.tsx` (US1 part, mocking `src/lib/api/offers`): section `id="offers"` labelled by the `h2` offer name; eyebrow "Limited-time offer · Ends 31 December"; one `article` per plan with an `h3` name, "Was 2,500 EGP" with the old price in `<s>`, the offer price, "+1 month free when 2 join"; percent → 2,125 and no-discount → no "Was"/`<s>`, "+2 months free"; terms; WhatsApp link in a new tab naming the offer; Arabic version ("عرض لفترة محدودة · لحد 31 ديسمبر", "بدل 2,500 ج.م", "+ شهر مجاني لو اشتركتوا اتنين"); renders nothing when none exist, the only offer ended or is scheduled, or loading fails
- [X] T014 [P] [US1] Extend `src/routes/public/useMenuSections.test.tsx` (mock `src/lib/api/offers`): "Offers" right after "Results" in `PAGE_SECTIONS`; hidden while loading; shown with a live offer; hidden when none exist, ended or scheduled; existing transformations cases still pass

### Implementation for User Story 1

- [X] T015 [US1] Add optional `values` to `WhatsAppLinkOptions` in `src/hooks/useWhatsAppLink.ts`, passed to `t(messageKey, values)`; existing calls unchanged (contracts/offers.md → WhatsApp). Makes T012 pass
- [X] T016 [US1] Create `src/routes/public/offers/PlanCard.tsx`: `h3` plan name from data-model.md `OfferPlan.name`; "Was" + `<s>` price from `OfferPlan.regularPrice` only when discounted; offer price from `offerPrice` per `OfferPlan.discount` with the currency after the figure; bonus line from `OfferPlan.bonusMonths` (plural) with "when 2 join" when `OfferPlan.bonusNeedsGroup` (FR-009, FR-010). Depends on T011
- [X] T017 [US1] Create `src/routes/public/offers/OfferDetails.tsx` (eyebrow with `Offer.endDate`, `h2` from `Offer.name`, WhatsApp button via `useWhatsAppLink` with the offer message, new tab and accessible name, plan cards from `Offer.plans`, terms from `Offer.terms`; data-model.md) and `src/routes/public/offers/Offers.tsx` (section `id="offers"`, one dark panel showing the first live offer from `useLiveOffers`, nothing when none is live) with `src/routes/public/offers/Offers.module.css` (dark panel, plan grid 1/2/3 columns at <640/640/1024 px, logical properties only, orange text on ink per research.md §9; FR-008, FR-011, FR-012, FR-021, FR-022). Render `<Offers />` after `<Transformations />` in `src/routes/public/HomePage.tsx`. Depends on T015, T016. Makes T013 pass
- [X] T018 [US1] Register `{ id: SECTION_IDS.offers, labelKey: 'sections.offers' }` after transformations in `PAGE_SECTIONS` in `src/routes/public/sections.ts`, and hide it in `src/routes/public/useMenuSections.ts` unless `useLiveOffers().offers.length > 0` (FR-002, FR-007). Makes T014 pass

**Checkpoint**: The section works on its own; the menu shows "Offers" only while an offer is live.

---

## Phase 4: User Story 2 - Notice the offer from the top of the page (Priority: P1)

**Goal**: A slim orange bar above the header on the home page announces the soonest-ending live offer and links to the section.

**Independent Test**: With a live offer, the bar shows above the header with name and bar text in both languages; "See the offer" scrolls to the section; with several live offers it shows the soonest-ending; it wraps at 360 px.

### Tests for User Story 2 ⚠️

- [X] T019 [P] [US2] Write `src/routes/public/offers/OfferBar.test.tsx` (mock `src/lib/api/offers`): name, bar text and a "See the offer" link to `#offers`; the end date ("ends 31 December") when the countdown is off; the soonest-ending of several live offers; Arabic version ("عرض الشتا", "شوف العرض"); nothing when no offer is live

### Implementation for User Story 2

- [X] T020 [US2] Create `src/routes/public/offers/OfferBar.tsx` and `src/routes/public/offers/OfferBar.module.css`: first of `useLiveOffers().offers`; name from data-model.md `Offer.name`, line from `Offer.barText`; end date from `Offer.endDate` when `Offer.showCountdown` is off (countdown slot filled in US3); link to `#offers`; orange fill with ink text, wrapping, ink focus ring (FR-005, FR-006, FR-023). Render it before `<SiteHeader />` in `src/layouts/PublicLayout.tsx` on the `/` route only (research.md §8). Makes T019 pass

**Checkpoint**: Bar and section work together with any live offer whose countdown is off.

---

## Phase 5: User Story 3 - Feel the deadline (Priority: P2)

**Goal**: When an offer has its countdown on, the bar and the section show a live countdown that ticks each second; the offer disappears at its end without a reload.

**Independent Test**: With the countdown on, the bar reads "ends in Nd HH:MM:SS" and the section shows four boxes, both ticking every second; at the end the offer disappears and the next live one takes over; with it off, no countdown shows.

### Tests for User Story 3 ⚠️

- [X] T021 [P] [US3] Add to `src/routes/public/offers/OfferBar.test.tsx`: a `role="timer"` reading "ends in Nd HH:MM:SS" when on; exact "ends in 16d 01:45:04" with the clock pinned; Arabic "العرض بيخلص بعد N يوم HH:MM:SS"
- [X] T022 [P] [US3] Add to `src/routes/public/offers/Offers.test.tsx` (fake timers): boxes and a screen-reader sentence only when the countdown is on; the boxes change after one second; at the end the offer disappears without a reload and the next live offer takes over; the section disappears when the last offer ends (FR-003)

### Implementation for User Story 3

- [X] T023 [US3] Create `src/routes/public/offers/Countdown.tsx`: `variant="bar" | "boxes"`, its own timer aligned to whole seconds that re-reads `Date.now()`; bar text via `offers.bar.endsIn`; boxes `aria-hidden` with a visually hidden `role="timer"` sentence (`offers.countdown.label`), never a live region; days grow to 3 digits (FR-013–FR-015; research.md §6). Show it in `OfferBar.tsx` and `OfferDetails.tsx` when data-model.md `Offer.showCountdown` is on; box styles in `Offers.module.css` (countdown on the reading-end side from 900 px, under the headline below it; FR-022). Makes T021 and T022 pass

**Checkpoint**: Countdown and live disappearance work in bar and section.

---

## Phase 6: User Story 4 - Several offers at once (Priority: P3)

**Goal**: With two or more live offers, the panel shows a tab per offer, soonest end first and selected.

**Independent Test**: Two overlapping live offers → two tabs, soonest first and selected; click and arrow keys (mirrored in Arabic) switch; the bar still shows the soonest and its link selects it again; one offer → no tabs.

### Tests for User Story 4 ⚠️

- [X] T024 [US4] Add to `src/routes/public/offers/Offers.test.tsx`: two live offers → tabs in soonest-end order with the first selected and the tabpanel named after it; click switches heading and WhatsApp message; ArrowRight wraps and moves focus, End selects the last; in Arabic ArrowLeft goes to the next tab; one offer → no tablist

### Implementation for User Story 4

- [X] T025 [US4] Create `src/routes/public/offers/OfferTabs.tsx` (WAI-ARIA tabs: `tablist` labelled `offers.tabs`, roving `tabIndex`, `aria-selected`, `aria-controls`, automatic activation, arrows mirrored in RTL, Home/End; research.md §7) and use it in `Offers.tsx` only when 2+ offers are live, keeping the selected offer's id in `useState` and falling back to the first live offer when it is gone (FR-008a). Tab styles in `Offers.module.css` (pills, 44 px tall, sideways scroll on overflow). Makes T024 pass
- [X] T026 [US4] Add to `src/routes/public/offers/Offers.test.tsx`: with two live offers and the second tab selected, a click on the offer bar's "See the offer" link (render `OfferBar` and `Offers` together) selects the soonest-ending offer again (FR-008a, last sentence)
- [X] T027 [US4] In `src/routes/public/offers/OfferBar.tsx`, on a click of "See the offer" dispatch the `SHOW_SOONEST_OFFER_EVENT` DOM event (exported from `src/routes/public/offers/Offers.tsx`) before the browser follows `#offers`; in `Offers.tsx`, listen for it and reset the selection to the soonest-ending offer (research.md §12; contracts/offers.md → Bar). Makes T026 pass

**Checkpoint**: All four stories work together.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Documentation, checks and the visual comparison

- [X] T028 [P] Update JSDoc in `src/routes/public/HomePage.tsx`, `src/routes/public/sections.ts`, `src/routes/public/useMenuSections.ts` and `src/layouts/PublicLayout.tsx` to mention 005; grep the new files for physical CSS properties (`left|right` margins/paddings) and hardcoded copy
- [X] T029 Run the `package.json` scripts `npm run lint`, `npm run format:check`, `npm test` (three runs of the timer tests to rule out flakiness) and `npm run build`; fix anything they report
- [X] T030 Run `specs/005-offers/quickstart.md` checks 1–13 with Playwright screenshots at 360, 768 and 1280 px in both languages, the clock pinned to December 2026; compare with `specs/005-offers/design/`; confirm contrast for ink on orange, orange and muted text on ink (FR-023, SC-006). This includes the layout-shift check (FR-020, check 10), Lighthouse performance with the method from `specs/002-hero/quickstart.md` (SC-007, check 11), three-digit days (FR-015, check 12) and reduced motion (check 13) — Done 2026-12-22: 72/72 browser checks pass; check 10 found the bar shifting the page, fixed in `src/routes/router.tsx`, `src/App.tsx`, new `src/lib/appQueryClient.ts`, `src/hooks/useOffers.ts` (research.md §13); SC-007 shows no regression against `main` but the ~3 s absolute target could not be confirmed on this machine (quickstart.md → Results)
- [X] T031 Set 005 to `In review` in `docs/features.md` and the spec's status to `Implemented`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: After Setup; blocks all user stories
- **US1 (Phase 3)**: After Foundational
- **US2 (Phase 4)**: After Foundational; independent of US1 (the shared formatting is T011)
- **US3 (Phase 5)**: After US1 and US2 (fills the countdown slot in both)
- **US4 (Phase 6)**: After US1 (tabs live in the section's panel)
- **Polish (Phase 7)**: After all stories

### Within Phase 2

T003 ∥ T004 ∥ T005 ∥ T006 ∥ T009 ∥ T010 ∥ T011 → T007 (needs T005) → T008 (needs T006, T007)

### Within Each User Story

- Tests are written first and fail before implementation
- Formatting/helpers before components; components before wiring into pages

### Parallel Opportunities

- T001 ∥ T002
- T003, T004, T005, T006, T009, T010, T011
- US1: T012 ∥ T013 ∥ T014 ∥ T015
- US3 tests T021 ∥ T022 (different files). T013, T022, T024 and T026 all edit `Offers.test.tsx`, so they run in sequence
- T028 alongside T029

---

## Parallel Example: User Story 1

```bash
# Tests for User Story 1 together:
Task: "useWhatsAppLink offer-message test in src/hooks/useWhatsAppLink.test.tsx"
Task: "Offers section tests in src/routes/public/offers/Offers.test.tsx"
Task: "Offers menu tests in src/routes/public/useMenuSections.test.tsx"

# Then, in parallel (different files):
Task: "WhatsApp values option in src/hooks/useWhatsAppLink.ts"
Task: "PlanCard in src/routes/public/offers/PlanCard.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 Setup, Phase 2 Foundational
2. Phase 3 (US1): the section with WhatsApp
3. **STOP and VALIDATE**: US1's independent test

### Incremental Delivery

1. Foundation → US1 (section) → US2 (bar) → US3 (countdown) → US4 (tabs)
2. Each step keeps the earlier ones working (full test suite after each)
3. Polish, then `docs/code-review-checklist.md` (ideally from a fresh session), then the PR

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate a story independently
