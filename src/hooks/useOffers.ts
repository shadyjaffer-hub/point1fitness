import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchOffers } from '../lib/api/offers';
import { queryKeys } from '../lib/api/queryKeys';
import { liveOffers, nextBoundary, type LiveOffer } from '../lib/offers';

export function useOffers() {
  return useQuery({ queryKey: queryKeys.offers, queryFn: fetchOffers });
}

/** Longest single wait; the timer re-arms after it, so far-off boundaries and clock drift are fine. */
const MAX_WAIT_MS = 86_400_000;

export interface LiveOffersResult {
  /** Live offers, soonest end first. Empty while loading, on error, or when none is live. */
  offers: LiveOffer[];
}

/**
 * The offers live right now (specs/005-offers/contracts/offers.md). Re-renders at the next moment
 * an offer starts or ends, so an offer appears or disappears without a reload (FR-003). The bar,
 * the section and the menu all read this, so they never disagree. Components never filter offers
 * by date themselves.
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

  const offers = useMemo(() => (data ? liveOffers(data, now) : []), [data, now]);
  return { offers };
}
