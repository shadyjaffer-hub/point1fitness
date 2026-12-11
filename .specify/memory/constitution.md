# Point 1 Fitness Constitution

This constitution does not restate rules. It binds five sections across
[`CLAUDE.md`](../../CLAUDE.md), [`docs/scope.md`](../../docs/scope.md), and
[`docs/architecture.md`](../../docs/architecture.md) (repository root) as the project's
governing principles, so that there is one copy of each rule and nothing here can drift out of
step with it.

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

### III. Quality Targets

The **"Non-Functional Requirements"** section of `docs/scope.md` is a principle of this
constitution, as written there at the time of reading.

- Every spec and plan MUST meet every target in that section.
- As with Principle I, changes to that section take effect here immediately, with no edit to
  this file.

### IV. Architecture Baseline

`docs/architecture.md` — stack, folder structure, data model, and timezone/unlock rules — is a
principle of this constitution, as written there at the time of reading.

- Plans MUST use the decided structure in that document, not a template's generic layouts.
- Any deviation MUST be raised with the user before work proceeds, as Principle I requires for
  the non-negotiable technical rules.
- As with Principle I, changes to that document take effect here immediately, with no edit to
  this file.

### V. Design Direction

The design tokens and **"Design Priority"** section in `CLAUDE.md` and `docs/scope.md` are a
principle of this constitution, as written there at the time of reading, with
`design/mockup.html` as the visual reference.

- Specs, plans, and implementations MUST follow that direction rather than introducing a new
  visual style.
- As with Principle I, changes to those sections take effect here immediately, with no edit to
  this file.

## Governance

- **Source of truth.** Each principle's referenced document is authoritative for that
  principle. If this file and a referenced document ever appear to disagree, the referenced
  document wins and this file is the one to correct.
- **Constitution Check (plan gate).** When `/speckit-plan` runs its Constitution Check, it MUST
  read all five referenced sources fresh (`CLAUDE.md`, `docs/scope.md`, `docs/architecture.md`,
  and `design/mockup.html` for Principle V) and evaluate the plan against each principle
  individually. Anything the plan cannot satisfy is recorded in the plan's Complexity Tracking
  table and raised with the user before the plan proceeds.
- **Amending a principle.** Edit the relevant source document (`CLAUDE.md`, `docs/scope.md`, or
  `docs/architecture.md`) on its own branch, via the normal review process in Principle II.
  Where the change reflects an architectural decision, also record it in the Key Architectural
  Decisions Log in `docs/architecture.md`.
- **Amending this file.** Needed only when the binding itself changes (e.g. a section is
  renamed, added to or removed from the constitution). Versioning applies to this file only:
  MAJOR when a bound section is removed or the precedence rule changes, MINOR when a section
  is added, PATCH for wording. Rule-level history lives in the git history of `CLAUDE.md`.
- **Out of scope.** The "Open questions" in `CLAUDE.md` are not principles. Features that
  depend on them MUST stop and ask, per `CLAUDE.md`.

**Version**: 1.1.0 | **Ratified**: 2026-12-11 | **Last Amended**: 2026-12-11
