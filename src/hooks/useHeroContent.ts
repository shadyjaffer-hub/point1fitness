import { useQuery } from '@tanstack/react-query';
import { fetchHeroContent } from '../lib/api/hero';
import { queryKeys } from '../lib/api/queryKeys';

export function useHeroContent() {
  return useQuery({ queryKey: queryKeys.heroContent, queryFn: fetchHeroContent });
}
