# Research: Memberships & offers

All spec clarifications were answered by the user (spec → Clarifications). No open unknowns remain in Technical Context. Decisions below are implementation choices.

## §1 Where regular prices live

- **Decision**: one `memberships` record holds `plans` (id, name, months, regularPrice, bestValue) and `perks`. Offer plan entries hold `planId`, `discount`, `bonusMonths`, `bonusNeedsGroup` only.
- **Rationale**: user's answer (Clarifications); one price edit updates cards, "Starting from", "Was" prices and savings (SC-004); the admin "Memberships & prices" screen edits one list.
- **Alternatives**: keep 005's per-offer regular prices (rejected by the user; prices drift).

## §2 Plans and perks in one record or two

- **Decision**: one record `{ plans, perks }`, one query (`queryKeys.memberships`).
- **Rationale**: both render in the same section and are edited on the same admin screen; one request, one loading state.
- **Alternatives**: two queries (two loading states for one section, no benefit).

## §3 Cross-checking offers against plans

- **Decision**: `resolveOfferPlans(offer, plans)` in `src/lib/memberships.ts` returns, per plan id, the regular price, offer price, saving %, bonus; it skips entries whose `planId` is unknown or whose new price is not below the plan's regular price. A mock-data test asserts no entry is skipped in the shipped mock.
- **Rationale**: the check needs both records, so it can't live in either schema. Skipping at render means a bad edit never shows a "discount" that costs more (spec Edge Cases). The test catches mock mistakes; the admin panel validates on save later.
- **Alternatives**: a combined schema parse over both records (couples two queries' parsing; a bad offer would break the plan cards too).

## §4 Price maths

- **Decision**: `offerPrice({ regularPrice, discount })` keeps 005's rule and rounding. `savePercent(regular, offer) = Math.round((regular − offer) / regular × 100)` from the shown (rounded) prices. `perMonth(plan) = Math.round(regularPrice / months)`, shown only when `months > 1`. `startingFrom(plans) = min(regularPrice)`.
- **Rationale**: matches the design (2,500→2,000 = 20%, 10,000/12 = 833) and keeps shown numbers self-consistent.

## §5 Selected offer and tabs

- **Decision**: `Memberships` holds `selectedId` in `useState`; `selected = offers.find(id) ?? offers[0]` (soonest-ending), so an ended selection falls back automatically (as 005). The offer bar's "See the offer" keeps dispatching `SHOW_SOONEST_OFFER_EVENT` (now exported from `memberships/Memberships.tsx`), which resets the selection.
- **Tabs**: 005's `OfferTabs` (WAI-ARIA tabs, automatic activation, arrow keys mirrored in Arabic, Home/End) moves into the strip. The tab panel is the strip body (eyebrow, name, countdown); each tab's `aria-controls` lists the strip body and the plans list, since the selected tab also changes the cards and terms.
- **Rationale**: reuses tested behaviour; user chose tabs inside the strip (Clarifications).

## §6 Section states

| Plans query | Live offers | Section |
|---|---|---|
| pending | any | heading row shown, `aria-busy`, a reserved placeholder for cards (as 004); no strip yet |
| error / no plans | any | not rendered; menu hides "Memberships" (`isMembershipsAbsent`, same rule as 004) |
| loaded | 0 | "Starting from", regular cards, perks |
| loaded | 1 | strip (no tabs), offer cards, terms, perks |
| loaded | 2+ | strip with tabs, selected offer drives cards and terms |

The hero and strip still link to `#memberships` while it is absent on error; acceptable on mock data (cannot fail in practice) and noted in the contract for when Supabase arrives.

## §7 Offer name heading level

- **Decision**: the section heading (h2) stays "Pick your commitment."; plan names are h3; the offer name in the strip is a styled paragraph, not a heading.
- **Rationale**: the strip sits beside the h2; making the offer name a heading would wrongly nest the plan cards under it.

## §8 WhatsApp messages

- **Decision**: `whatsapp.message.plan` ("Hi Point 1! I'd like to ask about the {{plan}} membership.") and `whatsapp.message.planOffer` ("Hi Point 1! I'd like to ask about the {{plan}} membership with the {{offer}}."), through `useWhatsAppLink(undefined, { messageKey, values })` from 005. Each button's accessible name: "Ask about this plan: {plan} (opens in a new tab)".
- **Rationale**: FR-005, FR-011; existing hook option, no new code path.

## §9 Peach tint

- **Decision**: add `--color-peach: #fde6d6` (strip, bonus chip) and `--color-peach-hairline: #f6cfb5` to `tokens.css`. Orange text `#A84A0E` on `#fde6d6` ≈ 4.8:1, ink ≈ 14:1 (AA; measured 2026-12-22).
- **Rationale**: matches the design's peach; tokens rather than literals.

## §10 What is removed from 005

`Offers.tsx`, `OfferDetails.tsx`, `offers/OfferTabs.tsx` (moved), `offers/PlanCard.tsx`, `Offers.module.css` (countdown box styles move to `Countdown.module.css`), `Offers.test.tsx`; `SECTION_IDS.offers` and its `PAGE_SECTIONS` entry; keys `sections.offers`, `offers.eyebrow`, `offers.claim`, `offers.price`, `whatsapp.message.offer`. Kept under `offers.*` (shared by the bar and the strip): `offers.bar.*`, `offers.countdown.*`, `offers.was`, `offers.currency`, `offers.bonus*`, `offers.bonusGroup`, `offers.tabs`. 005's spec folder stays as history; this spec supersedes its section parts.
