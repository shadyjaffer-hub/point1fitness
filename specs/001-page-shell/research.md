# Research: Landing Page Shell

## 1. WhatsApp link format
- **Decision**: `https://wa.me/<digits>?text=<encodeURIComponent(message)>`, number stored as E.164 digits without `+`.
- **Rationale**: WhatsApp's official click-to-chat format. Opens the app when installed and WhatsApp Web / the download page otherwise (spec edge case). `encodeURIComponent` keeps Arabic and symbols intact.
- **Alternatives**: `whatsapp://send` (fails without the app), `api.whatsapp.com/send` (same result, longer URL).

## 2. Where the message text comes from
- **Decision**: Translation keys `whatsapp.message.general` and `whatsapp.message.service` (`"…interested in {{service}}"`), service names under `services.<id>`. The pure builder takes the already-translated message; a `useWhatsAppLink(service?)` hook supplies the language's `t` and the number.
- **Rationale**: Keeps copy in translation files (FR-004) and the builder testable without React.
- **Alternatives**: Building messages inside the builder from a language argument (duplicates i18n).

## 3. Where the WhatsApp number and socials live
- **Decision**: Extend `gymInfoSchema` with `whatsapp` (digits) and `socials` `{ instagram?, facebook?, tiktok? }` (optional URLs); dummy values in `gym.json`; read through `useGymInfo`.
- **Rationale**: One place (FR-016); the admin "hours & contact" screen will later edit the same record. Optional fields give FR-010's hide-when-missing behaviour.
- **Loading / error**: while gym info loads or fails, WhatsApp buttons and social links don't render (no broken link). Mock data resolves immediately in practice.

## 4. Section menu source
- **Decision**: `src/routes/public/sections.ts` exports an ordered array of `{ id, labelKey }`. Header and footer menus render from it. It ships empty. Each later section feature adds its entry when it adds its section. Menu components take the list as a prop, so tests pass test-only sections.
- **Rationale**: Satisfies the clarification (items only when the section exists) with no runtime DOM detection.
- **Alternatives**: Detecting sections in the DOM at runtime (fragile, flashes); greyed-out items (rejected in clarify).

## 5. Phone menu
- **Decision**: Below 900 px the menu folds behind a button (`aria-expanded`, `aria-controls`) that opens a panel under the header. Closes on item tap, Escape, or tap outside; focus returns to the button on Escape. Local `useState`. With an empty registry the menu button is not shown.
- **Rationale**: Clarified answer B; standard disclosure pattern is accessible and needs no library.

## 6. Header position and section scrolling
- **Decision**: Header is not sticky (matches design, which scrolls it away); the floating WhatsApp pill covers contact. Smooth scroll via `scroll-behavior: smooth` (respecting `prefers-reduced-motion`) and plain `#id` links; `scroll-margin-block-start` on sections keeps headings clear.
- **Alternatives**: Sticky header (eats phone screen height; not in design).

## 7. Floating button placement
- **Decision**: `position: fixed; inset-block-end; inset-inline-end` — bottom-right in English, bottom-left in Arabic. Footer gets extra `padding-block-end` equal to the pill's height + gap so nothing is hidden at the bottom (FR-012). Respects `env(safe-area-inset-bottom)` for the Capacitor webview.

## 8. Logo
- **Decision**: Use the studio's logo, provided 2026-12-21 and saved as `src/assets/brand/logo-source.jpg` (960×957 JPG, white "POINT" with an orange "1", "FITNESS STUDIO" below, on near-black). A `Logo` component renders a version cropped to the wordmark, at the design's size, with alt text from translations ("Point 1 Fitness Studio"). Header and footer are both dark, so the logo's own dark background blends in.
- **Follow-up**: a vector (SVG) or transparent PNG would be sharper and lighter. Ask the studio for one; swapping it in changes only `Logo`.

## 9. Setup-check page
- **Decision**: Remove the temporary setup-check content from `HomePage` (it says it's replaced by feature 001). Its translation keys and `setupCheck` schema are removed too.
