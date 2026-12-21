# Feature Specification: Landing Page Services Strip

**Feature Branch**: `claude/kind-cori-q1dujz` (session branch; project convention is `feature/003-services-strip`)

**Spec Folder**: `specs/003-services-strip/`

**Created**: 2026-12-21

**Status**: Draft

**Input**: User description: "Feature 003: landing page services strip for Point 1 Fitness Studio. Use feature number 003 and short name "services-strip" (folder specs/003-services-strip/). Approved exception: this runs in parallel with feature 002 (hero) on another branch. Touch only what this section needs; expect to update from main after 002 merges. A compact "I'm interested in" strip directly below the hero, in Arabic (default, RTL) and English (LTR): five tiles, each an icon and a name with no description — personal training, gym membership, classes, nutrition plans, women-only hours. Each tile leads somewhere: personal training, classes and nutrition plans open WhatsApp with a prefilled message naming that service (classes asks for this week's schedule), using the shared WhatsApp link. Gym membership and women-only hours jump to their sections, which arrive in features 006 and 007, so decide what those two tiles do until then. On a phone the tiles stack as a list; on desktop one row of five. Design: the services strip in design/landing-v2/ (it overlaps the bottom of the hero). Scope: docs/scope.md (Public site). In docs/features.md set 003 to In spec."

## Clarifications

### Session 2026-12-21

- Q: At in-between widths (tablet / narrow laptop), where five tiles in one row would be cramped, how should the strip lay out? → A: Stacked list (the phone layout) until there is room for one row of five; no in-between grid.
- Q: Until the Women-only hours section exists, what should the women-only tile's prefilled WhatsApp message say? → A: Name the service, using the shared wording ("I'm interested in the women-only hours. Can you tell me more?"); it does not ask for the times.
- Q: Should tiles that open WhatsApp look different from tiles that jump down the page? → A: No; all five end in the same chevron, as in the design. Only the accessible name says a tile opens WhatsApp in a new tab.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ask about a service on WhatsApp in one tap (Priority: P1)

A visitor who has just read the hero knows what they want: personal training, classes or a nutrition plan. They tap that tile in the "I'm interested in" strip and WhatsApp opens a chat with the studio with a message already typed that names the service, in the language they are reading. For classes, the message asks for this week's class schedule, since that is what someone interested in classes needs first.

**Why this priority**: WhatsApp is the studio's main call to action (`docs/scope.md`, Public site). The strip turns a general visit into a specific enquiry the coach can answer straight away.

