# Research: Women-only hours

No open unknowns in the Technical Context. Decisions made while planning, updated after `/speckit-clarify` (§3, §6, §8):

## 1. How sessions record their days

- **Decision**: `weekdays`, a non-empty list without repeats of `sat | sun | mon | tue | wed | thu | fri`, replacing the `days` text on women-only sessions. Day names live in the translation files.
- **Rationale**: Sessions must be counted (FR-004, FR-010), and the hero and the card write the same days differently ("Sat, Sun, Tue" / "Sat · Sun · Tue"). It also gives the later admin screen day checkboxes instead of two text fields.
- **Alternatives**: keeping the text and adding a count (two facts that can disagree); splitting the text on commas (breaks on "Sat – Thu" and on Arabic).
- **Left alone**: opening hours keep their `days` text; nothing here needs to count them.

## 2. Joining day names

- **Decision**: a `hours.dayJoin` key for running text (", " in English, " و" in Arabic, attached to the next word) and `hours.separator` (" · ") for the card.
- **Rationale**: reproduces the hero's current lines exactly (FR-011). `Intl.ListFormat` would add "and" in English.

## 3. The intro

- **Decision**: one sentence, `womenOnly.intro`, with `{{sessions}}` and `{{times}}`; the count is a plural-aware key of its own, `womenOnly.sessions`, so the sentence isn't repeated for every Arabic plural form. English number words one to ten come from `womenOnly.numbers.*`, digits above ten. Arabic forms: "مرة واحدة", "مرتين", "{{count}} مرات", "{{count}} مرة". Times of day are joined with `Intl.ListFormat` (`en-GB` for no comma before "and"; `ar` gives "الصبح وبالليل").
- **Rationale**: i18next already handles plurals; `Intl.ListFormat` is supported from iOS 14.5.
- **Alternatives**: a fixed sentence (goes stale when hours change).
- The staff line is part of the same sentence, as fixed text (§8).

## 4. Times of day

- **Decision**: a separate `timesOfDay` helper: before 12:00 morning, before 17:00 afternoon, otherwise evening.
- **Rationale**: `describeTime`'s periods word clock times (5 PM is "العصر") and have five values; the intro calls the 5 PM session an evening, as in the approved design.

## 5. When the section is on the page

- **Decision**: `isWomenOnlyAbsent(query)` = settled and no sessions (failed with no earlier data, or empty). "Settled" lasts (`hasSettled`): retrying after a failure doesn't bring the section back until there is data; Memberships and Transformations follow the same rule. Used by the section and by `useMenuSections`, as for memberships. `ServicesStrip` defaults to `useMenuSections()`.
- **Rationale**: section, menus and tile can never disagree (FR-008, FR-009).
- **Found while building**: `ServiceTile` used to ask for the WhatsApp link only once a tile fell back to WhatsApp. With gym info failed, that new query observer refetched, which put the section back to loading and the tile back to a jump link, without end. The tile now always reads the link; a test checks that gym info is requested once.

## 6. The button

- **Decision**: white fill (`--color-card`), ink text, 60 px tall, WhatsApp icon, full card width; built with `useWhatsAppLink('womenOnlyHours')`, the same message as the services tile, so no new message is needed.
- **Label on small phones** (measured in Chromium with the real font): "Ask about women-only hours" fits on one line at 16 px from 390 px wide, but breaks at 360 and 375 px. Narrower than 390 px it is 15 px with 8 px side padding, which fits from 360 px. At 320 px it wraps to two balanced lines and the button may grow. Arabic fits at every width.
- **Contrast**: ink on white ≈ 17:1; white on the ink card ≈ 17:1; the orange focus ring on ink ≈ 5.8:1.
- **Alternatives**: a new message of its own (a second wording for the same question); the original orange button (blends into the orange block, the user's complaint); an ink button on the orange (merges visually with the ink card).

## 7. Headline on two lines

- **Decision**: a line break in the translation string shown with `white-space: pre-line`, and a font size tied to the space available so "THE WHOLE GYM." fits from 320 px.
- **Rationale**: the approved screens break after "gym."; container queries are not available on iOS 15.

## 8. "Women coaches and staff"

- **Decision**: fixed interface text inside `womenOnly.intro`, in the translation files.
- **Rationale**: the user confirmed it is always true during these hours, and there is no admin screen yet to switch it.
- **Alternatives**: a yes/no field in gym info (a setting nobody can edit until the hours & contact screen exists; can be added with it if staffing ever varies).
