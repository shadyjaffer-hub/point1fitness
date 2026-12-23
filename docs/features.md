# Feature backlog

Build order, one feature at a time. Each product feature gets a folder in `/specs/NNN-short-name/` (spec, plan, tasks, design) and a branch `feature/NNN-short-name`. See **Feature workflow** in `/CLAUDE.md`.

Statuses: `Next` → `In spec` → `In design` → `In build` → `In review` → `Done`. Only one feature is past `Next` at a time.

| # | Feature | Status | Spec folder | Notes |
|---|---|---|---|---|
| 000 | Project scaffold (Vite + React, routing, TanStack Query, i18n with RTL, design tokens, lint, Vitest, CI build check, mock data layer) | Done | — (`chore/scaffold`, not a Spec Kit feature) | Prerequisite for everything below |
| 001 | Page shell: header, language switch, footer, floating WhatsApp button, shared WhatsApp links | Done | `specs/001-page-shell/` | Designed in `/design/landing-v2/` |
| 002 | Hero | Done | `specs/002-hero/` | Designed in `/design/landing-v2/` |
| 003 | Services strip | Done | `specs/003-services-strip/` | Built in parallel with 002 (approved exception) |
| 004 | Transformations | Done | `specs/004-transformations/` | Designed in `/design/landing-v2/` |
| 005 | Offers (offer bar, section, countdown) | Done | `specs/005-offers/` | Designed in `/design/landing-v2/`; tabs for several live offers not in the design |
| 006 | Memberships & offers (merges the 005 Offers section into Memberships) | Done | `specs/006-memberships-offers/` | Designed in `/design/landing-v2/memberships-*.png` (no offer / offer running; EN desktop, AR phone). Keeps 005's offer bar, data and countdown; replaces 005's dark Offers section and its tabs (one offer at a time) |
| 007 | Women-only hours | Done | `specs/007-women-only-hours/` | Original landing-v2 layout with a stronger white WhatsApp button; screens in the spec folder. A form may replace WhatsApp later (after 010 and the leads screen) |
| 008 | Coaches | In review | `specs/008-coaches/` | Designed in `/design/landing-v2/` |
| 009 | Visit us | Planned |  |  |
| 010 | Call-back form | Planned |  | Validation only; saving is admin-panel work |
| 011 | Challenges teaser | Planned |  |  |
| 012 | Online coaching section with its own short form (name + phone) | Done | `specs/012-online-coaching/` | Designed in `/design/landing-v2/online-coaching-*.png` (EN + AR desktop, AR phone, form states). Placed after Transformations. Form: validation only until the admin panel saves leads (same as 010). Starting price 1,500 EGP/month, confirmed 2026-12-22. App store badges (section + footer) added 2026-12-23, `feature/012-app-badges` |

## Later — not planned yet

- Before the site is promoted: replace the sample coaches (008, `src/lib/mock/coaches.json`) with the studio's real team
- Admin panel: save leads + leads screen (connect `submitLead` in `src/lib/api/leads.ts`, which saves nothing until then, for the online coaching form (012) and the call-back form (010); must be done before the site is promoted), content editing, offers builder
- Member challenge flow — blocked: open scope questions
