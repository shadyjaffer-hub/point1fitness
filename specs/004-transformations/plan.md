# Implementation Plan: Transformations

**Branch**: `feature/004-transformations` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

## Summary

Add the landing page's Transformations section right after the services strip. It has an orange eyebrow, an `h2` display headline ("Members who showed up." / "ناس التزمت وفرقت."), and one card per entry in a transformations record. Each card holds two same-size frames (before/after, with labels), then the member's name and the result. Frames are plain warm-grey until an entry has photos. The photos are optional in the data and reuse 002's photo shape, which moves into a shared schema. The record follows 002's content-as-data pattern (Zod schema, mock JSON, fetch function, TanStack Query hook), so the admin panel can edit it later. The section registers as "Results" in the menus. A new `useMenuSections()` hides that menu item when the data is empty or fails, and 005 Offers will reuse it. The grid shows 1, 2 or 3 cards per row (below 640 px, from 640 px, from 1024 px) with no cap on the number of cards.

## Technical Context

**Language/Version**: TypeScript ~6.0, React 19, Node ≥ 24

**Primary Dependencies**: React Router 8, TanStack Query 5, react-i18next 18, Zod 4 (all installed; no new dependencies)

**Storage**: Mock JSON via `src/lib/api/` → TanStack Query: new `transformations.json` → `useTransformations`

**Testing**: Vitest + Testing Library (jsdom)

**Target Platform**: Mobile and desktop browsers (iOS 15+, Android 10+, evergreen); later the Capacitor webview

**Project Type**: Single-page web app (`src/`)

**Performance Goals**: Interactive within ~3 s on a mid-range Android over 4G. No new images ship (plain frames). Future photos are lazy-loaded with reserved space and `srcset`.

**Constraints**: CSS logical properties only; all interface copy in translation files; no `:dir()` (iOS 15); no letter-spacing or uppercase on Arabic; WCAG 2.1 AA

**Scale/Scope**: 1 section, 2 small components, 1 hook + 1 menu hook, 1 new schema + 1 moved schema, mock data, 5 translation keys per language

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Read fresh from `CLAUDE.md`: "Non-negotiable technical rules" and "Branching & code review".

| Rule | Status | Notes |
|---|---|---|
| Day-unlock computed server-side | N/A | No challenge content |
| Timestamps `timestamptz` UTC | N/A | No timestamps |
| RLS on every table | N/A | No tables (mock data). The admin-edited transformations table will need RLS (public read, admin write) when it moves to Supabase (data-model.md) |
| Schema changes via migrations | N/A | No database changes; Zod schema only |
| Soft deletes | N/A now | No deletes. Noted for the later table: `deleted_at`, because a removed case study should be recoverable |
| Shared Zod schemas in `lib/`, server-side enforcement | Pass | `src/lib/schemas/transformations.ts` and shared `photo.ts`. Server-side enforcement comes with Supabase |
| Server state via TanStack Query | Pass | `useTransformations`; `useMenuSections` reads the same query; no `useEffect` fetching; no state library |
| YouTube lazy-loaded | N/A | No video |
| Tests for unlock/streak/achievements/RLS | N/A | None touched. Tests are still added for the schema, the section states and the menu hook |
| Never log secrets/personal data | Pass | Nothing logged. Member names are dummy and only rendered |
| Own branch; checklist review before merge | Pass | `feature/004-transformations`; `docs/code-review-checklist.md` at review |
| Feature scope only | Pass | No admin panel or other sections. The small changes outside the section (photo schema move, header/footer default from `useMenuSections`) are needed by this spec (shared photo shape, FR-014 menu edge case) and change no existing behaviour |

**Result**: Pass, no violations. Re-checked after Phase 1 design: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/004-transformations/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── transformations.md
├── design/
├── checklists/requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── routes/public/
│   ├── HomePage.tsx                          # renders <Transformations /> after <ServicesStrip />
│   ├── sections.ts                           # SECTION_IDS.transformations; PAGE_SECTIONS entry after services
│   ├── useMenuSections.ts (+ .test.tsx)      # new: registry minus sections whose content is absent
│   └── transformations/
│       ├── Transformations.tsx (+ .module.css, .test.tsx)   # new: section, heading, grid, states
│       └── TransformationCard.tsx                           # new: two frames + name/result
├── layouts/public/
│   ├── SiteHeader.tsx, SiteFooter.tsx        # default sections ← useMenuSections()
├── hooks/
│   └── useTransformations.ts                 # new: query hook
├── lib/
│   ├── schemas/photo.ts                      # new: photoSchema moved from hero.ts
│   ├── schemas/hero.ts                       # re-exports photoSchema as heroPhotoSchema
│   ├── schemas/transformations.ts (+ .test.ts)   # new
│   ├── api/transformations.ts, api/queryKeys.ts  # new fetch + query key
│   └── mock/transformations.json             # new: three dummy entries, no photos
└── i18n/{ar,en}/common.json                  # sections.transformations, transformations.*
```

**Structure Decision**: Single web app in `src/`, following 002 and 003. The section gets its own folder, `src/routes/public/transformations/`. The menu hook sits next to `sections.ts`, because it filters that registry.

## Dependencies and risks

- **Dummy members shown unmarked** (Clarifications Q2): the studio's choice. They must be replaced with real, consented entries, or removed, before public launch. That is a data change, and it is called out in the spec's Assumptions.
- **Admin editing** is not in this feature. The later table needs a migration, RLS, a soft delete, and photo upload producing the photo `sources` shape.
- **Bidi of result strings** (research §9): checked visually. If a sign renders on the wrong side, the fix goes in the data, not in code.
- **Touches 001 shell defaults** (`SiteHeader`, `SiteFooter`): a two-line change. Existing tests pass explicit `sections` and are unaffected.

## Complexity Tracking

No violations.
