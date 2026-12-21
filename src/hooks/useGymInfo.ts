import { useQuery } from '@tanstack/react-query';
import { fetchGymInfo } from '../lib/api/gym';
import { queryKeys } from '../lib/api/queryKeys';

export function useGymInfo() {
  return useQuery({ queryKey: queryKeys.gymInfo, queryFn: fetchGymInfo });
}
