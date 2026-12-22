# Feature Specification: Transformations

**Feature Branch**: `feature/004-transformations`

**Spec Folder**: `specs/004-transformations/`

**Created**: 2026-12-22

**Status**: Clarified

**Input**: User description: "Feature 004: landing page transformations section for Point 1 Fitness Studio. Use feature number 004 and short name "transformations" (folder specs/004-transformations/). Before/after case studies placed right after the services strip, in Arabic (default, RTL) and English (LTR): a section heading (design: 'Transformations' eyebrow, 'Members who showed up.' headline) and cards, each with a before photo and an after photo, the member's first name and initial, and a short result (e.g. '−8 kg · 12 weeks'). Content is dummy until real photos arrive with members' written consent, so it must be data (schema + mock JSON + query hook, like the hero's content) that the admin panel will edit later (docs/scope.md, Admin/Coach Flow: transformations). The section joins the menus as 'Results'. Design: the transformations section in design/landing-v2/ (three cards on desktop; check the phone screens for the stacked layout). Scope: docs/scope.md (Public site). No admin panel work."

## Clarifications

### Session 2026-12-22

- Q: Until real member photos (with written consent) arrive, what fills the before/after photo frames? → A: Plain warm-grey frames with the "Before" / "After" labels, exactly as in the design. No pictures of people (no stock photos, no illustrations). The data lets each photo be absent; adding a real photo later is a data change.
- Q: The three cards are made-up members with made-up results; how does the site treat them until real, consented entries exist? → A: Show them as designed, with no "example" tag or other marking, and no sample flag in the data. Swapping them for real entries is a data change.
- Q: How many cards does the landing page show when the data holds many transformations? → A: All of them, in data order: rows of three on desktop, one column on phones. There is no cap; the coach controls the length by adding or removing entries.
- Q: Are the section's eyebrow and headline admin-editable data like the hero's, or fixed interface copy? → A: Fixed in the Arabic and English translation files; only the transformation entries are data.
- Q: At in-between widths (tablet / narrow laptop), how do the cards lay out? → A: Two per row: one column on phones, two per row at tablet widths, three per row on wide screens.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - See real results from members like me (Priority: P1)

A visitor who has just seen what the studio offers scrolls on and finds a "Transformations" section: a bold headline ("Members who showed up.") and a row of cards. Each card puts a member's before photo next to their after photo, with the member's first name and initial and a one-line result such as "−8 kg · 12 weeks". The visitor sees that people like them got results here, which makes messaging the studio feel worth it.

**Why this priority**: Social proof is the reason the section exists and sits high on the page, right after the services strip (`docs/scope.md`, section order decided for conversion). Without the cards the section has no value.

**Independent Test**: Open the home page in Arabic and in English, on a phone and on a desktop. Check the section appears right after the services strip with its eyebrow and headline, and that every transformation in the data shows as a card with a before photo, an after photo, the member's name and the result, in the page's language.

**Acceptance Scenarios**:

1. **Given** a visitor on the home page in Arabic, **When** they scroll past the services strip, **Then** the next section is Transformations, laid out right-to-left, with the eyebrow "النتائج", the headline and one card per transformation in the data.
2. **Given** the same page in English, **When** it loads, **Then** the same section shows in English, left-to-right.
3. **Given** a card, **When** it renders, **Then** it shows a before photo labelled "Before" and an after photo labelled "After" side by side (before on the reading-start side), the member's first name and initial, and the result line, all in the page's language.
4. **Given** a desktop screen, **When** the section renders with three transformations, **Then** the three cards sit in one row; **Given** a phone screen, **Then** the cards stack one under another, each card still showing its before and after photos side by side.
5. **Given** a transformation is added, changed or removed in the transformations data, **When** the page reloads, **Then** the section follows, in both languages, with no code change.

---

### User Story 2 - Jump to the results from the menu (Priority: P2)

A visitor who wants to see proof first taps "Results" in the header (or footer) menu and the page scrolls to the Transformations section.

**Why this priority**: Navigation convenience; the section is already reachable by scrolling.

**Independent Test**: Tap "Results" in the header and footer menus, in both languages, on a phone and a desktop, and check the page scrolls to the section with its heading visible below the header.

**Acceptance Scenarios**:

