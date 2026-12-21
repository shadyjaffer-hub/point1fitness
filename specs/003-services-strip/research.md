# Research: Landing Page Services Strip

## 1. How a tile knows whether its section is "on the page"
- **Decision**: From the page-section registry (`PAGE_SECTIONS` in `src/routes/public/sections.ts`), not the DOM. A tile with a section target jumps when the registry contains that section id, and falls back to WhatsApp otherwise. The strip takes the registry as a prop (default `PAGE_SECTIONS`), as `SectionMenu` does, so tests can pass test-only sections.
- **Rationale**: Same source of truth the menus already use (001 research §4), so the menu item and the tile change together. Deterministic, no flash, no render-order dependency. 006/007 need only register their section (FR-010).
- **Alternatives**: `document.getElementById` at render or click (depends on render order, flashes, harder to test); a feature flag per tile (manual step 006/007 could forget).

## 2. Section ids shared with 006 and 007
- **Decision**: Export `SECTION_IDS = { services: 'services', memberships: 'memberships', womenOnly: 'women-only', … }` from `sections.ts`. The tiles reference `SECTION_IDS.memberships` / `SECTION_IDS.womenOnly`; 006/007 must register with those ids. Recorded in `contracts/services-strip.md`.
- **Rationale**: One spelling for an id that two features depend on; a typo becomes a type error, not a silent WhatsApp fallback.
- **Alternatives**: String literals in each feature (drift risk).

## 3. Classes message
- **Decision**: New translation key `whatsapp.message.classesSchedule` ("Hi Point 1! Can you send me this week's class schedule?" / Egyptian Arabic equivalent). `useWhatsAppLink` gains an optional second argument `{ messageKey }` that replaces the general/service message; it still builds through `buildWhatsAppLink` with the studio number.
- **Rationale**: Keeps every WhatsApp link on the one shared path (001 contract) while letting a caller choose a specific message. Typed `ParseKeys` keeps the key checked.
- **Alternatives**: A `classesSchedule` service id (services are things a message names, not message variants); building the URL in the strip (breaks the 001 contract).

## 4. Tile names vs in-sentence service names
- **Decision**: Display labels under `servicesStrip.tiles.<serviceId>` ("Personal training" / "تدريب شخصي"); the WhatsApp messages keep using `services.<serviceId>` ("personal training" / "التدريب الشخصي"), which read correctly inside a sentence.
- **Rationale**: Capitalisation and Arabic definiteness differ between a label and a sentence fragment.

## 5. Overlapping the hero
- **Decision (final, after 002 merged)**: The hero (002) leaves `--hero-strip-overlap` (4rem) of dark space at its bottom. The strip pulls up by the same 4rem (`margin-block-start`) and paints a 4rem dark band behind the top of the card, so the card overlaps the hero with a seamless join. When the strip is the first element in the page body (the hero renders nothing if its content fails to load the first time), it does not pull up over the header and keeps a 3rem dark band of its own that continues the header.
- **Rationale**: Uses the room 002 reserved (002 FR-018) without editing the hero (003 FR-017), and still looks right with no hero.
- **Planned first**: band only, no pull-up. Rejected once 002 landed: the hero's reserved space plus the band put the card ~6.5rem below the hero's content instead of overlapping it.
- **Keep in step**: the strip's `--strip-band` must equal the hero's `--hero-strip-overlap` (noted in the strip's CSS; the hero's file is 002's and is left untouched).

## 6. Breakpoint
- **Decision**: One row of five at `min-width: 1080px`, a stacked list below — no intermediate grid (clarification Q1). In the row, tile names may wrap to two lines ("Women-only hours").
- **Rationale**: Planned as the shell's 900 px breakpoint, but measured during implementation (T017): at 900 px tiles are ~148 px wide and English "Women-only hours" wraps to three lines, breaking FR-013. 1080 px is the narrowest width where every name fits on two lines in both languages (tiles ~184 px). Tablets in landscape (1024 px) get the list, which Q1 allows.

## 7. Tile markup and accessibility
- **Decision**: The tiles are an ordered list (`<ul>`; DOM order = reading order, so RTL places the first tile on the right automatically). Each tile is one `<a>` spanning the whole tile (≥ 44 px tall). WhatsApp tiles: `target="_blank" rel="noopener noreferrer"`, accessible name = tile name + "opens WhatsApp in a new tab". Jump tiles: `href="#<id>"`, accessible name = tile name. Icons and chevron are `aria-hidden`. The section is labelled by its heading. The chevron is mirrored in RTL with `:dir(rtl) { transform: scaleX(-1) }` (FR-015).
- **Loading**: while `useWhatsAppLink` returns `undefined`, a WhatsApp tile renders the same visuals in a non-interactive element (no `href`, not focusable), so there is no broken link; it becomes a link when the number arrives (FR-012). Jump tiles never wait.
- **Look**: identical for all tiles (clarification Q3); no WhatsApp glyph.

## 8. Scroll behaviour for jumps
- **Decision**: Plain `#id` links, reusing the shell's `scroll-behavior: smooth` (off under reduced motion) and `main [id] { scroll-margin-block-start }`. The header is not sticky (001 research §6); if 005's offer bar or a later change makes it sticky, the shared scroll margin is the one place to adjust.

## 9. Floating WhatsApp button vs tiles on phones
- **Decision**: No change. The floating pill sits in the bottom corner over scrolling content and covers a tile only momentarily; the page scrolls past it. Checked in quickstart.
