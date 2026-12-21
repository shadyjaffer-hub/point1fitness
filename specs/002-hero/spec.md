# Feature Specification: Hero

**Feature Branch**: `feature/002-hero`

**Spec Folder**: `specs/002-hero/`

**Created**: 2026-12-21

**Status**: Draft

**Input**: User description: "Feature 002: landing page hero for Point 1 Fitness Studio. The first screen of the landing page, inside the existing page shell, in Arabic (default, RTL) and English (LTR): a small line above the headline, 'Fitness studio · [area]' (area is dummy for now); headline 'Train with a point.' / 'ابدأ من النقطة الصح.'; one supporting sentence (personal training, open gym, classes and nutrition plans in one place, with dedicated women-only hours; message us and a coach gets you started); main button: chat on WhatsApp (shared WhatsApp link, general prefilled message); second button 'See memberships', which scrolls to the memberships section (arrives in 006; decide what it does until then); an info line with opening hours and a women-only hours summary, read from the data layer. Real hours: Sat–Thu 1 PM–11 PM, Friday closed; women-only six sessions a week (Sat/Sun/Tue 5–8 PM, Mon/Wed/Thu 9 AM–1 PM); correct the dummy hours in the mock data to these. A large gym photo; a placeholder image until real photos arrive. Design: the hero in design/landing-v2/. Scope: docs/scope.md (Public site)."

**Earlier input (2026-12-21, first pass)**: the same feature briefed with the eyebrow 'Fitness studio · New Cairo', reuse of 001's WhatsApp link builder, section registry and gym-info data, and women-only hours not yet in the data. Its clarifications below still apply.

## Clarifications

### Session 2026-12-21

- Q: Until the Memberships section (006) exists, what does "See memberships" do? → A: It opens a WhatsApp chat with the "gym membership" prefilled message (shared link builder); once 006 adds its section, it scrolls to it instead.
- Q: What does the hero's women-only line show? → A: The actual days and times of every women-only session from the data (e.g. "Women-only: Sat, Sun, Tue · 5 PM – 8 PM · Mon, Wed, Thu · 9 AM – 1 PM"), not a session count.
- Q: Can the opening-hours data mark a day as closed, so the hero can say so (design: "Closed Fridays")? → A: Yes. An opening-hours entry can be marked closed, with no times; the hero shows it as e.g. "Friday closed". The mock data marks Friday closed (see FR-011b).
- Q: Until real gym photos exist, what fills the hero's photo panel? → A: A free-licence stock gym photo, so the page looks finished, replaced by a real studio photo later. Chosen 2026-12-21: Unsplash "Dark gym interior with exercise equipment and weight machines" (https://unsplash.com/photos/iW79tgCbiMs). Its machines show an equipment maker's marks (a "D" logo, "DEFINED STRENGTH"); that is equipment branding, not another gym's, and the user chose to use the photo as is.
- Q: Must the hero's content be changeable later from the admin dashboard? → A: Yes. The eyebrow, headline, intro and photo (with its alt text) are a hero-content record in the data layer, in Arabic and English, like the hours. They are not in the translation files. The admin screen that edits them is later admin work. Button labels and the hours wording ("Open", "closed", time words) stay in the translation files as interface text; the hours themselves are already data.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand the studio and message it in one tap (Priority: P1)

A visitor opens the site. The first thing they see, before scrolling, is what Point 1 is: a fitness studio in its area of Cairo, a short bold headline, one line on what it offers (personal training, open gym, classes, nutrition plans, women-only hours), and a large photo of the gym. The main button starts a WhatsApp chat with the studio, with a short message already typed in the visitor's language.

**Why this priority**: WhatsApp is the studio's main call to action and the hero is where most visitors decide whether to get in touch (`docs/scope.md`, Public site). The hero alone, with the 001 shell, is already a usable landing page.

**Independent Test**: Open the home page in Arabic and in English, on a phone and a desktop. Check the eyebrow, headline, intro line and photo are visible, and that the main button opens a WhatsApp chat with the studio number and a prefilled message in that language.

**Acceptance Scenarios**:

1. **Given** a visitor on the home page in Arabic, **When** the page loads, **Then** the hero is the first section under the header, laid out right-to-left, showing the eyebrow, headline, intro line, the two buttons, the hours lines and the gym photo.
2. **Given** the same page in English, **When** it loads, **Then** the same content shows in English, left-to-right.
3. **Given** the hero, **When** the visitor taps the main WhatsApp button, **Then** a WhatsApp chat opens with the studio's number and the general prefilled message in the page's language (the same message as the header button).
4. **Given** a phone screen, **When** the page loads, **Then** the headline, intro line and the main WhatsApp button are visible without scrolling; the photo follows below the text.
5. **Given** the eyebrow, headline, intro or photo is changed in the hero-content data, **When** the page reloads, **Then** the hero shows the new content in both languages with no code change.

