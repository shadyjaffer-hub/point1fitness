# Quickstart: Offers

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint && npm test && npm run build   # build runs the type check
```

The mock "Winter offer" runs 1–31 December 2026. Outside that month nothing shows: change its dates in `src/lib/mock/offers.json` to include today to check by hand.

## Check

1. **Bar (US2)**: Arabic home page: an orange bar above the header reads "عرض الشتا وفّر لحد 50% على الاشتراكات · العرض بيخلص بعد N يوم HH:MM:SS شوف العرض", ticking each second. "See the offer" scrolls to the section with its heading visible below the header (FR-005). English: "Winter offer Save up to 50% on memberships · ends in Nd HH:MM:SS See the offer". At 360 px it wraps, nothing cut.
2. **Section (US1)**: After Transformations: dark panel, eyebrow "Limited-time offer · Ends 31 December", headline "Winter offer", four countdown boxes, "Claim the offer on WhatsApp", three cards (Was 2,500 → 2,000; Was 6,000 → 3,000 + 1 month free when 2 join; Was 10,000 → 5,000 + 2 months free when 2 join), terms. Desktop: cards in a row, countdown on the reading-end side; phone: stacked, countdown under the headline.
3. **WhatsApp (FR-011)**: The button opens wa.me with "…claim the Winter offer." in the page's language, in a new tab.
4. **Countdown off (US3)**: set `showCountdown: false`: no boxes; the bar shows "· ends 31 December".
5. **Prices (FR-010)**: change the 1-month discount to `{ "type": "percent", "percent": 15 }` → 2,125; to `{ "type": "none" }` → 2,500 and no struck price.
6. **Two offers (US4)**: give "Ramadan offer" dates that include today and end later than Winter: tabs "Winter offer" (selected) and "Ramadan offer"; arrow keys switch (mirrored in Arabic); the bar shows Winter. Select "Ramadan offer", then tap "See the offer" in the bar: the page scrolls to the panel and "Winter offer" is selected again (FR-008a).
7. **Ending live (FR-003)**: set the winter end date to today and your clock near midnight Cairo time (or trust the fake-timer test): at 00:00 Cairo it disappears without reload.
8. **None live (FR-002)**: dates in the past: no bar, no section, no "Offers" in the menus.
9. **A11y (FR-023)**: one `h1` (hero), the offer name is an `h2`; "Was" read before the old price; the countdown isn't announced every second; no Arabic uppercase/letter-spacing.
10. **No layout shift (FR-020)**: load the home page with a `PerformanceObserver` for `layout-shift` (buffered) running from navigation: the bar is in the first painted frame and no shift entry comes from the bar or the content it sits above.
11. **Performance (SC-007)**: Lighthouse mobile preset (simulated slow 4G, 4× CPU slowdown), 3 runs against the production build (`npm run build && npm run preview`), the same method as `specs/002-hero/quickstart.md` → Performance: time to interactive stays at about 3 s or under.
12. **Three-digit days (FR-015)**: give an offer an end date more than 100 days away with the countdown on: the days box shows 3 digits at 360 px and 1280 px without breaking the layout.
13. **Reduced motion (spec Edge Cases)**: with `prefers-reduced-motion: reduce`, nothing in the bar or section animates (nothing does by design); the digits still change each second.

## Results (2026-12-22, T030)

Checks 1–10, 12 and 13 run with Playwright against production builds (scratch copies of the mock for checks 4–8 and 12; the clock pinned): 72 of 72 pass in both languages at 360, 768 and 1280 px. Contrast: ink on orange 5.75:1, orange eyebrow on ink 5.75:1, "Was" and box labels 6.56:1, terms 7.61:1. Check 10 failed at first (the bar pushed the header down, CLS up to 0.69) and was fixed (research §13); after the fix no shift moves the header or page.

- **Performance (SC-007, check 11)**: Lighthouse 12.8, mobile preset, 3 runs each, same machine:

  | Build | Score | First paint | Largest paint | Interactive | Layout shift |
  |---|---|---|---|---|---|
  | `main` | 69–73 | 3.9 s | 4.6–5.5 s | 5.8–6.4 s | 0–0.01 |
  | this branch | 67–70 | 3.8–3.9 s | 5.3–6.5 s | 5.9–6.5 s | 0 |

  The feature does not slow the page (first paint and interactive are within run-to-run noise of `main`; entry bundle +3.7 kB gzip). Absolute times here are about twice those in `specs/002-hero/quickstart.md` for the same `main`, because this machine serves without compression and is slower; the ~3 s target could not be confirmed on it and should be re-measured where 002 was.

## Automated tests (Vitest)

- `offers.test.ts` (lib): Cairo window in winter and summer (DST), status at the boundaries, ordering and ties, next boundary, prices (price/percent rounding/none), countdown parts.
- `offers.test.ts` (schema): mock parses; end before start, bad dates, price ≥ regular, percent out of range, duplicate ids, unknown keys rejected.
- `OfferBar.test.tsx`, `Offers.test.tsx` (the countdown is tested through both): states table, soonest-first, tabs and keyboard, "See the offer" selecting the soonest offer, countdown/end-date switch, ticking and disappearance at the end with fake timers, WhatsApp message, both languages.
- `useMenuSections.test.tsx`: "Offers" shown only with a live offer.
