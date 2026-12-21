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
