import { useQuery } from '@tanstack/react-query';
import { fetchMemberships } from '../lib/api/memberships';
import { queryKeys } from '../lib/api/queryKeys';

export function useMemberships() {
  return useQuery({ queryKey: queryKeys.memberships, queryFn: fetchMemberships });
}

/**
 * True once the memberships have settled with no plans to show: failed with no earlier data (the
 * schema requires at least one plan, so "loaded empty" can't happen). The section and the menu
 * (useMenuSections) both use this, so they never disagree (contracts/memberships.md).
 */
export function isMembershipsAbsent(query: ReturnType<typeof useMemberships>): boolean {
  return !query.isPending && !query.data?.plans.length;
}
