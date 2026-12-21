# Data Model: Hero

There are no database tables. Gym info is mock JSON validated by the Zod schema in `src/lib/schemas/gym.ts` and read through `useGymInfo` (TanStack Query). When Supabase arrives, the same shape becomes the admin-edited "hours & contact" record. That needs its own migration and RLS work, which isn't part of this feature.

## Gym info (extended) — `src/lib/schemas/gym.ts`

| Field | Type | Change |
|---|---|---|
| `phone`, `whatsapp`, `socials` | — | unchanged (001) |
| `openingHours` | `OpeningHoursEntry[]` | **changed**: each entry can now be closed |
| `womenOnlyHours` | `WomenOnlySession[]` | **new**: may be empty |

### OpeningHoursEntry — one of two strict shapes

| Shape | Fields | Rules |
|---|---|---|
| Open | `days: LocalizedText`, `opens: HH:MM`, `closes: HH:MM` | both times required |
| Closed | `days: LocalizedText`, `closed: true` | no times allowed |

Unknown keys are rejected, so `{ days, opens, closes, closed }` and `{ days, opens }` fail to parse. Times are 24-hour `HH:MM`, using the existing validator. `closes` is not compared with `opens` (spec edge case: shown as given). Array order is display order.

### WomenOnlySession

| Field | Type | Rules |
|---|---|---|
| `days` | `LocalizedText` | both languages, non-empty |
| `starts` | `HH:MM` | 24-hour |
| `ends` | `HH:MM` | 24-hour |

Array order is display order.

### Mock values — `src/lib/mock/gym.json` (FR-011b)

```json
"openingHours": [
  { "days": { "en": "Sat – Thu", "ar": "من السبت للخميس" }, "opens": "13:00", "closes": "23:00" },
  { "days": { "en": "Friday", "ar": "الجمعة" }, "closed": true }
],
"womenOnlyHours": [
  { "days": { "en": "Sat, Sun, Tue", "ar": "السبت والحد والتلات" }, "starts": "17:00", "ends": "20:00" },
  { "days": { "en": "Mon, Wed, Thu", "ar": "الاتنين والأربع والخميس" }, "starts": "09:00", "ends": "13:00" }
]
```

## Time description — `src/lib/hours.ts` (pure)

`describeTime(hhmm) → { hour: 1–12, minute: string | null, period }`, where `minute` is `null` for `:00` and `period` is `lateNight | morning | noon | afternoon | evening` (bands in research §3). Turned into text only through translation keys.

## Hero copy — `src/i18n/{ar,en}/common.json`

| Key | English (from design) |
|---|---|
| `hero.eyebrow` | Fitness studio · New Cairo *(area is a dummy)* |
| `hero.title` | Train with a point. |
| `hero.intro` | Personal training, open gym, classes and nutrition plans under one roof — with dedicated women-only hours. Send us a message and a coach will get you started. |
| `hero.whatsapp` | Chat with us on WhatsApp |
| `hero.seeMemberships` | See memberships |
| `hero.openLabel` | Open |
| `hero.womenOnlyLabel` | Women-only: |
| `hero.photoAlt` | Gym training floor |
| `hours.time` / `hours.timeWithMinutes` / `hours.range` / `hours.closed` / `hours.period.*` | see research §3–4 |

The Arabic text is in the spec's Assumptions and research §3. Arabic must have every key English has (the existing compile-time check).

## Page section registry

Unchanged. The hero is **not** added (FR-002). `memberships` is the id that 006 must register (see `contracts/see-memberships.md`).
