# Quickstart: validate the services strip

## Prerequisites
- Node ≥ 24, `npm ci` done.

## Automated checks
```bash
npm run lint && npm test && npm run build
```
Expected: all pass. Tests cover tile resolution (jump vs WhatsApp, see [contract](./contracts/services-strip.md)), tile order, the classes schedule message in both languages, inert tiles while the WhatsApp number is unavailable, and the "Services" menu entry.

## Manual run
```bash
npm run dev
```
Open the printed URL. Compare against `design/` at a desktop width (≥ 1080 px) and a phone width (≈ 390 px), in Arabic (default) and English (header language switch).

| # | Check | Expected | Spec |
|---|---|---|---|
| 1 | Page loads in Arabic | Strip right after the hero (or header, before 002), card overlapping the dark band; heading "أنا مهتم بـ"; first tile on the right; chevrons point left; no letter-spacing/uppercase | FR-001, FR-002, FR-014, FR-015 |
| 2 | Width ≥ 1080 px | One row of five, order: personal training, gym membership, classes, nutrition plans, women-only hours | FR-013 |
| 3 | Width 600–1079 px and ≈ 390 px | Stacked list, one tile per row, same order; no 3 + 2 grid | FR-013 (Q1) |
| 4 | Tap Personal training / Nutrition plans | New tab, wa.me with the studio number, message names the service in the page language | FR-006 |
| 5 | Tap Classes | Message asks for this week's class schedule, in the page language | FR-007 |
| 6 | Tap Gym membership / Women-only hours (before 006/007) | WhatsApp, shared message naming the service | FR-008, FR-009 |
| 7 | Switch language, repeat 4–6 | Messages in the new language | Story 1 #4 |
| 8 | Tap "Services" in header and footer menus | Page scrolls to the strip | FR-016 |
| 9 | Keyboard: Tab through the strip | Each tile focusable in reading order with a visible focus ring; screen reader announces name (+ "opens WhatsApp in a new tab" for WhatsApp tiles) | FR-018, FR-011a |
| 10 | Phone, scroll the strip under the floating WhatsApp pill | No tile permanently hidden | Edge cases |

Jump behaviour once 006/007 exist is covered by tests with test-only sections (Story 2 #3–#5).

## After 002 merges
Update from `main`, then repeat check 1 at both widths in both languages: the card should overlap the hero's bottom edge as in `design/`. Tune the strip's dark band height if the join is visible (research §5).
