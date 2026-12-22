# Data Model: Transformations

There are no database tables. The transformations record is mock JSON validated by a Zod schema and read through `useTransformations()` (TanStack Query). When Supabase arrives, it becomes an admin-edited table. That move needs a migration, RLS (public read of non-deleted rows, admin write), soft delete (`deleted_at`), and photo upload to storage producing the same `sources` shape. None of that is in this feature.

## Photo (moved, shared) — `src/lib/schemas/photo.ts`

The same shape as 002's hero photo, moved here so both features share it. `src/lib/schemas/hero.ts` re-exports it as `heroPhotoSchema`, with no behaviour change.

| Field | Type | Rules |
|---|---|---|
| `sources` | `{ url, width }[]` | at least one; `url` is a site-relative path (not `//` or `/\`) or an `https://` URL; `width` is a positive integer |
| `width`, `height` | integer > 0 | intrinsic size, used to reserve space |
| `alt` | `LocalizedText` | both languages, non-empty |

## Transformation — `src/lib/schemas/transformations.ts`

| Field | Type | Rules |
|---|---|---|
| `id` | string | non-empty; unique within the list (refined on the list) |
| `name` | `LocalizedText` | first name + last initial, e.g. "Sara M." / "سارة م." |
| `result` | `LocalizedText` | free text, e.g. "−8 kg · 12 weeks" |
| `before` | `Photo` \| absent | absent = plain frame |
| `after` | `Photo` \| absent | absent = plain frame |

Unknown keys are rejected (strict object), so a typo such as `befor` fails instead of silently showing an empty frame.

**List** (`transformationsSchema`): `Transformation[]`, may be empty. Array order is display order. Ids must be unique.

### Mock values — `src/lib/mock/transformations.json`

```json
[
  { "id": "sara-m",  "name": { "en": "Sara M.",  "ar": "سارة م." }, "result": { "en": "−8 kg · 12 weeks",        "ar": "8 كيلو أقل · 12 أسبوع" } },
  { "id": "karim-a", "name": { "en": "Karim A.", "ar": "كريم ع." }, "result": { "en": "+5 kg muscle · 16 weeks", "ar": "5 كيلو عضل زيادة · 16 أسبوع" } },
  { "id": "nour-h",  "name": { "en": "Nour H.",  "ar": "نور هـ." }, "result": { "en": "−10% body fat · 10 weeks", "ar": "10% دهون أقل · 10 أسابيع" } }
]
```

These are dummy members with no photos (Clarifications Q1, Q2). The Arabic results are reworded from the design ("−8 كيلو" → "8 كيلو أقل") so they start with the number: a leading "−"/"+" renders on the wrong side of the digits in RTL ("8−"), checked in the browser on 2026-12-22 (research §9). Arabic results entered later should do the same.

## Interface text — `src/i18n/{ar,en}/common.json`

| Key | English | Arabic |
|---|---|---|
| `sections.transformations` | Results | النتائج |
| `transformations.eyebrow` | Transformations | النتائج |
| `transformations.headline` | Members who showed up. | ناس التزمت وفرقت. |
| `transformations.before` | Before | قبل |
| `transformations.after` | After | بعد |

Arabic must have every key that English has (the existing compile-time check).

## Page section registry — `src/routes/public/sections.ts`

- `SECTION_IDS.transformations = 'transformations'`
- `PAGE_SECTIONS` gains `{ id: SECTION_IDS.transformations, labelKey: 'sections.transformations' }` right after `services`.
- New `useMenuSections()`, see `contracts/transformations.md`.