---

### User Story 2 - See when the studio is open, including women-only hours (Priority: P2)

Under the buttons, the visitor sees a short line with the studio's opening hours and a second line about the women-only hours, so they know at a glance whether the studio fits their schedule, and women know there are dedicated times.

**Why this priority**: Hours are the most common question before a first visit, and women-only hours are a key differentiator the scope asks to show in the hero. It ranks below the call to action because the full hours also appear in Visit us (009) and Women-only hours (007).

**Independent Test**: Change the opening hours in the gym-info data and reload: the hero's hours line changes to match, in both languages. Do the same for the women-only hours.

**Acceptance Scenarios**:

1. **Given** the studio's opening hours in the gym-info data, **When** the hero renders, **Then** the hours line shows each entry's days and opening and closing times, in the page's language, with times formatted for that language; an entry marked closed shows its days with "closed" instead of times.
2. **Given** the opening hours are changed in the data, **When** the page reloads, **Then** the hero shows the new hours with no code change.
3. **Given** the women-only hours in the gym-info data, **When** the hero renders, **Then** a separate women-only line lists every session's days and start–end times, in data order, in the page's language, with times formatted the same way as the opening hours.
4. **Given** the women-only hours are changed in the data, **When** the page reloads, **Then** the women-only line follows.
5. **Given** the shipped mock data, **When** the hero renders in English, **Then** the hours line reads as Saturday to Thursday 1 PM – 11 PM and Friday closed, and the women-only line lists Sat, Sun, Tue 5 PM – 8 PM and Mon, Wed, Thu 9 AM – 1 PM (the Arabic page shows the same in Arabic).

---

### User Story 3 - Go on to the memberships (Priority: P3)

A visitor who wants prices before messaging can tap "See memberships" next to the main button.

**Why this priority**: A secondary path for visitors not ready to chat. The Memberships section (006) is not built yet, so its value in this feature is limited.

**Independent Test**: Tap "See memberships" with no Memberships section on the page: WhatsApp opens with the membership message. With a test-only Memberships section on the page: the page scrolls to it.

**Acceptance Scenarios**:

1. **Given** the Memberships section is not on the page yet, **When** the visitor taps "See memberships", **Then** a WhatsApp chat opens with the studio's number and the "gym membership" prefilled message in the page's language.
2. **Given** the Memberships section is on the page (after 006), **When** the visitor taps "See memberships", **Then** the page scrolls to it, with its heading visible below the header, and no WhatsApp chat opens.

---

### Edge Cases

- The gym-info data is still loading or failed to load: the hours lines and the WhatsApp buttons are left out rather than showing empty or broken text (the WhatsApp hook already returns nothing until the number is known). No layout jump large enough to move the buttons under the visitor's finger.
- The hero content is still loading: the band keeps its size (no collapse and jump). If it fails to load, the hero band is not shown and the rest of the page, the header and the floating WhatsApp button still work.
- There are no women-only hours in the data: the women-only line is not shown.
- Several women-only sessions make the line long (e.g. on a 320 px phone): it wraps onto more lines, breaking between sessions where possible; nothing is truncated or clipped.
- The opening hours have only one entry, or several: the line lists every entry in data order, separated the same way.
- An opening-hours entry closes after midnight or at 23:59: times are shown as given, formatted for the language, with no attempt to reinterpret the day.
- A long translated headline or intro line (e.g. a future copy change): text wraps; nothing is clipped or overlaps the photo at any width from 320 px up.
- The services strip (003) will later overlap the hero's bottom edge: the hero must leave room for it at its bottom without this feature building the strip.
- No real photo yet: a free-licence stock gym photo is used (FR-006); swapping in the real photo is a data change (later an admin upload), not a code change.
- The photo fails to load or is slow: the panel keeps its size and shows the dark panel colour, so the text and buttons don't move.

## Design *(mandatory for any feature with screens)*

