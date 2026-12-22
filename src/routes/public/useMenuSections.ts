import { useLiveOffers } from '../../hooks/useOffers';
import { isTransformationsAbsent, useTransformations } from '../../hooks/useTransformations';
import { PAGE_SECTIONS, SECTION_IDS, type PageSection } from './sections';

/**
 * The sections the header and footer menus link to: PAGE_SECTIONS minus any section whose
 * content isn't on the page, so a menu link never points at a missing section
 * (specs/004-transformations/contracts/transformations.md, specs/005-offers/contracts/offers.md).
 *
 * - transformations (004): hidden once its data loads empty, or fails with no earlier data; kept
 *   while loading. Same rule as the section (isTransformationsAbsent).
 * - offers (005): shown only while an offer is live (useLiveOffers, same as the section and the
 *   offer bar); hidden while loading, because most of the time no offer runs.
 *
 * It runs in the public layout, so every public route loads these queries. Free on mock data;
 * revisit when they become Supabase requests.
 *
 * Whether a section is *registered* (the services strip's and the hero's jump links) still reads
 * the static PAGE_SECTIONS.
 */
export function useMenuSections(): readonly PageSection[] {
  const transformations = useTransformations();
  const { offers } = useLiveOffers();
  const hidden = new Set<string>();
  if (isTransformationsAbsent(transformations)) hidden.add(SECTION_IDS.transformations);
  if (offers.length === 0) hidden.add(SECTION_IDS.offers);
  if (hidden.size === 0) return PAGE_SECTIONS;
  return PAGE_SECTIONS.filter((section) => !hidden.has(section.id));
}
