# Implementation Plan: Landing Page Shell

**Branch**: `feature/001-page-shell` | **Date**: 2026-12-21 | **Spec**: [spec.md](./spec.md)

## Summary

Replace the scaffold's temporary public layout and setup-check home page with the landing-v2 frame: a dark header (logo, section menu that folds behind a menu button on phones, WhatsApp button, language switch), a dark footer (logo, section links, member log in, social links, copyright) and a floating WhatsApp pill. Arabic RTL stays the default. One pure function builds every WhatsApp link (studio number + prefilled message in the page language, optionally naming a service). The studio's WhatsApp number and social profiles join the existing gym-info mock data, read through TanStack Query. The section menu is driven by a registry of page sections that later features add to; it ships empty.

## Technical Context

**Language/Version**: TypeScript ~6.0, React 19, Node ≥ 24

**Primary Dependencies**: React Router 8, TanStack Query 5, react-i18next 18, Zod 4 (all already installed; no new dependencies)

**Storage**: Mock JSON (`src/lib/mock/gym.json`) through `src/lib/api/` fetch functions; language choice in `localStorage` (existing)

**Testing**: Vitest + Testing Library (jsdom)

**Target Platform**: Mobile and desktop browsers (iOS 15+, Android 10+, current evergreen); later the Capacitor webview

**Project Type**: Single-page web app (`src/`)

**Performance Goals**: Interactive within ~3 s on a mid-range Android over 4G; the shell adds no network requests beyond the existing gym-info query and font files

**Constraints**: RTL/LTR via CSS logical properties only; all copy in translation files; 44×44 px touch targets; WCAG 2.1 AA

**Scale/Scope**: 1 layout, ~6 components, 1 pure link builder, 1 data-schema extension

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Read fresh from `CLAUDE.md` → "Non-negotiable technical rules" and "Branching & code review".

| Rule | Status | Notes |
|---|---|---|
| Day-unlock computed server-side | N/A | No challenge content |
| Timestamps `timestamptz` UTC | N/A | No timestamps |
| RLS on every table | N/A | No tables (mock data only) |
| Schema changes via migrations | N/A | No database changes |
| Soft deletes | N/A | No deletes |
| Shared Zod schemas in `lib/`, server-side enforcement | Pass | Contact fields added to `src/lib/schemas/gym.ts`; service list is a Zod enum in `src/lib/schemas/service.ts`. Server-side enforcement arrives with Supabase |
| Server state via TanStack Query | Pass | WhatsApp number and socials read via the existing `useGymInfo` hook; menu open state is local `useState` |
| YouTube lazy-loaded | N/A | No video |
| Tests for unlock/streak/achievements/RLS | N/A | None touched. Tests are still added for the link builder and menu (cheap, and it is shared by every later feature) |
| Never log secrets/personal data | Pass | Nothing logged |
| Own branch, checklist review before merge | Pass | `feature/001-page-shell`; `docs/code-review-checklist.md` at review |

**Result**: Pass, no violations. Re-checked after Phase 1: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/001-page-shell/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── whatsapp-link.md
│   └── page-sections.md
├── design/
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── LanguageSwitch.tsx            # existing; restyled for the dark header
│   ├── Logo.tsx                      # new: placeholder wordmark until the real asset arrives
│   ├── WhatsAppButton.tsx            # new: header pill + floating pill variants
│   ├── SocialLinks.tsx               # new: shows only configured networks
│   └── icons/                        # new: WhatsApp, menu, close, Instagram, Facebook, TikTok (inline SVG)
├── layouts/
│   ├── PublicLayout.tsx              # rewritten: SiteHeader + main + SiteFooter + floating button
│   └── public/
│       ├── SiteHeader.tsx (+ .module.css)   # new; owns phone menu open/close state
│       ├── SectionMenu.tsx                  # new; shared by header and footer
│       └── SiteFooter.tsx (+ .module.css)   # new
├── routes/public/
│   ├── HomePage.tsx                  # emptied (setup-check content removed)
│   └── sections.ts                   # new: page-section registry, ships empty
├── hooks/
│   └── useWhatsAppLink.ts            # new: current language + gym number → link
├── lib/
│   ├── whatsapp.ts                   # new: pure buildWhatsAppLink()
│   ├── schemas/gym.ts                # extended: whatsapp, socials
│   ├── schemas/service.ts            # new: service enum
│   └── mock/gym.json                 # extended: dummy number + socials
└── i18n/{ar,en}/common.json          # new keys: header, footer, whatsapp messages, services
```

Tests sit next to their files (`*.test.ts(x)`), as in the scaffold.

**Structure Decision**: Single web app in `src/`, following the scaffold's existing folders. Public-only shell pieces go in `src/layouts/public/` so the customer and admin layouts are untouched.

## Complexity Tracking

No violations.