**Independent Test**: Open the home page in each language, tap the personal training, classes and nutrition plans tiles, and check that each opens a WhatsApp chat with the studio number and a prefilled message in that language naming the service (classes: asking for this week's schedule).

**Acceptance Scenarios**:

1. **Given** a visitor reading in Arabic, **When** they tap "Personal training", **Then** WhatsApp opens a chat with the studio and an Arabic message saying they are interested in personal training.
2. **Given** a visitor reading in English, **When** they tap "Nutrition plans", **Then** the prefilled message is in English and names nutrition plans.
3. **Given** a visitor in either language, **When** they tap "Classes", **Then** the prefilled message, in that language, asks for this week's class schedule.
4. **Given** a visitor who switches language, **When** they then tap any WhatsApp tile, **Then** the message is in the newly chosen language.

---

### User Story 2 - Get to gym membership or women-only hours (Priority: P1)

A visitor interested in a gym membership or in the women-only hours taps that tile. Once the Memberships section (feature 006) or the Women-only hours section (feature 007) is on the page, the tile takes them down to it, where prices or the weekly women-only times are shown. Until that section exists, the tile opens WhatsApp instead, with a prefilled message naming that service, so the tap is never wasted and no tile ever points at a section that isn't there.

**Why this priority**: These are two of the studio's five services and need to work from the day the strip ships, while their sections are still being built.

**Independent Test**: With no Memberships or Women-only section on the page, tap each of the two tiles and check a WhatsApp chat opens with a message naming that service in the page language. Then, with a test-only section of each kind on the page, tap each tile and check the page moves to that section with its heading visible below the header.

**Acceptance Scenarios**:

1. **Given** the Memberships section is not on the page, **When** the visitor taps "Gym membership", **Then** WhatsApp opens with a prefilled message, in the page language, naming a gym membership.
2. **Given** the Women-only hours section is not on the page, **When** the visitor taps "Women-only hours", **Then** WhatsApp opens with a prefilled message naming the women-only hours.
3. **Given** the Memberships section is on the page, **When** the visitor taps "Gym membership", **Then** the page scrolls to the Memberships section, its heading visible below the header, and no WhatsApp chat opens.
4. **Given** the Women-only hours section is on the page, **When** the visitor taps "Women-only hours", **Then** the page scrolls to that section the same way.
5. **Given** feature 006 or 007 adds its section, **When** it ships, **Then** the matching tile switches from WhatsApp to the jump without any change to the strip.

---

### User Story 3 - See the strip as designed on phone and desktop, in both languages (Priority: P2)

Directly below the hero, the visitor sees a white card titled "I'm interested in" that overlaps the bottom edge of the hero. On a desktop the five tiles sit in one row; on a phone they stack as a list, one tile per row. In Arabic the card reads right to left, the tile order starts on the right and the arrows on the tiles point left; in English it reads left to right with arrows pointing right. The header menu gets a "Services" item that scrolls to the strip.

**Why this priority**: The routing in Stories 1 and 2 delivers the value; matching the design and reading direction makes it feel part of the page.

**Independent Test**: View the home page at desktop and phone widths in Arabic and English and compare with the design exports; tap "Services" in the header and footer menus and check the page moves to the strip.

**Acceptance Scenarios**:

1. **Given** a desktop-width screen, **When** the page shows, **Then** the five tiles sit in one row in this order: personal training, gym membership, classes, nutrition plans, women-only hours.
2. **Given** a phone- or tablet-width screen (too narrow for one row of five), **When** the page shows, **Then** the tiles stack vertically in the same order, each spanning the card's width.
3. **Given** Arabic, **When** the page shows, **Then** the first tile is at the reading start (right), the title and names use the Arabic copy without letter-spacing or uppercase, and tile arrows point left.
4. **Given** the header or footer menu, **When** the visitor taps "Services", **Then** the page scrolls to the strip.

---

### Edge Cases

- The studio's WhatsApp number is not available yet (still loading or failed): the WhatsApp tiles must not lead to a broken or empty link. Tiles still show (icon and name) but are not tappable until the link is ready, and gain their link without a page reload once it is.
- Feature 002 (hero) is not yet on the page: the strip shows directly below the header, readable and correctly laid out, without relying on the hero being there. Once 002 is on the page, the strip overlaps the hero's bottom edge as designed.
- A long translated name (e.g. "Women-only hours") must wrap within its tile on desktop rather than overflow or widen the row; on a phone it should fit on one line at common phone widths.
- The floating WhatsApp button must not permanently cover a tile on a phone.
- A visitor using only a keyboard or a screen reader: every tile is reachable in reading order, has an accessible name (the service name, plus that it opens WhatsApp in a new tab when it does), and the icons are decorative.
- Jumping to a section that sits behind a running offer bar or the sticky header: the target heading must remain visible.

## Design *(mandatory for any feature with screens)*

- **Screens**: `specs/003-services-strip/design/` — `landing-en-desktop.png`, `landing-ar-desktop.png`, `landing-en-phone-1.png`, `landing-ar-phone-1.png` (copied from `/design/landing-v2/`). This feature uses only the "I'm interested in" card: a white rounded card overlapping the boundary between the hero's dark band and the light page ground, a small muted heading ("I'M INTERESTED IN" / "أنا مهتم بـ"), and five outlined tiles, each with an icon in a small sand-coloured square, the service name in bold, and a chevron at the reading end in the text-orange colour. Desktop: one row of five. Phone: a vertical list. Everything above (hero) and below (transformations) belongs to other features.
- **Icons** (from the design): person (personal training), dumbbell (gym membership), two people (classes), apple (nutrition plans), female symbol (women-only hours).
- **Live canvas**: https://claude.ai/artifact/77K6hC1JmYQwwCn2YtJ6iv
- **Design system**: landing-v2 (tokens in `/docs/architecture.md` → Styling)

## Requirements *(mandatory)*

### Functional Requirements

**Content & placement**

- **FR-001**: The landing page MUST show a services strip directly after the hero (and before transformations), per the section order in `docs/scope.md`.
- **FR-002**: The strip MUST have a short heading ("I'm interested in" / "أنا مهتم بـ") and exactly five tiles, in this order: personal training, gym membership, classes, nutrition plans, women-only hours.
- **FR-003**: Each tile MUST show an icon and the service name only — no description, price or other text. Challenges MUST NOT appear in the strip.
- **FR-004**: The set of tiles is fixed for v1 (not editable from the admin panel), as `docs/scope.md` states.
- **FR-005**: All strip text (heading, tile names, accessible labels, prefilled messages) MUST come from the translation files, in Arabic and English.

**Where each tile leads**

- **FR-006**: The personal training and nutrition plans tiles MUST open a WhatsApp chat with the studio, with a prefilled message in the page's current language naming that service, built with the site's shared WhatsApp link.
- **FR-007**: The classes tile MUST open a WhatsApp chat with a prefilled message, in the page's current language, asking for this week's class schedule, built with the same shared WhatsApp link.
- **FR-008**: The gym membership tile MUST jump to the Memberships section when that section is on the page; otherwise it MUST open a WhatsApp chat with a prefilled message naming a gym membership.
- **FR-009**: The women-only hours tile MUST jump to the Women-only hours section when that section is on the page; otherwise it MUST open a WhatsApp chat with the shared service message naming the women-only hours (it does not ask for the times; only classes gets a schedule request).
- **FR-010**: The choice between jump and WhatsApp in FR-008/FR-009 MUST follow automatically from whether the target section is on the page, so features 006 and 007 need no change to the strip.
- **FR-011**: A jump MUST scroll to the target section with its heading visible below the header, the same way the header menu does. WhatsApp tiles MUST open in a new tab, as every WhatsApp link on the site does.
- **FR-011a**: All five tiles MUST look the same whatever they lead to (icon, name, chevron at the reading end); no WhatsApp glyph or other visual cue marks WhatsApp tiles. The difference is conveyed only in the accessible name.
- **FR-012**: While the studio's WhatsApp number is unavailable, WhatsApp tiles MUST NOT offer a broken link (see Edge Cases).

**Layout & direction**

- **FR-013**: The tiles MUST sit in one row of five only when the row has room for every tile at its designed size (each name on at most two lines); at any narrower width, including tablets, they MUST stack as a vertical list, one tile per row. There is no in-between grid (e.g. 3 + 2).
- **FR-014**: The strip's card MUST overlap the bottom edge of the hero as in the design when the hero is on the page, and MUST still display correctly when it is not.
- **FR-015**: Arabic MUST lay out right-to-left (first tile at the right, chevrons pointing left) and English left-to-right; Arabic text MUST NOT use letter-spacing or uppercase.

**Navigation**

- **FR-016**: The strip MUST join the page's section menus as "Services" (header and footer), at its page-order position, so the menu item appears now that the section exists.

**Scope limits**

- **FR-017**: This feature MUST NOT change the hero, add the Memberships or Women-only hours sections, or add any admin panel screen or behaviour. Changes outside the strip are limited to what it needs (its menu entry, its translations and any message wording the shared WhatsApp link needs for the classes schedule request).

**Quality**

- **FR-018**: Every tile MUST be a single tap target of at least 44×44 px, keyboard-operable, with a visible focus state and an accessible name; the strip MUST meet WCAG 2.1 AA contrast in both languages.

### Key Entities

- **Service tile**: one of the five fixed services, with its icon, its name in Arabic and English, and where it leads — a WhatsApp chat (with a prefilled message, which for classes asks for this week's schedule) or a page section (Memberships, Women-only hours) with a WhatsApp fallback while that section is absent.
- **Service** (existing, from feature 001): the fixed list of services a WhatsApp message can name.
- **Page section** (existing, from feature 001): the strip itself becomes the "Services" section in the menus; Memberships and Women-only hours are the jump targets once they exist.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: From the strip, a visitor reaches a WhatsApp chat about a specific service, or the matching section, in one tap — for all five tiles.
- **SC-002**: 100% of WhatsApp tiles open with a prefilled message in the page's current language that names the service (classes: asks for this week's schedule).
- **SC-003**: No tile ever leads to a missing section or an empty/broken link, before or after features 006 and 007 ship.
- **SC-004**: The strip matches the landing-v2 design at desktop (one row of five) and phone (stacked list) widths, in both languages.
- **SC-005**: No strip text is found outside the translation files.
- **SC-006**: The strip passes a WCAG 2.1 AA check (contrast, keyboard, touch targets, accessible names) in both languages.

## Assumptions

- **Interim behaviour of gym membership and women-only hours tiles** (decided in this spec, as the brief asked): they open WhatsApp with a message naming the service until their sections (006, 007) are on the page, then jump to them. Chosen over hiding or disabling the tiles because it keeps all five services visible and useful from day one and matches feature 001's "no dead links" rule.
- Feature 002 (hero) is built in parallel on another branch (approved exception to "one feature at a time"). The strip must not depend on the hero being present; the final overlap is checked when this branch is updated from `main` after 002 merges.
- The prefilled messages reuse the shared service wording from feature 001 for personal training, nutrition plans, gym membership and women-only hours. Classes gets its own short message asking for this week's schedule (e.g. "Hi Point 1! Can you send me this week's class schedule?" and an Egyptian Arabic equivalent); the studio can reword it later in the translation files.
- Tile names follow the design: "Personal training", "Gym membership", "Classes", "Nutrition plans", "Women-only hours" / "تدريب شخصي", "اشتراك جيم", "كلاسات", "نظام أكل", "مواعيد السيدات". These are display labels, separate from the in-sentence service names the WhatsApp messages use.
- WhatsApp leads not reaching the admin leads list remains an open item in `docs/scope.md` and is not addressed here.
