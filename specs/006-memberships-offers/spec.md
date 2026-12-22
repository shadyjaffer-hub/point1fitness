# Feature Specification: Memberships & offers

**Feature Branch**: `feature/006-memberships-offers`

**Spec Folder**: `specs/006-memberships-offers/`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "Feature 006: merge 005's Offers section into one "Memberships & offers" section on the landing page, Arabic (default, RTL) and English. Design: design/landing-v2/memberships-*.png (no offer / offer running; EN desktop, AR phone); live canvas page "Memberships + offers" at https://claude.ai/artifact/77K6hC1JmYQwwCn2YtJ6iv. Scope: docs/scope.md → Memberships & offers. Design system: landing-v2 (orange #F2711F as fill only, orange text #A84A0E, logical CSS properties, 44px touch targets). No offer: eyebrow "Memberships", heading "Pick your commitment." / "اختار اشتراكك." with "Starting from 2,500 EGP" beside it. Three plan cards: 1 month 2,500; 3 months 6,000 (2,000 EGP / month); 1 year 10,000 (833 EGP / month), the dark card marked "Best value". Each card has a WhatsApp "Ask about this plan" / "اسأل عن الباقة دي" button with a prefilled message naming the plan. Under the cards, the "Every membership includes" panel with 6 perks. Offer running: the same section changes; no second section. A peach header strip with "Limited-time offer · ends 31 December", the offer name, and countdown boxes when the countdown is on. Each plan in the offer shows "Was X" struck through · "Save Y%", the offer price, and any bonus chip. The offer's terms sit under the cards. The prefilled WhatsApp message also names the offer. Keep 005's top offer bar, offer timing rules and countdown; the bar's "See the offer" link scrolls to this section. Remove 005's dark Offers section and the "Offers" header menu item. Data: a shared plans + perks data set (schema, mock data, query hook) that offers refer to by plan id, so the admin panel can edit regular prices later; update the offer schema and mock accordingly. All copy through i18n (ar + en). No admin panel work."

## Clarifications

### Session 2026-12-22

