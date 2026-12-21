# Mock data

Dummy JSON used until Supabase is connected (see the 2026-12-11 build-order decision in
`docs/architecture.md`). Screens never import these files: they call the fetch functions in
`src/lib/api/` through TanStack Query hooks in `src/hooks/`. Swapping a fetch function's body
for a Supabase query is the only change needed when the real data source arrives.

None of this data is real. Don't put real customer or lead details here.
