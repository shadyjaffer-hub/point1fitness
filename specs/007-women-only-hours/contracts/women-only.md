# Contract: Women-only section

## Section

- Id `women-only` (`SECTION_IDS.womenOnly`), registered in `PAGE_SECTIONS` after `memberships` with label `sections.womenOnly` ("Women-only" / "للسيدات").
- A labelled region named by its `h2`. Sessions are a list, one item per entry, in data order.
- On the page exactly when `isWomenOnlyAbsent(useGymInfo())` is false. Menus and the services tile follow the same rule through `useMenuSections()`.

## WhatsApp button

- One link, through `useWhatsAppLink('womenOnlyHours')`, `target="_blank" rel="noopener noreferrer"`, accessible name = label + `newTab`.
- Label `womenOnly.ask`, on one line from 360 px wide (research §6). No wording about booking or membership (spec FR-007).
- A later form replaces this link's target only.
- `services.womenOnlyHours` and the general service message are unchanged.

## Hours text (extends `specs/002-hero/contracts/hours.md`)

| Function | Input | English | Arabic |
|---|---|---|---|
| `session(s)` | session | `Sat, Sun, Tue · 5 PM – 8 PM` (unchanged) | `السبت والحد والتلات · من 5 العصر لـ 8 بالليل` (unchanged) |
| `dayList(weekdays)` | `['sat','sun','tue']` | `Sat · Sun · Tue` | `السبت · الحد · التلات` |

009 (Visit us) reads women-only days through these functions.
