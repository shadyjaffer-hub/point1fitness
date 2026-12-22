# Data Model: Offers

Mock data now (`src/lib/mock/offers.json`), validated by `src/lib/schemas/offers.ts`. Later an admin-edited Supabase table with the same shape.

## Offer

| Field | Type | Rules |
|---|---|---|
| `id` | string | non-empty, unique in the list (a slug now, a database id later) |
| `name` | LocalizedText `{ ar, en }` | both non-empty. Headline, bar name, tab label, WhatsApp message |
| `startDate` | `YYYY-MM-DD` | a real calendar date; studio-local (Africa/Cairo) |
| `endDate` | `YYYY-MM-DD` | a real calendar date, not before `startDate`; inclusive |
| `barText` | LocalizedText | e.g. "Save up to 50% on memberships" |
| `showCountdown` | boolean | |
| `terms` | LocalizedText | shown under the plan cards |
| `plans` | OfferPlan[] | at least 1; display order; ids unique within the offer |

Strict objects: an unknown key fails to parse.

## OfferPlan

| Field | Type | Rules |
|---|---|---|
| `id` | string | non-empty, unique within the offer (e.g. `1-month`) |
| `name` | LocalizedText | e.g. "1 month" / "شهر" |
| `regularPrice` | integer EGP | > 0 |
| `discount` | `{ type: 'price', price }` \| `{ type: 'percent', percent }` \| `{ type: 'none' }` | `price`: integer, > 0 and < `regularPrice`; `percent`: integer 1–99 |
| `bonusMonths` | integer | ≥ 0 (0 = no bonus) |
| `bonusNeedsGroup` | boolean | only meaningful when `bonusMonths` > 0 |

## Derived (not stored) — `src/lib/offers.ts`

- `STUDIO_TIME_ZONE` = `'Africa/Cairo'`; `studioMidnight(date, addDays = 0)` → the UTC instant of 00:00 in that zone on a calendar date, DST-aware (research §1).
- `offerWindow(offer)` → `{ startsAt, endsAt }` UTC instants (ms): 00:00 Cairo on `startDate`; 00:00 Cairo on the day after `endDate` (exclusive).
- `offerStatus(offer, now)` → `scheduled` (now < startsAt) · `live` (startsAt ≤ now < endsAt) · `ended`.
- `liveOffers(offers, now)` → live offers by `endsAt` ascending, ties in data order.
- `nextBoundary(offers, now)` → soonest future `startsAt`/`endsAt`, or `undefined`.
- `offerPrice(plan)`; `isDiscounted(plan)`.
- `countdownParts(endsAt, now)` → `{ days, hours, minutes, seconds }`, never negative.

## State transitions

`scheduled → live → ended`, driven only by the clock. No manual "active" flag: hiding an offer early = moving its end date (admin, later).

## Later: Supabase table (not in this feature)

- `offers` (+ `offer_plans` or a JSON column), `start_date date`, `end_date date`, the studio's IANA zone from the studio settings; `created_at`/`updated_at timestamptz`; `deleted_at` (soft delete).
- RLS: anonymous `select` only where not deleted and `now()` falls in the window computed in the studio zone (so ended/scheduled offers never leave the server); admin role full write.
- The same Zod schema parses the result in `fetchOffers()`.
