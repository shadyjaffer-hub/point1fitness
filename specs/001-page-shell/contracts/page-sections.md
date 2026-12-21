# Contract: Page sections and the menu

How a later section feature (002–011) joins the header and footer menus.

1. Add `{ id, labelKey }` to `PAGE_SECTIONS` in `src/routes/public/sections.ts`, at its page-order position (order in `docs/scope.md`).
2. Add the label to `src/i18n/{ar,en}/common.json` under `sections.<id>`.
3. Render the section with `id={id}` inside `HomePage`.

Menu items in the design: Services, Results (transformations), Offers, Memberships, Women-only, Coaches, Visit us. Offers is added only while an offer runs (decided in 005).

`SectionMenu` takes `sections` as a prop (default `PAGE_SECTIONS`) so tests can pass test-only sections.