1. **Given** the header menu, **When** the visitor taps "Results" / "النتائج", **Then** the page scrolls to the Transformations section, leaving its heading visible below the header (as for "Services").
2. **Given** the menus, **When** they render, **Then** "Results" appears right after "Services", following page order.

---

### Edge Cases

- The transformations data is still loading: the section keeps a stable height (no large jump that moves content under the visitor's finger). If it fails to load, the section is not shown and the rest of the page, the menus and the WhatsApp buttons still work.
- The data holds no transformations: the section is not shown at all (no empty heading), and its menu item does not lead to a missing anchor.
- The data holds more than three transformations: all show (no cap); on desktop the cards wrap onto further rows of three, on tablets rows of two; on phones they keep stacking. Fewer than three: the cards sit at their normal width from the reading-start side; nothing stretches oddly.
- A long result line or name in either language (e.g. "−10% body fat · 10 weeks", or a future longer Arabic phrasing): the text wraps within the card; nothing is truncated or overlaps the photos at any width from 320 px up.
- A photo fails to load or is slow: its frame keeps its size and shows the placeholder colour, with the "Before"/"After" label still readable; the card does not collapse.
- Photos of different shapes: both photos of a card are shown in the same frame shape, cropped to fill rather than distorted.
- Dummy content: until real photos with written consent exist, the frames are empty warm-grey panels (FR-008); no image of any person is shown.
- One photo of a pair present and the other absent: the present one shows, the other stays a plain frame; the card keeps its layout.

## Design *(mandatory for any feature with screens)*

- **Screens**: `specs/004-transformations/design/` — `landing-ar-desktop.png`, `landing-en-desktop.png`, `landing-ar-phone-1.png`, `landing-en-phone-1.png` (copied from `/design/landing-v2/`). This feature uses only the light section under the services strip: the small orange eyebrow ("Transformations" / "النتائج"), the big display headline ("Members who showed up." / "ناس التزمت وفرقت."), and the cards: white rounded card, two warm-grey photo frames side by side with a small "Before" / "After" ("قبل" / "بعد") label at the bottom corner, then a row with the name (e.g. "Sara M." / "سارة م.") on the reading-start side and the result (e.g. "−8 kg · 12 weeks" / "8 كيلو أقل · 12 أسبوع") on the reading-end side. Desktop: three cards in one row. Phone: cards stacked full-width, photos still side by side.
- **Live canvas**: https://claude.ai/artifact/77K6hC1JmYQwwCn2YtJ6iv
- **Design system**: landing-v2 (tokens in `/docs/architecture.md` → Styling): light warm ground, near-black text, orange only for the eyebrow (AA-safe orange shade for text), Archivo + Inter for English, Cairo + IBM Plex Sans Arabic for Arabic.
- **Menus**: the design's header menu lists "Results" ("النتائج") right after "Services" ("الخدمات"); it links to this section.

## Requirements *(mandatory)*

### Functional Requirements

**Placement & navigation**

- **FR-001**: The Transformations section MUST appear on the home page directly after the services strip, in both languages and at every screen size.
- **FR-002**: The section MUST be registered as a landing-page section so it appears in the header and footer menus as "Results" / "النتائج", right after "Services", and the menu link scrolls to it like the other menu items. Its id is registered once in the shared list of section ids so other features can link to it.

**Content**

- **FR-003**: The section MUST show, in this order: an eyebrow, a headline, then one card for every transformation in the data, in data order, with no cap on the number shown.
- **FR-004**: Each card MUST show a before frame and an after frame side by side, each holding its photo when the entry has one (a plain frame otherwise, FR-008), and each with a visible "Before" / "After" label in the page's language; the member's display name (first name and last initial); and a short result line.
- **FR-005**: The transformations MUST come from a transformations record in the data layer (a list of entries, each with: display name and result line in Arabic and English, a before photo and an after photo, each optional, and when present holding image address(es) at one or more widths, pixel size and alt text in Arabic and English). It is validated by a shared schema, read through the same data layer as the hero content, and lives in mock data until the database exists, so the admin panel can edit it later (`docs/scope.md`, Admin/Coach Flow: website content → transformations) with no code change. Building that admin screen is not part of this feature.
- **FR-006**: Interface text — the eyebrow, the headline, the "Before" / "After" labels and the menu label — MUST come from the Arabic and English translation files. Nothing is written into the components. Arabic copy MUST be Egyptian Arabic in the gym's voice, starting from the design screens.
- **FR-007**: The headline MUST be a section heading one level below the page's main heading (the hero headline), so the page keeps one main heading.
- **FR-008**: Until real photos with members' written consent exist, the mock data MUST hold no photos: each card shows two plain warm-grey frames (the design's placeholder colour) with their "Before" / "After" labels. No stock photo, illustration or image of any person is shipped as a stand-in. A frame whose photo is absent keeps the same size and shape as one with a photo, so adding a photo later changes no layout.
- **FR-009**: Each photo that is present MUST have meaningful alt text in both languages (from the data) that says whose before/after photo it is, without claiming more than the data says. An empty frame is decorative to screen readers apart from its visible "Before" / "After" label.

