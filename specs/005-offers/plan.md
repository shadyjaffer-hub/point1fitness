# Implementation Plan: Offers

**Branch**: `feature/005-offers` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

## Summary

Add the landing page's offers: a slim orange **offer bar** above the header on the home page, and a dark **Offers section** right after Transformations (where Memberships, 006, will follow). Both show only while an offer is live, worked out from each offer's start and end dates in Cairo time. When several offers are live the bar shows the soonest-ending one and the section's panel gets a tab per offer (soonest end first). Each offer can show a live countdown (bar: "ends in 16d 01:45:04"; section: four boxes); with it off the bar shows the end date. Each plan card shows the regular price struck through, the offer price (new price, % off, or none) and any bonus months, with "when 2 join" when the bonus needs a group. One WhatsApp button per offer opens a chat with a message naming that offer.

Offers follow the content-as-data pattern of 002 and 004 (Zod schema, mock JSON, fetch function, TanStack Query hook). Each offer holds its own plans and regular prices (Clarifications). The date maths (Cairo day boundaries, live/scheduled/ended, ordering, offer price, countdown parts) lives in pure functions in `src/lib/offers.ts` with unit tests. A `useLiveOffers()` hook combines the query with the clock: it re-renders at the next start or end boundary so an offer appears or disappears without a reload. Countdown components tick once a second on their own, so only they re-render each second. `useMenuSections()` hides "Offers" when nothing is live.

## Technical Context

**Language/Version**: TypeScript ~6.0, React 19, Node ≥ 24

**Primary Dependencies**: React Router 8, TanStack Query 5, react-i18next 18, Zod 4 (all installed; no new dependencies). Dates and numbers through the built-in `Intl` APIs (`timeZone: 'Africa/Cairo'`), no date library.

**Storage**: Mock JSON via `src/lib/api/` → TanStack Query: new `offers.json` → `useOffers` → `useLiveOffers`

**Testing**: Vitest + Testing Library (jsdom), fake timers for the clock

**Target Platform**: Mobile and desktop browsers (iOS 15+, Android 10+, evergreen); later the Capacitor webview

**Project Type**: Single-page web app (`src/`)

**Performance Goals**: Interactive within ~3 s on a mid-range Android over 4G. No images. One 1-second interval per visible countdown (at most two: bar + selected offer); the rest of the page does not re-render each second.

**Constraints**: CSS logical properties only; all interface copy in translation files; no `:dir()` (iOS 15); no letter-spacing or uppercase on Arabic; WCAG 2.1 AA; `Intl` time-zone support (present on all targets)

**Scale/Scope**: 1 bar, 1 section with tabs, countdown, plan card; 1 schema, 1 pure-logic module, 2 hooks, mock data, ~30 translation keys per language

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Read fresh from `CLAUDE.md`: "Non-negotiable technical rules" and "Branching & code review".

| Rule | Status | Notes |
|---|---|---|
| Day-unlock computed server-side | N/A | No challenge content. The offer live check is a display rule for public marketing content, not an access gate (FR-004); the later Supabase query will also filter by date (data-model.md) |
| Timestamps `timestamptz` UTC | Pass (justified) | Offer start/end are **calendar dates** in the studio's time zone, not instants (spec Assumptions). They become `date` columns plus the studio's IANA zone, and are turned into UTC instants in one function (`offerWindow`). No timestamps are stored |
| RLS on every table | N/A | No tables (mock data). The later `offers` table needs RLS: public read of live offers only, admin write (data-model.md) |
| Schema changes via migrations | N/A | No database changes; Zod schema only |
| Soft deletes | N/A now | Noted for the later table: `deleted_at`, so a removed offer can be recovered |
| Shared Zod schemas in `lib/`, server-side enforcement | Pass | `src/lib/schemas/offers.ts`. Server-side enforcement comes with Supabase |
| Server state via TanStack Query | Pass | `useOffers`; `useLiveOffers` derives from it with a timer (local UI state); no `useEffect` fetching; no state library |
| YouTube lazy-loaded | N/A | No video |
| Tests for unlock/streak/achievements/RLS | N/A | None touched. Tests are still added for the date maths, prices, schema, bar, section, tabs and menu |
| Never log secrets/personal data | Pass | Nothing logged |
| Own branch; checklist review before merge | Pass | `feature/005-offers`; `docs/code-review-checklist.md` at review |
| Feature scope only | Pass | No admin builder, no Memberships section. Small changes outside the feature: `useWhatsAppLink` gains message values (needed by FR-011), `useMenuSections` gains the offers condition (planned in 004), `PublicLayout` renders the bar |

