# Feature Specification: Landing Page Shell

**Feature Branch**: `feature/001-page-shell`

**Spec Folder**: `specs/001-page-shell/`

**Created**: 2026-12-21

**Status**: Draft

**Input**: User description: "Feature 001: landing page shell for Point 1 Fitness Studio. The frame every landing page section will sit in, in Arabic (default, RTL) and English (LTR): header with the logo, section menu and a WhatsApp button; language switch; footer with the logo, links, member log-in and social links; a floating WhatsApp button that stays visible while scrolling on every public page; and one shared way to build WhatsApp links with a prefilled message naming the service, in the page's language. The page body stays empty for now; each section is its own later feature. WhatsApp number is dummy for now. Design: design/landing-v2/ (header, footer and floating button). Scope: docs/scope.md (Public site). No admin panel work."

## Clarifications

### Session 2026-12-21

- Q: Where should the language switch sit? → A: In the header, next to the WhatsApp button, on every screen size.
- Q: On phones, should the header menu wrap or fold into a menu button? → A: Fold behind a menu button; logo, WhatsApp button and language switch stay visible.
- Q: Before sections exist, should menus show all items or only those whose section exists? → A: Only items whose section exists; menus are empty until later features add sections; tests use test-only sections.
- Q: If the studio has no profile on a social network, what does the footer do? → A: Hide that link; only networks with a profile appear.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Reach the studio on WhatsApp from anywhere (Priority: P1)

A visitor lands on the public site, on a phone or a desktop. Wherever they are on the page, they can start a WhatsApp chat with the studio in one tap: from the header button, or from a floating button that stays on screen while they scroll. The chat opens with a short message already typed, in the language the visitor is reading the site in.

**Why this priority**: WhatsApp is the studio's main call to action (`docs/scope.md`, Public site). Even with an empty page body, a shell with working WhatsApp buttons is a usable contact page.

**Independent Test**: Open the home page in each language, tap the header WhatsApp button and the floating button at the top and after scrolling, and check that each opens a WhatsApp chat with the studio number and a prefilled message in that language.

**Acceptance Scenarios**:

1. **Given** a visitor on any public page, **When** they scroll anywhere on it, **Then** the floating WhatsApp button stays visible in the same corner of the screen.
2. **Given** a visitor reading in Arabic, **When** they tap the header or floating WhatsApp button, **Then** WhatsApp opens a chat with the studio number and an Arabic prefilled message.
3. **Given** a visitor reading in English, **When** they tap either button, **Then** the prefilled message is in English.
4. **Given** a later section needs a WhatsApp link for a specific service (e.g. personal training), **When** it asks the shared WhatsApp link builder for that service, **Then** it gets a link whose prefilled message names that service in the page's language.

---

### User Story 2 - Read the site in Arabic or English (Priority: P1)

The site opens in Arabic, laid out right-to-left. A visitor can switch to English (left-to-right) from the header and back again, and the header, footer, floating button and prefilled messages all follow the chosen language.

**Why this priority**: The studio's audience is Arabic-first; every public page must exist in both languages (`docs/scope.md`). The frame sets the direction every later section inherits.

**Independent Test**: Open the site fresh, confirm Arabic RTL; switch to English, confirm all shell text and layout direction change; switch back.

**Acceptance Scenarios**:

1. **Given** a first-time visitor with no language chosen, **When** they open the site, **Then** it shows in Arabic with right-to-left layout.
2. **Given** the site in Arabic, **When** the visitor uses the language switch, **Then** all shell text changes to English and the layout mirrors to left-to-right without reloading to a different page section.
3. **Given** a visitor who chose English, **When** they come back to the site later on the same device, **Then** it opens in English.
4. **Given** either language, **When** the page shows directional elements (e.g. arrows), **Then** they point the right way for the reading direction.

---

### User Story 3 - Find my way around the page (Priority: P2)

The header shows the logo and a menu of the page's sections. Tapping a menu item scrolls to that section. The footer repeats the logo, the section links, a member log-in link and the studio's social links.

