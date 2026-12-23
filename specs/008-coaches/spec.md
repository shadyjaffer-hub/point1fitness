# Feature Specification: Coaches

**Feature Branch**: `feature/008-coaches`

**Spec Folder**: `specs/008-coaches/`

**Created**: 2026-12-23

**Status**: Implemented

**Input**: User description: "008 Coaches: "Meet the team" section with each coach's photo, name and role, in English and Arabic, as designed in design/landing-v2"

## Clarifications

### Session 2026-12-23

- Q: Are the four coaches in the design the studio's real team? → A: No. They ship as sample content for now; the real team replaces them later as a data change.
- Q: What do visitors see when a coach has no photo yet? → A: A plain warm-grey frame with no text, like the empty frames in Transformations (004).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - See who will coach me (Priority: P1)

A visitor scrolling past the women-only hours reaches the headline "Meet the team." / "اتعرف على الفريق." and sees each of the studio's coaches: a photo, a name, and what they do there. They know who they would be training with before they send a message or walk in.

**Why this priority**: It is the whole purpose of the section. Without the coaches there is nothing to show.

**Independent Test**: Open the home page in both languages on a phone and a desktop. The section follows Women-only hours and shows every coach in the data, in order, with their name and role in the page's language. Change a coach in the data and reload: the section follows.

**Acceptance Scenarios**:

1. **Given** the shipped data, **When** the section renders in English, **Then** it shows Youssef Adel (Head coach · personal training), Menna Hassan (Nutrition coach), Omar Said (Classes coach) and Nada Tarek (Women-only hours coach), in that order, left to right.
2. **Given** the shipped data, **When** it renders in Arabic, **Then** it shows يوسف عادل (هيد كوتش · تدريب شخصي), منة حسن (كوتش تغذية), عمر سعيد (كوتش كلاسات) and ندى طارق (كوتش مواعيد السيدات), in that order, right to left.
3. **Given** a wide screen, **Then** the four coaches sit in one row; **given** a phone, **Then** they sit two per row.
4. **Given** a coach has a photo, **Then** it fills their frame without distortion; **given** a coach has none, **Then** a plain frame of the same size and shape takes its place.
5. **Given** a coach is added, edited, reordered or removed in the data, **When** the page reloads, **Then** the section follows in both languages with no code change.

---

### User Story 2 - Jump to the coaches from the menu (Priority: P2)

A visitor who wants to know who works at the studio taps "Coaches" / "الكوتشز" in the header or footer menu and lands on the section.

**Why this priority**: A shortcut. The section can still be found by scrolling.

**Independent Test**: Use the header and footer menu links in both languages on a phone and a desktop; the page scrolls to the section with its heading visible below the header.

**Acceptance Scenarios**:

1. **Given** the section is on the page, **When** the visitor uses either menu link, **Then** the page scrolls to the section with its heading visible below the header.
2. **Given** the menus, **Then** "Coaches" comes right after "Women-only", following page order.
3. **Given** the section is not on the page (Edge Cases), **Then** neither menu lists it.

---

### Edge Cases

- **Coaches still loading**: the section keeps its place so the page doesn't jump. **Failed to load, or no coaches in the data**: the section and its menu items are left out; the rest of the page works.
- **More than four coaches**: all are shown, wrapping onto further rows. **Fewer than four, or an unfilled last row**: the coaches keep their normal width from the reading start; nothing stretches.
- **Long name or role**: the text wraps under the photo; nothing is cut off or overlaps from 320 px up, and photos in the same row stay aligned at the top.
- **Photo slow or fails to load**: its frame keeps its size and shows the plain placeholder colour; no broken-image icon appears.
- **Photos of different shapes**: all are cropped to the same portrait frame, favouring the upper part of the photo so faces aren't cut off.

## Design *(mandatory for any feature with screens)*

- **Screens**: `specs/008-coaches/design/`, cropped from `/design/landing-v2/`
  - `coaches-en-desktop.png`, `coaches-ar-desktop.png`: on the light ground, a small orange label and the display headline at the reading start, then one row of four portrait photo frames with rounded corners. The name (bold) and role (muted) sit under each frame, aligned to the reading start.
  - `coaches-en-phone.png`, `coaches-ar-phone.png`: the same, two coaches per row. The Arabic screen is stitched from two captures, so the grey line and the repeated strip across the first row are not part of the design.
