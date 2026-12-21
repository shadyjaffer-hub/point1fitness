# Data Model: Landing Page Services Strip

No stored data. The tiles are fixed in code for v1 (`docs/scope.md`: "The services strip stays fixed in code"). The only runtime data is the studio's WhatsApp number from the existing gym-info record (001).

## ServiceTile (code constant, `src/routes/public/home/serviceTiles.ts`)

| Field | Type | Notes |
|---|---|---|
| `service` | `Service` (existing Zod enum) | One of `personalTraining`, `gymMembership`, `classes`, `nutritionPlans`, `womenOnlyHours`. Also the key for the tile label `servicesStrip.tiles.<service>` and the in-sentence name `services.<service>` |
| `icon` | icon component | Person, Dumbbell, People, Apple, Female |
| `messageKey` | translation key, optional | Only `classes`: `whatsapp.message.classesSchedule`. Others use the shared service message |
| `section` | `SECTION_IDS` value, optional | Only `gymMembership` → `memberships`, `womenOnlyHours` → `women-only` |

Fixed order (FR-002): personalTraining, gymMembership, classes, nutritionPlans, womenOnlyHours.

**Rule**: a tile has no `section`, or a `section` plus a WhatsApp fallback; never neither.

## TileTarget (derived, `resolveTileTarget(tile, sections)`)

```text
{ kind: 'section', href: '#<id>' }            — tile.section is in the registry
{ kind: 'whatsapp', service, messageKey? }    — otherwise
```

The WhatsApp href itself is built later by `useWhatsAppLink(service, { messageKey })`; `undefined` while the number loads → the tile is inert.

### State transition (per section tile)

```text
section not registered ──(006/007 registers it)──▶ section registered
   target: WhatsApp                                   target: #section
```

## PageSection (existing, 001)

Adds `{ id: 'services', labelKey: 'sections.services' }` as the first entry in `PAGE_SECTIONS`. `SECTION_IDS` constants are added alongside.
