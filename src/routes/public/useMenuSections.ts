import { isTransformationsAbsent, useTransformations } from '../../hooks/useTransformations';
import { PAGE_SECTIONS, SECTION_IDS, type PageSection } from './sections';

/**
 * The sections the header and footer menus link to: PAGE_SECTIONS minus any section whose
 * content has settled as absent, so a menu link never points at a section that isn't on the page
 * (specs/004-transformations/contracts/transformations.md).
 *
 * - transformations (004): hidden once its data loads empty, or fails with no earlier data; kept
 *   while loading. Same rule as the section (isTransformationsAbsent).
 * - 005 Offers adds its "only while an offer runs" condition here.
 *
 * It runs in the public layout, so every public route loads the transformations query. Free on
 * mock data; revisit when it becomes a Supabase request (or when 005 adds its condition).
 *
 * Whether a section is *registered* (the services strip's and the hero's jump links) still reads
 * the static PAGE_SECTIONS.
 */
export function useMenuSections(): readonly PageSection[] {
  const transformations = useTransformations();
  if (!isTransformationsAbsent(transformations)) return PAGE_SECTIONS;
  return PAGE_SECTIONS.filter((section) => section.id !== SECTION_IDS.transformations);
}
