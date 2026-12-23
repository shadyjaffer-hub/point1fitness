# Quickstart: Coaches

## Run

```bash
npm ci
npm run dev        # http://localhost:5173
npm run lint && npm run format:check && npm test && npm run build
```

## Check

Do each in Arabic and English. Undo any edit to `coaches.json` afterwards.

1. **Placement and content (FR-001 to FR-003)**: right after the orange women-only block: label, headline, then the four coaches of `data-model.md` in order. English runs left to right, Arabic right to left.
2. **Frames (FR-005, FR-006)**: four plain warm-grey frames of the same 4:5 shape, with no text inside.
3. **Layout (FR-012)**: at 320, 390 and 768 px, two per row; at 900 and 1280 px, four per row. No sideways scrolling. Compare 390 px and 920 px with the screens in `design/`.
4. **Menu (FR-009)**: "Coaches" / "الكوتشز" comes after "Women-only" in the header and footer. Tapping it scrolls to the section with the headline visible below the header.
5. **Header fit (FR-009)**: at 1024 px the menu is one row in both languages (header 68 px high); at 1023 px it folds behind the button. At 1024 px in English it stays one row with a visible 17 px scrollbar (as on Windows).
6. **Data-driven (SC-002)**: add a fifth coach: they start a new row at the reading start. Reorder two: the page follows. Use a long name and role: they wrap, and photos in the row stay level. Set the file to `[]`: the section and both menu items disappear and the rest of the page works.
7. **Photo (FR-005, FR-007, FR-008)**: give one coach the hero's photo (copy its `sources`, `width`, `height` and `alt` from `hero.json`). It fills the frame undistorted, loads lazily, and nothing moves. Then break its address: the frame goes back to plain, with no broken-image icon.
8. **Accessibility (FR-014)**: a level-2 heading, then a list of four, each read as name then role. Role text passes AA on the page ground. No Arabic text is uppercase or letter-spaced.
9. **Speed (SC-005)**: on the production build (`npm run build`, `npm run preview`) with 4G and mid-range phone throttling, the page is interactive within ~3 s.

## Automated tests (Vitest)

- `coaches.test.ts`: the mock parses; photo optional; empty list accepted; empty text, a role with a line break, a missing language, unknown keys, duplicate ids and off-site photo addresses rejected.
- `Coaches.test.tsx`: coaches in data order in both languages; no image without a photo; a photo renders lazily with its alt text; a failed photo is removed; loading, empty and failed states.
- `useMenuSections.test.tsx`: item after Women-only; kept while loading; hidden when empty or failed; back after a successful retry.
- `HomePage.test.tsx` already checks that every registered section is rendered in menu order.
