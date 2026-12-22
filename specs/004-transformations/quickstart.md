# Quickstart: Transformations

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint && npm test && npm run build   # build runs the type check
```

## Check

1. **Placement (FR-001)**: On the home page in Arabic (default), the section right after the services strip shows eyebrow "النتائج", headline "ناس التزمت وفرقت." and three cards. Switch to English: you see "Transformations", "Members who showed up." and the same three cards, laid out left to right.
2. **Cards (FR-004, FR-008, FR-010)**: Each card has two warm-grey frames of the same size. In Arabic "قبل" is on the right and "بعد" on the left; in English Before is on the left and After on the right. Below the frames, the name is on the reading-start side and the result on the reading-end side. In Arabic, check that "−8" and "+5" keep their sign next to the number (research §9).
3. **Layout (FR-011)**: At 360 px the cards are in one column and each card's frames are still side by side. At 768 px there are two per row, the third card starting a new row on the reading-start side. At 1280 px there are three in one row. At 320 px nothing is clipped.
4. **Menu (FR-002)**: The header and footer show "Results" / "النتائج" right after "Services". Tapping it scrolls to the section with the headline visible below the sticky header.
5. **Data-driven (SC-002)**: Edit `src/lib/mock/transformations.json`. Add a fourth entry and a fourth card appears (a second row on desktop). Change a result and the card follows. Empty the array (`[]`) and both the section and the "Results" menu item disappear, while the rest of the page works. Restore the file afterwards.
6. **Photo path (FR-005, FR-013)**: Temporarily give one entry a `before` photo, reusing the hero's image and its sizes from `hero.json`. The before frame shows the image cropped to fill, the after frame stays plain, and the card layout doesn't move. The image is lazy in DevTools. Restore the file afterwards.
7. **A11y (FR-016)**: A screen reader reads "Results/Transformations" as a level-2 heading, then a list of 3 items. Labels on the frames pass AA contrast. No Arabic text is uppercase or letter-spaced.

## Automated tests (Vitest)

- `transformations.test.ts` (schema): the mock parses; photos are optional; unknown keys, empty text and duplicate ids are rejected; the shared photo schema still rejects `//` and `/\` URLs.
- `Transformations.test.tsx`: renders the cards in data order in both languages with the right labels; empty or failed data renders nothing; a present photo renders an `<img>` with its alt text and `loading="lazy"`.
- `useMenuSections.test.tsx`: the item shows while pending or with entries, and hides when the data is empty or failed.
- The existing hero and shell tests still pass (photo schema move, header/footer default).
