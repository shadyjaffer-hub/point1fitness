---
description: "Tasks for 005 Offers"
---

# Tasks: Offers

**Input**: Design documents from `specs/005-offers/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/offers.md, quickstart.md

**Tests**: Included. The date maths (Cairo day window, DST, boundaries), prices and the schema are tested because they decide what visitors see and pay; the bar, section, tabs, countdown and menu are tested for their states.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: US1 = section + WhatsApp, US2 = offer bar, US3 = countdown, US4 = several offers (tabs)

---

## Phase 1: Setup

- [X] T001 [P] Add translations to `src/i18n/en/common.json` and `src/i18n/ar/common.json`: `sections.offers`; `offers.eyebrow` ("Limited-time offer · Ends {{date}}"), `offers.was`, `offers.currency`, `offers.price` ("{{amount}} {{currency}}" pattern if needed), `offers.bonus` plurals and `offers.bonusGroup` (research §11), `offers.claim`, `offers.countdown.{days,hours,minutes,seconds}` box labels, `offers.countdown.label` (screen-reader sentence), `offers.bar.endsIn`, `offers.bar.endsOn`, `offers.bar.see`, `offers.tabs` (tab list label); `whatsapp.message.offer` (research §10). Arabic has every key English has, plus Arabic plural forms

---

## Phase 2: Foundational (blocks all stories)

- [X] T002 [P] Write `src/lib/offers.test.ts`: Cairo window for a winter date (+02:00) and a summer date (+03:00, DST), end exclusive at next-day midnight; `offerStatus` just before/at start and just before/at end; `liveOffers` order by end with ties in data order; `nextBoundary`; `offerPrice` for price / percent with rounding / none, `isDiscounted`; `countdownParts` incl. 100+ days and never negative
- [X] T003 Implement `src/lib/offers.ts` (data-model.md → Derived; research §1–§4, §6). Makes T002 pass
- [X] T004 [P] Write `src/lib/schemas/offers.test.ts`: mock parses; rejected: end before start, impossible date (2026-02-30), price ≥ regular or ≤ 0, percent 0 or 100, non-integer prices, negative bonus, zero plans, duplicate offer ids, duplicate plan ids in an offer, unknown keys
- [X] T005 Implement `src/lib/schemas/offers.ts` (strict objects, discriminated `discount`, refinements) and export `Offer`, `OfferPlan` types. Makes T004 pass once T006 exists
- [X] T006 [P] Create `src/lib/mock/offers.json`: Winter (1–31 Dec 2026, countdown on, three plans per spec Assumptions), Ramadan (18 Feb – 19 Mar 2027, 2 plans), Orange Friday (1–30 Nov 2026, 3 plans)
- [X] T007 Add `queryKeys.offers`; `fetchOffers()` in `src/lib/api/offers.ts`; `useOffers()` and `useLiveOffers()` in `src/hooks/useOffers.ts` (research §3: boundary timer, 24 h cap)
- [X] T008 Add optional `values` to `WhatsAppLinkOptions` in `src/hooks/useWhatsAppLink.ts`, passed to `t(messageKey, values)`; a test in `useWhatsAppLink.test.tsx`
- [X] T009 Add `offers: 'offers'` to `SECTION_IDS` in `src/routes/public/sections.ts`

**Checkpoint**: `npm test` passes.

---

## Phase 3: User Story 1 — Learn about a running offer and claim it (P1) 🎯 MVP

- [X] T010 [US1] `src/routes/public/offers/useOfferFormat.ts`: price (`Intl.NumberFormat`, research §4), end date (research §5), countdown time string, all for the current language
- [X] T011 [US1] `PlanCard.tsx`: plan name; "Was" + `<s>` regular price when discounted; offer price + currency; bonus line with group suffix (FR-009, FR-010)
- [X] T012 [US1] `OfferDetails.tsx`: eyebrow with end date, `h2` name, slot for the countdown, WhatsApp button (offer message, new tab, accessible name), plan cards list, terms (FR-008, FR-011, FR-012)
- [X] T013 [US1] `Offers.tsx` + `Offers.module.css`: section `id="offers"`, dark panel, renders nothing unless an offer is live; layout per FR-022; logical properties only. Render in `HomePage.tsx` after `<Transformations />`
- [X] T014 [US1] Register `offers` in `PAGE_SECTIONS` after transformations; `useMenuSections` hides it unless an offer is live; tests in `useMenuSections.test.tsx`
- [X] T015 [US1] `Offers.test.tsx`: renders in both languages with name, end date, cards, prices, bonus, terms; percent/none variants; WhatsApp href names the offer; nothing when none live / error

---

## Phase 4: User Story 2 — Offer bar (P1)

- [X] T016 [US2] `OfferBar.tsx` + `.module.css`: soonest-ending live offer, name, bar text, countdown or end date, "See the offer" → `#offers` (FR-005, FR-006); render in `PublicLayout.tsx` above the header on `/` only
- [X] T017 [US2] `OfferBar.test.tsx`: shows soonest-ending; end date when countdown off; link target; absent when none live

---

## Phase 5: User Story 3 — Countdown (P2)

- [X] T018 [US3] `Countdown.tsx`: `variant="bar" | "boxes"`, own 1 s interval aligned to the second, re-reads the clock; boxes `aria-hidden` + visually hidden `role="timer"` sentence (FR-013–FR-015). Wire into bar and details when `showCountdown`
- [X] T019 [US3] `Countdown.test.tsx` + a fake-timer test in `Offers.test.tsx`: ticks each second; the offer disappears at its end without reload and the next live offer takes over (FR-003)

---

## Phase 6: User Story 4 — Several offers (P3)

- [X] T020 [US4] `OfferTabs.tsx`: WAI-ARIA tabs, arrow keys mirrored in RTL, Home/End; selection by id, falls back to first live (FR-008a; research §7). Only with 2+ live offers
- [X] T021 [US4] Tests: two live offers → two tabs, soonest selected; click and ArrowRight/ArrowLeft (EN and AR) switch; selected offer ending selects the next

---

## Phase 7: Polish & Cross-Cutting

- [X] T022 Update JSDoc in `HomePage.tsx`, `sections.ts`, `useMenuSections.ts`; tokens comment on orange text on ink (research §9). Grep new files for physical properties and hardcoded copy
- [X] T023 Run `npm run lint`, `npm run format:check`, `npm test`, `npm run build`; fix anything
- [X] T024 Playwright screenshots at 360, 768 and 1280 px, both languages, clock pinned to December 2026; compare with `specs/005-offers/design/`; check contrast (FR-023)

---

## Dependencies

- Setup and Foundational before all stories. US1 before US2–US4 (they reuse its formatting and panel). US3 needs US1 and US2 surfaces. US4 needs US1.
- Within Foundational: T002 → T003; T004/T006 → T005; T003 + T005 → T007.

## Implementation strategy

1. MVP = Phases 1–3 (the section with WhatsApp).
2. Then the bar, the countdown, the tabs.
3. Polish, then the code-review checklist and a PR.
