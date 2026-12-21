---
description: "Tasks for 003 Landing Page Services Strip"
---

# Tasks: Landing Page Services Strip

**Input**: Design documents from `specs/003-services-strip/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/services-strip.md, quickstart.md

**Tests**: Included. The plan and quickstart call for tests of tile resolution (jump vs WhatsApp), the classes message and the hook extension, because 006 and 007 rely on that behaviour.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: US1 = WhatsApp tiles, US2 = gym membership / women-only tiles, US3 = layout, direction and menu

---

## Phase 1: Setup

- [X] T001 [P] Add decorative inline SVG icons `PersonIcon`, `DumbbellIcon`, `PeopleIcon`, `AppleIcon`, `FemaleIcon` and `ChevronIcon` (pointing to the inline end in LTR), matching the design's outline style and the existing stroke settings, in `src/components/icons/index.tsx`
- [X] T002 [P] Add translations in both `src/i18n/en/common.json` and `src/i18n/ar/common.json`: `sections.services` ("Services" / "الخدمات"), `servicesStrip.heading` ("I'm interested in" / "أنا مهتم بـ"), `servicesStrip.tiles.<service>` for the five tiles (labels per spec Assumptions; research.md §4), `servicesStrip.opensWhatsApp` ("opens WhatsApp in a new tab" / "بيفتح واتساب في تاب جديدة") and `whatsapp.message.classesSchedule` ("Hi Point 1! Can you send me this week's class schedule?" / "أهلاً Point 1! ممكن تبعتولي جدول الكلاسات بتاع الأسبوع ده؟"; research.md §3)

---

## Phase 2: Foundational (blocks all stories)

- [X] T003 Add `SECTION_IDS` (`services`, `memberships`, `womenOnly` → `'women-only'`) to `src/routes/public/sections.ts`, documented per `contracts/services-strip.md` (research.md §2). Do not register `services` in `PAGE_SECTIONS` yet (that is US3)
- [X] T004 [P] Write a test for the `useWhatsAppLink` extension in `src/hooks/useWhatsAppLink.test.tsx`: with `{ messageKey: 'whatsapp.message.classesSchedule' }` the link's `text` is the classes message in the current language; without options behaviour is unchanged (`contracts/services-strip.md`)
- [X] T005 Extend `useWhatsAppLink(service?, options?: { messageKey?: ParseKeys })` in `src/hooks/useWhatsAppLink.ts` so `messageKey` replaces the general/service message, still built with `buildWhatsAppLink`; document it in the JSDoc only (the extension is specified in `specs/003-services-strip/contracts/services-strip.md`; do not edit 001's spec folder, FR-017) (depends on T004)
- [X] T006 Create the five-tile constant and `resolveTileTarget(tile, sections)` per data-model.md `ServiceTile.service`, `ServiceTile.icon`, `ServiceTile.messageKey`, `ServiceTile.section` and `TileTarget`, in fixed order (FR-002), in `src/routes/public/home/serviceTiles.ts` (depends on T001, T003)
- [X] T007 Create `ServicesStrip` (a `<section id={SECTION_IDS.services}>` labelled by its heading, the heading, and a `<ul>` of tiles from T006; prop `sections` defaulting to `PAGE_SECTIONS`) and `ServiceTile` (icon, name, chevron, all `aria-hidden` except the name; same look for every tile, FR-011a) in `src/routes/public/home/ServicesStrip.tsx` and `src/routes/public/home/ServiceTile.tsx`, with minimal styles in `src/routes/public/home/ServicesStrip.module.css`; render `<ServicesStrip />` in `src/routes/public/HomePage.tsx` (depends on T002, T006)

**Checkpoint**: the strip renders five tiles with icons and names in both languages; tiles are not links yet.

---

## Phase 3: User Story 1 — Ask about a service on WhatsApp in one tap (P1) 🎯 MVP

**Goal**: Personal training, classes and nutrition plans open WhatsApp with the right prefilled message in the page language.

**Independent Test**: Tap each of the three tiles in Arabic and English; each opens wa.me with the studio number and the right message (classes: this week's schedule).

- [X] T008 [P] [US1] Write tests in `src/routes/public/home/ServicesStrip.test.tsx`: the three tiles are links to wa.me with `target="_blank"` and `rel="noopener noreferrer"`; personal training and nutrition plans messages name the service; classes message is the schedule request; messages follow a language switch; accessible names include the "opens WhatsApp in a new tab" text; while gym info is unavailable the WhatsApp tiles are not links and not focusable (FR-006, FR-007, FR-011, FR-012)
- [X] T009 [US1] Make WhatsApp tiles links in `src/routes/public/home/ServiceTile.tsx`: call `useWhatsAppLink(service, { messageKey })` for `whatsapp` targets; render an `<a>` with new-tab attributes and accessible name `"<tile name> <servicesStrip.opensWhatsApp>"` when the href is ready, otherwise the same visuals in a non-interactive element (research.md §7) (depends on T007, T005)

**Checkpoint**: US1 tests pass.

---

## Phase 4: User Story 2 — Get to gym membership or women-only hours (P1)

**Goal**: The two section tiles jump to their sections when registered, and open WhatsApp (shared service message) until then.

**Independent Test**: With no Memberships / Women-only sections, both tiles open WhatsApp naming the service; with test-only registries containing `memberships` / `women-only`, they link to `#memberships` / `#women-only` instead.

