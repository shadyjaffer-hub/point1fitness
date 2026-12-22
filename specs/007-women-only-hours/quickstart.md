# Quickstart: Women-only hours

```bash
npm ci
npm run dev
```

Open http://localhost:5173/ (Arabic by default; switch language in the header).

## Checks

1. **Tests, lint, format, build**: `npm test`, `npm run lint`, `npm run format:check`, `npm run build` all pass.
2. **Section**: right after Memberships, matching `design/women-only-*.png` in both languages; the two sessions and the "Six sessions a week" / "6 مرات في الأسبوع" intro, ending with the women coaches and staff line, as in the spec. Nothing mentions booking or a membership.
3. **Button**: white and full width in the dark card; opens WhatsApp in a new tab with the women-only message in the page's language.
4. **Links**: header menu, footer menu and the services tile all scroll to the section with the heading visible.
5. **Hero**: its women-only line reads exactly as before in both languages.
6. **Changed hours**: in `src/lib/mock/gym.json` remove `tue` from the first session: the intro says five, and the card and hero drop Tuesday. Set `womenOnlyHours` to `[]`: the section and menu items go, and the tile opens WhatsApp. Restore the file.
7. **Widths**: 320, 360, 390, 768, 1024 and 1280 px in both languages: no sideways scroll, nothing cut off, headline on two lines, button label on one line from 360 px.
8. **More sessions**: temporarily add a third entry to `womenOnlyHours` covering all seven weekdays, e.g. 14:30–15:30: the card grows, the days wrap, nothing is cut off or overlaps at 320 and 1280 px, minutes show, and the intro names afternoons too. Restore the file.
9. **Keyboard**: Tab reaches the button with a clear focus ring.
