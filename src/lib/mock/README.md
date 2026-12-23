# Mock data

Dummy JSON used until Supabase is connected (see the 2026-12-11 build-order decision in
`docs/architecture.md`). Screens never import these files: they call the fetch functions in
`src/lib/api/` through TanStack Query hooks in `src/hooks/`. Swapping a fetch function's body
for a Supabase query is the only change needed when the real data source arrives.

None of this data is real. Don't put real customer or lead details here.

`transformations.json`: Arabic results start with the number ("8 كيلو أقل", not "−8 كيلو"), because a leading
"−"/"+" shows on the wrong side of the digits in right-to-left text (specs/004-transformations/data-model.md).

`memberships.json` (006): the membership plans (the only place regular prices live) and the "Every membership
includes" perks. `offers.json` refers to plans by `planId`; `mockData.test.ts` checks every reference resolves.

`onlineCoaching.json` (012): the online coaching section. `monthlyPrice` is the only place that price lives
(1,500, confirmed 2026-12-22).

`gym.json` → `apps` (012): the coaching app's real store links. Clear one (`""`) to hide its badge everywhere.

`coaches.json` (008): sample coaches from the design, not the studio's team. The real names, roles and photos must
replace them before the site is promoted.
