# Feature Specification: Offers

**Feature Branch**: `feature/005-offers`

**Spec Folder**: `specs/005-offers/`

**Created**: 2026-12-22

**Status**: Clarified

**Input**: User description: "Feature 005: offers for the Point 1 Fitness Studio landing page, in Arabic (default, RTL) and English (LTR): a slim offer bar at the very top of the page and an Offers section placed right before Memberships, both shown only while an offer is running, with an optional live countdown to the offer's end. When several offers are live, the bar shows the one ending soonest and the section lists each. The section shows the offer name, end date, the offer price against the regular price for each plan in the offer (1 month 2,500 · 3 months 6,000 · 1 year 10,000 EGP), any bonus months (which can be limited to 2+ people joining together), the terms, and a WhatsApp button with a prefilled message. Hidden entirely when no offer is live, so an expired offer never stays on the site. Offers are data (schema + mock JSON + query hook, like the hero and transformations) that the admin panel's offers builder will edit later (start/end dates, per plan a new price, a % off or no discount, bonus months). Design: the offer bar and the dark 'Winter offer' section in design/landing-v2/ (desktop and phone, EN and AR); the admin offers screen shows the data each offer holds. Scope: docs/scope.md (Public site → Offers; Admin/Coach Flow → website content). No admin panel work."

## Clarifications

### Session 2026-12-22

- Q: Should 005 add a shared plans list (name + regular price) for offers and 006 Memberships, or should each offer hold its own regular prices? → A: Each offer holds its own plans and regular prices; no shared plans list in this feature.
- Q: When two or more offers are live at once, how should the Offers section show them? → A: One dark panel with a tab per live offer (soonest end first and selected); no tabs when only one offer is live.
- Q: When an offer's countdown is off, what does the top bar say about its end? → A: It shows the end date ("· ends 31 December") in place of the countdown.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Learn about a running offer and claim it on WhatsApp (Priority: P1)

A visitor scrolling the landing page reaches a dark Offers section just before Memberships. It names the offer ("Winter offer"), says when it ends ("Limited-time offer · ends 31 December"), and shows one card per plan in the offer: the plan name, the regular price struck through ("Was 2,500 EGP"), the offer price in large figures ("2,000 EGP") and any bonus ("+1 month free when 2 join"). Under the cards are the offer's terms. A "Claim the offer on WhatsApp" button opens a WhatsApp chat with a message already written that names the offer, so the visitor only has to press send.

**Why this priority**: Offers are the strongest conversion lever the studio has; the section is where a visitor sees what they save and acts on it. Everything else in this feature points to it.

**Independent Test**: With one live offer in the data, open the home page in Arabic and English on a phone and a desktop. Check the section sits right before where Memberships goes, shows the offer's name, end date, a card per included plan with regular and offer prices and bonus, the terms, and that the button opens WhatsApp with a prefilled message naming the offer in the page's language.

**Acceptance Scenarios**:

1. **Given** one offer is live, **When** a visitor scrolls past Transformations, **Then** the next section is Offers, showing the eyebrow with the end date, the offer name as the headline, a card per included plan, the terms and the WhatsApp button, in the page's language and direction.
2. **Given** a plan in the offer has a new price, **When** its card renders, **Then** it shows the regular price struck through and the new price; **given** a plan has a % off, **Then** the offer price shown is the regular price less that percentage; **given** a plan has no discount, **Then** only the regular price shows, with nothing struck through.
3. **Given** a plan has bonus months, **When** its card renders, **Then** it shows the bonus ("+1 month free", "+2 months free") and, when the bonus is limited to two or more people joining together, says so ("when 2 join").
4. **Given** the visitor taps "Claim the offer on WhatsApp", **Then** WhatsApp opens (app or web) to the studio's number with a message in the page's language that names the offer.
5. **Given** the offer's data changes (name, dates, plans, prices, bonus, terms), **When** the page reloads, **Then** the section follows in both languages with no code change.

---

### User Story 2 - Notice the offer from the top of the page (Priority: P1)

