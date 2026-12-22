import { useQuery } from '@tanstack/react-query';
import { fetchTransformations } from '../lib/api/transformations';
import { queryKeys } from '../lib/api/queryKeys';
import { hasSettled } from './hasSettled';

export function useTransformations() {
  return useQuery({ queryKey: queryKeys.transformations, queryFn: fetchTransformations });
}

/**
 * True once the transformations have settled with nothing to show: loaded empty, or failed with
 * no earlier data. A failed background refetch keeps the old data, so the section stays. The
 * section and the menu (useMenuSections) both use this, so they never disagree.
 */
export function isTransformationsAbsent(query: ReturnType<typeof useTransformations>): boolean {
  return hasSettled(query) && !query.data?.length;
}
