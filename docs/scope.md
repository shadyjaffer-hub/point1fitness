# Gym App — Scope Reference

## Overview
A mobile-responsive gym web app, built as a webview-wrapped web app (Capacitor, not native), acting as a tool for coaches and customers to run and track fitness challenges (e.g. a 30-day challenge).

## User Flows

### 1. Public / Marketing Site (no login required)
The landing page presents **the gym first**, with challenges as one of its offerings (decided 2026-12-11).
- Hero with the studio's main call to action: **contact on WhatsApp**
- Services as a compact "I'm interested in" strip overlapping the bottom of the hero: personal training, gym membership, classes, nutrition plans, women-only hours. Each is an icon + name tile that routes the visitor: a WhatsApp chat with a prefilled message naming the service, or a jump to the matching section. No descriptions. Challenges are left out of the strip and keep their own "coming soon" section
- Section order (decided 2026-12-12, for conversion; offers added 2026-12-15; offers merged into memberships 2026-12-22; online coaching added 2026-12-22): offer bar (only while an offer runs) → hero → services → transformations → online coaching → memberships & offers → women-only hours → coaches → visit us + call-back form → challenges (coming soon) → footer
- **Women-only hours:** a dedicated section showing the weekly days and times the studio is reserved for women, with its own WhatsApp call to action; also shown in the hero and the opening-hours block
- **Bilingual: Arabic (RTL) and English (LTR).** Every public page exists in both languages, with Egyptian Arabic copy matching the gym's own voice (friendly, colloquial). Prefilled WhatsApp messages follow the page language. **Default language: Arabic** (decided 2026-12-21). Language switch sits in the header, next to the WhatsApp button (decided 2026-12-21)
- **Memberships & offers** (one section; decided 2026-12-22, replacing the separate Offers and Memberships sections): three plan cards (1 month 2,500 · 3 months 6,000 · 1 year 10,000 EGP, with the per-month price on the longer plans and the 1-year card marked "Best value"), a "starting from" figure beside the heading, each card with a WhatsApp "Ask about this plan" button and a prefilled message naming the plan, and one shared "Every membership includes" panel (personal training program with video guides in the app — first month free, then 250 EGP to renew — all classes, unlimited InBody scans, free freeze, free guest invites, parking). **While an offer runs**, the same section changes rather than a second section appearing: a header strip with the offer name, end date and optional live countdown (e.g. "9 days 02:35:38"); on each plan in the offer, the regular price struck through with the saving %, the offer price, and any bonus (e.g. free months when 2+ people join together); the terms under the cards. A slim offer bar at the very top of the page links to the section; when several offers are live, the bar shows the one ending soonest. Everything offer-related disappears when no offer is active, so an expired offer never stays on the site. Display only: no online payment (see the open payment/subscription question)
- **Online coaching** (added 2026-12-22): remote coaching by the gym's coaches, who build a training plan and a nutrition plan around the client's goal and check in every week. The section shows what the client gets (training plan with exercises on video in the app, nutrition plan, weekly check-ins, the coach on WhatsApp), three "how it works" steps (leave your name and number → a coach calls you → get your plans and start), a "starting from" monthly price (placeholder until the gym confirms it), and its own short form: name and phone only, with an Egyptian mobile number check. Submissions go to the admin leads list with interest "Online coaching"; until the admin panel saves leads, the form validates and shows the sent state only (same as the call-back form)
- Challenges section — shown as **"coming soon"** with a "notify me on WhatsApp" action until the challenge flow launches
- Transformations (before/after case studies) — dummy content until real photos with written member consent are available
- Team / coaches section
- Visit us: address, opening hours, women-only hours, phone, map and directions
- **Leads capture:** a "request a call back" form (name, phone, interest) whose submissions go to the admin panel's leads list. Interest options: 3-month membership, 1-year membership, personal training, classes, nutrition plan, women-only hours, challenges, online coaching
- **Floating WhatsApp button** on every public page, always visible while scrolling
- Footer (no separate closing call-to-action section; the floating WhatsApp button covers it) with member log-in entry point (login/register flow for the challenge section) and social links