- **Screens**: `specs/002-hero/design/` — `landing-ar-desktop.png`, `landing-en-desktop.png`, `landing-ar-phone-1.png`, `landing-en-phone-1.png` (copied from `/design/landing-v2/`). This feature uses only the dark hero band under the header: the small orange eyebrow ("Fitness studio · [area]"; the design's "New Cairo" / "التجمع الخامس، القاهرة" is the dummy area for now), the big headline ("Train with a point." / "ابدأ من النقطة الصح."), the intro line, the orange "Chat with us on WhatsApp" pill and the outlined "See memberships" pill, the two small hours lines, and the large gym photo panel (beside the text on desktop, below it on phones). The "I'm interested in" strip overlapping the hero's bottom is 003; the orange offer bar above the header is 005.
- **Live canvas**: https://claude.ai/artifact/77K6hC1JmYQwwCn2YtJ6iv
- **Design system**: landing-v2 (tokens in `/docs/architecture.md` → Styling). The hero is a dark (near-black) band with light text; orange is a fill only (the main button), orange text uses the AA-safe shade.
- **Design copy vs data**: the hours shown in the screens ("Sat – Thu · 1 PM – 11 PM · Closed Fridays", "Women-only hours: 6 sessions a week") match the studio's real hours, which this feature puts in the mock data (FR-011b). The hero still shows whatever the data holds, and its women-only line lists the days and times rather than the design's session count (see Clarifications).

## Requirements *(mandatory)*

### Functional Requirements

**Placement**

- **FR-001**: The hero MUST be the first section of the home page, directly under the header, in both languages and at every screen size.
- **FR-002**: The hero MUST NOT be added to the header and footer section menus (the design's menu has no "Home"/hero item; the logo already returns to the top). It joins the page through `HomePage` only.

**Content**

- **FR-003**: The hero MUST show, in this order: an eyebrow line naming the studio type and location, a large headline, a one-paragraph intro line, the WhatsApp button and the "See memberships" button, the opening-hours line, the women-only hours line, and a gym photo.
- **FR-004**: The hero's content (eyebrow, headline, intro, photo and its alt text) MUST come from a hero-content record in the data layer, entered in Arabic and English, so the admin dashboard can change it later with no code change (FR-004a). Interface text (button labels, the hours-line labels and time words) MUST come from the Arabic and English translation files. Nothing is written into the hero components. Arabic copy MUST be Egyptian Arabic in the gym's friendly, colloquial voice, starting from the copy in the design screens.
- **FR-004a**: The hero-content record MUST hold: eyebrow, headline and intro (each Arabic + English text), and the photo (image address(es) at one or more widths, its pixel size, and alt text in Arabic and English). It is validated by a shared schema like the gym info, read through the same data layer, and lives in mock data until the database exists. Editing it is part of the admin panel's website content (`docs/scope.md`), not this feature.
- **FR-005**: The headline MUST be the page's main heading (one per page), so screen readers and search engines read it as the page title.
- **FR-006**: Until real photos exist, the gym photo MUST be a stock gym photo whose licence allows commercial use without attribution (e.g. the Unsplash or Pexels licence). Its source and licence MUST be recorded in the repository next to the image. It MUST NOT show another gym's name, logo or branding, or a recognisable person's face used as if they were a member or coach. The photo is shipped with the site (not hotlinked), sized for the web, referenced from the hero-content record (FR-004a) so swapping in the real photo is a data change, and has a meaningful alt text in both languages (in that record) that does not claim it shows the studio. It MUST NOT delay the text and buttons from appearing.

**Calls to action**

- **FR-007**: The main button MUST open a WhatsApp chat using the shared WhatsApp link from 001, with the general prefilled message in the page's language. The hero MUST NOT build WhatsApp links itself.
- **FR-008**: The main button MUST be visually primary (orange fill) and the "See memberships" button secondary (outline), matching the design.
- **FR-009**: While the studio's WhatsApp number is unavailable (loading or failed), the main button MUST NOT render as a dead link.
- **FR-010**: While the Memberships section (006) is not on the page, "See memberships" MUST open a WhatsApp chat using the shared WhatsApp link from 001 with the "gym membership" service message in the page's language (and, like FR-009, not render as a dead link while the number is unavailable). Once the Memberships section is registered on the page, the button MUST instead scroll to it like the header menu does, leaving its heading visible below the header. The switch MUST follow from the section being present, with no change to the hero when 006 lands. Its label stays "See memberships" in both cases.

**Hours**

- **FR-011**: The opening-hours line MUST be built from the opening hours in the studio's gym-info data (days, opening and closing time per entry), never hardcoded, and MUST follow data changes with no code change.
- **FR-011a**: The opening-hours data MUST allow an entry to be marked closed (days only, no opening or closing time); an entry is either open with both times or closed with neither. The hero MUST show a closed entry as its days followed by "closed" in the page's language (e.g. "Friday closed" / "الجمعة إجازة"), in data order with the other entries. This is the same data Visit us (009) will use.
- **FR-011b**: This feature MUST replace the dummy hours in the mock gym-info data with the studio's real hours: opening hours Saturday to Thursday 13:00–23:00 and Friday closed; women-only sessions Saturday, Sunday and Tuesday 17:00–20:00 and Monday, Wednesday and Thursday 09:00–13:00 (six sessions a week). Day names are given in Arabic and English in the data.
- **FR-012**: Days MUST use the data's own Arabic/English day text; times MUST be formatted for the page's language (e.g. "6 AM – 11 PM" in English, "6 الصبح – 11 بالليل" style in Arabic) from the data's 24-hour values.
- **FR-013**: Women-only hours MUST be added to the studio's gym-info data as their own list of sessions (days, start time, end time per entry, same shape as opening hours), holding the real sessions listed in FR-011b. This is the single source for the hero line now and for Women-only hours (007) and Visit us (009) later, and is edited later from the admin panel's "hours & contact" screen (`docs/scope.md`, Admin flow).
- **FR-014**: The women-only line MUST show a short label ("Women-only" / Arabic equivalent) followed by each women-only session's days and start–end time from the data, in data order, using the same day text and time formatting rules as the opening-hours line (FR-012). It MUST NOT show a session count.
- **FR-015**: If there are no women-only hours in the data, the women-only line MUST be hidden; if the gym-info data is not available, both hours lines MUST be hidden.

**Layout & language**

- **FR-016**: Arabic MUST lay out right-to-left and English left-to-right; on wide screens the text sits on the reading-start side and the photo on the reading-end side; on phones the photo goes below the text. Spacing uses logical (start/end) directions only.
- **FR-017**: Arabic text MUST NOT use letter-spacing or uppercase; the English eyebrow and headline may use the design's uppercase styling.
- **FR-018**: The bottom of the hero MUST leave space for the services strip (003) to overlap it later, without rendering the strip.

**Scope limits**

- **FR-019**: This feature MUST NOT build the services strip (003), the offer bar (005), the Memberships section (006) or any admin panel screen.

**Quality**

- **FR-020**: Both buttons MUST have at least a 44×44 px touch target, be keyboard-operable with a visible focus state, and meet WCAG 2.1 AA contrast on the dark hero background in both languages.

### Key Entities

- **Opening hours** (existing, part of gym info, extended here): per entry, days (Arabic and English text), and either opening and closing times or a closed mark.
- **Women-only hours** (new, part of gym info): per session, days (Arabic and English text), start time, end time. Real values in the mock data (FR-011b); later admin-editable with the rest of hours & contact.
- **Hero content** (new, data layer; later admin-editable): eyebrow, headline, intro (Arabic and English), photo (image at one or more widths, size, alt text in Arabic and English).
- **Hero interface text** (translation files): button labels, hours-line labels, time words.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On a 360 px wide phone and on desktop, a first-time visitor sees what the studio is, where it is, and the WhatsApp button without scrolling, in both languages.
- **SC-002**: The hero's WhatsApp button opens a chat with the studio and a prefilled message in the page's language in one tap, 100% of the time once the number is loaded.
- **SC-003**: Changing opening or women-only hours in the gym-info data changes the hero lines in both languages, with zero code changes.
- **SC-004**: Every piece of hero content (eyebrow, headline, intro, photo, alt text) and both hours lines change when the data changes, with zero code changes; no hero text is written in components.
- **SC-005**: The hero matches the landing-v2 design at desktop and phone widths in both languages (excluding the strip and offer bar, which belong to other features).
- **SC-006**: The hero passes a WCAG 2.1 AA check (contrast, keyboard, touch targets, heading structure) in both languages.
- **SC-007**: The page, with the hero, stays interactive within ~3 s on a mid-range Android phone over 4G; the photo never blocks the text and buttons.

## Assumptions

- The hero's WhatsApp button uses the same general prefilled message as the header and floating buttons (no hero-specific message).
- The hero-content mock data starts from the design screens: EN eyebrow "Fitness studio · New Cairo" (area is a dummy), headline "Train with a point.", intro "Personal training, open gym, classes and nutrition plans under one roof — with dedicated women-only hours. Send us a message and a coach will get you started."; AR eyebrow "فيتنس ستوديو · التجمع الخامس، القاهرة", headline "ابدأ من النقطة الصح.", intro "تدريب شخصي، جيم، كلاسات وأنظمة أكل في مكان واحد، ومواعيد مخصوصة للسيدات. ابعتلنا رسالة وكوتش هيبدأ معاك من أول يوم." The studio can reword them in the data now, and from the admin dashboard later.
- The hours given in the brief are the studio's real hours; they replace the earlier dummy mock values (Sat–Thu 06:00–23:00, Fri 14:00–22:00). Until the admin panel and database exist, the mock data is where they live.
- Days with no entry in the opening hours are not mentioned; to say a day is closed, the data holds a closed entry for it (FR-011a).
- The eyebrow's area is a dummy value ("New Cairo" from the design) inside the eyebrow text of the hero-content record, so the real area is a data change in each language; the full address belongs to Visit us (009).
- "Women-only hours summary" in the brief is met by the days-and-times line decided in Clarifications (it covers all six weekly sessions in two entries).
- "A placeholder image until real photos arrive" is met by the free-licence stock photo decided in Clarifications.
- The stock photo departs from the design's neutral placeholder panel by the user's choice (Clarifications); its framing follows the design's panel (rounded, dark, same proportions).
