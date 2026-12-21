# Data Model: Landing Page Shell

No database tables. Data is mock JSON validated by Zod schemas in `src/lib/schemas/`.

## Gym info (extended) — `src/lib/schemas/gym.ts`

| Field | Type | Rules |
|---|---|---|
| `phone` | string | existing |
| `openingHours` | array | existing |
| `whatsapp` | string | **new**. Digits only, 8–15 long (E.164 without `+`). Dummy for now |
| `socials` | object | **new**. `instagram?`, `facebook?`, `tiktok?`: each an optional `https://` URL. Missing = not shown |

## Service — `src/lib/schemas/service.ts`

Zod enum, fixed in code (scope: services strip fixed for v1):
`personalTraining`, `gymMembership`, `classes`, `nutritionPlans`, `womenOnlyHours`, `membership3Months`, `membership1Year`, `offers`, `challenges`.
Display names live in translation files under `services.<id>`.

## Page section — `src/routes/public/sections.ts`

| Field | Type | Rules |
|---|---|---|
| `id` | string | Unique; used as the section element's `id` and the `#anchor` |
| `labelKey` | translation key | Must exist in both languages |

Array order = page order. Ships empty.
