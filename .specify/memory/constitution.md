# Point 1 Fitness Constitution

This constitution does not restate rules. It binds two sections of
[`CLAUDE.md`](../../CLAUDE.md) (repository root) as the project's governing principles, so that
there is one copy of each rule and nothing here can drift out of step with it.

## Core Principles

### I. Non-negotiable Technical Rules

Every bullet in the **"Non-negotiable technical rules"** section of `CLAUDE.md` is a principle
of this constitution, as written there at the time of reading. Each bullet is a MUST.

- Specs, plans, tasks and implementations MUST comply with every bullet in that section.
- A deviation MUST be raised with the user before work proceeds, as that section requires.
  It is never decided silently by the agent writing the plan or code.
- Bullets added to, changed in or removed from that section take effect here immediately,
  with no edit to this file.

### II. Branching & Code Review

Every rule in the **"Branching & code review — mandatory, not optional"** section of
`CLAUDE.md` is a principle of this constitution, including the review checklist that section
points to (`docs/code-review-checklist.md`).

- No branch merges to `main` without satisfying that section and that checklist in full.
- As with Principle I, changes to that section take effect here immediately.

## Governance

- **Source of truth.** `CLAUDE.md` is authoritative. If this file and `CLAUDE.md` ever appear
  to disagree, `CLAUDE.md` wins and this file is the one to correct.
- **Constitution Check (plan gate).** When `/speckit-plan` runs its Constitution Check, it MUST
  read both referenced sections of `CLAUDE.md` fresh and evaluate the plan against each bullet
  individually. Any bullet the plan cannot satisfy is recorded in the plan's Complexity
  Tracking table and raised with the user before the plan proceeds.
- **Amending a principle.** Edit the relevant section of `CLAUDE.md` on its own branch, via the
  normal review process in Principle II. Where the change reflects an architectural decision,
  also record it in the Key Architectural Decisions Log in `docs/architecture.md`.
- **Amending this file.** Needed only when the binding itself changes (e.g. a section is
  renamed, added to or removed from the constitution). Versioning applies to this file only:
  MAJOR when a bound section is removed or the precedence rule changes, MINOR when a section
  is added, PATCH for wording. Rule-level history lives in the git history of `CLAUDE.md`.
- **Out of scope.** The "Open questions" in `CLAUDE.md` are not principles. Features that
  depend on them MUST stop and ask, per `CLAUDE.md`.

**Version**: 1.0.0 | **Ratified**: 2026-12-11 | **Last Amended**: 2026-12-11
