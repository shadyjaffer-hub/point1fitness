import type { ParseKeys } from 'i18next';

/**
 * A landing-page section that appears in the header and footer menus.
 * `id` is the section element's id and the menu link's #anchor.
 */
export interface PageSection {
  id: string;
  labelKey: ParseKeys;
}

/**
 * Ids of landing-page sections that other features link to. One spelling per id, so a link to a
 * section that is renamed fails the build instead of silently falling back.
 * 003's strip jumps to `memberships` (006) and `women-only` (007) while they are on the page
 * (specs/003-services-strip/contracts/services-strip.md). 004 adds `transformations`
 * (menu label "Results"; specs/004-transformations/contracts/transformations.md). 006 registers
 * `memberships` (specs/006-memberships-offers/contracts/memberships.md); 005's separate `offers`
 * section was merged into it. 012 registers `online-coaching`
 * (specs/012-online-coaching/contracts/online-coaching.md), 008 `coaches`
 * (specs/008-coaches/contracts/coaches.md).
 */
export const SECTION_IDS = {
  services: 'services',
  transformations: 'transformations',
  onlineCoaching: 'online-coaching',
  memberships: 'memberships',
  womenOnly: 'women-only',
  coaches: 'coaches',
} as const;

/**
 * Sections on the landing page, in page order. Each section feature (003–011) adds its entry
 * here, its label under `sections.<id>` in both translation files, and renders itself in
 * HomePage with id={id}. See specs/001-page-shell/contracts/page-sections.md. The menus show
 * these through useMenuSections, which leaves out a section with nothing to show (004).
 */
export const PAGE_SECTIONS: readonly PageSection[] = [
  { id: SECTION_IDS.services, labelKey: 'sections.services' }, // 003 services strip
  { id: SECTION_IDS.transformations, labelKey: 'sections.transformations' }, // 004 "Results"
  { id: SECTION_IDS.onlineCoaching, labelKey: 'sections.onlineCoaching' }, // 012 online coaching
  { id: SECTION_IDS.memberships, labelKey: 'sections.memberships' }, // 006 memberships & offers
  { id: SECTION_IDS.womenOnly, labelKey: 'sections.womenOnly' }, // 007 women-only hours
  { id: SECTION_IDS.coaches, labelKey: 'sections.coaches' }, // 008 coaches
];

/**
 * The Memberships section's id (006, registered above). The hero's "See memberships" button links
 * here, and would open WhatsApp if it weren't registered (specs/002-hero/contracts/see-memberships.md).
 * Same id the services strip uses.
 */
export const MEMBERSHIPS_SECTION_ID = SECTION_IDS.memberships;
