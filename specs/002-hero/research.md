# Research: Hero

No unknowns were left in Technical Context. These are the design decisions behind the plan.

## 1. Closed days in the opening hours (FR-011a)
- **Decision**: An opening-hours entry is one of two strict shapes: `{ days, opens, closes }` (open) or `{ days, closed: true }` (closed). In Zod, a union of two `z.strictObject`s, so an entry with both times and `closed`, or with only one time, fails to parse.
- **Rationale**: Matches the spec's "either both times or neither". Consumers narrow with `'closed' in entry`. Visit us (009) and the admin "hours & contact" screen get the same shape.
- **Alternatives**: Nullable `opens`/`closes` (allows half-filled entries); a weekday-keyed map (forces per-day editing and loses the studio's own day groupings like "Sat – Thu").

## 2. Women-only hours in the data (FR-013)
- **Decision**: New `womenOnlyHours: WomenOnlySession[]` on gym info, each `{ days, starts, ends }` (localized days, `HH:MM` times). It may be empty. Real sessions go in the mock data: Sat/Sun/Tue 17:00–20:00 and Mon/Wed/Thu 09:00–13:00.
- **Rationale**: A single source for the hero now, and later for 007, 009 and the admin screen. `starts`/`ends` read correctly for sessions. It reuses the existing `HH:MM` validator and `localizedTextSchema`.
- **Alternatives**: One entry per weekday (6 rows, and the line would repeat times); a session count field (rejected in clarify).

## 3. Time formatting (FR-012)
- **Decision**: A pure function `describeTime('HH:MM')` returns `{ hour, minute, period }`, where `hour` is 1–12, `minute` is `null` when it's `:00`, and `period` is one of the day periods below. Translation keys turn this into text:

  | Hours (24h) | `period` | English | Arabic |
  |---|---|---|---|
  | 00–04 | `lateNight` | AM | بالليل |
  | 05–11 | `morning` | AM | الصبح |
  | 12–14 | `noon` | PM | الضهر |
  | 15–17 | `afternoon` | PM | العصر |
  | 18–23 | `evening` | PM | بالليل |

  Templates: `hours.time` "{{hour}} {{period}}" and `hours.timeWithMinutes` "{{hour}}:{{minute}} {{period}}". A range is `hours.range`: EN "{{from}} – {{to}}", AR "من {{from}} لـ {{to}}". With the real hours this gives "1 PM – 11 PM" and "من 1 الضهر لـ 11 بالليل", as in the design.
- **Rationale**: The design's Arabic uses colloquial day periods ("1 الضهر", "11 بالليل") and Latin digits. `Intl.DateTimeFormat('ar-EG')` gives "١ م" (Arabic-Indic digits and formal ص/م), which doesn't match the gym's voice. Keeping the words in the translation files lets the studio reword them. The pure function is unit-tested.
- **Alternatives**: `Intl.DateTimeFormat` with `dayPeriod` (formal Arabic, and the output varies by browser); hardcoded strings (break FR-011).

## 4. Building the hours lines
- **Decision**: A hook `useHoursText()` (in `src/hooks/`) returns formatter functions bound to the current language: `entry(OpeningHoursEntry)` → "Sat – Thu · 1 PM – 11 PM" or "Friday closed" (`hours.closed` "{{days}} closed" / "{{days}} إجازة"), and `session(WomenOnlySession)` → "Sat, Sun, Tue · 5 PM – 8 PM". The hero renders each line as a short label ("Open" / "مفتوحين", "Women-only:" / "مواعيد السيدات:") followed by entries joined with " · ". Each entry is an `inline-block` span, so lines break between entries first and inside an entry only when it alone is wider than the screen (spec edge case).
- **Rationale**: The same formatters serve 007 and 009 later. The hero only arranges them.

## 5. "See memberships" (FR-010)
- **Decision**: `SeeMembershipsButton` takes `sections` (default `PAGE_SECTIONS`). If the list has an entry with id `memberships`, it renders `<a href="#memberships">`, an in-page link that scrolls like the menu does. Otherwise it renders the WhatsApp link from `useWhatsAppLink('gymMembership')`, opening in a new tab with the "(opens in new tab)" suffix on its accessible name, and renders nothing while the number is unavailable. The section id `memberships` is fixed in `contracts/see-memberships.md` so that 006 uses it.
- **Rationale**: The page-section registry already marks "this section is on the page" (001 contract), and 006 will register `memberships` for the menu anyway. The hero needs no change when 006 lands, and tests pass test-only sections, as 001's menu tests do.
- **Alternatives**: Detecting `#memberships` in the DOM at runtime (fragile, and it flips after first paint); a feature flag (one more thing to remember in 006).

## 6. Hero WhatsApp button
- **Decision**: Add a `hero` variant to the existing `WhatsAppButton`: a larger orange pill labelled `hero.whatsapp` ("Chat with us on WhatsApp" / "كلمنا على واتساب") with the general message. The outline style for "See memberships" lives in the hero's CSS module.
- **Rationale**: Reuses the 001 link hook, new-tab naming and "render nothing without a number" behaviour (FR-007, FR-009).

## 7. Stock photo (FR-006)
- **Decision**: One landscape gym-floor photo (equipment, no visible brand or logo, no recognisable face) from Unsplash or Pexels, both of which allow commercial use without attribution. It's resized with ImageMagick (available in the container) to two widths, 800 px and 1400 px JPEG at about quality 75, each under about 200 kB, and stored as `src/assets/photos/hero-gym-{800,1400}.jpg`. A `src/assets/photos/README.md` records the source URL, author, licence and download date. It's rendered as `<img srcset sizes width height loading="eager" decoding="async">` inside a panel with a fixed `aspect-ratio` and the dark surface colour as background, so a slow or failed load never moves the text (spec edge case). The alt text is neutral, e.g. "Gym training floor" / "صالة تدريب في جيم", and doesn't claim to show Point 1.
- **Dependency**: `images.unsplash.com` and `images.pexels.com` are not on this session's network allowlist. At build time, either the user drops the chosen photo into the repo or allows that one host. Until then the panel shows its dark background, which the layout already handles.
- **Alternatives**: Hotlinking (spec forbids it, and it's a third-party request); a CSS placeholder (rejected in clarify).

## 8. Layout
- **Decision**: The hero is a near-black band that continues the dark header. On ≥ 900 px (the header's breakpoint): two columns, text on the reading-start side and the photo on the reading-end side (CSS grid; RTL mirrors automatically). Below 900 px: one column, photo after the text. Logical properties only. Extra `padding-block-end` (a `--hero-strip-overlap` custom property, default about 4rem) reserves room for 003's strip (FR-018).
- **Headline**: the page's only `<h1>` (FR-005), using the global display styles. Uppercase, stretch and tracking come from the `--display-*` tokens, which are already off for Arabic (FR-017). Its size uses `clamp()` so that on a 360 px phone the headline, intro and main button fit above the fold (SC-001).
- **Eyebrow**: brand orange text on ink. That's about 5.8:1, which passes AA. The token note ("orange text on light uses `#A84A0E`") concerns light backgrounds only.
- **Section element**: `<section aria-labelledby="hero-title">`, with no `id` from the registry and not in `PAGE_SECTIONS` (FR-002).

## 9. Loading and failure
- **Decision**: Copy and photo render immediately. The hours lines, main button and (WhatsApp-mode) "See memberships" render once gym info is available, and are left out while it loads or if it fails, as the 001 shell does. The text column has a `min-block-size` for the hours area so that the buttons don't shift when the lines appear (spec edge case). Mock data resolves within a tick, so in practice nothing is visible.