As soon as the page opens, a slim orange bar across the very top announces the offer: its name, a short line ("Save up to 50% on memberships") and, when the offer has a countdown, the time left ("ends in 16d 01:45:04"), with a "See the offer" link that scrolls to the Offers section.

**Why this priority**: Most visitors never scroll far; the bar makes sure everyone who lands on the page learns that an offer is running and how to get to it.

**Independent Test**: With a live offer, open the page in both languages on phone and desktop. Check the bar shows above the header with the offer's name and line, the countdown when enabled, and that "See the offer" scrolls to the section with its heading visible below the header.

**Acceptance Scenarios**:

1. **Given** an offer is live, **When** the page loads, **Then** the offer bar is the first thing on the page, above the header, in the page's language.
2. **Given** the visitor taps "See the offer", **Then** the page scrolls to the Offers section with its heading visible below the header.
3. **Given** several offers are live, **When** the page loads, **Then** the bar shows the one whose end is soonest.
4. **Given** a phone screen, **When** the bar renders, **Then** its text wraps onto more lines as needed (as in the phone design) without being cut off.

---

### User Story 3 - Feel the deadline (Priority: P2)

When the studio turns on the countdown for an offer, the bar and the section show a live countdown to the offer's end (days, hours, minutes, seconds), ticking every second.

**Why this priority**: Urgency helps conversion, but the offer works without it; the countdown is optional per offer.

**Independent Test**: With a live offer that has the countdown on, watch the bar and section for a few seconds: the time left counts down in step. With it off, no countdown shows anywhere and the end date still does.

**Acceptance Scenarios**:

1. **Given** an offer with the countdown on, **When** the page is open, **Then** the bar shows "ends in Nd HH:MM:SS" and the section shows four boxes (days, hours, minutes, seconds), both updating every second and agreeing with each other.
2. **Given** an offer with the countdown off, **Then** neither the bar nor the section shows a countdown; the bar shows the end date instead ("· ends 31 December") and the section's eyebrow still shows it.
3. **Given** the countdown reaches zero while the page is open, **Then** that offer disappears from the bar and section (and the menu) without a reload; if another offer is still live it takes its place, otherwise the bar and section are gone.

---

### User Story 4 - Several offers at once (Priority: P3)

When the studio runs more than one offer at the same time (e.g. a site-wide winter offer and a couples offer), the dark panel gets a row of tabs, one per live offer named after it, ordered by soonest end. The soonest-ending offer is selected at first; choosing another tab shows that offer's details in the same panel.

**Why this priority**: Supported by the scope, but most of the time only one offer runs.

**Independent Test**: Put two overlapping live offers in the data; check the panel shows two tabs, soonest-ending first and selected, that choosing the other tab (by tap, or by keyboard with the arrow keys) shows its details, and that the bar shows the soonest-ending one.

**Acceptance Scenarios**:

1. **Given** two live offers, **When** the section renders, **Then** one panel shows a tab per offer (soonest end first, selected), and below the tabs the selected offer's name, end date, countdown if on, plan cards, terms and WhatsApp button naming that offer.
2. **Given** the visitor selects the other tab, **Then** the panel shows that offer's details instead, and its WhatsApp button names that offer.
3. **Given** one live offer only, **Then** no tabs show; the panel looks as in the design.
4. **Given** the selected offer ends while the page is open, **Then** its tab disappears and the next soonest-ending offer is selected.
5. **Given** an offer whose start date is in the future or whose end has passed, **Then** it shows nowhere on the site.

---

### Edge Cases