- **Live canvas**: https://claude.ai/artifact/77K6hC1JmYQwwCn2YtJ6iv
- **Design system**: landing-v2 (tokens in `/docs/architecture.md` → Styling)
- **One difference from the screens**: the words "Coach photo" / "صورة الكوتش" inside the frames mark where photos go. They are not shown to visitors (FR-006).

## Requirements *(mandatory)*

### Functional Requirements

**Section**

- **FR-001**: The landing page MUST show the Coaches section directly after Women-only hours, in both languages and at every screen size.
- **FR-002**: It MUST show the label "Coaches" / "الكوتشز", then the headline "Meet the team." / "اتعرف على الفريق." as a section heading one level below the page's main heading, then the coaches.
- **FR-003**: It MUST show every coach in the data, in data order, with no limit on the number. Each shows a photo frame, then the name, then the role, in the page's language.
- **FR-004**: Coaches are display-only: no links, buttons, biographies or pop-ups.

**Photos**

- **FR-005**: Every frame MUST have the same portrait shape, with or without a photo, so adding a photo later changes no layout.
- **FR-006**: A coach without a photo MUST get a plain warm-grey frame (the design's placeholder colour, as in 004) with no text or initials in it. No stock photo, illustration or generated image of a person may stand in for a coach.
- **FR-007**: Each photo MUST have alternative text in both languages identifying the coach. An empty frame MUST be ignored by screen readers.
- **FR-008**: Photos MUST NOT delay the content above them, and their space MUST be reserved before they load.

**Navigation**

- **FR-009**: The header and footer menus MUST list "Coaches" / "الكوتشز" after "Women-only" while the section is on the page or loading, and leave it out otherwise. The header MUST still fit without wrapping or overlapping at every width in both languages with this item added.

**Content**

- **FR-010**: The coaches MUST come from one coaches record in the site's content data, checked for validity like the other content, so that the admin panel can edit it later with no change to the section. Name and role are required in both languages; the photo is optional.
- **FR-011**: The label, headline and menu text MUST come from the Arabic and English translation files. Nothing is written into components.

**Layout & accessibility**

- **FR-012**: Coaches MUST sit four per row on wide screens and two per row on tablets and phones, down to 320 px.
- **FR-013**: Arabic is right to left and English left to right, with logical directions only, and no letter-spacing or uppercase on Arabic.
- **FR-014**: The section MUST meet WCAG 2.1 AA in both languages: contrast, heading order and alternative text. Screen readers MUST announce the coaches as a list, each name with its role.

**Scope limits**

- **FR-015**: This feature MUST NOT build admin screens, photo upload, coach profile pages, or any other landing-page section.

### Key Entities

- **Coach** (new; later admin-editable): a stable identifier; name in Arabic and English; role in Arabic and English (free text with no line breaks; it may wrap on screen); an optional photo with alternative text in Arabic and English. Display order is list order. It is public marketing content and is not linked to a coach's login account.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor reaches the coaches from the top of the page in at most two taps on a phone (open menu, "Coaches"), with the heading visible.
- **SC-002**: Adding, editing, reordering or removing a coach once in the data updates the section in both languages with zero code changes.
- **SC-003**: 100% of the coaches in the data appear with a name and role in the page's language; no visitor sees placeholder wording or a broken image.
- **SC-004**: The section matches the design screens at desktop and phone widths in both languages (apart from the difference noted under Design), with no sideways scrolling from 320 px up, and passes a WCAG 2.1 AA check.
- **SC-005**: The page still becomes interactive within ~3 s on a mid-range Android phone over 4G, and nothing above or below the section jumps as photos load.

## Assumptions

- The four coaches in the design are sample content (Clarifications), shown unmarked, as the sample members were in 004. The studio's real names, roles and photos MUST replace them before the site is promoted; that is a data change, outside this feature.
- No coach photos are available yet, so the section ships with plain frames. Each coach agrees to their photo being published before it is added; that agreement is kept outside the site.
- The label and headline are fixed interface text, as in 004; only the coaches themselves are content.
- The design has no tablet screen. Two per row is used there so that names and roles keep enough room.
- Depends on the page shell's menus (001) and the Women-only section (007), both merged.
