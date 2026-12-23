# Quickstart: Online coaching

Setup: `npm ci`, then `npm run dev` and open the home page. Automated: `npm test`, `npm run lint`, `npm run format:check`, `npm run build`.

1. **Place and content** (US1): the dark panel sits between Results and Memberships in both languages, with the copy in spec FR-003.
2. **Content is data** (US1, SC-003): change `monthlyPrice` in `src/lib/mock/onlineCoaching.json`, reload: both languages follow. Remove a step: two remain, numbered 1–2. Undo.
3. **Send** (US2): name "Ahmed", phone "010 1234 5678" → "Thanks, Ahmed!" and the number, focus on the thank-you. Repeat with each format in US2 scenario 2.
4. **Arabic** (US2, FR-008): the same on the Arabic page. The number reads 010 1234 5678 in the field, the error and the thank-you, never 5678 1234 010.
5. **WhatsApp** (US2): "Message us" opens a new tab with the message in contracts/online-coaching.md, in the page's language.
6. **Send another** (US2): the link brings back an empty form with focus on the name.
7. **Errors** (US3): submit empty → both messages, focus on the name. "0101 234" → phone message, text kept. Fix it → the message goes. Switch language with an error showing → it changes language, typed text stays.
8. **Nothing kept** (FR-014): after sending, DevTools → Application shows no name or number in storage, and the URL is unchanged. Reload → empty form.
9. **Could not send** (US3): make `submitLead` in `src/lib/api/leads.ts` throw → "That didn't send. Please try again.", fields kept. Undo.
10. **Menu** (US4): "Online coaching" is in the header and footer menus and jumps to the section. At 959 px the header shows the menu button; at 960 px one row, in English and Arabic.
11. **Content fails** : make `fetchOnlineCoaching` throw → no section, no menu link, rest of the page fine. Undo.
12. **Layout and accessibility** (FR-020, FR-021, SC-004, SC-005): 320, 360, 390, 768, 1024, 1280 px in both languages against `design/`. Keyboard only, then a screen reader if available. Focus ring visible on the card. Colours as in research §9.
13. **App badges** (US5): both badges under the steps and in the footer, in the page's language, 48 px high. Each opens its store in a new tab. Empty `googlePlayUrl` in `src/lib/mock/gym.json` → only the App Store badge, in both places; empty both → no row and no title. Undo. Side by side at 390 px, wrapped at 320 px, no sideways scrolling.