- **No live offer** (none in the data, all scheduled for later, or all ended): no offer bar, no Offers section, no "Offers" menu item; nothing on the page points to a missing section.
- **Offer data loading**: the page must not jump under the visitor's finger. The bar does not appear until the data is in; if it then appears it pushes the page down only once, at load, before the visitor has started scrolling in practice (see FR-020). If the data fails to load, no bar and no section; the rest of the page, menus and WhatsApp buttons keep working.
- **Start and end moments**: see FR-001; a visitor abroad sees the same offer at the same moments.
- **Page left open past the start or end of an offer**: an offer that ends while the page is open disappears (US3 scenario 3); an offer that starts while the page is open appears without a reload.
- **% off produces a fraction**: the offer price is rounded to whole pounds.
- **No discount and no bonus** on an included plan: the card shows the plan and its regular price only (the coach chose to list it).
- **Long names or terms** in either language: text wraps; nothing is cut off or overlaps at any width from 320 px up.
- **Countdown over 99 days**: the days figure grows (3 digits) without breaking the layout.
- **Visitor prefers reduced motion**: the countdown still updates (it is information, not animation) but nothing flashes or animates its digits.
- **Arabic numerals**: prices and countdown digits use the same digit style as the rest of the Arabic site (the design uses Western digits 0–9 in Arabic).

## Design *(mandatory for any feature with screens)*

- **Screens**: `specs/005-offers/design/` — `landing-en-desktop.png`, `landing-ar-desktop.png`, `landing-en-phone-1.png`, `landing-ar-phone-1.png`, `landing-en-phone-2.png`, `landing-ar-phone-2.png` (copied from `/design/landing-v2/`), plus `admin-offers.png` for the data an offer holds and the live preview (the admin screen itself is not built here).
  - **Offer bar**: full-width orange strip above the header; bold offer name, the bar text, "· ends in 16d 01:45:04" when the countdown is on, and an underlined "See the offer" link. Phone: centred, wrapping onto three or four lines.
  - **Offers section**: a dark rounded panel on the light page. Orange eyebrow "Limited-time offer · Ends 31 December" ("عرض لفترة محدودة · لحد 31 ديسمبر"), the offer name as a big display headline ("Winter offer" / "عرض الشتا"), the countdown boxes (days, hours, min, sec) on the reading-end side on desktop and under the headline on phone, the orange "Claim the offer on WhatsApp" button ("احجز العرض على واتساب"), then the plan cards: plan name, "Was 2,500 EGP" struck through, big offer price with a small "EGP", and an orange bonus chip ("+1 month free when 2 join" / "+ شهر مجاني لو اشتركتوا اتنين"). Below the cards, the terms in small light text. Desktop: three plan cards in a row; phone: stacked.
- **Live canvas**: https://claude.ai/artifact/77K6hC1JmYQwwCn2YtJ6iv
- **Design system**: landing-v2 (tokens in `/docs/architecture.md` → Styling). Orange `#F2711F` is used as a fill only (bar, button, bonus chip) with ink text on it; the orange eyebrow on the dark panel must use a shade that passes AA on that dark ground.
- **Not in the design**: the tabs for several live offers (FR-008a). They follow the panel's style: a row of pill tabs on the dark ground above the eyebrow, the selected one filled in light ink, the others outlined; on phones the row scrolls sideways if it overflows.
- **Menus**: the design's header lists "Offers" ("العروض") between "Results" and "Memberships"; it shows only while an offer is live.

## Requirements *(mandatory)*

### Functional Requirements

**Visibility & timing**

- **FR-001**: An offer MUST count as live from 00:00 on its start date to the end of its end date (23:59:59), in the studio's time zone (Africa/Cairo), regardless of the visitor's device time zone.
- **FR-002**: The offer bar, the Offers section and the "Offers" menu item MUST show only while at least one offer is live, and MUST be absent otherwise, so an ended or not-yet-started offer never shows on the site.
- **FR-003**: When an offer's end passes while the page is open, that offer MUST disappear from the bar, the section and (if no offer remains) the menu, without a reload.
- **FR-004**: When filtering live offers moves to the server later, the site's behaviour MUST stay the same; while on mock data the live check is made in the browser against the current time, and this is acceptable because offers are public marketing content, not a security gate.

**Offer bar**

- **FR-005**: The offer bar MUST sit at the very top of the page, above the header, and show the soonest-ending live offer: its name, its bar text, the countdown when that offer has it on or else its end date ("· ends 31 December" / "· لحد 31 ديسمبر"), and a "See the offer" link that scrolls to the Offers section with its heading visible below the header.
- **FR-006**: The bar's text MUST wrap on narrow screens; nothing is truncated.

