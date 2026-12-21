import { SECTION_IDS, type PageSection } from '../sections';
import { resolveTileTarget, SERVICE_TILES } from './serviceTiles';

const tile = (service: string) => {
  const found = SERVICE_TILES.find((t) => t.service === service);
  if (!found) throw new Error(`no tile ${service}`);
  return found;
};

// Test-only registry: the real Memberships (006) and Women-only (007) sections don't exist yet.
const withSections: PageSection[] = [
  { id: SECTION_IDS.memberships, labelKey: 'sections.services' },
  { id: SECTION_IDS.womenOnly, labelKey: 'sections.services' },
];

describe('resolveTileTarget', () => {
  it('always sends tiles without a section to WhatsApp', () => {
    for (const service of ['personalTraining', 'classes', 'nutritionPlans']) {
      expect(resolveTileTarget(tile(service), withSections).kind).toBe('whatsapp');
    }
  });

  it('gives classes its schedule message and the others the shared service message', () => {
    expect(resolveTileTarget(tile('classes'), [])).toEqual({
      kind: 'whatsapp',
      service: 'classes',
      messageKey: 'whatsapp.message.classesSchedule',
    });
    expect(resolveTileTarget(tile('personalTraining'), [])).toEqual({
      kind: 'whatsapp',
      service: 'personalTraining',
      messageKey: undefined,
    });
  });

  it('falls back to WhatsApp naming the service while the section is missing', () => {
    expect(resolveTileTarget(tile('gymMembership'), [])).toEqual({
      kind: 'whatsapp',
      service: 'gymMembership',
      messageKey: undefined,
    });
    // Shared service message, not a request for the times (clarification Q2).
    expect(resolveTileTarget(tile('womenOnlyHours'), [])).toEqual({
      kind: 'whatsapp',
      service: 'womenOnlyHours',
      messageKey: undefined,
    });
  });

  it('jumps to the section once it is registered', () => {
    expect(resolveTileTarget(tile('gymMembership'), withSections)).toEqual({
      kind: 'section',
      href: '#memberships',
    });
    expect(resolveTileTarget(tile('womenOnlyHours'), withSections)).toEqual({
      kind: 'section',
      href: '#women-only',
    });
  });

  it('only switches the tile whose section is registered', () => {
    const onlyMemberships = withSections.slice(0, 1);
    expect(resolveTileTarget(tile('gymMembership'), onlyMemberships).kind).toBe('section');
    expect(resolveTileTarget(tile('womenOnlyHours'), onlyMemberships).kind).toBe('whatsapp');
  });
});
