# Quickstart: Validate the Landing Page Shell

## Setup
```bash
npm ci
npm run dev
```

## Automated
```bash
npm run lint && npm test && npm run build
```
Expected to cover: link builder (encoding, Arabic text, invalid number), message per language with and without a service, menu hides with empty sections, phone menu open/close (button, Escape, outside tap, item tap), social links hide missing networks.

## Manual (phone ~375 px and desktop ~1280 px, both languages)
1. Fresh visit (clear site data): Arabic, RTL, Arabic fonts.
2. Switch to English from the header: LTR, English text; reload: still English.
3. Header and floating WhatsApp buttons open a chat with the dummy number and a message in the current language.
4. Floating pill stays in the bottom corner (left in Arabic, right in English) while scrolling and doesn't hide the footer's last line.
5. Header and footer show no section links (registry is empty); the phone menu button is hidden.
6. Footer: member log in goes to `/login`; social links open in a new tab.
7. Keyboard only: every control reachable, visible focus; compare against `design/` screenshots.

## Results (2026-12-21)

- `npm run lint`, `npm test` (23 tests), `npm run build`: pass.
- Build size, gzipped: shared app code 127.9 kB JS + 1.0 kB CSS; public layout 27.4 kB JS + 1.0 kB CSS; home page 0.06 kB. Logo 18.7 kB (JPG, cropped from `src/assets/brand/logo-source.jpg`). Nothing here threatens the ~3 s target; fonts (Google Fonts) are the largest remaining load.
- No physical left/right CSS in the shell; uppercase and letter-spacing only through the `--display-*` tokens (off for Arabic).
- No text written directly in shell components; the WhatsApp number appears only in `src/lib/mock/gym.json`.
- Checked in Chromium at 375 px and 1280 px in both languages, including the phone menu with temporary sections. Below 420 px the header WhatsApp pill is icon-only so the menu button fits (its accessible name stays); the floating pill keeps its words.
