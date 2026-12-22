# Implementation Plan: Memberships & offers

**Branch**: `feature/006-memberships-offers` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Replace 005's dark Offers section with one **Memberships** section (`id="memberships"`) right after Transformations. With no live offer it shows the eyebrow, the headline "Pick your commitment.", "Starting from 2,500 EGP", three plan cards (per-month line on longer plans, the best-value card dark with a badge) that work as one choice (best value picked first) with one WhatsApp button under them naming the picked plan (revised after merge, spec FR-005), and the "Every membership includes" perks panel. While an offer is live, the "Starting from" figure gives way to a **peach offer strip** (eyebrow with end date, offer name, countdown boxes when on). One offer at a time: the soonest-ending live one, as in the bar (Clarifications). Each plan in the offer shows "Was X" struck through · "Save N%", the offer price and any bonus chip; plans not in the offer keep their regular card. The offer's terms sit under the cards, and the WhatsApp message names the offer.

Plans and perks become a new content-as-data record (Zod schema, `memberships.json`, `fetchMemberships`, `useMemberships`), following 002–005. Offers change shape: each included plan refers to a membership plan by `planId` and holds only its discount and bonus; regular prices live once in the plans list (Clarifications). A pure `resolveOfferPlans(offer, plans)` joins the two and drops entries for unknown plans or "new prices" that are not below the regular price. 005's timing logic (`useLiveOffers`, `src/lib/offers.ts`), offer bar, countdown and first-paint prefetch are kept; the bar's link now targets `#memberships`. A small `useShownOffer` hook picks the one offer both the bar and the section show (the soonest-ending live offer that changes a plan); the plans are prefetched with the offers so the bar is still in the first paint. 005's section components, the `offers` section id and the "Offers" menu item go.

## Technical Context

**Language/Version**: TypeScript ~6.0, React 19, Node ≥ 24