- Q: When two or more offers are live at the same time, what should the Memberships section show? → A: One offer at a time: only the offer ending soonest, the same one the offer bar shows; no tabs (changed by the user during build, 2026-12-22; first answer was "keep tabs").
- Q: When an offer runs but doesn't include a plan, how should that plan's card look? → A: At its regular price, unchanged (per-month line, plain WhatsApp message, no struck-through price or chip).
- Q: Where should regular plan prices live? → A: Once, in the shared plans list; offers hold only the discount and bonus per plan id (replaces 005's "each offer holds its own regular prices").
- Q: Should 005's single "Claim the offer on WhatsApp" button stay? → A: No; drop it and use the per-card "Ask about this plan" buttons only, whose message names the offer while one runs.
- Q (after merge, user review 2026-12-22): the three identical "Ask about this plan" buttons feel repetitive; what should replace them? → A: The cards become selectable (one plan picked at a time, the best-value plan picked first) and one WhatsApp button under the cards names the picked plan: "Ask about the 1 year plan". Supersedes the per-card buttons above.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Compare plans and ask about one on WhatsApp (Priority: P1)

A visitor scrolling the landing page reaches the Memberships section right after Transformations. Under the eyebrow "Memberships" / "الاشتراكات" and the headline "Pick your commitment." / "اختار اشتراكك.", with "Starting from 2,500 EGP" beside it, three plan cards sit side by side (stacked on a phone): 1 month at 2,500 EGP; 3 months at 6,000 EGP ("2,000 EGP / month"); 1 year at 10,000 EGP ("833 EGP / month"), the last one dark and marked "Best value". The visitor can pick a card (the 1-year plan is picked to begin with); one button under the cards, "Ask about the 1 year plan", opens WhatsApp with a message already written naming the picked plan. Below the cards, an "Every membership includes" panel lists six perks.

**Why this priority**: This is the section that turns interest into a conversation about a membership. It is what the hero's "See memberships" button and the services strip's "Gym membership" tile point to, and it is the base the offer state builds on.

**Independent Test**: With no live offer in the data, open the home page in Arabic and English on a phone and a desktop. Check the section sits after Transformations, shows the heading, starting price, three plan cards with prices and per-month figures, "Best value" on the 1-year card, the six perks, and that each card's button opens WhatsApp with a message naming that plan in the page's language.

**Acceptance Scenarios**:

1. **Given** no offer is live, **When** a visitor scrolls past Transformations, **Then** the next section is Memberships, showing the eyebrow, the headline, "Starting from" with the lowest regular price, a card per plan, and the perks panel, in the page's language and direction.
2. **Given** a plan longer than one month, **When** its card renders, **Then** it shows the per-month price under the price ("2,000 EGP / month"), rounded to whole pounds; the 1-month card shows no per-month line.
3. **Given** the plan marked as best value, **When** its card renders, **Then** it is the dark card with a "Best value" badge and an orange-filled button; the other cards are light with outlined buttons.
4. **Given** the visitor taps a card, **Then** that card is shown as picked (and the others not), and the button under the cards names it ("Ask about the 3 months plan").
5. **Given** the visitor taps the button, **Then** WhatsApp opens (app or web, new tab) to the studio's number with a message in the page's language that names the picked plan.
5. **Given** the plans or perks data change (prices, names, order, which plan is best value), **When** the page reloads, **Then** the section follows in both languages with no code change.
6. **Given** the hero's "See memberships" button or the services strip's "Gym membership" tile, **When** tapped, **Then** the page scrolls to this section (they no longer open WhatsApp), and the header and footer menus list "Memberships".

---

### User Story 2 - See a running offer inside the Memberships section (Priority: P1)

While an offer runs, the same section changes instead of a second section appearing. Beside the headline, a peach strip says "Limited-time offer · ends 31 December", names the offer ("Winter offer" / "عرض الشتا") and, when the countdown is on, shows four boxes (days, hours, min, sec). On each plan in the offer, the card shows "Was 2,500 EGP" struck through and "Save 20%", the offer price in large figures, and any bonus as a chip ("+1 month free when 2 join"). The offer's terms sit under the cards. The button's message now names the offer too when the picked plan is in it.

**Why this priority**: Offers are the strongest conversion lever the studio has; merging them into the plan cards puts the saving right where the visitor compares plans.

**Independent Test**: With the Winter offer live, open the page in both languages on phone and desktop. Check there is one section only (no separate offers panel), the strip with name, end date and countdown, the struck-through regular price, saving %, offer price and bonus chip on each plan in the offer, the terms under the cards, and that the WhatsApp message names both the plan and the offer.

**Acceptance Scenarios**:

1. **Given** an offer is live, **When** the section renders, **Then** the offer strip replaces the "Starting from" figure beside the headline, and the page has no other offers section.
2. **Given** a plan in the offer has a new price or a % off, **When** its card renders, **Then** it shows "Was X EGP" struck through (announced to screen readers as the old price), "Save Y%" (rounded to a whole percent), and the offer price; the per-month line is not shown.
3. **Given** a plan in the offer has no discount but a bonus, **Then** it shows its regular price with no struck-through price and no saving, plus the bonus chip.
4. **Given** a plan has bonus months, **Then** the chip reads "+1 month free" / "+2 months free", followed by "when 2 join" when the bonus needs two or more people joining together.
5. **Given** the picked plan is in the offer and the visitor taps the button, **Then** the prefilled WhatsApp message names that plan and the offer.
6. **Given** the offer's countdown is off, **Then** the strip shows the eyebrow with the end date and the offer name, with no countdown boxes.
7. **Given** a plan that is not in the offer shown, **Then** its card shows its regular price unchanged: per-month line, no struck-through price, saving or chip, and a WhatsApp message naming the plan only.

---

### User Story 3 - Get from the top offer bar to the offer (Priority: P1)

The slim orange offer bar from 005 stays at the very top of the page while an offer runs. Its "See the offer" link now scrolls to the Memberships section, with the offer strip and headline visible below the header.

**Why this priority**: Most visitors never scroll far; the bar is how they learn an offer runs, so it must land on the merged section.

**Independent Test**: With a live offer, tap "See the offer" in both languages on phone and desktop; the page scrolls to the Memberships section with its heading visible below the header. With no live offer there is no bar.

**Acceptance Scenarios**:

1. **Given** an offer is live, **When** the visitor taps "See the offer", **Then** the page scrolls to the Memberships section with its heading visible below the header.
2. **Given** the header and footer menus, **Then** they list "Memberships" and never "Offers", whether or not an offer is live.
3. **Given** the bar and the section's strip both show a countdown, **Then** they agree to the second.

---

### User Story 4 - Offers come and go without a reload (Priority: P2)

Offer timing works as in 005: an offer shows only between the start of its start date and the end of its end date, Cairo time; when it ends while the page is open, the section returns to its no-offer state and the bar goes, without a reload; when the visitor comes back to a page left in the background, the state is re-checked.

**Why this priority**: An expired offer must never stay on the site, but the rules already exist in 005; this story keeps them working in the merged section.

**Independent Test**: Unit tests over offer timing (already in 005) plus a component test that moves the clock past the offer's end and checks the section shows regular prices and the "Starting from" figure again.

**Acceptance Scenarios**:

1. **Given** the countdown reaches zero while the page is open, **Then** within a second the offer strip, struck-through prices, saving, bonus chips and terms disappear, "Starting from" returns, and the bar goes.
2. **Given** an offer starts while the page is open, or the visitor returns to a background tab after it started, **Then** the section switches to the offer state without a reload.
3. **Given** an offer that is scheduled or has ended, **Then** nothing about it shows anywhere on the site.
4. **Given** two or more offers are live at once, **Then** the section shows only the one ending soonest (the same one the bar shows), with no tabs or choice between offers.
5. **Given** the offer shown ends while another is still live, **Then** the next soonest-ending offer takes its place without a reload.

---

### Edge Cases

- **No live offer** (none in the data, all scheduled, or all ended): no bar, no offer strip, no struck-through prices or bonus chips, no terms; the section shows the "Starting from" figure and regular prices only.
- **Offer data still loading or failed**: the section shows its no-offer state; nothing about offers shows until offers are known to be live. The page does not jump: the bar keeps 005's rule of being in the first painted frame.
- **Plans data still loading**: the section keeps its place so the page does not jump; if plans data fails to load, the Memberships section, its menu item and the offer bar are left out (same rule as Transformations; the bar's link would lead nowhere), and the rest of the page keeps working.
- **An offer that changes no plan**: if none of a live offer's entries can be shown (unknown plan, or a new price not below the regular price), the offer is not shown at all, in the bar or the section; the next live offer that changes a plan is shown instead, if any. An entry with no discount and no bonus months is rejected by the offer data rules.
- **No perks in the data**: the "Every membership includes" panel is left out; the plan cards still show.
- **An offer refers to a plan id that is not in the plans list**: that entry is ignored (it never shows a price for a plan the site does not sell); the data check flags it in tests.
- **A % off produces a fraction**: the offer price is rounded to whole pounds; the saving % shown is computed from the shown prices and rounded to a whole percent.
- **Per-month figure produces a fraction** (10,000 / 12): rounded to whole pounds (833).
- **Long names, perks or terms** in either language: text wraps; nothing is cut off or overlaps at any width from 320 px up.
- **Countdown over 99 days**: the days figure grows to three digits without breaking the strip.
- **Visitor prefers reduced motion**: the countdown still updates but nothing animates.
- **Arabic numerals**: prices and countdown digits use Western digits 0–9, as in the design and the rest of the Arabic site.

## Design *(mandatory for any feature with screens)*

- **Screens**: `specs/006-memberships-offers/design/` (copied from `/design/landing-v2/`):
  - `memberships-en-desktop-no-offer.png`: eyebrow "MEMBERSHIPS" in orange text, two-line display headline "PICK YOUR COMMITMENT." on the reading-start side; "Starting from" over "2,500 EGP" on the reading-end side. Three cards in a row: plan name in display type, big price with a small "EGP", per-month line in muted text on the 3-month and 1-year cards, an outlined full-width "Ask about this plan" pill button (replaced after merge by selectable cards and one button under them, FR-005). The 1-year card is dark (near-black) with light text, a "Best value" orange pill badge at the reading-end top corner and an orange-filled button. Below, a white rounded panel "EVERY MEMBERSHIP INCLUDES" with six perks in a 3-column grid, each with an orange check, a bold title and, for five of them, a one-line muted description (Parking has none; All classes included has none).
  - `memberships-en-desktop-offer.png`: the top offer bar shown for context. The "Starting from" figure is replaced by a peach rounded strip: "Limited-time offer · ends 31 December" in orange text, the offer name "WINTER OFFER" in display type, and four white countdown boxes (9 days, 02 hours, 35 min, 38 sec). On each card: "Was ~~2,500 EGP~~ · Save 20%" (saving in orange text), the offer price big, a peach bonus chip ("+1 month free when 2 join", "+2 months free when 2 join") where there is a bonus; no per-month line. The terms in small muted text under the cards ("Bonus months apply when two or more people join together. Offer ends 31 December."), then the perks panel.
  - `memberships-ar-phone-no-offer.png`: Arabic, right-to-left; eyebrow "الاشتراكات", headline "اختار اشتراكك." with "ابتداءً من 2,500 ج.م" beside it; cards stacked: "شهر", "3 شهور" ("2,000 ج.م / شهر"), "سنة" ("833 ج.م / شهر", "أوفر باقة"); buttons "اسأل عن الباقة دي"; perks panel "كل اشتراك فيه".
  - `memberships-ar-phone-offer.png`: the strip goes full width under the headline: "عرض لفترة محدودة · لحد 31 ديسمبر", "عرض الشتا", boxes يوم / ساعة / دقيقة / ثانية. Cards: "بدل ~~2,500 ج.م~~ · وفّر 20%", the offer price, chips "+ شهر مجاني لو اشتركتوا اتنين" and "+ شهرين مجاناً لو اشتركتوا اتنين"; terms under the cards.
- **Live canvas**: https://claude.ai/artifact/77K6hC1JmYQwwCn2YtJ6iv (page "Memberships + offers")
- **Design system**: landing-v2 (tokens in `/docs/architecture.md` → Styling): light warm ground, near-black ink, orange `#F2711F` as a fill only (best-value badge and button, offer bar) with ink text on it; orange text in `#A84A0E`; peach tint for the offer strip and bonus chips. Archivo + Inter (EN), Cairo + IBM Plex Sans Arabic (AR). Touch targets at least 44 px.
- **Removed from 005's design**: the dark Offers panel, its single "Claim the offer on WhatsApp" button (Clarifications), and the "Offers" / "العروض" menu item.

## Requirements *(mandatory)*

### Functional Requirements

**Section (no offer)**

- **FR-001**: The landing page MUST show one Memberships section directly after Transformations, registered as a landing-page section with id `memberships` so it appears in the header and footer menus as "Memberships" / "الاشتراكات", and so the hero's "See memberships" button and the services strip's "Gym membership" tile jump to it (their existing contracts).
- **FR-002**: The section MUST show the eyebrow "Memberships", the headline "Pick your commitment." / "اختار اشتراكك." as a section heading one level below the page's main heading, and, while no offer is live, "Starting from" with the lowest regular price among the plans ("2,500 EGP").
- **FR-003**: The section MUST show one card per plan, in data order: the plan name, its regular price in Egyptian pounds and, for plans longer than one month, the per-month price (price ÷ months, rounded to whole pounds) with "/ month".
- **FR-004**: The plan marked as best value in the data MUST be the dark card with a "Best value" / "أوفر باقة" badge and an orange-filled button; other cards are light with outlined buttons. At most one plan is marked.
- **FR-005**: The plan cards MUST work as one choice (a group of radio options labelled "Choose a plan" / "اختار باقة", arrow keys move between them, mirrored in Arabic), with exactly one plan picked: the best-value plan on load (the first plan if none is marked). The picked card MUST look picked (a check mark and a stronger outline) in a way that doesn't rely on colour alone. One button under the cards, "Ask about the {plan} plan" / "اسأل عن باقة {plan}", MUST open WhatsApp through the shared WhatsApp link, in a new tab with an accessible note saying so, with a prefilled message in the page's language naming the picked plan (e.g. "Hi Point 1! I'd like to ask about the 3 months membership."). Cards have no buttons of their own. (Revised after merge; Clarifications.)
- **FR-006**: Under the cards, an "Every membership includes" / "كل اشتراك فيه" panel MUST list the perks from the data, in data order, each with a check icon, a title and an optional one-line description. The mock holds the six perks in the design.

**Section (offer running)**

- **FR-007**: While an offer is live, the same section MUST change; no second offers section exists. The "Starting from" figure is replaced by an offer strip with the eyebrow "Limited-time offer · ends {date}" / "عرض لفترة محدودة · لحد {date}", the offer name, and, when the offer's countdown is on, four boxes (days, hours, minutes, seconds) updated every second.
- **FR-008**: On each plan in the offer, the card MUST show: when discounted, "Was {regular price}" struck through (announced as the old price) and "Save {N}%" (N = (regular − offer) ÷ regular × 100, rounded to a whole percent), then the offer price; when not discounted, the regular price only; when the plan has bonus months, a bonus chip ("+1 month free" / "+2 months free", with "when 2 join" when the bonus needs two or more people). The per-month line is not shown on plans in the offer.
- **FR-009**: The offer price MUST follow 005's discount rule: a new price → that price; a % off → regular price less the percentage, rounded to whole pounds; no discount → the regular price. Regular prices come from the shared plans list (FR-016).
- **FR-010**: The offer's terms MUST show under the cards in small muted text.
- **FR-011**: While an offer is live and the picked plan is in it, the button's WhatsApp message MUST name the plan and the offer (e.g. "Hi Point 1! I'd like to ask about the 3 months membership with the Winter offer.").
- **FR-012**: A plan not in the offer shown MUST keep its no-offer card unchanged: regular price, per-month line, and, when picked, a WhatsApp message naming the plan only.
- **FR-013**: The section MUST show one offer at a time: the live offer ending soonest (ties: data order) that changes at least one plan, the same one the offer bar shows. It drives everything offer-related in the section (strip, card prices, savings, chips, terms, WhatsApp messages). There are no tabs or other choice between offers. If that offer ends while the page is open and another is still live, the next soonest-ending one takes its place.

**Offer bar, timing and menus (kept from 005)**

- **FR-014**: 005's offer bar, timing rules (live from 00:00 on the start date to the end of the end date, Africa/Cairo; re-checked at the next start/end moment and when the page becomes visible again) and countdown MUST keep working unchanged, except that the bar's "See the offer" link scrolls to the Memberships section with its heading visible below the header, and the bar shows only an offer the section can show (Edge Cases: plans data failing, an offer that changes no plan). The bar and the section's strip read the same shown offer and countdown, so they never disagree.
- **FR-015**: 005's dark Offers section, its tabs, its single "Claim the offer" button and the "Offers" menu item MUST be removed, along with their now-unused translation keys and tests; the `offers` section id is no longer registered.

**Data**

- **FR-016**: Plans and perks MUST come from a new memberships record in the data layer, validated by a shared schema, read through the same data layer as the hero, transformations and offers, and kept in mock data until the database exists, so the admin panel can edit regular prices and perks later with no code change. A plan has a stable id, a name in Arabic and English, a length in months, a regular price in whole EGP, and a best-value flag; a perk has a stable id, a title and an optional description in Arabic and English. Ids are unique; at least one plan; at most one best-value plan.
- **FR-017**: Offers MUST refer to plans by plan id and hold only, per included plan, the discount (new price, % off, or none), bonus months and whether the bonus needs two or more people (Clarifications); no plan name or regular price of their own. A new price must be below the plan's regular price; this cross-check runs where both lists are known (when the page combines them, and in a data test over the mock). Each entry needs a discount or bonus months.
- **FR-018**: The offers mock MUST be updated to the new shape with the same offers (Winter live in December 2026, Ramadan scheduled, Orange Friday ended).
- **FR-019**: All interface text (eyebrow, headline, "Starting from", "EGP", "/ month", "Best value", "Choose a plan", "Ask about the {plan} plan", "Every membership includes", "Was", "Save {N}%", bonus wording, countdown labels, the offer strip eyebrow, WhatsApp messages, menu label) MUST come from the Arabic and English translation files, in Egyptian Arabic in the gym's voice following the design screens. Plan names, perks, offer names and terms come from the data. Nothing is written into components.
- **FR-020**: Dates and prices MUST be formatted for the page's language ("31 December" / "31 ديسمبر", "2,500"), with the currency after the figure in both languages and Western digits in Arabic, as in the design.

**Layout, language & accessibility**

- **FR-021**: Desktop: the three plan cards in a row, the perks in three columns, the offer strip on the reading-end side of the headline. Tablet: cards in fewer columns as width allows. Phone: cards, perks and the offer strip stacked in one column, the strip under the headline.
- **FR-022**: Arabic MUST lay out right-to-left and English left-to-right, using logical (start/end) directions only; Arabic text MUST NOT use letter-spacing or uppercase.
- **FR-023**: The feature MUST meet WCAG 2.1 AA in both languages: contrast of ink on orange and peach, orange text (`#A84A0E`) on the light ground and peach, light text on the dark card, heading structure, the old price announced as such, the countdown not announced every second, button names, touch targets of at least 44 px.

**Scope limits**

- **FR-024**: This feature MUST NOT build any admin panel screen, online payment, or any other landing-page section.

### Key Entities

- **Membership plan** (new, data layer; later edited in the admin panel): id; name (AR/EN); length in months; regular price (EGP, whole pounds); best value (yes/no); display order = list order.
- **Perk** (new, data layer): id; title (AR/EN); description (AR/EN, optional); display order = list order.
- **Offer** (from 005, changed): id; name (AR/EN); start and end date (studio-local calendar dates); bar text (AR/EN); show countdown; terms (AR/EN); included plans, each referring to a membership plan by id.
- **Offer plan entry** (changed): plan id; discount (new price, % off, or none); bonus months; bonus needs 2+ people. No name or regular price of its own (Clarifications).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: With no live offer, 100% of page loads show the Memberships section with regular prices and no trace of offers; with a live offer, 100% show the offer strip and offer prices inside that one section, and none show a second offers section or an "Offers" menu item.
- **SC-002**: A visitor gets from the top of the page to a WhatsApp chat about a plan in two taps ("See the offer" or "See memberships", then the ask button; a third tap picks another plan first), with the message already naming the plan (and the offer while one runs).
- **SC-003**: An offer stops showing within 1 second of its end for a visitor with the page open, and never shows on a page loaded after its end.
- **SC-004**: Changing a plan's regular price once in the plans data changes it everywhere on the site (cards, "Starting from", "Was" prices and saving %) in both languages with zero code changes.
- **SC-005**: Per-month prices, offer prices and saving percentages shown match the plan data and discount for every plan (verified by tests over new price, % off and no discount).
- **SC-006**: The section matches the landing-v2 design in both states at desktop and phone widths in both languages, and passes a WCAG 2.1 AA check.
- **SC-007**: The change does not push the page past ~3 s to interactive on a mid-range Android phone over 4G.

## Assumptions

- **Mock plans** follow the design: 1 month 2,500 (1 month), 3 months 6,000 (3 months), 1 year 10,000 (12 months, best value). Names "1 month" / "شهر", "3 months" / "3 شهور", "1 year" / "سنة".
- **Mock perks** follow the design, in order: "A training program made for you" (built around your goals and level, every exercise on video in the app; first month free, then 250 EGP to renew), "All classes included", "Unlimited InBody scans" (track your body composition as often as you like), "Free membership freeze" (pause when you need to), "Free guest invites" (bring a friend to train with you), "Parking". Arabic as in the design.
- **"Starting from"** is computed from the plans (lowest regular price), not stored.
- **The 250 EGP renewal** is part of the perk's description text in the data, not a separate price field.
- **Offer prices are not shown per month**, matching the offer design.
- **Time zone and dates** stay as in 005 (Africa/Cairo, calendar dates).
- **The offer bar** stays as in 005: not dismissible, soonest-ending offer, countdown or end date.
- **005's live-offer logic** (`useLiveOffers`, timing functions and their tests) is reused unchanged; the page picks from its live offers the first one that changes a plan.
- **No payment**: asking about a plan is a WhatsApp conversation (see the open payment question in `CLAUDE.md`).
