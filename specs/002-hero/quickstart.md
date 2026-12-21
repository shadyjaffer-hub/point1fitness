# Quickstart: Validate the Hero

## Setup
```bash
npm ci
npm run dev
```

## Automated
```bash
npm run lint && npm test && npm run build
```
The tests are expected to cover:
- **Schema**: the real mock data parses; a closed entry with times, an open entry missing a time, and an unknown key are rejected; empty `womenOnlyHours` is accepted.
- **`describeTime`**: 00:00, 09:00, 12:00, 13:00, 17:00, 20:00, 23:00, 09:30 give the right hour, minute and period.
- **`useHoursText`**: the outputs in `contracts/hours.md` in both languages.
- **Hero content schema**: the mock parses; missing language, empty `photo.sources` and a non-https absolute URL are rejected.
- **Hero**: eyebrow, headline, intro, photo `srcset` and alt come from the hero-content data; one `h1`; the main button links to wa.me with the general message; hours lines show the mock values; the women-only line is hidden when the list is empty; while gym info is loading, there are no hours lines and no WhatsApp buttons.
- **See memberships**: with no `memberships` section it's a wa.me link with the gym-membership message; with a test-only `memberships` section it's `#memberships`.

## Manual (phone ~360 px and desktop ~1280 px, both languages)
1. Fresh visit: the Arabic hero sits right under the header, RTL, with the photo on the left on desktop and below the text on phone.
2. On a 360 px phone, the eyebrow, headline, intro and "Chat with us on WhatsApp" are visible without scrolling.
3. The main button opens a WhatsApp chat with the general message in the page language.
4. "See memberships" opens WhatsApp with the gym-membership message.
5. The hours read "Open Sat – Thu · 1 PM – 11 PM · Friday closed" in English, and the Arabic equivalent with colloquial times.
6. The women-only line lists both sessions; at 320 px it wraps between sessions and nothing is clipped.
7. Edit the hours in `gym.json` and the headline in `hero.json`, reload, and check the hero follows.
8. Throttle the network or block the photo: the panel keeps its size and the text doesn't move.
9. Keyboard only: both buttons are reachable with visible focus. Contrast check on the dark band. Compare with `design/`.

## Results (2026-12-21)

- `npm run lint`, `npm test` (66 tests, 13 files; 43 new for this feature) and `npm run build`: pass. Prettier clean on `src/`.
- **Build size, gzipped**: home page (hero) 2.2 kB JS + 0.8 kB CSS. Shared app code and the public layout are unchanged from 001. Photo: `hero-gym-800.webp` 26 kB (phones and 1× desktop), `hero-gym-1400.webp` 59 kB (2× desktop).
- **Chromium, 320 / 360 / 1280 px, Arabic and English**: no sideways scroll, no console errors. The main WhatsApp button ends at 392–419 px from the top on phones, so it's above the fold. The photo is on the reading-end side on desktop (left in Arabic, right in English) and below the text on phones. Hours read "Open Sat – Thu · 1 PM – 11 PM · Friday closed" / "مفتوحين من السبت للخميس · من 1 الضهر لـ 11 بالليل · الجمعة إجازة"; the women-only line wraps between sessions at 320 px with nothing clipped. Headline and intro wrap cleanly at 320 px.
- **Accessibility**: contrast on the dark band is 5.75:1 (eyebrow, orange button) to 16.9:1 (headline); hours 7.6:1, intro 10.2:1. Both buttons 48 px tall; visible focus outline; tab order header → hero buttons → footer. No uppercase or letter-spacing in Arabic.
- **No physical left/right CSS**, uppercase and letter-spacing only through tokens, and no text written in hero components.
- **Performance (SC-007)**: Lighthouse 12, mobile preset (simulated slow 4G, 4× CPU slowdown), 3 runs each:

  | Build | Score | First paint | Largest paint | Interactive | Layout shift |
  |---|---|---|---|---|---|
  | `main` (001 shell only) | 0.93–0.94 | 2.2 s | 2.7 s | 2.7 s | 0.025–0.07 |
  | this branch | 0.89–0.90 | 2.2 s | 3.3–3.5 s | 3.3–3.5 s | 0–0.054 |

  The text paints at the same time as before (2.2 s), and layout shift stays under 0.1. The photo becomes the largest element and is only requested after the JavaScript renders the page (≈2.7 s of its 3.3 s is waiting to be discovered), which puts largest paint and interactive about 0.3–0.5 s over the ~3 s target on this deliberately harsh preset. Already applied: WebP, `fetchpriority="high"`, reserved space while loading. Remaining gains are in the shell rather than the hero (render-blocking Google Fonts stylesheet, 128 kB main bundle, no pre-rendering), so they belong to a separate change.