**Primary Dependencies**: React Router 8, TanStack Query 5, react-i18next 18, Zod 4 (all installed; no new dependencies). Numbers and dates through `Intl` (005's `useOfferFormat`).

**Storage**: Mock JSON via `src/lib/api/` → TanStack Query: new `memberships.json` → `useMemberships`; changed `offers.json` → `useOffers` → `useLiveOffers` (unchanged)

**Testing**: Vitest + Testing Library (jsdom), fake timers for the clock

**Target Platform**: Mobile and desktop browsers (iOS 15+, Android 10+, evergreen); later the Capacitor webview

**Project Type**: Single-page web app (`src/`)

**Performance Goals**: Interactive within ~3 s on a mid-range Android over 4G. No images. One 1-second interval per visible countdown (bar + strip at most); the cards and perks do not re-render each second.

**Constraints**: CSS logical properties only; all interface copy in translation files; no `:dir()` (iOS 15); no letter-spacing or uppercase on Arabic; WCAG 2.1 AA; touch targets ≥ 44 px

**Scale/Scope**: 1 section (strip, plan card, perks), 1 new schema + mock + hook, 1 changed schema + mock, pure join/price helpers, ~25 new translation keys per language, ~10 removed

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Read fresh from `CLAUDE.md` on 2026-12-22, one row per bullet: "Non-negotiable technical rules" (Principle I) and "Branching & code review" (Principle II).

**Principle I — Non-negotiable technical rules**

| # | Rule | Status | Notes |
|---|---|---|---|
| I.1 | Day-unlock computed server-side | N/A | No challenge content. Offer visibility stays a display rule for public marketing content (005 FR-004) |
| I.2 | All timestamps `timestamptz` in UTC | N/A (005 exception unchanged) | No new date fields. Offer dates keep 005's approved calendar-date exception |
| I.3 | RLS on every table | N/A | No tables (mock data). The later `membership_plans` and `perks` tables need RLS: public read of non-deleted rows, admin write (data-model.md) |
| I.4 | Schema changes only via migration files | N/A | No database changes; Zod schemas only |
| I.5 | Soft deletes (`deleted_at`) | N/A now | No tables. Noted for the later tables: offers refer to plans by id, so plans are soft-deleted, never hard-deleted (data-model.md) |
| I.6 | Shared Zod schemas in `lib/`, enforced server-side | Pass | `src/lib/schemas/memberships.ts`, changed `src/lib/schemas/offers.ts`. Server-side enforcement comes with Supabase |
| I.7 | Server state via TanStack Query; local UI state `useState`; no global state library | Pass | `useMemberships` and `useOffers` (TanStack Query); no other state |
| I.8 | YouTube embeds lazy-loaded | N/A | No video |
| I.9 | Tests for day-unlock, streaks, achievements, RLS | N/A | None touched. Tests are still added/updated for the join and price helpers, schemas, mock cross-check, section states, bar link and menu |
| I.10 | Never log secrets, tokens or personal data | Pass | Nothing logged |

**Principle II — Branching & code review**

| # | Rule | Status | Notes |
|---|---|---|---|
| II.1 | Own branch, never commit to `main` | Pass | `feature/006-memberships-offers` |
| II.2 | Full `docs/code-review-checklist.md` before merge | Pending (gate at merge) | Run at the review step, before the PR merges |
| II.3 | Prefer review from a fresh session | Pending | Recommended to the user at the review step |
| II.4 | Schema changes via tracked migration files | N/A | No schema changes |

**Scope**: No admin panel work, no other sections. Changes outside the new section, each required by the spec: `sections.ts` and `useMenuSections` (FR-001, FR-015), `OfferBar` link (FR-014), offers schema/mock/helpers (FR-017, FR-018), `tokens.css` gains the peach tint (Design), `docs/architecture.md` decisions log gets the shared-plans decision (Working style). The hero's "See memberships" button and the strip's "Gym membership" tile switch to in-page links by their existing contracts, with no change to their code.

**Result**: No violations. Re-checked after Phase 1 design: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/006-memberships-offers/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── memberships.md
├── design/                  # the 4 memberships-*.png
├── checklists/requirements.md
└── tasks.md                 # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── routes/public/
│   ├── HomePage.tsx                          # <Memberships /> after <Transformations />; <Offers /> removed
│   ├── sections.ts                           # PAGE_SECTIONS: memberships after transformations; offers id removed
│   ├── useMenuSections.ts (+ test)           # offers rule removed; memberships hidden when its data is absent
│   ├── memberships/                          # new folder
│   │   ├── Memberships.tsx (+ .module.css, .test.tsx)  # section, states, the soonest-ending live offer
│   │   ├── OfferStrip.tsx                    # peach strip: eyebrow, name, countdown boxes
│   │   ├── PlanCard.tsx                      # regular or offer card + WhatsApp button
│   │   └── Perks.tsx                         # "Every membership includes" panel
│   └── offers/
│       ├── OfferBar.tsx (+ test)             # link → #memberships; shows useShownOffer's offer
│       ├── Countdown.tsx (+ Countdown.module.css)  # boxes styles move here from Offers.module.css
│       ├── useOfferFormat.ts                 # unchanged
│       └── Offers.tsx, OfferDetails.tsx, OfferTabs.tsx, PlanCard.tsx,
│           Offers.module.css, Offers.test.tsx           # removed
├── hooks/
│   └── useMemberships.ts                     # new: query hook + isMembershipsAbsent
├── lib/
│   ├── memberships.ts (+ .test.ts)           # new: startingFrom, perMonth, resolveOfferPlans, savePercent
│   ├── offers.ts (+ .test.ts)                # offerPrice takes (regularPrice, discount); isDiscounted removed
│   ├── schemas/memberships.ts (+ .test.ts)   # new
│   ├── schemas/offers.ts (+ .test.ts)        # offer plan → { planId, discount, bonusMonths, bonusNeedsGroup }
│   ├── api/memberships.ts, api/queryKeys.ts  # new fetch + query key
│   ├── mock/memberships.json                 # new: 3 plans, 6 perks
│   ├── mock/offers.json                      # new shape, same three offers
│   └── mock/mockData.test.ts                 # new: offers' planIds exist; new prices below regular
├── test/offers.ts, test/memberships.ts       # helpers updated / new
├── theme/tokens.css                          # --color-peach, --color-peach-hairline
└── i18n/{ar,en}/common.json                  # memberships.*, whatsapp.message.plan / planOffer, sections.memberships; offers section keys removed
```

**Structure Decision**: Single web app in `src/`, following 002–005. The merged section lives in a new `memberships/` folder; `offers/` keeps only what the bar and strip share (bar, countdown, formatting). Join and price maths are pure functions in `src/lib/memberships.ts`, next to 005's `src/lib/offers.ts`.

## Dependencies and risks

- **Mock offer is live only in December 2026** (as in 005): from 1 January 2027 the preview shows the no-offer state. Quickstart explains how to switch the offer on and off. Tests pin the clock.
- **Cross-list check** (new price below regular price) can no longer run inside the offers schema, because regular prices are in another record. It runs in `resolveOfferPlans` (bad entries ignored at render) and in a mock-data test; the admin panel must validate it on save later (data-model.md).
- **One offer at a time** (Clarifications): when two offers overlap, only the soonest-ending one shows; the other appears when it ends. 005's tabs are removed.
- **Hero and services strip change behaviour** once `memberships` is registered (jump instead of WhatsApp). That is their contract; their tests use test-only registries, and any test that relied on the default registry having no `memberships` entry is updated.
- **005 tests**: `Offers.test.tsx` is removed; its still-relevant cases (offer prices, bonus wording, ending offer, terms) move into `Memberships.test.tsx`.

## Complexity Tracking

No violations.
