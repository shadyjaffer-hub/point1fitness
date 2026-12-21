---
description: "Tasks for 001 Landing Page Shell"
---

# Tasks: Landing Page Shell

**Input**: Design documents from `specs/001-page-shell/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included. The plan and quickstart call for tests of the WhatsApp link builder and the menu, because every later section feature reuses them.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: US1 = WhatsApp from anywhere, US2 = Arabic/English, US3 = navigation

---

## Phase 1: Setup

- [X] T001 Remove the temporary setup-check page: empty `src/routes/public/HomePage.tsx` to a bare body (no sections), delete `src/routes/public/HomePage.module.css` and `src/lib/schemas/setupCheck.ts`, and remove the `setupCheck` keys (and any other keys left unused) from `src/i18n/en/common.json` and `src/i18n/ar/common.json` (research.md §9)
- [X] T002 [P] Add inline SVG icon components (WhatsApp, menu, close, Instagram, Facebook, TikTok), each `aria-hidden`, in `src/components/icons/`

---

## Phase 2: Foundational (blocks all stories)

- [X] T003 Extend `gymInfoSchema` in `src/lib/schemas/gym.ts` with `whatsapp` and `socials` per data-model.md `GymInfo.whatsapp` and `GymInfo.socials`
- [X] T004 Add a dummy `whatsapp` number and dummy `socials` URLs to `src/lib/mock/gym.json` (clearly fake values)
- [X] T005 [P] Create the service enum per data-model.md `Service` in `src/lib/schemas/service.ts`
- [X] T006 [P] Create the empty page-section registry `PAGE_SECTIONS` with its `PageSection` type per data-model.md `PageSection.id` and `PageSection.labelKey` in `src/routes/public/sections.ts`, documented per `contracts/page-sections.md`
- [X] T007 Create the `Logo` component from `src/assets/brand/logo-source.jpg`, cropped to the wordmark (done as a cropped file, `src/assets/brand/logo.jpg`, which is lighter than cropping with CSS), translated alt text, linking to the top of the home page: on `/` it scrolls to the top, on any other page it goes to `/` (FR-006, research.md §8), in `src/components/Logo.tsx` with `src/components/Logo.module.css`
- [X] T008 Create bare `SiteHeader` (logo only) and `SiteFooter` (logo only) with their CSS in `src/layouts/public/SiteHeader.tsx`, `SiteHeader.module.css`, `SiteFooter.tsx` and `SiteFooter.module.css`, and rewrite `src/layouts/PublicLayout.tsx` as the frame: `SiteHeader`, `<main>` with `Outlet`, `SiteFooter`, floating WhatsApp button slot; later tasks fill these files in; dark header and footer per landing-v2 tokens; header not sticky (research.md §6)

**Checkpoint**: frame renders with logo, empty body, no WhatsApp or menu yet.

---

## Phase 3: User Story 1 — Reach the studio on WhatsApp from anywhere (P1) 🎯 MVP

**Goal**: Header and floating WhatsApp buttons open a chat with a prefilled message in the page language; one shared builder for all links.

**Independent Test**: In each language, tap header and floating buttons at top and after scrolling; chat opens with the dummy number and a message in that language.

- [X] T009 [P] [US1] Unit tests for `buildWhatsAppLink` (URL shape, Arabic text and symbols encoded, non-digit number throws) in `src/lib/whatsapp.test.ts`
- [X] T010 [P] [US1] Tests for `useWhatsAppLink` (general message vs service message, both languages, `undefined` while gym info is missing, updates on language switch) in `src/hooks/useWhatsAppLink.test.tsx`
- [X] T011 [US1] Implement `buildWhatsAppLink` per `contracts/whatsapp-link.md` in `src/lib/whatsapp.ts`
- [X] T012 [US1] Add translation keys `whatsapp.message.general`, `whatsapp.message.service` (with `{{service}}`), `whatsapp.cta` and `services.<id>` for every Service id, Egyptian Arabic and English, in `src/i18n/ar/common.json` and `src/i18n/en/common.json`
- [X] T013 [US1] Implement `useWhatsAppLink(service?)` per `contracts/whatsapp-link.md` in `src/hooks/useWhatsAppLink.ts`
- [X] T014 [US1] Create `WhatsAppButton` with `header` and `floating` variants (orange pill + icon, new tab, accessible name, renders nothing when no link) in `src/components/WhatsAppButton.tsx` and `src/components/WhatsAppButton.module.css`
- [X] T015 [US1] Place the header WhatsApp button in `src/layouts/public/SiteHeader.tsx` and the floating one in `src/layouts/PublicLayout.tsx`: fixed, `inset-inline-end`, safe-area bottom inset (research.md §7)
- [X] T016 [US1] Add `padding-block-end` to the footer so the floating button never hides its last line (FR-012) in `src/layouts/public/SiteFooter.module.css`

**Checkpoint**: US1 works on its own; the shell is a usable contact page.

---

## Phase 4: User Story 2 — Read the site in Arabic or English (P1)

**Goal**: Arabic RTL by default; header language switch next to the WhatsApp button; everything mirrors.

**Independent Test**: Fresh visit shows Arabic RTL; switch to English and back; reload keeps the choice.

- [X] T017 [P] [US2] Extend tests: default Arabic, invalid stored value falls back to Arabic, choice persists, in `src/components/LanguageSwitch.test.tsx`
- [X] T018 [US2] Remove the "PROVISIONAL" note now that Arabic is decided, and check `index.html` has `lang="ar" dir="rtl"`, in `src/i18n/languages.ts` and `index.html`
- [X] T019 [US2] Restyle `LanguageSwitch` for the dark header (44 px target, outline pill) and place it next to the header WhatsApp button at every width, in `src/components/LanguageSwitch.module.css` and `src/layouts/public/SiteHeader.tsx`
- [X] T020 [US2] Mirror directional icons in RTL (`:dir(rtl)` transform) confirm no physical left/right properties in the shell CSS, and confirm uppercase and letter-spacing only come through the `--display-*` tokens so Arabic never gets them (FR-005), in `src/layouts/public/*.module.css` and `src/components/*.module.css`

**Checkpoint**: US1 and US2 both work in either language.

---

## Phase 5: User Story 3 — Find my way around the page (P2)

**Goal**: Section menu in header (folds behind a button on phones) and footer; footer with member log in and social links.

**Independent Test**: With test-only sections, menu items scroll to them; phone menu opens/closes; log-in and social links work; empty registry shows no menu.

- [X] T021 [P] [US3] Tests for `SectionMenu` (renders given sections in order, renders nothing for an empty list) in `src/layouts/public/SectionMenu.test.tsx`
- [X] T022 [P] [US3] Tests for the phone menu (button `aria-expanded`, closes on item tap, Escape returning focus, outside tap; button hidden with no sections) in `src/layouts/public/SiteHeader.test.tsx`
- [X] T023 [P] [US3] Tests for `SocialLinks` (only configured networks; group hidden when none) in `src/components/SocialLinks.test.tsx`
- [X] T024 [US3] Implement `SectionMenu` taking `sections` (default `PAGE_SECTIONS`), `#id` links, labels from `sections.<id>` keys, in `src/layouts/public/SectionMenu.tsx`
- [X] T025 [US3] Complete `SiteHeader`: logo, `SectionMenu` inline at ≥ 900 px, menu button + panel below 900 px with close on item tap / Escape / outside tap, and no menu button when there are no sections (FR-007a, research.md §5), in `src/layouts/public/SiteHeader.tsx` and `src/layouts/public/SiteHeader.module.css`
- [X] T026 [US3] Implement `SocialLinks` from `GymInfo.socials` (data-model.md), new tab, accessible names, in `src/components/SocialLinks.tsx`
- [X] T027 [US3] Implement `SiteFooter`: logo, `SectionMenu`, "Member log in" link to `/login`, `SocialLinks`, copyright, in `src/layouts/public/SiteFooter.tsx` and `src/layouts/public/SiteFooter.module.css`
- [X] T028 [US3] Add header/footer/menu/log-in/social/copyright translation keys in both languages in `src/i18n/ar/common.json` and `src/i18n/en/common.json`
- [X] T029 [US3] Add smooth scrolling (off under `prefers-reduced-motion`) and `scroll-margin-block-start` for `[id]` sections in `src/theme/global.css`

**Checkpoint**: all three stories work independently.

---

## Phase 6: Polish & Cross-Cutting

- [X] T030 [P] Check every shell control for 44 px targets, visible focus, AA contrast on dark and orange, in both languages; fix in the relevant `.module.css`
- [X] T031 [P] Compare header, footer and floating button with `specs/001-page-shell/design/` at 375 px and 1280 px in both languages; adjust CSS
- [X] T032 Run `npm run lint && npm test && npm run build` and the manual steps in `specs/001-page-shell/quickstart.md`; from the build output, record the public page's JS + CSS size (gzipped) and the logo's size in `specs/001-page-shell/quickstart.md`, and flag anything that threatens the ~3 s target (SC-007); search the shell components for text written directly in the code instead of translation keys, and confirm the WhatsApp number appears only in `src/lib/mock/gym.json` (SC-005)
- [X] T033 Set 001's status to `In review` in `docs/features.md`

---

## Dependencies & Execution Order

- Setup (T001–T002) → Foundational (T003–T008) → stories.
- US1 (T009–T016) and US2 (T017–T020) are independent; both touch `SiteHeader.tsx`, so do T015 and T019 one after the other.
- US3 depends on Foundational only. T008 creates the header and footer files, so stories fill them in in any order.
- Polish after the stories it checks.

## Parallel Examples

- Foundational: T005 and T006 together.
- US1: T009 and T010 (tests) together, then T011 → T013 → T014 → T015.
- US3: T021, T022, T023 together; then T024 and T026 together.

## Implementation Strategy

1. **MVP**: Setup + Foundational + US1 → a shell that already gets visitors onto WhatsApp.
2. Add US2 (language switch and mirroring), then US3 (menus and footer).
3. Polish, then review against `docs/code-review-checklist.md` and open the PR.