**Offers section**

- **FR-007**: The Offers section MUST appear directly before the Memberships section's place on the page (after Transformations), and be registered as a landing-page section so it appears in the header and footer menus as "Offers" / "العروض" between "Results" and "Memberships".
- **FR-008**: The section MUST show one dark panel. For the offer shown it holds: an eyebrow with the end date ("Limited-time offer · Ends 31 December"), the offer name as the headline, the countdown when on, a WhatsApp button, one card per included plan, and the offer's terms.
- **FR-008a**: When two or more offers are live, the panel MUST show a row of tabs above the offer details, one per live offer labelled with its name, ordered by soonest end (ties: data order), with the soonest-ending offer selected on load. Selecting a tab shows that offer's details in the panel. The tabs follow the standard accessible tabs pattern (keyboard arrow keys move between tabs, mirrored in Arabic; the selected tab is announced). With one live offer no tabs show. If the selected offer ends while the page is open, the next soonest-ending offer is selected. "See the offer" in the bar leads to the panel with the bar's offer (the soonest-ending) selected.
- **FR-009**: Each plan card MUST show the plan name and the offer price in Egyptian pounds; when the plan is discounted, also the regular price struck through and labelled ("Was 2,500 EGP"), in a way screen readers announce as the old price; when the plan has bonus months, a bonus line ("+1 month free", "+2 months free"), followed by "when 2 join" when the bonus needs two or more people joining together.
- **FR-010**: The offer price MUST follow the plan's discount: a new price → that price; a % off → regular price less the percentage, rounded to whole pounds; no discount → the regular price, with no struck-through price.
- **FR-011**: The section's WhatsApp button MUST open a chat with the studio through the shared WhatsApp link, with a prefilled message in the page's language that names that offer (e.g. "Hi Point 1! I'd like to claim the Winter offer."), and open in a new tab with an accessible note saying so, like the other WhatsApp buttons.
- **FR-012**: Each offer's headline MUST be a section heading one level below the page's main heading.

**Countdown**

- **FR-013**: Each offer MUST carry a "show countdown" setting. When on, the bar (if it shows that offer) and that offer's block in the section MUST show the time left to the offer's end — bar: "ends in Nd HH:MM:SS"; section: separate days / hours / minutes / seconds boxes — updated every second.
- **FR-014**: The countdown MUST NOT be announced to screen readers every second; its accessible text states the end date (and the time left once, when read), not a live-updating region.
- **FR-015**: Figures, the days count included, MUST fit their boxes at any value up to 999 days.

**Data**

