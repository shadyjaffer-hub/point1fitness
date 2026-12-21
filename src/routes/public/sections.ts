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
 * Sections on the landing page, in page order. Empty until the section features (002–011)
 * land: each adds its entry here, its label under `sections.<id>` in both translation files,
 * and renders itself in HomePage with id={id}. See specs/001-page-shell/contracts/page-sections.md.
 */
export const PAGE_SECTIONS: readonly PageSection[] = [];

/**
 * The Memberships section's id (006). The hero's "See memberships" button links here once a
 * section with this id is registered, and opens WhatsApp until then
 * (specs/002-hero/contracts/see-memberships.md).
 */
export const MEMBERSHIPS_SECTION_ID = 'memberships';
