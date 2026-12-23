# Implementation Plan: Online coaching

**Branch**: `feature/012-online-coaching` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Add an **Online coaching** section (`id="online-coaching"`) between Transformations and Memberships: a dark panel with label, heading, intro, starting price, four benefits and three steps, and a white form card asking for name and phone. The section's content is a new content-as-data record (Zod schema → mock JSON → fetch → hook), as in 002–007.

The form is built once for this feature and for the call-back form (010): a reusable `LeadForm` (React Hook Form + the shared Zod lead schema) that takes the interest and its wording as props and accepts extra fields. A valid submission goes through one function, `submitLead(lead)` in `src/lib/api/leads.ts`, which checks the lead and, for now, saves nothing. The admin-panel work replaces that function's body. The header menu gains "Online coaching" and folds below 960 px instead of 900 px.

## Technical Context

**Language/Version**: TypeScript ~6.0, React 19, Node ≥ 24

**Primary Dependencies**: React Router 8, TanStack Query 5, react-i18next 18, Zod 4, React Hook Form 7 and `@hookform/resolvers` 7 (all installed; the form libraries are used here for the first time, as decided on 2026-09-09). No new dependencies.

**Storage**: Section content: mock JSON via `src/lib/api/` → TanStack Query. Leads: none yet; held in memory only while the page is open, never in browser storage

**Testing**: Vitest + Testing Library + user-event (jsdom); browser checks with Playwright from the quickstart

**Target Platform**: Mobile and desktop browsers (iOS 15+, Android 10+, evergreen); later the Capacitor webview

**Project Type**: Single-page web app (`src/`)

**Performance Goals**: Interactive within ~3 s on a mid-range Android over 4G. The form libraries add about 16 kB gzip to the home page (measured, research §1). No images.

**Constraints**: CSS logical properties only; all interface copy in translation files; no `:dir()` (iOS 15); no letter-spacing or uppercase on Arabic; WCAG 2.1 AA; touch targets ≥ 44 px; phone numbers isolated left-to-right inside Arabic text

**Scale/Scope**: 1 section, 1 reusable form, 2 schemas, 1 mock record, 1 query hook, 1 mutation hook, 1 pure phone helper, ~20 translation keys per language, 3 new colour tokens

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Read fresh from `CLAUDE.md` on 2026-12-22, one row per bullet: "Non-negotiable technical rules" (Principle I) and "Branching & code review" (Principle II).

**Principle I — Non-negotiable technical rules**

| # | Rule | Status | Notes |
|---|---|---|---|
| I.1 | Day-unlock computed server-side | N/A | No challenge content |
| I.2 | All timestamps `timestamptz` in UTC | N/A | No dates. `created_at` comes with the `leads` table |
| I.3 | RLS on every table | N/A now | No tables. The later `leads` table needs anonymous insert-only, coach/admin read and update; content table: public read, admin write (data-model.md) |
| I.4 | Schema changes only via migration files | N/A | No database changes |
| I.5 | Soft deletes (`deleted_at`) | N/A | No tables |
| I.6 | Shared Zod schemas in `lib/`, enforced server-side | Pass | `src/lib/schemas/lead.ts` and `onlineCoaching.ts`. The form and `submitLead` use the same schema; the server uses it once saving exists. Until then nothing is stored, so there is nothing to enforce |
| I.7 | Server state via TanStack Query; local UI state `useState`; no global state library | Pass | Query for content, mutation for the lead. Sent numbers are read from the mutation cache, not a new store (research §4) |
| I.8 | YouTube embeds lazy-loaded | N/A | No video |
| I.9 | Tests for day-unlock, streaks, achievements, RLS | N/A | None touched. Tests are still added for the phone rules, schemas, form states and menu |
| I.10 | Never log secrets, tokens or personal data | Pass | Name and phone are never logged, put in the URL or in an error message; a test checks browser storage and console (FR-014) |

**Principle II — Branching & code review**

| # | Rule | Status | Notes |
|---|---|---|---|
| II.1 | Own branch, never commit to `main` | Pass | `feature/012-online-coaching` |
| II.2 | Full `docs/code-review-checklist.md` before merge | Pending (gate at merge) | Run at the review step |
| II.3 | Prefer review from a fresh session | Pending | Recommended to the user at the review step |
| II.4 | Schema changes via tracked migration files | N/A | No database changes |

**Scope**: Changes outside the new section, each required by the spec: `sections.ts` and `useMenuSections` (FR-018), `SiteHeader.module.css` fold width (FR-019), `serviceSchema` + `services.onlineCoaching` for the WhatsApp message (FR-012), `tokens.css` and the Styling list in `docs/architecture.md` (FR-021). The scope's reliability rule ("must never appear to succeed when it hasn't saved") is written for check-ins; the user accepted a thank-you without saving for this form on 2026-12-22 (spec → Assumptions).

