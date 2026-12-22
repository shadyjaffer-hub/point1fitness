# Contract: Offers

## Content

- Schema: `src/lib/schemas/offers.ts` (`offersSchema`; see `data-model.md`).
- Read only through `useOffers()` (TanStack Query, `queryKeys.offers`) → `fetchOffers()` in `src/lib/api/offers.ts`. Components never import `offers.json`.
- Components use `useLiveOffers()`, never filter by date themselves. It returns `{ offers: LiveOffer[] }` (empty while loading, on error and when none is live, which the bar, section and menu all treat the same; see the table below), `LiveOffer` = offer + `endsAt`, sorted soonest end first, and re-renders at the next start/end boundary.
- Moving to Supabase replaces only the body of `fetchOffers()` (the server may already drop non-live offers; the client filter stays as a second check).
- **First paint (FR-020)**: the public layout's route (`src/routes/router.tsx`) waits for its code and `appQueryClient.prefetchQuery(offersQueryOptions)` together, so the bar is in the layout's first render. `offersQueryOptions` (in `useOffers.ts`) imports the API module on demand, keeping the offers data and Zod out of the entry bundle. With Supabase this holds the public page's first paint until the offers request returns; keep that request small (live offers only).

## Section

- `SECTION_IDS.offers` = `offers`, in `PAGE_SECTIONS` after `transformations`, label `sections.offers`.
- `HomePage` renders `<Offers />` right after `<Transformations />`; 006 Memberships goes after it.
- `<section id="offers" aria-labelledby=…>`; the selected offer's name is the `h2`.

| State | Bar | Section | Menu "Offers" |
|---|---|---|---|
| pending | not rendered | not rendered | hidden |
| error | not rendered | not rendered | hidden |
| 0 live | not rendered | not rendered | hidden |
| 1 live | that offer | panel, no tabs | shown |
| 2+ live | soonest end | panel + tabs, soonest selected | shown |

(Unlike 004, nothing is reserved while pending: when no offer runs — most of the time — reserving space would leave a gap.)

## Bar

- `PublicLayout` renders `<OfferBar />` before `<SiteHeader />`, on `/` only.
- Content: name · bar text · countdown (`showCountdown`) or end date · link "See the offer" → `#offers`.
- Clicking "See the offer" dispatches `SHOW_SOONEST_OFFER_EVENT` (exported by `Offers.tsx`); `Offers` then selects the soonest-ending offer (FR-008a, research §12).

## WhatsApp

- `useWhatsAppLink(undefined, { messageKey: 'whatsapp.message.offer', values: { offer: name } })`. `values` is a new optional field, passed to `t(messageKey, values)`; existing calls are unchanged.

## `useMenuSections()`

- Adds: hide `offers` unless `useLiveOffers().offers.length > 0`.
