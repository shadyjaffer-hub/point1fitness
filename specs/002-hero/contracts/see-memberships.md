# Contract: "See memberships" and the Memberships section

- The Memberships section (006) MUST register itself in `PAGE_SECTIONS` with **`id: 'memberships'`** and render with `id="memberships"`.
- While no `memberships` entry is registered, the hero's "See memberships" button opens WhatsApp with the `gymMembership` service message (new tab). Once 006 registers the entry, the button becomes an in-page `#memberships` link. 006 changes nothing in the hero.
- `SeeMembershipsButton` takes `sections` (default `PAGE_SECTIONS`), so tests cover both modes with test-only sections.
