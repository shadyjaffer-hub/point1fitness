import { useQuery } from '@tanstack/react-query';
import { fetchTransformations } from '../lib/api/transformations';
import { queryKeys } from '../lib/api/queryKeys';

export function useTransformations() {
  return useQuery({ queryKey: queryKeys.transformations, queryFn: fetchTransformations });
}
