# Contract: Studio hours data and text

For the hero (002) now, and for Women-only hours (007), Visit us (009) and the admin "hours & contact" screen later. Change it only through this contract.

## Data (`src/lib/schemas/gym.ts`)

- `openingHours: OpeningHoursEntry[]`. Each entry is either `{ days, opens, closes }` or `{ days, closed: true }`. Nothing else is accepted.
- `womenOnlyHours: WomenOnlySession[]`, each `{ weekdays, starts, ends }`. It may be empty. `weekdays` lists `sat`–`fri` codes without repeats (007 replaced the earlier `days` text so sessions can be counted), and `ends` is after `starts` on the same day.
- `days`, on opening hours only, is `{ ar, en }` text, written the way the studio says it ("Sat – Thu" / "من السبت للخميس"). Times are 24-hour `HH:MM`. Array order is display order.
- Read only through `useGymInfo()`. Never import `gym.json` in components.

## Text (`src/hooks/useHoursText.ts`)

`useHoursText()` returns functions bound to the current language:

| Function | Input | English output (real hours) | Arabic output |
|---|---|---|---|
| `time(hhmm)` | `"13:00"` | `1 PM` | `1 الضهر` |
| `range(from, to)` | `"13:00", "23:00"` | `1 PM – 11 PM` | `من 1 الضهر لـ 11 بالليل` |
| `entry(e)` | open entry | `Sat – Thu · 1 PM – 11 PM` | `من السبت للخميس · من 1 الضهر لـ 11 بالليل` |
| `entry(e)` | closed entry | `Friday closed` | `الجمعة إجازة` |
| `session(s)` | women-only session | `Sat, Sun, Tue · 5 PM – 8 PM` | `السبت والحد والتلات · من 5 العصر لـ 8 بالليل` |
| `dayList(weekdays)` | `['sat', 'sun', 'tue']` | `Sat · Sun · Tue` | `السبت · الحد · التلات` |

All words come from `hours.*` translation keys. Later sections may lay entries out differently (a table in 009, for example) but must use these functions, so hours read the same everywhere.
