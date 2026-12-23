# Contract: Online coaching section

## Content

- Read only through `useOnlineCoaching()` (`queryKeys.onlineCoaching`) → `fetchOnlineCoaching()` in `src/lib/api/onlineCoaching.ts`, parsed with `onlineCoachingSchema`. Components never import the JSON.
- `isOnlineCoachingAbsent(query)`: true once settled with no data. The section and `useMenuSections` both use it.
- Moving to Supabase replaces only the body of `fetchOnlineCoaching`.

## Section

- `SECTION_IDS.onlineCoaching` = `online-coaching`, in `PAGE_SECTIONS` right after `transformations`, label `sections.onlineCoaching` ("Online coaching" / "أونلاين كوتشينج").
- `HomePage` renders `<OnlineCoaching />` right after `<Transformations />`.
- `<section id="online-coaching" aria-labelledby=…>`; h2 = headline. h3s: form card title, "How it works". Benefit titles are bold text in a list, not headings.
- Steps are an `<ol>`; the visible numbers are real text, not hidden from screen readers.

## WhatsApp

- `Service` gains `onlineCoaching`; `services.onlineCoaching` = "online coaching" / "الأونلاين كوتشينج". The message is the shared `whatsapp.message.service`:
  - "Hi Point 1! I'm interested in online coaching. Can you tell me more?"
  - "أهلاً Point 1! عندي اهتمام بـالأونلاين كوتشينج، ممكن تفاصيل أكتر؟"
- The services strip is unchanged (its tiles are fixed for v1).

## App badges (added 2026-12-23)

- `<AppBadges apps={gym.apps} />` in `src/components/`, used by the section (with `showTitle`) and by `SiteFooter`. It renders nothing when no link is set; callers don't check. While gym info loads, the section holds the row's space; the footer doesn't.
- Artwork: `src/assets/badges/`, one file per store and language. Never edit the files; sources are in that folder's README.

## Header

- The section menu folds behind its button below 1024 px (960 px here in 012; 008 moved it for a sixth item). The current rule is in `specs/008-coaches/contracts/coaches.md` → Header.
