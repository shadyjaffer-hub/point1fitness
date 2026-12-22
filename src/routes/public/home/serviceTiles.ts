import type { ComponentType, SVGProps } from 'react';
import type { ParseKeys } from 'i18next';
import {
  AppleIcon,
  DumbbellIcon,
  FemaleIcon,
  PeopleIcon,
  PersonIcon,
} from '../../../components/icons';
import type { Service } from '../../../lib/schemas/service';
import { SECTION_IDS, type PageSection } from '../sections';

type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

/**
 * One tile of the services strip (specs/003-services-strip/data-model.md › ServiceTile).
 * A tile with a `section` jumps there while that section is on the page, and opens WhatsApp otherwise.
 */
export interface ServiceTile {
  /** Label: servicesStrip.tiles.<service>. In-sentence name for messages: services.<service>. */
  service: Extract<
    Service,
    'personalTraining' | 'gymMembership' | 'classes' | 'nutritionPlans' | 'womenOnlyHours'
  >;
  icon: ComponentType<Omit<SVGProps<SVGSVGElement>, 'children'>>;
  /** Replaces the shared service message (classes only). */
  messageKey?: ParseKeys;
  section?: SectionId;
}

/** Fixed for v1 (docs/scope.md), in this order (FR-002). */
export const SERVICE_TILES: readonly ServiceTile[] = [
  { service: 'personalTraining', icon: PersonIcon },
  { service: 'gymMembership', icon: DumbbellIcon, section: SECTION_IDS.memberships },
  { service: 'classes', icon: PeopleIcon, messageKey: 'whatsapp.message.classesSchedule' },
  { service: 'nutritionPlans', icon: AppleIcon },
  { service: 'womenOnlyHours', icon: FemaleIcon, section: SECTION_IDS.womenOnly },
];

export type TileTarget =
  | { kind: 'section'; href: `#${string}` }
  | { kind: 'whatsapp'; service: ServiceTile['service']; messageKey?: ParseKeys };

/** Where a tile leads, given the sections currently on the page (FR-008 – FR-010). */
export function resolveTileTarget(tile: ServiceTile, sections: readonly PageSection[]): TileTarget {
  if (tile.section && sections.some((section) => section.id === tile.section)) {
    return { kind: 'section', href: `#${tile.section}` };
  }
  return { kind: 'whatsapp', service: tile.service, messageKey: tile.messageKey };
}
