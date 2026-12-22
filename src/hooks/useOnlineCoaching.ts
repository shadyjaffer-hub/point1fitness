import { useQuery } from '@tanstack/react-query';
import { fetchOnlineCoaching } from '../lib/api/onlineCoaching';
import { queryKeys } from '../lib/api/queryKeys';
import { hasSettled } from './hasSettled';

export function useOnlineCoaching() {
  return useQuery({ queryKey: queryKeys.onlineCoaching, queryFn: fetchOnlineCoaching });
}

/**
 * True once the content has failed to load with no earlier data to show. The section and the menu
 * (useMenuSections) both use this, so they never disagree.
 */
export function isOnlineCoachingAbsent(query: ReturnType<typeof useOnlineCoaching>): boolean {
  return hasSettled(query) && !query.data;
}