**Result**: No violations. Re-checked after Phase 1 design: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/012-online-coaching/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── online-coaching.md       # section, content, menu
│   └── lead-form.md             # LeadForm + submitLead, for 010 and the admin-panel work
├── design/                      # the 4 online-coaching-*.png
├── checklists/requirements.md
└── tasks.md                     # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── routes/public/
│   ├── HomePage.tsx (+ test)                 # <OnlineCoaching /> after <Transformations />
│   ├── sections.ts                           # online-coaching after transformations
│   ├── useMenuSections.ts (+ test)           # hidden when its content is absent
│   └── online-coaching/                      # new folder
│       ├── OnlineCoaching.tsx (+ .module.css, .test.tsx)   # panel, intro, price, form, states
│       ├── Benefits.tsx                      # icon + title + text list
│       └── Steps.tsx                         # "How it works" ordered list
├── components/
│   ├── lead-form/                            # new, shared with 010
│   │   ├── LeadForm.tsx (+ .module.css, .test.tsx)   # form card: fields, errors, sending, failed
│   │   ├── LeadSent.tsx                      # thank-you, WhatsApp line, send another
│   │   ├── TextField.tsx                     # label + input + error, wired for screen readers
│   │   └── WhatsAppLine.tsx                  # "Prefer WhatsApp? Message us"
│   └── icons/index.tsx                       # ClipboardIcon, ChatIcon, CutleryIcon, AlertIcon
├── hooks/
│   ├── useOnlineCoaching.ts                  # query hook + isOnlineCoachingAbsent
│   └── useSubmitLead.ts (+ test)             # mutation; skips a number already sent
├── lib/
│   ├── phone.ts (+ .test.ts)                 # normalise and format Egyptian mobiles
│   ├── schemas/lead.ts (+ .test.ts)          # contact fields, interest, lead
│   ├── schemas/onlineCoaching.ts (+ .test.ts)
│   ├── schemas/service.ts                    # + onlineCoaching
│   ├── api/leads.ts                          # submitLead: checks, saves nothing yet
│   ├── api/onlineCoaching.ts, api/queryKeys.ts
│   └── mock/onlineCoaching.json, mock/README.md
├── layouts/public/SiteHeader.module.css      # menu folds below 960 px
├── theme/tokens.css                          # light orange on dark, field border, error
└── i18n/{ar,en}/common.json                  # onlineCoaching.*, leadForm.*, services.*, sections.*
docs/architecture.md                          # Styling colours; decisions log
docs/features.md                              # 012 status; leads note under "Later"
```

**Structure Decision**: Single web app in `src/`, following 002–007. The section lives in `routes/public/online-coaching/`. The form lives in `components/lead-form/` because 010 will use it too, and `components/` is where the architecture puts shared UI.

## Dependencies and risks

- **Requests are not saved yet.** The thank-you shows and the lead is dropped. `submitLead` carries a comment saying so, `docs/features.md` lists connecting it under the admin-panel work, and the PR description repeats it.
- **Price on a public site**: 1,500 EGP / month, confirmed by the user on 2026-12-22.
- **Existing tests that pin menu order** (`useMenuSections.test.tsx`: "Memberships right after Results", "Women-only right after Memberships") change because the page order changed, not to make them pass.
- **Header fold width** affects every public page between 900 and 959 px, in both languages. Header padding keeps its 900 px step so the logo still lines up with the page.
- **010** adds an interest choice; the form takes it as an extra field (contracts/lead-form.md). It is not built or tested here beyond passing a different interest and an extra field in `LeadForm.test.tsx`.

## Addition: app badges (2026-12-23)

**Branch**: `feature/012-app-badges` | **Spec**: User Story 5, FR-023 to FR-026, SC-007. Written after the build, to bring this plan up to date; where it differs from the text above, this section applies.

**Approach**: One shared component, `AppBadges`, shown under the steps and in the footer. The store links join the gym info record (`GymInfo.apps`, data-model.md), read through the existing `useGymInfo`. The artwork is four official SVG files imported as images, never redrawn in code. No new dependencies, tables or colours.

**Performance**: the feature now has images: two small SVGs per language, 6–8 kB gzip together. The page's time to interactive was not measured again.

```text
src/
├── components/AppBadges.tsx (+ .module.css, .test.tsx)   # new, shared by the section and the footer
├── assets/badges/                                        # new: 4 official SVGs, README with sources
├── routes/public/online-coaching/OnlineCoaching.tsx (+ .module.css, .test.tsx)   # row under the steps
├── layouts/public/SiteFooter.tsx (+ .module.css, new .test.tsx)                  # badges row
├── lib/schemas/gym.ts (+ .test.ts)                       # appsSchema
├── lib/mock/gym.json, lib/mock/README.md                 # the two links
└── i18n/{ar,en}/common.json                              # appBadges.*
```

**Constitution check** (`CLAUDE.md` read on 2026-12-23):

| # | Status | Notes |
|---|---|---|
| I.1, I.2, I.5, I.8 | N/A | No challenge content, dates, tables or video |
| I.3, I.4 | N/A now | No tables or schema changes. When gym info moves to the database: public read, admin write |
| I.6 | Pass | Links are checked by the shared `appsSchema`; the server uses it once gym info is stored |
| I.7 | Pass | Existing TanStack Query hook; no new state |
| I.9 | N/A | None of the listed logic is touched. Tests are still added for the schema, badges, section and footer |
| I.10 | Pass | Nothing is logged |
| II.1 | Pass | Own branch and PR |
| II.2 | Pending (gate at merge) | Checklist run by the building session; the second-pass review is open |
| II.3 | Pending | Fresh-session review recommended to the user |
| II.4 | N/A | No database changes |

**Outside the section**: `SiteFooter` (001) changes because FR-023 asks for the badges there; 001's FR-009 points to it.

## Complexity Tracking

No violations.
