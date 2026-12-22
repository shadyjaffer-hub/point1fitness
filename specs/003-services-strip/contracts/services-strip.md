# Contract: Services strip

What other features can rely on, and what they must do to work with the strip.

## Section ids (`SECTION_IDS` in `src/routes/public/sections.ts`)

| Constant | Id | Owner |
|---|---|---|
| `SECTION_IDS.services` | `services` | 003 (this feature) |
| `SECTION_IDS.memberships` | `memberships` | 006 Memberships |
| `SECTION_IDS.womenOnly` | `women-only` | 007 Women-only hours |

**006 and 007 MUST** register their section in `PAGE_SECTIONS` with these ids (per the 001 page-sections contract) and render it with that `id`. Doing so automatically switches the matching strip tile from WhatsApp to a jump to the section. They need no change to the strip. Later sections should also take their id from `SECTION_IDS`.

## Tile behaviour

| Tile | Target |
|---|---|
| Personal training | WhatsApp, shared service message naming personal training |
| Gym membership | `#memberships` if registered, else WhatsApp, shared service message naming a gym membership |
| Classes | WhatsApp, `whatsapp.message.classesSchedule` (asks for this week's class schedule) |
| Nutrition plans | WhatsApp, shared service message naming nutrition plans |
| Women-only hours | `#women-only` if registered, else WhatsApp, shared service message naming the women-only hours |

WhatsApp tiles follow the 001 WhatsApp link contract (new tab, `noopener noreferrer`, accessible name from translations). While the studio number is unavailable, a WhatsApp tile is visible but not a link.

## `useWhatsAppLink(service?, options?)` — extension to the 001 contract

- `options.messageKey` (optional, a translation key): use this message instead of the general/service message. The link is still built by `buildWhatsAppLink` with the studio number.
- Without `options`, behaviour is unchanged.

## `ServicesStrip` props

- `sections?: readonly PageSection[]`: defaults to `useMenuSections()`, the sections really on the page (since 007), so a tile never jumps to a missing section; tests pass test-only registries to exercise jump vs WhatsApp.
