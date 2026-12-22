import { useEffect, useMemo, useState } from 'react';
import { queryOptions, useQuery } from '@tanstack/react-query';
import { queryKeys } from '../lib/api/queryKeys';
import { liveOffers, nextBoundary, type LiveOffer } from '../lib/offers';

/**
 * Shared by useOffers and the public layout's route, which fetches offers while the layout's code
 * loads (src/routes/router.tsx). The API module is imported on demand so the offers data and its
 * schema stay out of the app's entry bundle.
 */
export const offersQueryOptions = queryOptions({
  queryKey: queryKeys.offers,
  queryFn: async () => (await import('../lib/api/offers')).fetchOffers(),
});

export function useOffers() {
  return useQuery(offersQueryOptions);
}

/**
 * Longest single wait before re-reading the clock. Timers can fire late (a sleeping phone, a
 * frozen tab, a changed clock), so the hook never trusts one for long.
 */
const MAX_WAIT_MS = 60_000;

export interface LiveOffersResult {
  /** Live offers, soonest end first. Empty while loading, on error, or when none is live. */
  offers: LiveOffer[];
}

/**
 * The offers live right now (specs/005-offers/contracts/offers.md). Re-renders at the next moment
 * an offer starts or ends, and when the page becomes visible again, so an offer appears or
 * disappears without a reload (FR-003). The bar and the Memberships section's offer strip (006)
 * both read this, so they never disagree. Components never filter offers by date themselves.
 */
export function useLiveOffers(): LiveOffersResult {
  const { data } = useOffers();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!data) return;
    const boundary = nextBoundary(data, Date.now());
    if (boundary === undefined) return;
    const wait = Math.min(Math.max(boundary - Date.now(), 0), MAX_WAIT_MS);
    const timer = setTimeout(() => setNow(Date.now()), wait);
    return () => clearTimeout(timer);
  }, [data, now]);

  // Back on the page after sleep or a background tab: the boundary timer may not have run yet.
  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === 'visible') setNow(Date.now());
    };
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  const offers = useMemo(() => (data ? liveOffers(data, now) : []), [data, now]);
  return { offers };
}
