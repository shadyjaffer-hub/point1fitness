# Implementation Plan: Women-only hours

**Branch**: `feature/007-women-only-hours` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

## Summary

Add a **Women-only** section (`id="women-only"`) right after Memberships: an orange block with label, headline and intro at the reading start, and a dark card at the reading end listing the weekly sessions, closed by a large white WhatsApp button that asks about the hours with the site's existing women-only message.

Re-planned after `/speckit-clarify`: women can simply show up, with or without a membership, so the button asks rather than books, and the intro says the coaches and staff are women.

Everything comes from the existing gym-info query, so there is no new data record. One field changes shape: a session's free-text `days` becomes a list of `weekdays`. That lets the intro count the sessions and name the times of day, and lets the card and the hero write the same days in their own style. The hero's wording stays identical. Registering the section switches the services tile to a jump link and adds the menu item; both follow whether the section is really on the page.

## Technical Context

**Language/Version**: TypeScript ~6.0, React 19, Node ≥ 24

**Primary Dependencies**: React Router 8, TanStack Query 5, react-i18next 18, Zod 4 (all installed; no new dependencies)

**Storage**: Mock JSON: `src/lib/mock/gym.json` → `fetchGymInfo` → `useGymInfo` (existing; session entries change shape)

**Testing**: Vitest + Testing Library (jsdom); browser check with the pre-installed Chromium

**Target Platform**: Mobile and desktop browsers (iOS 15+, Android 10+, evergreen); later the Capacitor webview

**Project Type**: Single-page web app (`src/`)

**Performance Goals**: Interactive within ~3 s on a mid-range Android over 4G. No images, no timers, no new request

**Constraints**: CSS logical properties only; copy in translation files; no `:dir()` or container queries (iOS 15); no letter-spacing or uppercase on Arabic; WCAG 2.1 AA; touch targets ≥ 44 px (the button ≥ 56 px)

**Scale/Scope**: 1 component, 1 helper file, 1 changed schema and mock, ~25 translation keys per language

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Read fresh from `CLAUDE.md` on 2026-12-22, again after `/speckit-clarify`, one row per bullet.

**Principle I — Non-negotiable technical rules**

| # | Rule | Status | Notes |
|---|---|---|---|
| I.1 | Day-unlock computed server-side | N/A | No challenge content |
| I.2 | All timestamps `timestamptz` in UTC | N/A | Weekly wall-clock times (`HH:MM`), not timestamps; unchanged since 002 |
| I.3 | RLS on every table | N/A | No tables. The later hours table needs public read, admin write (data-model.md) |
| I.4 | Schema changes only via migration files | N/A | Zod schema only |
| I.5 | Soft deletes | N/A | No tables; customer history does not depend on these hours |
| I.6 | Shared Zod schemas in `lib/`, enforced server-side | Pass | `src/lib/schemas/gym.ts`. Server-side enforcement comes with Supabase |
| I.7 | Server state via TanStack Query | Pass | `useGymInfo`; no local or global state added |
| I.8 | YouTube embeds lazy-loaded | N/A | No video |
| I.9 | Tests for day-unlock, streaks, achievements, RLS | N/A | None touched. Tests are still added for the schema, helpers, wording, section, menu and tile |
| I.10 | Never log secrets, tokens or personal data | Pass | Nothing logged |

**Principle II — Branching & code review**

| # | Rule | Status | Notes |
|---|---|---|---|
| II.1 | Own branch, never commit to `main` | Pass | `feature/007-women-only-hours` |
| II.2 | Full `docs/code-review-checklist.md` before merge | Pending (gate at merge) | Run at the review step |
| II.3 | Prefer review from a fresh session | Pending | Recommended to the user at the review step |
| II.4 | Schema changes via tracked migration files | N/A | No database changes |

**Result**: No violations. Re-checked after Phase 1 design: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/007-women-only-hours/
├── spec.md, plan.md, research.md, data-model.md, quickstart.md
├── contracts/women-only.md
├── design/                  # 4 women-only-*.png
├── checklists/requirements.md
└── tasks.md                 # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── routes/public/
│   ├── HomePage.tsx                       # <WomenOnly /> after <Memberships />
│   ├── sections.ts                        # PAGE_SECTIONS: women-only after memberships
│   ├── useMenuSections.ts (+ test)        # women-only hidden when absent
│   ├── home/ServicesStrip.tsx (+ test)    # tiles use the sections really on the page
│   └── women-only/                        # new
│       └── WomenOnly.tsx (+ .module.css, .test.tsx)
├── hooks/
│   ├── useGymInfo.ts                      # + isWomenOnlyAbsent
│   └── useHoursText.ts (+ test)           # session() from weekdays; + dayList()
├── lib/
│   ├── womenOnly.ts (+ .test.ts)          # new: countSessions, timesOfDay
│   ├── schemas/gym.ts (+ test)            # session: weekdays, unique, end after start
│   └── mock/gym.json                      # sessions in the new shape
└── i18n/{ar,en}/common.json               # womenOnly.*, hours.weekday.*, sections.womenOnly
docs/architecture.md                       # decision log entry
specs/002-hero/contracts/hours.md          # session shape and functions
```

**Structure Decision**: Single web app in `src/`, following 002–006: one folder per section, pure logic in `src/lib/`, wording in `useHoursText`.

## Dependencies and risks

- **Hero regression**: the hero reads the changed data. Its existing tests assert the exact line in English; an Arabic assertion for the women-only line is added before the change (FR-011).
- **Services tile**: `ServicesStrip` reads the static registry today, so its tile would point at a missing section when the hours are empty. It switches to `useMenuSections()`. The "Gym membership" tile gains the same protection (FR-009).
- **Long intro in Arabic plurals**: Arabic has six plural forms; each is written out and tested at 1, 2, 3, 6 and 11.
- **Button label on small phones**: at 16 px the English label needs a 390 px wide phone to fit on one line; 360 and 375 px are common. Narrower than 390 px it drops to 15 px with tighter padding, and wraps in the middle at 320 px (research §6).
- **Staff claim**: "women coaches and staff" is confirmed by the user and lives in the translation files; it must be changed there if staffing changes.

## Complexity Tracking

No violations.