**Why this priority**: Navigation matters once sections exist; until then the menu has nowhere to go, so it ranks below contact and language.

**Independent Test**: With test-only sections on the page, tap each header and footer menu item and check the page moves to the matching anchor; tap the logo and return to the top; tap member log-in and land on the log-in page; tap each social link and open that profile in a new tab.

**Acceptance Scenarios**:

1. **Given** the header menu, **When** the visitor taps a section item, **Then** the page scrolls to that section, with its heading not hidden behind the header.
2. **Given** a section that does not exist yet, **When** the page renders, **Then** its menu item is not shown (no dead links).
3. **Given** the footer, **When** the visitor taps "Member log in", **Then** they reach the member log-in page.
4. **Given** the footer, **When** the visitor taps a social link, **Then** the studio's profile on that network opens in a new tab.
5. **Given** the logo in the header, **When** tapped, **Then** the visitor returns to the top of the home page.

---

### Edge Cases

- The phone menu is open and the visitor taps a section, taps outside it or presses Escape: the menu closes (after a section tap, the page scrolls to that section).
- The floating WhatsApp button must not hide the footer's last links or the copyright line at the bottom of the page.
- WhatsApp is not installed (desktop or phone): the link must still work by opening WhatsApp's web page for the same chat.
- A visitor arrives with an unsupported or broken language choice saved: fall back to Arabic.
- The WhatsApp number is a placeholder: it must sit in one place so the real number is a one-line change, and it must never appear hardcoded in components.
- Prefilled message text contains Arabic and symbols: it must reach WhatsApp intact.

## Design *(mandatory for any feature with screens)*

- **Screens**: `specs/001-page-shell/design/` — `landing-ar-desktop.png`, `landing-en-desktop.png`, `landing-ar-phone-1.png`, `landing-en-phone-1.png` (copied from `/design/landing-v2/`). This feature uses only the header (top dark band: logo, section menu, orange "WhatsApp us" pill), the footer (dark band: logo, links, member log in, Instagram / Facebook / TikTok, copyright) and the floating orange WhatsApp pill at the bottom corner. Everything between them belongs to later features. The offer bar above the header belongs to 005 Offers.
- **Live canvas**: https://claude.ai/artifact/77K6hC1JmYQwwCn2YtJ6iv
- **Design system**: landing-v2 (tokens in `/docs/architecture.md` → Styling)

## Requirements *(mandatory)*

### Functional Requirements

**Language & direction**

- **FR-001**: The public site MUST be available in Arabic and English, with Arabic as the default for visitors who have not chosen a language.
- **FR-002**: Arabic MUST display right-to-left and English left-to-right, with the whole frame (header, footer, floating button) mirroring accordingly.
- **FR-003**: The header MUST contain a language switch, placed next to the header WhatsApp button at every screen size, that changes the language immediately and keeps the visitor's choice for later visits on the same device.
- **FR-004**: All shell text (menu items, button labels, footer links, prefilled messages) MUST come from the translation files, never be written into the page components.
- **FR-005**: Arabic text MUST NOT use letter-spacing or uppercase styling; directional icons MUST mirror in RTL.

**Header**

- **FR-006**: Every public page MUST show a header with the studio logo (linking to the top of the home page), a menu of the page's sections and a WhatsApp button.
- **FR-007**: The section menu MUST list, in page order, the sections defined in `docs/scope.md` that have menu entries in the design (Services, Results, Offers, Memberships, Women-only, Coaches, Visit us), and MUST only show an item when its section is present on the page. The Offers item appears only while an offer is running (its rules belong to 005 Offers).
- **FR-007a**: On phone widths the section menu MUST fold behind a menu button that opens and closes it; the logo, WhatsApp button and language switch MUST stay visible in the header. The menu button MUST be keyboard-operable and announce whether the menu is open. When there are no sections on the page, no menu button is shown.
- **FR-008**: Tapping a menu item MUST scroll to its section, leaving the section heading visible below the header.

