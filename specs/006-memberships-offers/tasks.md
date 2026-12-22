---

description: "Task list for 006 Memberships & offers"
---

# Tasks: Memberships & offers

**Input**: Design documents from `/specs/006-memberships-offers/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/memberships.md, quickstart.md

**Tests**: Included. The user asked for lint, build and all tests to pass, with 005's tests updated for the removed section; the project tests pure price/date logic, schemas and section states.

**Organization**: Tasks are grouped by user story so each can be built and checked on its own.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story the task belongs to (US1–US4)

---

## Phase 1: Setup

**Purpose**: Tokens and folders the stories share

- [X] T001 [P] Add `--color-peach` (#fde6d6) and `--color-peach-hairline` (#f6cfb5) to `src/theme/tokens.css` (research §9)
- [X] T002 [P] Create `src/routes/public/memberships/` and move 005's countdown box styles out of `src/routes/public/offers/Offers.module.css` into a new `src/routes/public/offers/Countdown.module.css`; update `src/routes/public/offers/Countdown.tsx` to import it (boxes white on peach, ink text). `Offers.module.css` itself is deleted later in T025, once nothing imports it

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The plans/perks data and the new offer shape that every story reads

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T003 [P] Write `membershipsSchema` in `src/lib/schemas/memberships.ts` per data-model.md (`MembershipPlan.id`, `MembershipPlan.name`, `MembershipPlan.months`, `MembershipPlan.regularPrice`, `MembershipPlan.bestValue`, `Perk.id`, `Perk.title`, `Perk.description`; record-level rules: ≥ 1 plan, unique plan ids, unique perk ids, at most one best-value plan), with tests in `src/lib/schemas/memberships.test.ts`
- [X] T004 [P] Add `src/lib/mock/memberships.json` (3 plans, 6 perks, EN + AR from the design screens; spec Assumptions) and mention it in `src/lib/mock/README.md`
- [X] T005 Add `fetchMemberships()` in `src/lib/api/memberships.ts`, `queryKeys.memberships` in `src/lib/api/queryKeys.ts`, and `useMemberships()` + `isMembershipsAbsent()` in `src/hooks/useMemberships.ts` (contracts/memberships.md → Content)
- [X] T006 Change the offer plan entry in `src/lib/schemas/offers.ts` to data-model.md `OfferPlan.planId`, `OfferPlan.discount`, `OfferPlan.bonusMonths`, `OfferPlan.bonusNeedsGroup` (remove `id`, `name`, `regularPrice` and the per-plan price refine; plan ids unique within an offer now by `planId`); update `src/lib/schemas/offers.test.ts`
- [X] T007 Rewrite `src/lib/mock/offers.json` to the new shape with the same three offers (FR-018), and update the `makeOffer` helper in `src/test/offers.ts`; add `makeMemberships()` in `src/test/memberships.ts`
- [X] T008 Change `offerPrice` in `src/lib/offers.ts` to take `{ regularPrice, discount }` and remove the now-unused `isDiscounted`; update `src/lib/offers.test.ts`
- [X] T009 Add `startingFrom`, `perMonth`, `savePercent`, `resolveOfferPlans` in `src/lib/memberships.ts` (data-model.md → Derived; research §3–§4), with tests in `src/lib/memberships.test.ts` covering new price, % off, none, rounding, unknown plan id and a new price not below regular
- [X] T010 Add `src/lib/mock/mockData.test.ts`: both mocks parse, every offer entry's `planId` exists in the plans, and no entry is skipped by `resolveOfferPlans`

**Checkpoint**: data layer ready; `npm test` passes for lib and schema tests

---

## Phase 3: User Story 1 - Compare plans and ask about one on WhatsApp (Priority: P1) 🎯 MVP

**Goal**: The no-offer Memberships section, registered in the menus and linked from the hero and services strip

**Independent Test**: With no live offer, the section after Transformations shows heading, "Starting from 2,500 EGP", three cards with per-month lines and "Best value", six perks, and each button opens WhatsApp naming the plan, in both languages

- [X] T011 [P] [US1] Add translation keys in `src/i18n/en/common.json` and `src/i18n/ar/common.json`: `sections.memberships`, `memberships.eyebrow`, `memberships.headline`, `memberships.startingFrom`, `memberships.perMonth`, `memberships.bestValue`, `memberships.ask`, `memberships.askLabel`, `memberships.includes`, `whatsapp.message.plan` (copy from the design; research §8)
- [X] T012 [P] [US1] Build `src/routes/public/memberships/Perks.tsx` (FR-006; renders nothing with no perks): titled panel, check icon, title, optional description, 3 columns desktop / 1 column phone
- [X] T013 [P] [US1] Build `src/routes/public/memberships/PlanCard.tsx` regular state (FR-003–FR-005): name (h3), price + "EGP", per-month line when `months > 1`, best-value dark variant with badge and orange button, outlined button otherwise, WhatsApp link via `useWhatsAppLink` with `whatsapp.message.plan`, accessible name with plan name and new-tab note
- [X] T014 [US1] Build `src/routes/public/memberships/Memberships.tsx` and `Memberships.module.css` (FR-001, FR-002, FR-021–FR-023): `<section id="memberships">`, eyebrow, h2, "Starting from", card grid, perks; states per contracts/memberships.md (pending placeholder with `aria-busy`, absent → null); logical properties only, no letter-spacing/uppercase in Arabic, ≥ 44 px targets
- [X] T015 [US1] Register `memberships` after `transformations` in `PAGE_SECTIONS` in `src/routes/public/sections.ts`, render `<Memberships />` after `<Transformations />` in `src/routes/public/HomePage.tsx`, and hide it in `src/routes/public/useMenuSections.ts` when `isMembershipsAbsent` (update `src/routes/public/useMenuSections.test.tsx`)
- [X] T016 [US1] Tests in `src/routes/public/memberships/Memberships.test.tsx` for the no-offer state: heading, starting price, cards, per-month lines, best value, perks, WhatsApp hrefs naming the plan, Arabic `dir`, pending and absent states
- [X] T017 [US1] Fix any hero / services-strip test in `src/routes/public/hero/` and `src/routes/public/home/` that assumed no `memberships` entry in the default registry

**Checkpoint**: no-offer section complete and testable on its own

---

## Phase 4: User Story 2 - See a running offer inside the Memberships section (Priority: P1)

**Goal**: The offer state of the same section (one offer at a time)

**Independent Test**: With the Winter offer live, the strip, struck-through prices, saving %, offer prices, bonus chips and terms show in one section; WhatsApp names plan and offer; with two live offers, only the soonest-ending shows

- [X] T018 [P] [US2] Add translation keys in both `src/i18n/*/common.json`: `memberships.offer.eyebrow` ("Limited-time offer · ends {{date}}"), `memberships.save` ("Save {{percent}}%"), `whatsapp.message.planOffer`; keep `offers.was`, `offers.currency`, `offers.bonus_*`, `offers.bonusGroup`, `offers.countdown.*`
- [X] T019 [P] [US2] Remove 005's `src/routes/public/offers/OfferTabs.tsx` and the `offers.tabs` key (FR-013, FR-015: one offer at a time; tabs were first moved into the strip, then dropped at the user's request)
- [X] T020 [US2] Build `src/routes/public/memberships/OfferStrip.tsx` (FR-007): peach strip with eyebrow with end date, offer name (paragraph, research §7), `Countdown` boxes when `showCountdown`
- [X] T021 [US2] Extend `PlanCard.tsx` with the offer state (FR-008, FR-009, FR-011, FR-012): "Was" + struck-through regular price and "Save N%" when discounted, offer price, bonus chip, no per-month line, `whatsapp.message.planOffer`; plans not in the offer keep the regular card
- [X] T022 [US2] Wire `Memberships.tsx`: `useShownOffer` (the soonest-ending live offer that changes a plan; shared with the bar), strip replaces "Starting from", its resolved plans per card, terms under the cards (FR-010, FR-013)
- [X] T023 [US2] Offer-state tests in `src/routes/public/memberships/Memberships.test.tsx`: strip content, countdown on/off, prices and savings, bonus wording incl. "when 2 join", plan not in offer, terms, WhatsApp hrefs naming the offer, two offers → only the soonest-ending shows, no tabs; shown offer ending → next one takes over

**Checkpoint**: both section states complete

---

## Phase 5: User Story 3 - Get from the top offer bar to the offer (Priority: P1)

**Goal**: The bar links to the merged section; the old Offers section and menu item are gone

**Independent Test**: "See the offer" points to `#memberships`, where the same offer shows; menus never list "Offers"

- [X] T024 [US3] Point the bar's link in `src/routes/public/offers/OfferBar.tsx` to `#memberships` as a plain link (drop 005's `SHOW_SOONEST_OFFER_EVENT`); update `src/routes/public/offers/OfferBar.test.tsx`
- [X] T025 [US3] Remove 005's section (FR-015): delete `src/routes/public/offers/Offers.tsx`, `OfferDetails.tsx`, `PlanCard.tsx`, `Offers.module.css`, `Offers.test.tsx`; remove `SECTION_IDS.offers` and its entry from `src/routes/public/sections.ts`, the offers rule from `src/routes/public/useMenuSections.ts` (+ test), and unused keys (`sections.offers`, `offers.eyebrow`, `offers.claim`, `offers.price`, `whatsapp.message.offer`) from both translation files
- [X] T026 [US3] Test in `src/routes/public/useMenuSections.test.tsx` that "Offers" never appears and "Memberships" does, with and without a live offer

---

## Phase 6: User Story 4 - Offers come and go without a reload (Priority: P2)

**Goal**: 005's timing rules drive the merged section

**Independent Test**: Moving the fake clock past the offer's end turns the section back to the no-offer state; an offer starting while open switches it on

- [X] T027 [US4] Tests in `src/routes/public/memberships/Memberships.test.tsx` with fake timers: offer ends → strip, struck prices, chips and terms gone, "Starting from" back; offer starts → offer state; visibility change re-checks (reusing `useLiveOffers`, no new timing code)

---

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T028 [P] Add the shared-plans / merged-section decision (2026-12-22) to the Key Architectural Decisions Log in `docs/architecture.md`
- [X] T029 [P] Set 006 to `In review` with its spec folder in `docs/features.md`; update the comments in `src/routes/public/sections.ts`, `HomePage.tsx`, `useOffers.ts` and `useMenuSections.ts` that mention the old Offers section
- [X] T030 Run `npm run lint`, `npm run build`, `npm test`, `npm run format:check`; fix everything; compare the home-page chunk sizes in the build output with `main` and keep the memberships data out of the entry bundle (SC-007)
- [X] T031 Run quickstart.md checks 2–6 in a browser (desktop and phone, EN and AR; offer on and off) and compare with `specs/006-memberships-offers/design/`; include an AA pass (FR-023, SC-006): contrast of orange text and ink on peach, light text on the dark card, ink on orange; old price announced as "Was"; every button ≥ 44 px

---

## Dependencies & Execution Order

- Phase 1 → Phase 2 → US1 → US2 → US3 → US4 → Polish.
- US2 builds on US1's section and card. US3's removal (T025) can happen any time after US1 is registered, and the bar link (T024) can follow US2. US4 is tests only, on top of US2.
- Within Phase 2: T003, T004 in parallel; T005 after T003; T006 → T007, T008; T009 after T003 and T008; T010 last.

## Parallel Examples

- Phase 2: T003 and T004 together; then T006 alongside T005.
- US1: T011, T012, T013 together, then T014.
- US2: T018 and T019 together, then T020–T022.

## Implementation Strategy

MVP = Phases 1–3 (the no-offer section). Then US2 (offer state), US3 (bar link and removal of 005's section; the page must not show both sections at merge), US4 (timing tests), Polish. All stories ship in one PR, per the feature workflow.

## Phase 7: Post-merge revision (user review, 2026-12-22)

- [X] T032 Replace the per-card buttons with selectable cards and one button (spec FR-005, FR-011, FR-012; Clarifications): radio cards in a fieldset (legend "Choose a plan"), best value picked first, picked card shows a check and stronger outline, one "Ask about the {plan} plan" WhatsApp button under the cards in `src/routes/public/memberships/`; translation keys `memberships.choose`, `memberships.askPlan` replace `memberships.ask`, `memberships.askLabel`; update `Memberships.test.tsx`
