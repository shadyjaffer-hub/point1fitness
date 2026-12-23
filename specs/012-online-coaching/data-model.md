# Data model: Online coaching

## OnlineCoaching (content record)

`src/lib/schemas/onlineCoaching.ts`, strict objects. Mock: `src/lib/mock/onlineCoaching.json`, with the copy in spec FR-003.

| Field | Type | Rules |
|---|---|---|
| `eyebrow` | localized text | both languages, not empty |
| `headline` | localized text | may hold a line break (`\n`); Arabic breaks after "معانا" as in the design |
| `intro` | localized text | |
| `monthlyPrice` | whole number | positive, Egyptian pounds. The only place the price lives |
| `benefits` | list | at least 1; unique `id`s; display order |
| `benefits[].icon` | `training` \| `nutrition` \| `checkIn` \| `chat` | fixed set, drawn in code |
| `benefits[].title`, `.text` | localized text | |
| `steps` | list | at least 1; unique `id`s; numbered by position |
| `steps[].text` | localized text | |

Later: an admin-editable record. Its table needs a migration and RLS (public read, admin write).

## GymInfo.apps (added 2026-12-23)

`src/lib/schemas/gym.ts`, in the gym info record (001). Mock: `src/lib/mock/gym.json`.

| Field | Type | Rules |
|---|---|---|
| `appStoreUrl` | link, optional | `https`, on `apps.apple.com`. Empty text counts as not set |
| `googlePlayUrl` | link, optional | `https`, on `play.google.com`. Empty text counts as not set |

A store without a link shows no badge. RLS later: as the rest of gym info (public read, admin write).

## Lead

`src/lib/schemas/lead.ts`. One set of rules for the form, `submitLead`, and later the server.

| Field | Type | Rules |
|---|---|---|
| `name` | text | trimmed; 1–80 characters |
| `phone` | text | normalised (research §2), then `01` + 9 digits; stored as 11 digits without spaces |
| `interest` | `online-coaching` | a list with one value now; 010 adds its own |
| `locale` | `ar` \| `en` | the page's language when sent |

- `leadContactSchema` = name + phone (what the form checks). `leadSchema` = contact + interest + locale (what `submitLead` checks).
- The schema carries no wording. Each field has one message, chosen by field name in the translation files, so messages change with the language.
- Matches the planned `leads` table (`docs/architecture.md`): `name`, `phone`, `interest`, `locale`. `source`, `note`, `status` and dates are added by the admin-panel work. That table's planned interest values use underscores; line them up when it is created.
- RLS then: anonymous may insert only; coach/admin read and update.

## Form states

| State | Shows | Leaves when |
|---|---|---|
| Empty / editing | fields, button, privacy line | submit |
| Errors | message under each bad field; typed text kept; focus on the first | each error clears when its field is right |
| Sending | "Sending…", further submits ignored | sent or failed |
| Failed | alert above the button, WhatsApp line, fields kept | submit again |
| Sent | thank-you, number, WhatsApp line, "Send another request" | "Send another request" → Empty, focus on name |

A repeat of a sent number, or a filled hidden field, goes straight to Sent without calling `submitLead`. The WhatsApp line is left out while the studio's number is unavailable.

## Section states

| Content | Renders | Menus |
|---|---|---|
| Loading | the panel, `aria-busy`, space held | listed |
| Loaded | everything | listed |
| Failed, no earlier data | nothing | not listed |
| Failed refetch, earlier data | everything | listed |
