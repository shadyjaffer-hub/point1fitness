# Implementation Plan: Hero

**Branch**: `feature/002-hero` | **Date**: 2026-12-21 | **Spec**: [spec.md](./spec.md)

## Summary

Add the landing page's first section: a dark band right under the 001 header, with an orange eyebrow (dummy area), the page's `h1` headline, an intro line, a primary WhatsApp pill (general message) and an outlined "See memberships" pill. Until 006 registers a `memberships` section, that pill opens WhatsApp about memberships; afterwards it links to `#memberships`. Below the buttons, two hours lines (opening hours, women-only sessions) are built from gym-info data. Beside the text on desktop and below it on phones is a free-licence stock gym photo (Unsplash). The eyebrow, headline, intro and photo come from a hero-content record in the data layer (mock JSON now), so the admin dashboard can edit them later. Gym info gains closed days and a women-only sessions list, and the mock data gets the studio's real hours. A pure time describer plus `hours.*` translation keys produce the colloquial Arabic times from the design ("1 الضهر", "11 بالليل"). 007 and 009 will reuse that formatting.

## Technical Context

**Language/Version**: TypeScript ~6.0, React 19, Node ≥ 24

**Primary Dependencies**: React Router 8, TanStack Query 5, react-i18next 18, Zod 4 (all installed; no new dependencies). ImageMagick is used once, offline, to resize the photo.

**Storage**: Mock JSON via `src/lib/api/` → TanStack Query hooks: `gym.json` → `useGymInfo` (existing), new `hero.json` → `useHeroContent`

**Testing**: Vitest + Testing Library (jsdom)

**Target Platform**: Mobile and desktop browsers (iOS 15+, Android 10+, evergreen); later the Capacitor webview

**Project Type**: Single-page web app (`src/`)

**Performance Goals**: Interactive within ~3 s on a mid-range Android over 4G. The photo is the only new network weight (≤ ~200 kB per size, responsive `srcset`), loads without blocking text, and has reserved space.

**Constraints**: CSS logical properties only; all copy in translation files; no hardcoded hours; 44×44 px targets; WCAG 2.1 AA on the dark band; no letter-spacing or uppercase for Arabic

**Scale/Scope**: 1 section, 3 small components, 2 hooks, 1 pure helper, 1 schema change + 1 new schema, mock data

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Read fresh from `CLAUDE.md`: "Non-negotiable technical rules" and "Branching & code review".

| Rule | Status | Notes |
|---|---|---|
| Day-unlock computed server-side | N/A | No challenge content |
| Timestamps `timestamptz` UTC | N/A | Opening times are wall-clock `HH:MM` in the studio's local time, not timestamps. No instants are stored |
| RLS on every table | N/A | No tables (mock data). The admin-edited hours record will need RLS when it moves to Supabase |
| Schema changes via migrations | N/A | No database changes; Zod schema only |
| Soft deletes | N/A | No deletes |
| Shared Zod schemas in `lib/`, server-side enforcement | Pass | Closed entries and women-only sessions in `src/lib/schemas/gym.ts`; hero content in `src/lib/schemas/hero.ts`. Server-side enforcement comes with Supabase |
| Server state via TanStack Query | Pass | Hours through `useGymInfo`, hero content through `useHeroContent`; no `useEffect` fetching; no new state library |
| YouTube lazy-loaded | N/A | No video |
| Tests for unlock/streak/achievements/RLS | N/A | None touched. Tests are still added for the schema, time describer, hours text and the button modes, because 007 and 009 reuse them |
| Never log secrets/personal data | Pass | Nothing logged |
| Own branch; checklist review before merge | Pass | `feature/002-hero`; `docs/code-review-checklist.md` at review |
| Feature scope only | Pass | Doesn't touch the strip (003), offer bar (005), Memberships (006) or admin |

**Result**: Pass, no violations. Re-checked after Phase 1 design: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/002-hero/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── hours.md
│   ├── hero-content.md
│   └── see-memberships.md
├── design/
├── checklists/requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── routes/public/
│   ├── HomePage.tsx                     # renders <Hero /> first
│   └── hero/
│       ├── Hero.tsx (+ Hero.module.css)         # new: band, copy, buttons, hours, photo
│       ├── HeroHours.tsx                         # new: opening + women-only lines
│       ├── SeeMembershipsButton.tsx              # new: WhatsApp until 'memberships' is registered, then #memberships
│       └── *.test.tsx
├── components/
│   └── WhatsAppButton.tsx (+ .module.css)        # extended: 'hero' variant
├── hooks/
│   ├── useHoursText.ts (+ .test.tsx)             # new: language-bound hours formatters
│   └── useHeroContent.ts                         # new: hero-content query
├── lib/
│   ├── hours.ts (+ .test.ts)                     # new: pure describeTime()
│   ├── schemas/gym.ts (+ gym.test.ts)            # changed: closed entries, womenOnlyHours
│   ├── schemas/hero.ts (+ hero.test.ts)          # new: hero-content schema
│   ├── api/hero.ts, api/queryKeys.ts             # new fetch + query key
│   ├── mock/gym.json                             # real hours + women-only sessions
│   └── mock/hero.json                            # new: eyebrow, headline, intro, photo
└── i18n/{ar,en}/common.json                      # hero.* interface labels, hours.* keys
public/images/hero/
├── hero-gym-800.jpg, hero-gym-1400.jpg           # stock photo, resized
└── README.md                                     # source, licence, date, author note
```

**Structure Decision**: Single web app in `src/`, following 001. Each landing section gets a folder under `src/routes/public/`, starting with `hero/`. Hours formatting goes in `src/lib/` and `src/hooks/` because 007 and 009 will reuse it.

## Dependencies and risks

- **Stock photo transfer**: the chosen photo is resized and waiting in Composio's sandbox. Bringing it in needs `backend.composio.dev` allowed for this session, or the user adds the two files by hand. Everything else can be built without it, because the panel already handles a missing image.
- **Admin editing** of hero content and hours is not in this feature. When Supabase arrives, the records need tables, migrations and RLS (public read, admin write).
- **Arabic time words** (research §3) are a copy choice. The studio can reword them in the translation files.

## Complexity Tracking

No violations.
