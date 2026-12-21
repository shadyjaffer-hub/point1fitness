# Implementation Plan: Landing Page Services Strip

**Branch**: `claude/kind-cori-q1dujz` (session branch; convention `feature/003-services-strip`) | **Date**: 2026-12-21 | **Spec**: [spec.md](./spec.md)

## Summary

Add the "I'm interested in" strip as the first section of the landing page body (it will sit right after the 002 hero): a white card with a small heading and five fixed service tiles (icon, name, chevron). Each tile is a single link. Personal training, classes and nutrition plans link to WhatsApp through the shared link hook from 001; classes uses its own "send me this week's class schedule" message. Gym membership and women-only hours link to `#memberships` / `#women-only` when those sections are in the page-section registry, and to WhatsApp (shared service message) until then — so 006 and 007 switch the tiles just by registering their sections. One row of five from 900 px up, a stacked list below. The strip registers itself as the "Services" section so it joins the header and footer menus. The overlap with the hero comes from the strip's own dark top band, so it looks right with or without the hero.

## Technical Context

**Language/Version**: TypeScript ~6.0, React 19, Node ≥ 24

**Primary Dependencies**: React Router 8, TanStack Query 5, react-i18next 18, Zod 4 (all installed; no new dependencies)

**Storage**: None new. WhatsApp number comes from the existing gym-info mock via `useGymInfo`

**Testing**: Vitest + Testing Library (jsdom)

**Target Platform**: Mobile and desktop browsers (iOS 15+, Android 10+, current evergreen); later the Capacitor webview

**Project Type**: Single-page web app (`src/`)

**Performance Goals**: No new network requests; five inline SVG icons; no images. Page stays interactive within ~3 s on a mid-range Android over 4G

**Constraints**: RTL/LTR via CSS logical properties only; all copy in translation files; 44×44 px touch targets; WCAG 2.1 AA; must not depend on the hero (002) being present

**Scale/Scope**: 1 section component, 1 pure tile-resolution module, 6 icons, 1 hook extension, 1 registry entry, translations

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Read fresh from `CLAUDE.md` → "Non-negotiable technical rules" and "Branching & code review".

| Rule | Status | Notes |
|---|---|---|
| Day-unlock computed server-side | N/A | No challenge content |
| Timestamps `timestamptz` UTC | N/A | No timestamps |
| RLS on every table | N/A | No tables |
| Schema changes via migrations | N/A | No database changes |
| Soft deletes | N/A | No deletes |
| Shared Zod schemas in `lib/`, server-side enforcement | Pass | Tiles reuse the existing `serviceSchema` enum; no new input. Nothing is submitted |
| Server state via TanStack Query | Pass | WhatsApp number via the existing `useGymInfo` query (inside `useWhatsAppLink`); no `useEffect` fetching |
| YouTube lazy-loaded | N/A | No video |
| Tests for unlock/streak/achievements/RLS | N/A | None touched. Cheap tests are still added for tile resolution (jump vs WhatsApp) and the classes message, since 006/007 rely on that behaviour |
| Never log secrets/personal data | Pass | Nothing logged |
| Own branch, checklist review before merge | Pass, with note | Session branch `claude/kind-cori-q1dujz` instead of `feature/003-services-strip` (session can only push there). Runs in parallel with 002 — user-approved exception to "one feature at a time". `docs/code-review-checklist.md` at review |

**Result**: Pass, no violations. Re-checked after Phase 1: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/003-services-strip/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── services-strip.md
├── checklists/requirements.md
├── design/
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── routes/public/
│   ├── HomePage.tsx                     # renders <ServicesStrip /> (first in page order after the hero)
│   ├── sections.ts                      # + SECTION_IDS constants; + { id: 'services' } entry
│   └── home/
│       ├── ServicesStrip.tsx            # new: the section (card, heading, tile list)
│       ├── ServicesStrip.module.css     # new: card, dark top band, row ≥ 900 px / list below
│       ├── ServiceTile.tsx              # new: one tile; link, or inert while its WhatsApp link isn't ready
│       ├── serviceTiles.ts              # new: the five tiles (id, icon, target) + resolveTileTarget()
│       ├── serviceTiles.test.ts         # new: jump vs WhatsApp resolution
│       └── ServicesStrip.test.tsx       # new: order, links, classes message, inert-while-loading, menu entry
├── hooks/
│   ├── useWhatsAppLink.ts               # + optional { messageKey } override (classes schedule)
│   └── useWhatsAppLink.test.tsx         # + override case
├── components/icons/index.tsx           # + Person, Dumbbell, People, Apple, Female, Chevron
└── i18n/{ar,en}/common.json             # + sections.services, servicesStrip.*, whatsapp.message.classesSchedule
```

**Structure Decision**: Landing-page sections live under `src/routes/public/home/` (one file group per section), since they belong to the public Home route only; truly shared UI stays in `src/components/`. 002 may create the same folder for the hero; the merge is additive.

## Parallel work with 002 (hero)

Expected overlap when updating from `main` after 002 merges, all additive and small:
- `HomePage.tsx`: both add one element; order is hero, then strip.
- `sections.ts`: 002 registers nothing (the hero has no menu item), but may touch the file; `services` stays first.
- `common.json` (ar/en) and `icons/index.tsx`: adjacent additions.
- Overlap look: re-check the strip's dark top band against the hero's bottom padding at both breakpoints and adjust the band height if needed (research §5).

## Complexity Tracking

No violations to justify.
