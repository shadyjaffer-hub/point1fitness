# Feature Specification: Women-only hours

**Feature Branch**: `feature/007-women-only-hours`

**Spec Folder**: `specs/007-women-only-hours/`

**Created**: 2026-12-22

**Status**: Implemented

**Input**: User description: "Feature 007: women-only hours section on the landing page. Keep the original landing-v2 presentation (orange block, headline, intro, dark hours card), but make the call to action stand out. The button opens WhatsApp with a message asking to book a women-only session; a form may replace it later."

## Clarifications

### Session 2026-12-22

- Q: Which presentation should the section use? → A: The original landing-v2 layout, which is cleaner and simpler than the two redesigns tried (a week timetable, large poster-style hours). Its button was not highlighted enough, so it becomes a larger white button.
- Q: What happens when the visitor taps the button? → A: WhatsApp opens with a message already written. The site itself books nothing.
- Q: Will the button stay on WhatsApp? → A: For now, yes. The user may later want it to lead to a form; no form is built in this feature (Assumptions).
- Q: Do women need to arrange a session with the studio before coming to the women-only hours? → A: No, they can just show up. The button asks about the hours instead of booking (replaces the design's "Book a women-only session" wording).
- Q: Who can come to the women-only hours? → A: Any woman, with or without a membership. The intro doesn't mention it.
- Q: During the women-only hours, are the coaches and staff all women too? → A: Yes, and the section says so: the intro's "same coaching" becomes "women coaches and staff".

## User Scenarios & Testing *(mandatory)*

### User Story 1 - See when the studio is reserved for women (Priority: P1)

A woman scrolling the landing page reaches an orange block right after Memberships. The headline "The whole gym. Just for you." / "الجيم كله ليكي وبس." tells her the studio has times reserved for women, a short intro says how often and that the coaches and staff are women too, and a dark card lists the days and times of each weekly session.

**Why this priority**: The days and times are the reason the section exists. Without them she can't tell whether the hours suit her.

**Independent Test**: Open the home page in both languages on a phone and a desktop. The section follows Memberships and shows the real sessions. Change the sessions in the gym-info data and reload: the card and the intro follow.

**Acceptance Scenarios**:

1. **Given** the shipped data, **When** the section renders in English, **Then** the card shows "Every week", "Sat · Sun · Tue" with "5 PM – 8 PM", and "Mon · Wed · Thu" with "9 AM – 1 PM", in that order.
2. **Given** the shipped data, **When** it renders in Arabic, **Then** it is laid out right to left and shows "السبت · الحد · التلات" with "من 5 العصر لـ 8 بالليل", and "الاتنين · الأربع · الخميس" with "من 9 الصبح لـ 1 الضهر".
3. **Given** the shipped data, **Then** the intro says "Six sessions a week" / "6 مرات في الأسبوع", names mornings and evenings, and says the coaches and staff are women.
4. **Given** a session's days or times change, or a session is added or removed, **When** the page reloads, **Then** the card, the number of sessions and the times of day named in the intro all follow, in both languages, with no code change.

---

### User Story 2 - Ask about the hours on WhatsApp (Priority: P1)

She can simply come during these hours. If she has a question first, she taps the white "Ask about women-only hours" button, the brightest element in the section. WhatsApp opens in a chat with the studio, with the message already written.

**Why this priority**: It turns interest into a conversation, and the weak button in the original design was the one thing the user asked to fix.

**Independent Test**: Tap the button in each language and check that WhatsApp opens in a new tab to the studio's number with the women-only message in that language.

**Acceptance Scenarios**:

1. **Given** the English page, **When** she taps the button, **Then** WhatsApp opens in a new tab with "Hi Point 1! I'm interested in the women-only hours. Can you tell me more?".
2. **Given** the Arabic page, **When** she taps "اسألي عن مواعيد السيدات", **Then** the message is "أهلاً Point 1! عندي اهتمام بـمواعيد السيدات، ممكن تفاصيل أكتر؟".
3. **Given** a screen reader, **Then** the button's name includes its label and that it opens in a new tab.

---

### User Story 3 - Jump straight to the section (Priority: P2)

A visitor taps "Women-only" / "للسيدات" in the header or footer menu, or the "Women-only hours" tile in the services strip, and lands on this section.

**Why this priority**: Visitors looking for these hours shouldn't have to scroll past everything else, but they can still find the section by scrolling.

**Independent Test**: Use each link in both languages on phone and desktop; the page scrolls to the section with its heading visible.

**Acceptance Scenarios**:

1. **Given** the section is on the page, **When** the visitor uses the header menu, the footer menu or the services tile, **Then** the page scrolls to the section with its heading visible.
2. **Given** the section is not on the page (Edge Cases), **Then** the menus don't list it, and the services tile opens WhatsApp with the existing women-only message instead of leading nowhere (or is plain text while the studio's number is unavailable).

---

### Edge Cases

- **No women-only sessions in the data**: the section and its menu items are left out.
- **Gym info still loading**: the section keeps its place so the page doesn't jump. **Gym info failed to load**: the section and its menu items are left out; the rest of the page works.
- **One session a week**: the intro reads naturally in the singular in both languages, with correct Arabic plural forms for every count.
- **All sessions at one time of day**: the intro names only that one ("mornings").
- **Three or more entries, or many days in one entry**: the card grows and text wraps; nothing is cut off or overlaps from 320 px up.
- **The same weekday in two entries** (morning and evening): it counts as two sessions.
- **Times not on the hour**: shown with minutes, as in the hero.

## Design *(mandatory for any feature with screens)*

