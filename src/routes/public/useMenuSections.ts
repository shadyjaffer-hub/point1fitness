import { useTransformations } from '../../hooks/useTransformations';
import { PAGE_SECTIONS, SECTION_IDS, type PageSection } from './sections';

/**
 * The sections the header and footer menus link to: PAGE_SECTIONS minus any section whose
 * content has settled as absent, so a menu link never points at a section that isn't on the page
 * (specs/004-transformations/contracts/transformations.md).
 *
 * - transformations (004): hidden once its data loads empty or fails; kept while loading.
 * - 005 Offers adds its "only while an offer runs" condition here.
 *
 * Whether a section is *registered* (the services strip's and the hero's jump links) still reads
 * the static PAGE_SECTIONS.
 */
export function useMenuSections(): readonly PageSection[] {
  const transformations = useTransformations();
  const transformationsAbsent =
    transformations.isError || (transformations.isSuccess && transformations.data.length === 0);

  if (!transformationsAbsent) return PAGE_SECTIONS;
  return PAGE_SECTIONS.filter((section) => section.id !== SECTION_IDS.transformations);
}
