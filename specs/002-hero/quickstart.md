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