- **Screens**: `specs/007-women-only-hours/design/`
  - `women-only-en-desktop.png`, `women-only-ar-desktop.png`: a rounded orange block on the light ground. Small label, two-line display headline and intro at the reading start; the dark hours card at the reading end, holding "Every week", the sessions separated by a hairline, and a full-width white pill button with ink text and the WhatsApp icon.
  - `women-only-en-phone.png`, `women-only-ar-phone.png`: the same block stacked: label, headline, intro, then the card with the button.
- **Live canvas**: https://claude.ai/artifact/Xzp4FTviTsfkFU72kADHNq (page "Current design"; "Earlier options" were not chosen)
- **Design system**: landing-v2 (tokens in `/docs/architecture.md` → Styling)
- **Replaces** the women-only block in `/design/landing-v2/`: same layout, but the orange button on the dark card is now white and larger, because orange inside an orange block did not stand out.

## Requirements *(mandatory)*

### Functional Requirements

**Section**

- **FR-001**: The landing page MUST show the Women-only section directly after Memberships, with the section id `women-only` that the services strip already refers to.
- **FR-002**: It MUST show the label "Women-only hours" / "مواعيد السيدات", the headline "The whole gym. Just for you." / "الجيم كله ليكي وبس." as a section heading one level below the page's main heading, the intro and the hours card.
- **FR-003**: The card MUST show "Every week" / "كل أسبوع", then every session entry in data order: its days, then its start and end time, using the same time wording as the hero.
- **FR-004**: The intro MUST read "{Six} sessions a week when the whole studio is reserved for women: {mornings and evenings}. Same equipment, women coaches and staff, your own time." / "{6 مرات} في الأسبوع الاستوديو كله بيبقى للسيدات بس، {الصبح وبالليل}. نفس الأجهزة، كوتشز وفريق كله سيدات، ووقتك انتي.", with the parts in braces worked out from the data:
  - the count is the total number of weekdays across all entries. English writes one to ten as words and larger numbers as digits; Arabic uses Western digits, with the correct plural form;
  - the times of day come from start times: before 12:00 is morning, 12:00 to 16:59 is afternoon, 17:00 or later is evening. Each one present is named once, in that order.

**WhatsApp button**

- **FR-005**: The card MUST end with a full-width white button with ink text and the WhatsApp icon, labelled "Ask about women-only hours" / "اسألي عن مواعيد السيدات". It MUST be the only white-filled element in the section and at least 56 px tall.
- **FR-006**: The button MUST open WhatsApp to the studio's number in a new tab, through the site's shared WhatsApp link, with the site's existing women-only message in the page's language (User Story 2). Its accessible name MUST say it opens in a new tab.
- **FR-007**: Nothing in the section may say or suggest that a session must be booked or that a membership is needed. The button and the services strip's women-only tile use the same WhatsApp message.

**Navigation**

- **FR-008**: The header and footer menus MUST list "Women-only" / "للسيدات" after Memberships while the section is on the page or loading, and leave it out otherwise.
- **FR-009**: The services strip's "Women-only hours" tile MUST jump to the section, and MUST open WhatsApp as it does today when the section is not on the page. If the gym info failed to load there is no number to open, so the tile is plain text, not a link (003's existing rule). The "Gym membership" tile MUST follow the same rule for the Memberships section, so neither tile can lead to a missing section.

**Data**

- **FR-010**: The sessions MUST come from the women-only hours in the existing gym-info data; no second copy is made. Each entry MUST record which weekdays it covers, so that sessions can be counted, instead of holding the days only as free text. An entry has at least one weekday, no weekday twice, and an end time after its start time: a session starts and ends on the same day, so one running past midnight is not accepted.
- **FR-011**: The hero's women-only line MUST read exactly as it does today in both languages after the change in FR-010.
- **FR-012**: All interface text MUST come from the Arabic and English translation files; days and times come from the data. Nothing is written into components.

**Layout & accessibility**

- **FR-013**: Desktop places the text and the card side by side; phones stack them. Arabic is right to left and English left to right, with logical directions only, and no letter-spacing or uppercase on Arabic.
- **FR-014**: The section MUST meet WCAG 2.1 AA in both languages: contrast, heading order, visible keyboard focus on the button against the dark card, and touch targets of at least 44 px.

**Scope limits**

- **FR-015**: This feature MUST NOT build a booking form, session capacity or availability, admin screens, or any other landing-page section.

### Key Entities

- **Women-only session entry** (existing, part of gym info; changed): the weekdays it covers, start time, end time. Display order is list order. Later edited in the admin panel's hours & contact screen.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor gets from the top of the page to a WhatsApp chat with the women-only message written in at most three taps on a phone (open menu, "Women-only", button).
- **SC-002**: Changing the sessions once in the data updates the section and the hero in both languages, including the session count, with zero code changes.
- **SC-003**: The days and times in this section match those in the hero in 100% of cases.
- **SC-004**: The section matches the approved screens at desktop and phone widths in both languages, with no sideways scrolling from 320 px up, and passes a WCAG 2.1 AA check.
- **SC-005**: The page still becomes interactive within ~3 s on a mid-range Android phone over 4G.

## Assumptions

- The claim that all coaches and staff are women during these hours is fixed interface text, confirmed by the user on 2026-12-22. If staffing changes, the text must change with it.
- **A form may come later**: the likely route is the call-back form (010), opened with women-only hours already chosen, once the admin panel's leads screen exists. A full booking system with limited places would be its own feature.
- The sessions in the current mock data are the studio's real hours (confirmed in 002).
- Women can come without booking or a membership; the site doesn't say whether a single visit costs anything, and the team answers that on WhatsApp.
- The visit-us section (009) will show the same hours from the same data.