### 2. Customer Flow (logged in)
- Daily challenge tracking (e.g. 30-day format) — customer logs daily achievement
- Workout schedule view, each movement linked to a demonstration video
- Daily nutrition plan
- Days unlock progressively, one per day (not all visible upfront)
- Basic loyalty/achievement mechanic tied to progress through the challenge

### 3. Admin/Coach Flow
- Manage challenges, workout schedules, nutrition plans, and video links
- Manage/view customer progress
- **Leads:** list of call-back requests with a simple status pipeline (New → Contacted → Joined / Not interested), a note per lead, one-tap Call and WhatsApp, filters by status, search, and a few headline counts (new this week, waiting for a call, joined this month, top interest). Each lead shows its selected interest and which site language it came from
- **Website content (decided 2026-12-15):** offers (several can run or be scheduled at once, each with start/end dates; the site shows and hides them automatically. A flexible builder per offer: choose which plans are included, and per plan a new price, a % off or no discount, plus optional bonus months that can be limited to 2+ people joining together; a live preview shows the result; offers can be duplicated), hero (eyebrow, headline, intro and photo; added 2026-12-21), memberships & prices (plans, regular prices, what every membership includes; the "starting from" figure is the lowest regular price, worked out automatically since 006), hours & contact (opening hours, women-only times, address, phone, WhatsApp number), coaches, and transformations. Every text field is entered in English and Arabic side by side. The services strip stays fixed in code for v1
- Admin panel UI is available in English and Arabic (switch in the header) and works on both desktop and phone
- Manage team/case study content shown on the public site

## Design Priority
Must be genuinely user-friendly — this is a consumer-facing fitness product, not an internal tool. Favor simplicity and clarity over feature density.

## Non-Functional Requirements
"User-friendly" as a stated priority needs measurable targets to be actionable:

- **Performance:** interactive within ~3s on a mid-range Android device over 4G. Workout pages must not load a video player per movement (thumbnails until clicked).
- **Accessibility:** WCAG 2.1 AA. Minimum 44×44px touch targets — this is used mid-workout, with sweaty hands and imprecise taps.
- **Device/browser support:** iOS 15+, Android 10+, current Chrome/Safari/Firefox/Edge for the public site.
- **Reliability:** a check-in must never appear to succeed when it hasn't saved. Failure states are explicit and recoverable.
- **Data safety:** a customer's logged progress must survive coach-side content edits and deletions.

## Open Items — To Be Defined During Scoping

### Previously identified
- Whether customers can join multiple challenges simultaneously
- Whether the loyalty mechanic persists across challenges or resets each time
- Whether there's a payment/subscription layer, or access is free once registered

### Surfaced during architecture review (2026-09-09)
- **Missed-day policy.** If a customer misses day 5, does day 6 unlock anyway (calendar-driven) or do they stay on day 5 until it's completed (progress-driven)? This directly shapes the unlock logic and the meaning of "streak" — it cannot be deferred past the first build of the challenge flow.
- **Content authoring burden.** A 30-day challenge is 30 days × workouts × movements × nutrition plans. Entering each day manually is punishing for a coach. Needs a duplication/templating mechanism (copy a previous challenge, copy a day, reusable movement library) — otherwise the admin panel is technically complete but practically unusable.
- **Enrollment path.** Does a customer self-enroll from the public challenge list, or does a coach assign/approve them? Affects both the public flow and the enrollment data model.
- **Coach vs admin.** This doc treats them as one flow. Are they genuinely one role, or two with different permissions (e.g. a coach sees only their own customers; an admin manages team/case-study content and all customers)? Affects the role enum and every RLS policy.

### Surfaced during landing-page design (2026-12-11)
- **Resolved 2026-12-15:** studio info, memberships and offers are admin-editable (see Admin/Coach Flow).
- **WhatsApp leads.** Conversations started on WhatsApp do not reach the admin leads list. Is that acceptable, or should coaches log WhatsApp leads manually in the panel?

## Assets
- Gym logo — `src/assets/brand/logo-source.jpg` (added 2026-12-21; JPG on dark background. A vector or transparent version is still wanted)

## Status
Planning / early scoping phase.
