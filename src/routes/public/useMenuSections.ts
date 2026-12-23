import { isCoachesAbsent, useCoaches } from '../../hooks/useCoaches';
import { isWomenOnlyAbsent, useGymInfo } from '../../hooks/useGymInfo';
import { isMembershipsAbsent, useMemberships } from '../../hooks/useMemberships';
import { isOnlineCoachingAbsent, useOnlineCoaching } from '../../hooks/useOnlineCoaching';
import { isTransformationsAbsent, useTransformations } from '../../hooks/useTransformations';
import { PAGE_SECTIONS, SECTION_IDS, type PageSection } from './sections';

/**
 * The sections the header and footer menus and the services strip link to: PAGE_SECTIONS minus
 * any section whose content isn't on the page, so a link never points at a missing section
 * (specs/004-transformations/contracts/transformations.md,
 * specs/006-memberships-offers/contracts/memberships.md,
 * specs/007-women-only-hours/contracts/women-only.md,
 * specs/012-online-coaching/contracts/online-coaching.md,
 * specs/008-coaches/contracts/coaches.md).
 *
 * - transformations (004), memberships (006) and coaches (008): hidden once their data settles with nothing to
 *   show (failed with no earlier data, or empty); kept while loading. Same rule as each section.
 * - online-coaching (012): hidden once its content has failed to load; kept while loading.
 * - women-only (007): the same, from gym info's sessions.
 * - There is no "Offers" item: 005's Offers section was merged into Memberships (006).
 *
 * It runs in the public layout, so every public route loads these queries. Free on mock data;
 * revisit when they become Supabase requests.
 *
 * The hero's jump link still reads the static PAGE_SECTIONS (whether Memberships is *registered*).
 */
export function useMenuSections(): readonly PageSection[] {
  const transformations = useTransformations();
  const onlineCoaching = useOnlineCoaching();
  const memberships = useMemberships();
  const gymInfo = useGymInfo();
  const coaches = useCoaches();
  const hidden = new Set<string>();
  if (isTransformationsAbsent(transformations)) hidden.add(SECTION_IDS.transformations);
  if (isOnlineCoachingAbsent(onlineCoaching)) hidden.add(SECTION_IDS.onlineCoaching);
  if (isMembershipsAbsent(memberships)) hidden.add(SECTION_IDS.memberships);
  if (isWomenOnlyAbsent(gymInfo)) hidden.add(SECTION_IDS.womenOnly);
  if (isCoachesAbsent(coaches)) hidden.add(SECTION_IDS.coaches);
  if (hidden.size === 0) return PAGE_SECTIONS;
  return PAGE_SECTIONS.filter((section) => !hidden.has(section.id));
}
