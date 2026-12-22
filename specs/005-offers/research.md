# Research: Offers

## 1. Offer window in Cairo time

- **Decision**: An offer's start and end are calendar dates (`YYYY-MM-DD`). `offerWindow(offer)` returns `[startsAt, endsAt)` as UTC instants: `startsAt` = 00:00 Cairo on the start date, `endsAt` = 00:00 Cairo on the day after the end date (exclusive, so "ends 31 December" runs through 23:59:59.999). Cairo midnight is found with `Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Cairo', … })`: take the UTC instant of that wall-clock time, read back the zone's offset at it, correct once, and re-check (handles DST changes, which in Egypt happen at 00:00 on some days).
- **Rationale**: Visitors abroad must see the same moments (FR-001). Egypt has used DST again since 2023 (+2 winter, +3 summer), so a fixed `+02:00` would be off by an hour for summer offers. `Intl` with IANA zones is on every target browser; no library needed.
- **Alternatives**: a fixed offset (wrong in summer); storing instants (the admin enters dates, and the spec says dates); a date library such as date-fns-tz (new dependency for one function).
- **DST edge**: if midnight doesn't exist on a DST day (clocks jump 00:00 → 01:00), the day starts at the first existing instant, which is what the correction loop returns.

## 2. Status, ordering, picking

- **Decision**: `offerStatus(offer, now)` → `scheduled | live | ended`. `liveOffers(offers, now)` returns live offers sorted by `endsAt` ascending, ties by data order (stable sort). The bar shows `liveOffers[0]`; the tabs list them all in that order. `nextBoundary(offers, now)` returns the soonest future `startsAt` or `endsAt` across all offers (or `undefined`).
- **Rationale**: One sort serves bar, tabs and menu, so they never disagree (FR-005, FR-008a).

## 3. Clock and re-rendering

- **Decision**: `useLiveOffers()` reads `useOffers()`, keeps `now` in `useState`, and sets one `setTimeout` to the next boundary (`nextBoundary`, capped at 60 s because timers fire late after sleep, in frozen tabs or after a clock change; re-armed after each fire). On fire it updates `now`, so offers that started or ended re-filter. It also updates `now` when the page becomes visible again or gets focus (found in code review: an ended offer lingered after a phone slept). Each `Countdown` runs its own `setInterval(1000)` aligned to the next whole second, and re-reads `Date.now()` every tick (no accumulated drift; tabs that were asleep jump to the right value).
- **Rationale**: FR-003 needs offers to vanish without a reload; this also makes offers *appear* when they start while the page is open (the spec allows either). Only the countdown text re-renders every second, not the page. Fake timers test both.
- **When a countdown reaches zero**: it shows 0d 00:00:00 for at most the instant before `useLiveOffers`' boundary timer fires and removes the offer.
- **Alternatives**: a global 1 s clock in context (re-renders every consumer every second); `refetchInterval` (re-fetches data to answer a time question).

## 4. Prices

- **Decision**: `offerPrice(plan)`: `price` → that price; `percent` → `Math.round(regular × (100 − percent) / 100)`; `none` → regular. `isDiscounted(plan)` = offer price < regular. The schema requires a new price below the regular price and a percent of 1–99, so a "discount" never shows a higher or equal price.
- **Formatting**: `Intl.NumberFormat(locale, { maximumFractionDigits: 0 })` with `en-EG` and `ar-EG-u-nu-latn` → "2,500" in both (the design uses Western digits and a comma in Arabic too). The currency word ("EGP" / "ج.م") is a translation, placed after the figure by the translation string, so it follows the design in both languages rather than `Intl`'s currency placement.
- **Old price for screen readers**: the struck-through figure is wrapped in `<s>` and preceded by visible "Was" ("بدل"); `<s>` alone isn't announced by most readers, the word "Was" is.

## 5. Dates

- **Decision**: `Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' })` on the end date at UTC noon (it's a calendar date, so formatting it in UTC avoids the visitor's zone shifting it a day). Locales `en-GB` ("31 December") and `ar-EG-u-nu-latn` ("31 ديسمبر").

## 6. Countdown text and accessibility

- **Decision**: `countdownParts(endsAt, now)` → `{ days, hours, minutes, seconds }` (seconds rounded up, so 0:00:00 shows only at the end; never negative). Bar: translation `offers.bar.endsIn` = "ends in {{days}}d {{time}}" / "العرض بيخلص بعد {{days}} يوم {{time}}", `time` = `HH:MM:SS` (Western digits, wrapped in `dir="ltr"` so it reads left-to-right in Arabic, as in the design). Section: four boxes with two-digit figures (days grow to 3 digits) and labels from translations.
- **Accessibility** (FR-014): the boxes are `aria-hidden`; a visually hidden sibling with `role="timer"` (implicit `aria-live="off"`) carries the full sentence, so a reader reading it hears the time left once, and nothing is announced on each tick. The end date is in the eyebrow and the bar for everyone. `prefers-reduced-motion`: there is no animation to turn off; digits just change.