**Layout & language**

- **FR-010**: Arabic MUST lay out right-to-left and English left-to-right; in each card the before photo sits on the reading-start side and the after photo on the reading-end side; the name sits on the reading-start side and the result on the reading-end side. Spacing uses logical (start/end) directions only.
- **FR-011**: On wide screens the cards MUST sit in rows of three; at in-between (tablet) widths, rows of two; on phones they MUST stack in a single column; each card keeps its two photos side by side at every width from 320 px up.
- **FR-012**: Arabic text MUST NOT use letter-spacing or uppercase; the English eyebrow and headline may use the design's uppercase styling.
- **FR-013**: Photos MUST NOT delay the rest of the page: they load lazily (below the fold), reserve their space before loading, and are shipped in web-sized formats at more than one width where useful.

**States**

- **FR-014**: If the transformations data is loading, the section MUST NOT cause a large layout jump; if it fails or holds no entries, the section MUST NOT render, and the rest of the page keeps working.

**Scope limits**

- **FR-015**: This feature MUST NOT build any admin panel screen, any upload flow, or any other landing-page section.

**Quality**

- **FR-016**: The section MUST meet WCAG 2.1 AA (contrast of labels on the photo frames and of the orange eyebrow, heading structure, alt text) in both languages.

### Key Entities

- **Transformation** (new, data layer; later admin-editable): a stable id (so the admin panel can address an entry); display name (first name + last initial) in Arabic and English; result line in Arabic and English; before photo and after photo, each optional (plain frame when absent); a present photo has image source(s) at one or more widths, pixel size, and alt text in Arabic and English. Shown in list order.
- **Transformations interface text** (translation files): eyebrow, headline, "Before" / "After" labels, menu label "Results".

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor scrolling past the services strip sees the Transformations heading and at least the first card on both a 360 px phone and a desktop, in both languages.
- **SC-002**: Adding, editing or removing a transformation in the data changes the section in both languages with zero code changes; no card content is written in components.
- **SC-003**: The "Results" menu item takes the visitor to the section in one tap, with its heading visible, in both languages.
- **SC-004**: The section matches the landing-v2 design at desktop and phone widths in both languages.
- **SC-005**: The section passes a WCAG 2.1 AA check (contrast, heading structure, alt text) in both languages.
- **SC-006**: Adding the section does not push the page past ~3 s to interactive on a mid-range Android phone over 4G; its photos never block the content above them.

## Assumptions

- The mock data starts from the design's three cards: "Sara M." / "سارة م." "−8 kg · 12 weeks" / "8 كيلو أقل · 12 أسبوع"; "Karim A." / "كريم ع." "+5 kg muscle · 16 weeks" / "5 كيلو عضل زيادة · 16 أسبوع"; "Nour H." / "نور هـ." "−10% body fat · 10 weeks" / "10% دهون أقل · 10 أسابيع". The Arabic results are reworded from the design's "−8 كيلو" style so they start with the number, because a leading sign renders on the wrong side of the digits in right-to-left text (data-model.md). These are dummy members, shown unmarked as in the design (Clarifications). Replacing them with real, consented entries, or removing them, before the site is publicly launched is the studio's call and a data change, outside this feature.
- The result line is free text per language (entered by the coach later), not computed from numbers.
- The eyebrow and headline copy is "Transformations" / "النتائج" and "Members who showed up." / "ناس التزمت وفرقت." (from the design), kept in the translation files (Clarifications).
- Consent records (who signed, when) are kept outside the site and outside this feature; the admin panel will be where real entries are added once consent exists.
- The cards are display-only: no tap action, lightbox or carousel.
