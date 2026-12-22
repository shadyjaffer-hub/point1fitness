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

`onlineCoaching.json` (012): the online coaching section. `monthlyPrice` (1,500) is a placeholder until the gym
confirms it, and it is the only place that price lives.
