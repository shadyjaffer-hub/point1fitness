/** Every TanStack Query key in one place, so cache invalidation stays consistent. */
export const queryKeys = {
  gymInfo: ['gym-info'] as const,
  heroContent: ['hero-content'] as const,
  transformations: ['transformations'] as const,
  onlineCoaching: ['online-coaching'] as const,
  offers: ['offers'] as const,
  memberships: ['memberships'] as const,
  coaches: ['coaches'] as const,
};
