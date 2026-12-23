import { useQuery } from '@tanstack/react-query';
import { fetchCoaches } from '../lib/api/coaches';
import { queryKeys } from '../lib/api/queryKeys';
import { hasSettled } from './hasSettled';

export function useCoaches() {
  return useQuery({ queryKey: queryKeys.coaches, queryFn: fetchCoaches });
}

/**
 * True once the coaches have settled with nothing to show: loaded empty, or failed with no
 * earlier data. The section and the menu (useMenuSections) both use this, so they never disagree.
 */
export function isCoachesAbsent(query: ReturnType<typeof useCoaches>): boolean {
  return hasSettled(query) && !query.data?.length;
}