**Result**: Pass, no violations. Re-checked after Phase 1 design: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/005-offers/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── offers.md
├── design/
├── checklists/requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── layouts/
│   └── PublicLayout.tsx                      # renders <OfferBar /> above <SiteHeader /> on the home route
├── routes/public/
│   ├── HomePage.tsx                          # renders <Offers /> after <Transformations />
│   ├── sections.ts                           # SECTION_IDS.offers; PAGE_SECTIONS entry after transformations
│   ├── useMenuSections.ts (+ test)           # hides "Offers" when no offer is live
│   └── offers/
│       ├── OfferBar.tsx (+ .module.css, .test.tsx)    # new: top bar
│       ├── Offers.tsx (+ .module.css, .test.tsx)      # new: section, panel, tabs, states
│       ├── OfferTabs.tsx                              # new: accessible tabs (2+ live offers)
│       ├── OfferDetails.tsx                           # new: eyebrow, headline, countdown, button, cards, terms
│       ├── PlanCard.tsx                               # new: one plan's prices and bonus
│       ├── Countdown.tsx (+ .test.tsx)                # new: bar text and boxes variants, own 1 s tick
│       └── useOfferFormat.ts                          # new: localized date/price/countdown formatting
├── hooks/
│   ├── useOffers.ts                          # new: query hook + useLiveOffers (clock-aware)
│   └── useWhatsAppLink.ts (+ test)           # option: message values (offer name)
├── lib/
│   ├── offers.ts (+ .test.ts)                # new: Cairo day window, status, ordering, offer price, countdown parts
│   ├── schemas/offers.ts (+ .test.ts)        # new
│   ├── api/offers.ts, api/queryKeys.ts       # new fetch + query key
│   └── mock/offers.json                      # new: winter (live in Dec 2026), Ramadan (scheduled), Orange Friday (ended)
└── i18n/{ar,en}/common.json                  # sections.offers, offers.*, whatsapp.message.offer
```

**Structure Decision**: Single web app in `src/`, following 002–004. Bar and section share the `offers/` folder because they share formatting and the countdown. Date logic is pure and framework-free in `src/lib/offers.ts` so it moves server-side unchanged if needed.

## Dependencies and risks

- **Mock offer is live only in December 2026**: from 1 January 2027 the dev site shows no offers until the mock or real data has a current offer. Correct behaviour; quickstart says how to see it. Tests pin the clock.
- **Egypt observes daylight saving** (since 2023): the Cairo offset changes between +2 and +3, so day boundaries are computed through `Intl` with the zone, never a fixed offset (research §1).
- **Layout jump from the bar** (FR-020): the mock resolves in the first microtask, so the bar is in by first paint. When the data moves to Supabase, prefetch offers at app start (or render them server-side) to keep this; noted in the contract.
- **Tabs are not in the design** (spec Design → Not in the design): styled from the panel's tokens; the studio may want a design pass.
- **Regular prices in each offer** (Clarifications): can drift from 006's Memberships figures; the admin builder is where that's managed.
- **Touches shared code**: `useWhatsAppLink` (new optional `values`), `useMenuSections`, `PublicLayout`. Existing tests must still pass.

## Complexity Tracking

No violations.