## 7. Tabs

- **Decision**: Hand-built WAI-ARIA tabs (`role="tablist"`, `tab`, `tabpanel`, roving `tabIndex`, `aria-selected`, `aria-controls`). Left/Right arrows move and select (automatic activation; the content is light), mirrored in RTL (in Arabic, ArrowLeft goes to the next tab); Home/End go to first/last. Selection is local `useState` holding the offer **id**; if that id is no longer live, the first live offer is selected (FR-008a). Rendered only when 2+ offers are live.
- **Rationale**: No component library in the project; the pattern is small. Direction read from `i18n.dir()`.
- **Style**: pill buttons on the dark panel; selected = light fill (`--color-card`) with ink text, others outlined with `--color-dark-hairline` and `--color-muted-on-dark-soft` text; row scrolls sideways on overflow; 44 px touch height.

## 8. Bar placement and the jump link

- **Decision**: `PublicLayout` renders `<OfferBar />` above `<SiteHeader />` only on the home route (`/`), because "See the offer" is an in-page `#offers` link and the section lives on the home page. The bar is a plain block (no landmark role): a `<p>` with a link, before the header in DOM order so it is the first thing read.
- **Alternatives**: bar on every public page linking to `/#offers` (the menus today use plain `#id` links; changing that is outside this feature).

## 9. Orange on dark (eyebrow)

- **Decision**: The section's eyebrow on `--color-ink` uses `--color-orange` (#F2711F), ≈ 5.8:1 on #1D1D1B: passes AA for small text. `--color-orange-text` (#A84A0E) is for light grounds only and fails on dark. Bonus chip and button: orange fill with ink text (≈ 5.8:1). Terms and "Was" use `--color-muted-on-dark` (#B5ADA2, ≈ 8:1). This is noted in the header comment of `Offers.module.css` (T017), next to where it is used; `tokens.css` is unchanged.

## 10. WhatsApp message

- **Decision**: `useWhatsAppLink` gains an optional `values` record passed to `t(messageKey, values)`. The offer button uses `messageKey: 'whatsapp.message.offer'` = "Hi Point 1! I'd like to claim the {{offer}}." / "أهلاً Point 1! عايز أحجز {{offer}}." with the localized offer name.

## 11. Bonus wording (plurals)

- **Decision**: `offers.bonus` with i18next plurals by `count`: EN `_one` "+{{count}} month free", `_other` "+{{count}} months free"; AR `_one` "+ شهر مجاني", `_two` "+ شهرين مجانًا", `_few` "+ {{count}} شهور مجانًا", `_many`/`_other` "+ {{count}} شهر مجانًا". Group suffix `offers.bonusGroup` = "when 2 join" / "لو اشتركتوا اتنين", appended with a space.

## 12. "See the offer" selects the bar's offer

- **Decision**: `OfferBar`'s link dispatches a DOM event (`SHOW_SOONEST_OFFER_EVENT`, exported from `Offers.tsx`) on click; `Offers` listens and resets its tab selection, so the soonest-ending offer (the one the bar shows) is selected (FR-008a). The link stays a plain `#offers` anchor for scrolling.
- **Rationale**: The selection is local UI state in `Offers` (`useState`); an event keeps the two components decoupled without a context or a state library (CLAUDE.md: no global state library), and works when the hash is already `#offers` (no `hashchange` on a repeat click).
- **Alternatives**: `hashchange` (doesn't fire on a second click of the same hash); lifting the selection into a shared context (more moving parts for one interaction).

## 13. Bar in the first paint (found during implementation)

- **Finding**: The plan assumed the mock resolves before first paint. Measured in the browser (quickstart check 10), it didn't: the query starts when the layout mounts, so the header painted first and the bar then pushed the page down (CLS 0.10–0.69 with an offer live, against 0.01–0.06 without).
- **Decision**: The public layout's lazy route waits for its code and the offers prefetch together (`Promise.all`); the query function imports `src/lib/api/offers` on demand. Result: no shift of the header or page in any language or width; entry bundle +3.7 kB gzip against `main`.
- **Alternatives**: prefetching in `App.tsx` with a static import (worked, but moved Zod into the entry bundle: +29 kB gzip, first paint +0.2 s in Lighthouse); reserving the bar's height (leaves a gap when no offer runs, most of the time); `initialData` from the mock (mock-only, diverges from the fetch path).