- [X] T010 [P] [US2] Write unit tests for `resolveTileTarget` in `src/routes/public/home/serviceTiles.test.ts`: tiles without a section always resolve to WhatsApp; `gymMembership` / `womenOnlyHours` resolve to WhatsApp with an empty registry and to `#memberships` / `#women-only` when the registry contains those ids; the women-only fallback uses the shared service message, not a times request (FR-008, FR-009, FR-010, clarification Q2)
- [X] T011 [P] [US2] Add strip tests in `src/routes/public/home/ServicesStrip.test.tsx`: passing a test-only `sections` prop with `memberships` and `women-only` makes those two tiles same-tab `#` links with no "opens WhatsApp" text; without them they are WhatsApp links naming the service
- [X] T012 [US2] Render `section` targets as same-tab `<a href="#<id>">` with the tile name as accessible name in `src/routes/public/home/ServiceTile.tsx`, reusing the shell's smooth scroll and `scroll-margin` (research.md §8) (depends on T009)

**Checkpoint**: US1 and US2 tests pass; all five tiles lead somewhere.

---

## Phase 5: User Story 3 — See the strip as designed on phone and desktop, in both languages (P2)

**Goal**: Match the landing-v2 design at desktop and phone widths in Arabic and English; join the menus as "Services".

**Independent Test**: Compare with `design/` at ≥ 1080 px and ≈ 390 px in both languages; tap "Services" in header and footer menus.

- [X] T013 [P] [US3] Add a test in `src/routes/public/home/ServicesStrip.test.tsx` that the five tiles render in FR-002 order and that `PAGE_SECTIONS` contains `services` as its first entry (FR-002, FR-016)
- [X] T014 [US3] Register `{ id: SECTION_IDS.services, labelKey: 'sections.services' }` as the first entry of `PAGE_SECTIONS` in `src/routes/public/sections.ts` (FR-016)
- [X] T015 [US3] Style the strip in `src/routes/public/home/ServicesStrip.module.css` per the design and landing-v2 tokens: section with a two-stop background (dark `--color-ink` band behind the card's top, ground below; research.md §5); white card with `--radius-card` and soft shadow; small muted heading (letter-spacing/uppercase only via the English display variables, never in Arabic); tiles outlined with `--color-hairline`, icon in a sand square, bold name, chevron in `--color-orange-text` at the inline end, ≥ 44 px tall, visible focus ring; stacked list by default and one row of five at `min-width: 1080px` (raised from 900 px by T017's measurement) with names wrapping to two lines (research.md §6, clarification Q1); chevron mirrored with `:dir(rtl)`; CSS logical properties only (FR-013, FR-014, FR-015, FR-018)

**Checkpoint**: visual checks 1–3 and 8 of quickstart pass.

---

## Phase 6: Polish & Cross-Cutting

- [X] T016 Run `npm run lint && npm test && npm run build` and fix any failures
- [X] T017 Walk through the manual checks in `specs/003-services-strip/quickstart.md` (both languages, ≥ 900 px, 600–899 px, ≈ 390 px, keyboard, floating button) and fix gaps; check contrast of heading, names and chevron against WCAG 2.1 AA; at exactly 1080 px (planned 900 px) in both languages confirm every tile name wraps to at most two lines in the row (raise the breakpoint in T015 if not, FR-013); at 360 px and 390 px confirm each name fits on one line in the list (spec Edge Cases); confirm the "Services" menu jump leaves the strip's heading visible (FR-011) (FR-018, SC-004, SC-006)
- [X] T018 Confirm no strip copy is hardcoded outside the translation files and no `wa.me` URL is built outside `src/lib/whatsapp.ts` (SC-005)
- [ ] T019 After 002 (hero) merges: update this branch from `main`, resolve the expected additive conflicts (plan.md › Parallel work with 002), then re-check at ≥ 900 px and ≈ 390 px in both languages that the card overlaps the hero's bottom edge as in `design/`; tune the dark band height in `src/routes/public/home/ServicesStrip.module.css` if the join shows (FR-001, FR-014, research.md §5). Must be done before the PR

---

## Dependencies

- Setup (T001, T002) → Foundational (T003–T007) → stories.
- US1 (T008–T009) depends on T005 and T007.
- US2 (T010–T012): T010 and T011 can be written once T006/T007 exist; T012 depends on T009 (same file).
- US3 (T013–T015) depends only on Foundational; T015 can run alongside US1/US2 (different file).
- Polish after all stories; T019 waits for 002 to merge and blocks the PR.

Story order: US1 → US2 → US3. US3's styling is independent of US1/US2 logic and can be done in parallel.

## Parallel examples

- Setup: T001 (icons) ‖ T002 (translations).
- Foundational: T004 (hook test) ‖ T003 (section ids).
- After Foundational: T008 (US1 tests) ‖ T010 (US2 unit tests) ‖ T013 (US3 test) ‖ T015 (styles).

## Implementation strategy

1. **MVP**: Setup + Foundational + US1 — the strip shows and three of five tiles reach WhatsApp.
2. **Add US2**: all five tiles lead somewhere, and 006/007 can switch their tiles by registering sections.
3. **Add US3**: design-accurate layout, RTL polish and the "Services" menu item.
4. **After 002 merges**: T019.
