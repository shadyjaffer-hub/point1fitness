# Point 1 Fitness — Claude Code Instructions

## What this is
A mobile-responsive gym web app for Point 1 Fitness, acting as a tool for coaches and customers to run and track fitness challenges (e.g. a 30-day challenge). Delivered as a **webview-wrapped web app via Capacitor** — NOT native. All core logic is web code (HTML/CSS/JS or a framework).

## Reference docs — read these for full detail
- Full scope: `/docs/scope.md`
- Full architecture: `/docs/architecture.md`
- Design (current): `/design/landing-v2/` — landing page (EN + AR, desktop + phone) and admin panel screens. Live design canvas: https://claude.ai/artifact/77K6hC1JmYQwwCn2YtJ6iv
- Earlier dark mockup: `/design/mockup.html` — **superseded for visual style**; still a reference for the member flow's screen list and structure only
- Code review checklist: `/docs/code-review-checklist.md`
- Feature backlog: `/docs/features.md`; one folder per feature in `/specs/` (see Feature workflow below)

Don't duplicate their content here — read them when you need the detail. This file only holds the facts that should apply to every session by default.

## Key facts to always keep in mind
- Not native — never suggest native iOS/Android code. Native tooling (Xcode/Android Studio) is only touched for the final build/sign/publish step via Capacitor.
- Three user flows: public marketing site (no login), customer flow (logged in), admin/coach flow (logged in, separate role)
- Daily challenge content unlocks **server-side**, gated by date/day-count — not just hidden in the UI
- The visual style is the **landing-v2 direction** for the whole app (public site, admin panel and member screens): light warm ground, near-black, logo orange; Archivo + Inter for English, Cairo + IBM Plex Sans Arabic for Arabic. Tokens are in `/docs/architecture.md` (Styling). Follow it rather than the old dark mockup or a new style. Member screens have not been redesigned in it yet — design them in this style, using `/design/mockup.html` only for structure.
- The public site and admin panel are **bilingual: Arabic (RTL) and English (LTR)**. All copy lives in translation files, never hardcoded in components. Use CSS logical properties (`margin-inline-start`, not `margin-left`), set `dir` per language, mirror directional icons, and never use letter-spacing or uppercase on Arabic text.

## Current build state
- Architecture is fully decided (see `/docs/architecture.md` decisions log) — stack: React + Vite + Capacitor + Supabase + YouTube video embeds
- Project scaffold in place (backlog 000): routing, data layer on mock data, i18n, tokens, lint, tests, CI. No product features built yet
- Design references: `/design/landing-v2/` (current) and `/design/mockup.html` (old dark direction, member-flow structure only). Neither is production code.
- Build order: frontend first on mock data (public site, then admin panel), Supabase after — see the 2026-12-11 decision log entry

## Open questions — do not silently assume answers
- Can a customer join multiple challenges simultaneously, or one at a time?
- Does the loyalty/achievement mechanic persist across challenges, or reset each time?
- Is there a payment/subscription layer, or is access free once registered?

If a task depends on one of these, stop and ask rather than picking an answer.

## Feature workflow — the standard for all product work
Every product feature follows this, one feature at a time. (Setup and tooling work stays a plain `chore/` branch.)

1. **Backlog.** Features are listed in build order in `/docs/features.md`. Pick the next one with status `Next`.
2. **Branch.** Create `feature/NNN-short-name` from `main` (NNN = the feature's number in the backlog).
3. **Spec.** Run `/speckit-specify` with the feature brief. Spec Kit creates the feature's folder `specs/NNN-short-name/` with `spec.md`. Run `/speckit-clarify` until no open questions remain. If `.specify/feature.json` doesn't point at this folder, set it before any other `/speckit-*` command.
4. **Design.** Screens are designed outside the repo, then exported into `specs/NNN-short-name/design/` and linked in the spec's **Design** section. If the design changes what the feature does, update `spec.md` first.
5. **Build.** `/speckit-plan` → `/speckit-tasks` → `/speckit-analyze` (fix anything it flags) → `/speckit-implement`. Implement only this feature's tasks — anything outside the spec goes back to the backlog, not into this branch.
6. **Review and merge.** Run `/docs/code-review-checklist.md` against the spec, open a PR, merge. Set the feature's status in `/docs/features.md` to `Done`.

One feature folder = one branch = one PR. Don't start the next feature until the current one is merged.

### Who runs the Spec Kit steps
- **Only the user starts a `/speckit-*` step.** Never run one yourself, chain several in one go, or treat "run /speckit-plan" written inside a longer prompt as permission: finish the step the user typed, report what it produced, and stop. The user reads the output and types the next command.
- **No step is skipped.** Every feature, and every change to a feature that is already merged (however small), goes specify → clarify → plan → tasks → analyze → implement. A change to a merged feature updates that feature's existing `specs/NNN-short-name/` folder on a new branch; it is never "just implement".
- **No code without tasks.** Don't edit `src/` for a feature until its `tasks.md` exists and covers the change. If a request would mean writing code before that, say so and ask the user to run the missing step.
- **Say which step you're in.** Start every reply during feature work with the current step (e.g. "Step: /speckit-tasks — done"), and end with the next command the user should type.

## Branching & code review — mandatory, not optional
- Every feature/fix is done on its own branch (`feature/xxx`, `fix/xxx`, `chore/xxx`) — never commit directly to `main`
- Before any branch is merged to `main`, run through `/docs/code-review-checklist.md` in full. This includes confirming RLS policies are in place for any new/changed table, a migration file exists for any schema change, no secrets or debug leftovers are present, and the change matches the spec/scope it was built against.
- Prefer reviewing a branch from a **fresh session** rather than the same session that wrote it — a second pass catches what the original session's blind spots missed. If asked to review a branch, treat it as a real review: check it against the spec and the checklist, don't just confirm it runs.
- Database schema changes are always made via a tracked migration file in `supabase/migrations/`, never via hand-edits in the Supabase dashboard.

## Non-negotiable technical rules
These come from `/docs/architecture.md` and apply to every session. Do not deviate without raising it first.

- **Day-unlock is computed server-side**, anchored to the customer's local midnight of (enrollment date + N−1 days). The client may hide locked days for UX but must never be what enforces the gate.
- **All timestamps are `timestamptz` in UTC.** Customer timezone lives on their profile as an IANA string.
- **RLS on every table, no exceptions.** A new table without an RLS policy is an incomplete table.
- **Schema changes only via migration files** in `supabase/migrations/` — never hand-edits in the Supabase dashboard. Apply to `dev` first, then `prod`.
- **Soft deletes** (`deleted_at`) on any table customer history depends on. Never hard-delete a challenge or day.
- **Validation via shared Zod schemas** in `lib/`, enforced server-side. Client-side validation is UX, never a security control.
- **Server state goes through TanStack Query**, not hand-rolled `useEffect` fetching. Local UI state uses `useState`. No global state library without raising it first.
- **YouTube embeds are lazy-loaded** (thumbnail + play button until clicked), never rendered as full iframes on page load.
- **Tests are required** for day-unlock calculation, progress/streak computation, achievement triggers, and RLS behaviour. Not required for general UI rendering.
- **Never log secrets, tokens, or personal data** to console or Sentry.

## Working style
- Propose options with tradeoffs before implementing anything architecturally significant
- Keep `/docs/architecture.md`'s Key Architectural Decisions Log updated when a real decision gets made (date + rationale)
- Favor simplicity and clarity — this is a consumer-facing fitness product, not an internal tool
- Don't modify `/design/mockup.html` or `/design/landing-v2/` — treat them as references, not files to build on top of directly
