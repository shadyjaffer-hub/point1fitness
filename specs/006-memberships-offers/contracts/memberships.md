# Contract: Memberships & offers

Supersedes the Section, Bar-link and menu parts of `specs/005-offers/contracts/offers.md`. 005's Content rules (read through `useOffers`/`useLiveOffers`, never filter by date in components, first-paint prefetch) still hold.

## Content

- Plans and perks: `src/lib/schemas/memberships.ts` (`membershipsSchema`), read only through `useMemberships()` (`queryKeys.memberships`) → `fetchMemberships()` in `src/lib/api/memberships.ts`. Components never import the JSON.
- `isMembershipsAbsent(query)`: true once settled with no plans (error with no earlier data, or empty). The section and `useMenuSections` both use it.
- Offers: `useLiveOffers()` as in 005. Offer plan entries refer to plans by `planId`; components join them only through `resolveOfferPlans(offer, plans)`.
- Moving to Supabase replaces only the bodies of the fetch functions.

## Section

- `SECTION_IDS.memberships` = `memberships`, in `PAGE_SECTIONS` right after `transformations`, label `sections.memberships` ("Memberships" / "الاشتراكات"). `SECTION_IDS.offers` and its entry are removed.
- `HomePage` renders `<Memberships />` right after `<Transformations />`.
- `<section id="memberships" aria-labelledby=…>`; h2 = `memberships.headline`; plan names h3.
- Registering the id switches the hero's "See memberships" button and the services strip's "Gym membership" tile to `#memberships` (002 and 003 contracts). While the plans data is absent the section is not rendered; those links then point to nothing — acceptable on mock data; revisit with Supabase.

| Plans | Live offers | Renders |
|---|---|---|
| pending | — | heading row, `aria-busy`, placeholder |
| absent | — | nothing; menu hides "Memberships" |
| loaded | 0 | "Starting from", regular cards, perks |
| loaded | 1 | strip (no tabs), cards with offer prices for included plans, terms, perks |
| loaded | 2+ | strip with tabs (soonest first, selected), selected offer drives cards/terms |

## Offer bar

- Unchanged from 005 except the link: "See the offer" → `#memberships`, and it dispatches `SHOW_SOONEST_OFFER_EVENT`, now exported from `src/routes/public/memberships/Memberships.tsx`.

## WhatsApp

- Card button: `useWhatsAppLink(undefined, { messageKey: 'whatsapp.message.plan', values: { plan } })`, or `whatsapp.message.planOffer` with `{ plan, offer }` when the card's plan is in the selected offer.

## Menus

- `useMenuSections()`: the offers rule is removed; `memberships` is hidden when `isMembershipsAbsent`.
