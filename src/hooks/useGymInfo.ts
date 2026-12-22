import { useQuery } from '@tanstack/react-query';
import { fetchGymInfo } from '../lib/api/gym';
import { queryKeys } from '../lib/api/queryKeys';
import { hasSettled } from './hasSettled';

export function useGymInfo() {
  return useQuery({ queryKey: queryKeys.gymInfo, queryFn: fetchGymInfo });
}

/**
 * True once gym info has settled with no women-only sessions to show: none in the data, or failed
 * with no earlier data. The section and the menus (useMenuSections) both use this, so they never
 * disagree (specs/007-women-only-hours/contracts/women-only.md).
 */
export function isWomenOnlyAbsent(query: ReturnType<typeof useGymInfo>): boolean {
  return hasSettled(query) && !query.data?.womenOnlyHours.length;
}
