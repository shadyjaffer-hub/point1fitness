# Data Model: Memberships & offers

Mock data now; later admin-edited Supabase tables with the same shape. All objects are strict (unknown keys fail to parse).

## Memberships record (new) — `src/lib/schemas/memberships.ts`, `src/lib/mock/memberships.json`

`{ plans: MembershipPlan[], perks: Perk[] }`

### MembershipPlan

| Field | Type | Rules |
|---|---|---|
| `id` | string | non-empty, unique among plans (e.g. `1-month`); offers refer to it |
| `name` | LocalizedText `{ ar, en }` | e.g. "3 months" / "3 شهور" |
| `months` | integer | ≥ 1 (per-month line when > 1) |
| `regularPrice` | integer EGP | > 0 |
| `bestValue` | boolean | at most one plan `true` |

At least one plan. Display order = list order.

### Perk

| Field | Type | Rules |
|---|---|---|
| `id` | string | non-empty, unique among perks |
| `title` | LocalizedText | |
| `description` | LocalizedText | optional |

Display order = list order. May be empty (panel then hidden).

## Offer (changed from 005) — `src/lib/schemas/offers.ts`

Unchanged: `id`, `name`, `startDate`, `endDate`, `barText`, `showCountdown`, `terms`, and the offer-level rules (end ≥ start, ids unique, ≥ 1 plan, plan ids unique within an offer).

### OfferPlan (changed)

| Field | Type | Rules |
|---|---|---|
| `planId` | string | non-empty; unique within the offer; should match a `MembershipPlan.id` (checked at join time) |
| `discount` | `price` \| `percent` \| `none` | as 005; `price` integer > 0; `percent` integer 1–99 |
| `bonusMonths` | integer | ≥ 0; must be > 0 when `discount` is `none` (an entry has to change something) |
| `bonusNeedsGroup` | boolean | |

Removed: `id`, `name`, `regularPrice` (now from the plan). The "new price below regular price" rule moves to the join (below).

## Derived (not stored) — `src/lib/memberships.ts`

- `startingFrom(plans)` → lowest `regularPrice`.
- `perMonth(plan)` → `Math.round(regularPrice / months)`; shown only when `months > 1`.
- `resolveOfferPlans(offer, plans)` → `Map<planId, OfferedPlan>` with `{ regularPrice, price, discounted, savePercent, bonusMonths, bonusNeedsGroup }`; skips entries whose `planId` is unknown or whose `price` discount is ≥ the plan's regular price.
- `useShownOffer()` (src/hooks/useShownOffer.ts) → `{ offer, plans }` or undefined: the first live offer (soonest end) whose `resolveOfferPlans` result is non-empty; undefined while plans load or after they fail. Read by the offer bar and the section.
- `savePercent(regular, price)` → whole percent.
- From 005 (`src/lib/offers.ts`): `offerPrice({ regularPrice, discount })`, timing helpers, `countdownParts` — unchanged except `offerPrice` takes a regular price and a discount instead of an `OfferPlan`. 005's `isDiscounted` is removed (unused: `OfferedPlan.discounted` replaces it).

## Later: Supabase tables (not in this feature)

- `membership_plans` (id, name_ar, name_en, months, regular_price, best_value, sort_order, `created_at`/`updated_at timestamptz`, `deleted_at`), `perks` (id, title/description ar/en, sort_order, timestamps, `deleted_at`).
- Offer plans reference `membership_plans.id` (foreign key). Plans are soft-deleted only, because offers (including ended ones) refer to them.
- RLS: anonymous `select` of non-deleted rows; admin role full write. The admin save checks a new price is below the plan's regular price.
