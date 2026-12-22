# Quickstart: Memberships & offers

## Run

```bash
npm ci
npm run dev
```

Open http://localhost:5173/ (Arabic by default; switch language in the header).

## Checks

1. **Tests, lint, build**: `npm test`, `npm run lint`, `npm run build` all pass.
2. **Offer state** (the mock Winter offer runs 1–31 December 2026, Cairo time): the orange bar is at the top; "See the offer" scrolls to Memberships with the heading visible. The peach strip shows "Limited-time offer · ends 31 December", "Winter offer" and ticking boxes. Cards: 1 month "Was 2,500 · Save 20%" 2,000; 3 months "Was 6,000 · Save 50%" 3,000 + "+1 month free when 2 join"; 1 year "Was 10,000 · Save 50%" 5,000 + "+2 months free when 2 join". Terms under the cards. 1 year is picked first; tapping 3 months picks it instead (arrow keys too), and "Ask about the 3 months plan" opens WhatsApp naming the plan and the offer.
3. **No-offer state**: switch the offer off (below) and reload. No bar, no strip; "Starting from 2,500 EGP"; per-month lines 2,000 and 833; "Best value" on 1 year; WhatsApp message names the plan only.
4. **Menus**: header and footer list "Memberships", never "Offers". The hero's "See memberships" and the strip's "Gym membership" tile scroll to the section.
5. **Two offers**: set the Ramadan offer's dates to overlap today (ending after Winter); only Winter (soonest-ending) shows, with no tabs. Set Winter's end in the past: Ramadan shows, and the 1-month card (not in Ramadan) keeps its regular price.
6. **Phone (360 px) and desktop (1280 px)**, both languages: matches `design/memberships-*.png`; nothing cut off from 320 px up; Arabic right-to-left with no letter-spacing.

## Switching the offer off and on

In `src/lib/mock/offers.json`, change the `winter-2026` offer's `endDate` to a past date (e.g. `"2026-12-01"` with `startDate` `"2026-11-25"`) to see the no-offer state; restore `"2026-12-01"` / `"2026-12-31"` to see the offer again. After 31 December 2026 the mock shows the no-offer state on its own; move the dates forward to see the offer.
