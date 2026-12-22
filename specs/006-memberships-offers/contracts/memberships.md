# Contract: Memberships & offers

Supersedes the Section, Bar-link and menu parts of `specs/005-offers/contracts/offers.md`. 005's Content rules (read through `useOffers`/`useLiveOffers`, never filter by date in components, first-paint prefetch) still hold.

## Content

- Plans and perks: `src/lib/schemas/memberships.ts` (`membershipsSchema`), read only through `useMemberships()` (`queryKeys.memberships`) → `fetchMemberships()` in `src/lib/api/memberships.ts`. Components never import the JSON.
- `isMembershipsAbsent(query)`: true once settled with no plans (error with no earlier data, or empty). The section and `useMenuSections` both use it.
- Offers: `useLiveOffers()` as in 005, narrowed by `useShownOffer()`: the soonest-ending live offer that changes at least one plan, plus its resolved plans. The bar and the section both read `useShownOffer()`. Offer plan entries refer to plans by `planId`; they are joined only through `resolveOfferPlans(offer, plans)`. Each entry needs a discount or bonus months (schema).
- Moving to Supabase replaces only the bodies of the fetch functions.

## Section

- `SECTION_IDS.memberships` = `memberships`, in `PAGE_SECTIONS` right after `transformations`, label `sections.memberships` ("Memberships" / "الاشتراكات"). `SECTION_IDS.offers` and its entry are removed.
- `HomePage` renders `<Memberships />` right after `<Transformations />`.
- `<section id="memberships" aria-labelledby=…>`; h2 = `memberships.headline`; plan names h3.
- Registering the id switches the hero's "See memberships" button and the services strip's "Gym membership" tile to `#memberships` (002 and 003 contracts). While the plans data is absent the section is not rendered; those links then point to nothing — acceptable on mock data; revisit with Supabase. The offer bar is hidden in that case (it would advertise an offer whose prices can't be shown).

| Plans | Live offers | Renders |
|---|---|---|
| pending | — | heading row, `aria-busy`, placeholder |
| absent | — | nothing; menu hides "Memberships" |
| loaded | 0 | "Starting from", regular cards, perks |
| loaded | 1+ | strip for the soonest-ending live offer (the bar's), cards with offer prices for included plans, terms, perks; no tabs |

## Offer bar

- Unchanged from 005 except the link: "See the offer" → `#memberships`, a plain link (005's `SHOW_SOONEST_OFFER_EVENT` is removed: the section always shows the bar's offer).

## WhatsApp

- Card button: `useWhatsAppLink(undefined, { messageKey: 'whatsapp.message.plan', values: { plan } })`, or `whatsapp.message.planOffer` with `{ plan, offer }` when the card's plan is in the live offer shown.

## Menus

- `useMenuSections()`: the offers rule is removed; `memberships` is hidden when `isMembershipsAbsent`.
