import type { UseQueryResult } from '@tanstack/react-query';

/**
 * True once a query's first load has finished, well or badly, and from then on. `isPending` alone
 * isn't enough: retrying a query that failed with no data sets it back to pending, so a section
 * hidden after a failure would come back for a moment every time the visitor returned to the tab.
 */
export function hasSettled(query: Pick<UseQueryResult, 'isPending' | 'errorUpdateCount'>): boolean {
  return !query.isPending || query.errorUpdateCount > 0;
}
