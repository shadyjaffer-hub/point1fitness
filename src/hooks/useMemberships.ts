import { queryOptions, useQuery } from '@tanstack/react-query';
import { queryKeys } from '../lib/api/queryKeys';
import { hasSettled } from './hasSettled';

/**
 * Shared by useMemberships and the public layout's route, which fetches plans with the offers
 * (src/routes/router.tsx) so the offer bar knows in its first render whether an offer changes any
 * plan (useShownOffer). The API module is imported on demand, as for offers.
 */
export const membershipsQueryOptions = queryOptions({
  queryKey: queryKeys.memberships,
  queryFn: async () => (await import('../lib/api/memberships')).fetchMemberships(),
});

export function useMemberships() {
  return useQuery(membershipsQueryOptions);
}

/**
 * True once the memberships have settled with no plans to show: failed with no earlier data (the
 * schema requires at least one plan, so "loaded empty" can't happen). The section and the menu
 * (useMenuSections) both use this, so they never disagree (contracts/memberships.md).
 */
export function isMembershipsAbsent(query: ReturnType<typeof useMemberships>): boolean {
  return hasSettled(query) && !query.data?.plans.length;
}