**Footer**

- **FR-009**: Every public page MUST show a footer with the logo, the section links, a "Member log in" link to the member log-in page, links to the studio's Instagram, Facebook and TikTok, and a copyright line. (Since 2026-12-23 also the coaching app's store badges: `specs/012-online-coaching/spec.md` FR-023–FR-026.)
- **FR-010**: Social links MUST open in a new tab. A social network with no profile set MUST NOT be shown; if none are set, the social links group is hidden.

**Floating WhatsApp button**

- **FR-011**: Every public page MUST show a floating WhatsApp button that stays visible in the bottom corner on the reading-end side while the visitor scrolls (bottom-left in Arabic, bottom-right in English).
- **FR-012**: The floating button MUST NOT permanently cover any link or text the visitor needs to tap or read, including at the very bottom of the page.

**Shared WhatsApp links**

- **FR-013**: There MUST be one shared way to build a WhatsApp chat link, used by the header button, the floating button and every later section.
- **FR-014**: A WhatsApp link MUST open a chat with the studio's WhatsApp number and a prefilled message in the page's current language.
- **FR-015**: The link builder MUST accept an optional service (personal training, gym membership, classes, nutrition plans, women-only hours, 3-month membership, 1-year membership, offers, challenges) and name that service in the prefilled message; without one it uses a general greeting.
- **FR-016**: The studio's WhatsApp number MUST be stored in one place with the rest of the studio's info. For now it is a clearly fake placeholder number.

**Scope limits**

- **FR-017**: The page body between header and footer MUST stay empty in this feature; no section content and no placeholder anchors ship. Each later section feature makes its own menu item appear by adding its section. Navigation is tested with test-only sections that never ship.
- **FR-018**: This feature MUST NOT add any admin panel screen or behaviour.

**Quality**

- **FR-019**: All tappable elements in the frame MUST have at least a 44×44 px touch target and meet WCAG 2.1 AA contrast and keyboard access, with accessible names for icon-only controls.

### Key Entities

- **Studio contact info** (part of the studio's gym-info record, with phone and opening hours): the studio's WhatsApp number and social profile links (Instagram, Facebook, TikTok). Dummy values for now; later edited from the admin panel (hours & contact).
- **Service**: one of the fixed services a WhatsApp message can name; each has a name in Arabic and English.
- **Page section**: an entry in the menu, with its label in both languages and the anchor it scrolls to.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: From any scroll position on any public page, a visitor can open a WhatsApp chat with the studio in one tap.
- **SC-002**: 100% of WhatsApp links on the site open with a prefilled message in the page's current language, naming the service when one is given.
- **SC-003**: A first-time visitor sees the site in Arabic, right-to-left, with no extra step; switching language takes one tap and is remembered on the next visit.
- **SC-004**: Header, footer and floating button match the landing-v2 design at desktop and phone widths in both languages.
- **SC-005**: No shell text is found outside the translation files, and the WhatsApp number appears in exactly one place.
- **SC-006**: The frame passes a WCAG 2.1 AA check (contrast, keyboard, touch targets) in both languages.
- **SC-007**: The page is interactive within ~3 s on a mid-range Android phone over 4G.

## Assumptions

- **Default language is Arabic** (decided by the user for this feature; recorded in `docs/scope.md`).
- The language choice is remembered on the device only (no account needed).
- Prefilled message wording is a short friendly line in Egyptian Arabic and plain English (e.g. "Hi Point 1, I'm interested in personal training"); the studio can reword it later in the translation files.
- The phone menu button departs from `landing-ar-phone-1.png`, which shows the menu wrapping; the button and open menu follow the landing-v2 style.
- The member log-in page already exists as a placeholder route from the scaffold; this feature only links to it.
- Social profile URLs are dummy values until the studio provides real ones.
- WhatsApp leads not reaching the admin leads list remains an open item in `docs/scope.md` and is not addressed here.
