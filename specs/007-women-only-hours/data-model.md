# Data model: Women-only hours

No new record. One entity inside gym info (`src/lib/schemas/gym.ts`) changes.

## WomenOnlySession (changed)

| Field | Type | Rules |
|---|---|---|
| `weekdays` | list of `sat`, `sun`, `mon`, `tue`, `wed`, `thu`, `fri` | at least one; no repeats; shown in list order. Replaces `days` |
| `starts` | `HH:MM` | unchanged |
| `ends` | `HH:MM` | must be after `starts` |

Strict: unknown keys, including the old `days`, are rejected. `womenOnlyHours` may still be empty.

### Mock values

| weekdays | starts | ends |
|---|---|---|
| sat, sun, tue | 17:00 | 20:00 |
| mon, wed, thu | 09:00 | 13:00 |

## Derived values (`src/lib/womenOnly.ts`, never stored)

- `countSessions(sessions)`: total weekdays across entries. Mock: 6.
- `timesOfDay(sessions)`: which of `morning` (starts before 12:00), `afternoon` (before 17:00), `evening` occur, each once, in that order. Mock: morning, evening.

## Section states

| Gym info | Section | Menu item | Services tile |
|---|---|---|---|
| Loading | label, headline, space held for the card | shown | jumps |
| Loaded, sessions | full | shown | jumps |
| Loaded, no sessions | not rendered | hidden | WhatsApp |
| Failed, no earlier data | not rendered | hidden | plain text (no number to link to; 003 contract) |
| Refetch failed, earlier data | full | shown | jumps |

## Later, with Supabase

Women-only sessions become rows with a weekday list and two `time` columns, RLS with public read and admin write, and the same checks enforced server-side. Times are weekly local times in the studio's zone, not timestamps.