- **FR-016**: Offers MUST come from an offers record in the data layer: a list of offers, each with a stable id, name in Arabic and English, start date and end date, bar text (`barText`) in Arabic and English, show-countdown flag, terms in Arabic and English, and the included plans; for each included plan: its name in Arabic and English, its regular price in EGP, discount (new price, % off, or none), bonus months (0 or more) and whether the bonus needs two or more people joining together. It is validated by a shared schema (end not before start; real calendar dates; at least one plan per offer; offer ids unique, and plan ids unique within an offer; whole-pound prices; a new price above zero and below the plan's regular price; a % off between 1 and 99; bonus months 0 or more; no unknown fields — data-model.md), read through the same data layer as the hero and transformations content, and lives in mock data until the database exists, so the admin offers builder can edit it later with no code change.
- **FR-017**: Each offer MUST hold its own plans with their regular prices (Clarifications); offers do not refer to a shared plans list, and this feature adds none. The mock offer's plans start from 1 month (2,500), 3 months (6,000) and 1 year (10,000 EGP).
- **FR-018**: Interface text — the eyebrow pattern, "Was", "EGP", the bonus wording, "when 2 join", the countdown labels, "See the offer", "Claim the offer on WhatsApp", the WhatsApp message and the menu label — MUST come from the Arabic and English translation files, in Egyptian Arabic in the gym's voice starting from the design screens. Offer content (names, bar texts, terms) comes from the data. Nothing is written into components.
- **FR-019**: Dates and prices MUST be formatted for the page's language (e.g. "31 December" / "31 ديسمبر", "2,500"), with the currency after the figure in both languages, as in the design.

**Layout, language & performance**

- **FR-020**: Showing the bar MUST NOT shift the page after first paint: on mock data the bar is present in the first painted frame, and no layout shift is caused by the bar afterwards. When offers move to the database, they are fetched early enough to keep this (contracts/offers.md).
- **FR-021**: Arabic MUST lay out right-to-left and English left-to-right, using logical (start/end) directions only; Arabic text MUST NOT use letter-spacing or uppercase.
- **FR-022**: Desktop: plan cards in a row of up to three (more wrap onto further rows); tablet: two per row; phone: one column. The countdown sits on the reading-end side of the headline on wide screens and under it on phones.
- **FR-023**: The feature MUST meet WCAG 2.1 AA in both languages: contrast of ink on the orange bar and chip, of the orange eyebrow and light text on the dark panel, heading structure, the struck-through price announced as the old price, link and button names.

**Scope limits**

- **FR-024**: This feature MUST NOT build the admin offers builder, the Memberships section, or any other landing-page section.

### Key Entities

- **Offer** (new, data layer; later edited by the admin offers builder): id; name (AR/EN); start date and end date (calendar dates in the studio's time zone); bar text (`barText`, AR/EN); show countdown (yes/no); terms (AR/EN); included plans, in display order.
- **Offer plan** (part of an offer): name (AR/EN); regular price (EGP, whole pounds); discount — new price (EGP), percentage off, or none; bonus months (whole number, 0 = none); bonus only when 2+ people join (yes/no).
- **Offers interface text** (translation files): see FR-018.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: With a live offer, 100% of page loads show the offer bar above the header in both languages; with no live offer, 0% show any trace of offers (bar, section, menu item).
- **SC-002**: An offer stops showing within 1 second of its end time for a visitor with the page open, and never shows on a page loaded after its end.
- **SC-003**: A visitor gets from the top of the page to the offer's WhatsApp chat in two taps ("See the offer", then "Claim the offer on WhatsApp"), with the message already naming the offer.
- **SC-004**: Changing an offer's dates, prices, bonus or text, or adding a second offer, changes the site in both languages with zero code changes.
- **SC-005**: Offer prices shown match the regular price and discount for every included plan (verified by tests over new price, % off and no discount).
- **SC-006**: The bar and section match the landing-v2 design at desktop and phone widths in both languages, and pass a WCAG 2.1 AA check.
- **SC-007**: Adding the feature does not push the page past ~3 s to interactive on a mid-range Android phone over 4G.

## Assumptions

- **Mock data** starts from the design's offer: "Winter offer" / "عرض الشتا", 1–31 December 2026, bar text "Save up to 50% on memberships" / "وفّر لحد 50% على الاشتراكات", countdown on; 1 month at a new price of 2,000; 3 months at 3,000 with +1 month when 2+ join; 1 year at 5,000 with +2 months when 2+ join; terms "Bonus months apply when two or more people join together. Offer ends 31 December. Every offer includes everything in 'Every membership includes'." (Arabic in the gym's voice). The admin screen's "Ramadan offer" (scheduled) and "Orange Friday" (ended) are added too, so tests and previews cover scheduled and ended offers; they never show on the site at those dates.
- **Time zone**: the studio is in Cairo; offer dates are studio-local calendar dates (Africa/Cairo), stored as dates, not timestamps.
- **Prices**: whole Egyptian pounds; no VAT or fees shown.
- **Bonus "2+ join"** is shown as "when 2 join", matching the design; the exact group rule is explained on WhatsApp.
- **The bar is not dismissible**: the design has no close button.
- **Regular prices live in each offer** (Clarifications): keeping them in step with the Memberships section (006) and the admin "Memberships & prices" screen is the coach's job when editing; the admin builder may prefill them later, outside this feature.
- **The 1-month plan** appears in offers even though the Memberships preview shows only 3 months and 1 year (`docs/scope.md`).
- No payment: claiming an offer is a WhatsApp conversation (see the open payment question in `CLAUDE.md`).
