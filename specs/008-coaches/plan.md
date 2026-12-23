# Implementation Plan: Coaches

**Branch**: `feature/008-coaches` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Summary

Add a **Coaches** section (`id="coaches"`) right after Women-only hours: label, headline, then one card per coach with a 4:5 photo frame, name and role. Two per row on phones and tablets, four from 900 px.

It follows 004 Transformations closely: a Zod schema, mock JSON, fetch function and query hook, with one "nothing to show" rule shared by the section and the menus. Photos are optional and use the existing shared photo schema, so the section ships with plain frames and real photos are a data change.

One change outside the section: a sixth menu item wraps the English header at 960 px (measured, research §4), so the header folds its menu below 1024 px instead of 960 px.

## Technical Context

**Language/Version**: TypeScript ~6.0, React 19, Node ≥ 24

**Primary Dependencies**: React Router 8, TanStack Query 5, react-i18next 18, Zod 4 (all installed; no new dependencies)

**Storage**: Mock JSON: new `src/lib/mock/coaches.json` → `fetchCoaches` → `useCoaches`

**Testing**: Vitest + Testing Library (jsdom); browser check with the pre-installed Chromium

**Target Platform**: Mobile and desktop browsers (iOS 15+, Android 10+, evergreen); later the Capacitor webview

**Project Type**: Single-page web app (`src/`)

**Performance Goals**: Interactive within ~3 s on a mid-range Android over 4G. No images ship; later photos are lazy with reserved space

**Constraints**: CSS logical properties only; copy in translation files; no `:dir()` or container queries (iOS 15); no letter-spacing or uppercase on Arabic; WCAG 2.1 AA

**Scale/Scope**: 2 small components, 1 hook, 1 schema, 1 mock file, 3 translation keys per language, 1 header breakpoint

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Read fresh from `CLAUDE.md` on 2026-12-23, one row per bullet.

**Principle I — Non-negotiable technical rules**

| # | Rule | Status | Notes |
|---|---|---|---|
| I.1 | Day-unlock computed server-side | N/A | No challenge content |
| I.2 | All timestamps `timestamptz` in UTC | N/A | No timestamps |
| I.3 | RLS on every table | N/A | No tables. The later `team_members` table needs public read, admin write (data-model.md) |
| I.4 | Schema changes only via migration files | N/A | Zod schema only |
| I.5 | Soft deletes | N/A | No tables; `deleted_at` noted for the later one |
| I.6 | Shared Zod schemas in `lib/`, enforced server-side | Pass | `src/lib/schemas/coaches.ts`. Server-side enforcement comes with Supabase |
| I.7 | Server state via TanStack Query | Pass | `useCoaches`; the only local state is "this photo failed" |
| I.8 | YouTube embeds lazy-loaded | N/A | No video |
| I.9 | Tests for day-unlock, streaks, achievements, RLS | N/A | None touched. Tests are still added for the schema, section and menu |
| I.10 | Never log secrets, tokens or personal data | Pass | Nothing logged |

**Principle II — Branching & code review**

| # | Rule | Status | Notes |
|---|---|---|---|
| II.1 | Own branch, never commit to `main` | Pass | `feature/008-coaches` |
| II.2 | Full `docs/code-review-checklist.md` before merge | Pending (gate at merge) | Run at the review step |
| II.3 | Prefer review from a fresh session | Pending | Recommended to the user at the review step |
| II.4 | Database changes via tracked migrations | N/A | No database changes |

**Result**: Pass, no violations. Re-checked after Phase 1 design: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/008-coaches/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/coaches.md
├── design/
├── checklists/requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── routes/public/
│   ├── HomePage.tsx                       # <Coaches /> after <WomenOnly />
│   ├── sections.ts                        # SECTION_IDS.coaches; PAGE_SECTIONS entry
│   ├── useMenuSections.ts (+ .test.tsx)   # leaves out coaches when absent
│   └── coaches/
│       ├── Coaches.tsx (+ .module.css, .test.tsx)   # new: section, heading, list, states
│       └── CoachCard.tsx                            # new: frame, name, role
├── layouts/public/
│   ├── SiteHeader.module.css              # menu row from 1024 px (was 960 px)
│   └── SiteHeader.tsx                     # doc comment only
├── hooks/useCoaches.ts                    # new: query hook + isCoachesAbsent
├── lib/
│   ├── schemas/coaches.ts (+ .test.ts)    # new
│   ├── api/coaches.ts                     # new
│   ├── api/queryKeys.ts                   # coaches key
│   └── mock/coaches.json, mock/README.md  # new sample coaches; note to replace them
└── i18n/{ar,en}/common.json               # sections.coaches, coaches.*
```

**Structure Decision**: Single web app in `src/`. The section gets its own folder under `src/routes/public/`, like every section before it.

## Dependencies and risks

- **Sample coaches shown unmarked** (Clarifications): made-up staff names must not be live when the site is promoted. It is a data change, noted in the spec and the mock data README.
- **Header breakpoint**: widths from 960 to 1023 px (small laptops, landscape tablets) change from a menu row to the menu button. Existing behaviour, only at a new width.
- **Next menu item** (009 Visit us) will not fit at 1024 px in English; 009 must plan the header for it.
- **Photo failure is only simulated** in tests until real photos exist; quickstart step 7 checks it in a browser.

## Complexity Tracking

No violations.
