# Data Model: Coaches

There are no database tables. The coaches are mock JSON, validated by a Zod schema and read through `useCoaches()` (TanStack Query).

When Supabase arrives this becomes the `team_members` table in `docs/architecture.md`. That move needs a migration, RLS (public read of published, non-deleted rows; admin write), `deleted_at`, `order_index`, bilingual name and role, and photo upload producing the same `sources` shape. None of that is in this feature.

## Coach — `src/lib/schemas/coaches.ts`

| Field | Type | Rules |
|---|---|---|
| `id` | string | non-empty; unique within the list |
| `name` | `LocalizedText` | both languages, non-empty |
| `role` | `LocalizedText` | both languages, non-empty; free text with no line breaks (rejected); may wrap on screen |
| `photo` | `Photo` \| absent | shared `photoSchema`; absent = plain frame |

Strict object: an unknown key (such as `foto`) is rejected instead of silently showing an empty frame.

**List** (`coachesSchema`): `Coach[]`, may be empty. Array order is display order.

### Mock values — `src/lib/mock/coaches.json`

| `id` | `name.en` | `name.ar` | `role.en` | `role.ar` |
|---|---|---|---|---|
| `youssef-adel` | Youssef Adel | يوسف عادل | Head coach · personal training | هيد كوتش · تدريب شخصي |
| `menna-hassan` | Menna Hassan | منة حسن | Nutrition coach | كوتش تغذية |
| `omar-said` | Omar Said | عمر سعيد | Classes coach | كوتش كلاسات |
| `nada-tarek` | Nada Tarek | ندى طارق | Women-only hours coach | كوتش مواعيد السيدات |

Sample content with no photos (Clarifications). The real team must replace it before the site is promoted; `src/lib/mock/README.md` says so.

## Interface text — `src/i18n/{ar,en}/common.json`

| Key | English | Arabic |
|---|---|---|
| `sections.coaches` | Coaches | الكوتشز |
| `coaches.eyebrow` | Coaches | الكوتشز |
| `coaches.headline` | Meet the team. | اتعرف على الفريق. |

## Section registry — `src/routes/public/sections.ts`

- `SECTION_IDS.coaches = 'coaches'`
- `PAGE_SECTIONS` gains `{ id: SECTION_IDS.coaches, labelKey: 'sections.coaches' }` after `womenOnly`.
