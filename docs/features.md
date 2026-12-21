# Feature backlog

Build order, one feature at a time. Each product feature gets a folder in `/specs/NNN-short-name/` (spec, plan, tasks, design) and a branch `feature/NNN-short-name`. See **Feature workflow** in `/CLAUDE.md`.

Statuses: `Next` → `In spec` → `In design` → `In build` → `In review` → `Done`. Only one feature is past `Next` at a time.

| # | Feature | Status | Spec folder | Notes |
|---|---|---|---|---|
| 000 | Project scaffold (Vite + React, routing, TanStack Query, i18n with RTL, design tokens, lint, Vitest, CI build check, mock data layer) | In review | — (`chore/scaffold`, not a Spec Kit feature) | Prerequisite for everything below |
| 001 | Public landing page (Arabic + English, dummy data) | Planned | `specs/001-landing-page/` | Scoped in `/docs/scope.md`; designed in `/design/landing-v2/` |
| 002 | Leads: call-back form saves to the database + admin leads screen | Planned | `specs/002-leads/` | First feature that needs Supabase |
| 003 | Admin content editing: memberships & prices, hours & contact, coaches, transformations | Planned | `specs/003-admin-content/` | |
| 004 | Offers: multi-offer builder + site countdown | Planned | `specs/004-offers/` | |
| 005 | Member challenge flow | Planned | — | Blocked: missed-day policy and other open scope questions must be decided first |
