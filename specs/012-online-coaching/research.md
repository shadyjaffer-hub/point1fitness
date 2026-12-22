# Research: Online coaching

## 1. Form library

- **Decision**: React Hook Form with `zodResolver` and the shared Zod schema, `mode: 'onSubmit'`, `reValidateMode: 'onChange'`, `noValidate` on the form.
- **Rationale**: Already the architecture's choice (2026-09-09) and installed. Its defaults are exactly FR-009 (check on submit, clear as you type) and User Story 3 (focus the first field with an error). 010, log-in and the admin forms will reuse it. Measured cost with the app's build target: 53 kB, 16 kB gzip, loaded with the home page.
- **Alternatives**: plain `useState` (smaller, but a second form pattern in the project); loading the form on demand (saves 16 kB up front, but the card, the main thing on phones, would pop in late).

## 2. Phone number rules

- **Decision**: a pure `normalizeEgyptianMobile(text)` in `src/lib/phone.ts`, in this order: Arabic-Indic and Persian digits → 0–9; drop spaces, dashes, dots, brackets and invisible marks (U+00AD, U+061C, U+200B–200F, U+202A–202E, U+2060–2069, U+FEFF); replace a leading `+20`, `0020` or `20` with `0` when 10 digits starting with 1, or 11 starting 01, follow. Then `/^01\d{9}$/`.
- **Rationale**: tried against 15 inputs, including a number copied from a phone's contacts with hidden marks, and `+20 010…`, a common mistake. Ten digits without the leading 0 and without a country code stay rejected, as the spec says 11 digits starting 01.
- **Alternatives**: `libphonenumber-js` (tens of kB for one country's mobiles); checking only 010/011/012/015 (stricter than the brief; a new operator prefix would be rejected).

## 3. Numbers and names inside Arabic text

- **Decision**: wrap the number in the translation strings with left-to-right isolates (`\u2066…\u2069`) and the name with first-strong isolates (`\u2068…\u2069`), in both languages. The phone input has `dir="ltr"` and, in Arabic, sits at the reading start with `text-align: end`.
- **Rationale**: tested in Chromium: without isolation "010 1234 5678" in an Arabic sentence shows as "5678 1234 010", a wrong number. Isolates work the same in text, `aria` text and iOS 15, and keep components free of markup rules.
- **Alternatives**: `<bdi dir="ltr">` through react-i18next's `Trans` (works, but needs markup in every string that holds a number).

## 4. Sending, sending twice, and forgetting

- **Decision**: `useSubmitLead()` wraps `submitLead` in a TanStack mutation with `mutationKey: ['submit-lead']`, `networkMode: 'always'` and `gcTime: Infinity`. Before sending, it looks in the mutation cache for a successful lead with the same phone and interest; if found, it reports success without calling `submitLead`. The button uses `aria-disabled` and the form ignores submits while one is running.
- **Rationale**: the cache lives in memory only, so a reload clears it (FR-014) and there is no new store. `networkMode: 'always'` matters: by default TanStack pauses a mutation while offline, which would leave "Sending…" on screen forever instead of the could-not-send state. `aria-disabled` keeps keyboard focus on the button; `disabled` would drop it. Matching on interest too means a later call-back request (010) from the same number still gets through.
- **Alternatives**: a module-level list of sent numbers (leaks between tests); `sessionStorage` (survives a reload, ruled out by the user's answer).

## 5. Showing the result to screen readers

- **Decision**: when sent, focus moves to the thank-you heading (`tabIndex={-1}`), which is described by the "will call you" line. "Send another request" moves focus to the name field. The could-not-send message is a `role="alert"` above the button. Field errors are tied to their input with `aria-describedby` and `aria-invalid`; no live region on them, because focus moves to the first bad field and reads its error.
- **Rationale**: the submit button disappears when the card changes, so focus must go somewhere; moving it announces the change without a second announcement.

## 6. Hidden field against bots

- **Decision**: one off-screen text field, `aria-hidden`, `tabIndex={-1}`, `autoComplete="off"`, named `p1f_leave_empty`. If filled, the form shows the thank-you and does not call `submitLead`.
- **Rationale**: the architecture's abuse-protection plan starts with a honeypot. The unusual name keeps browser autofill away, which would otherwise drop a real lead. Rate limiting and server checks come with saving.

## 7. Section content as data

- **Decision**: one record `{ eyebrow, headline, intro, monthlyPrice, benefits[], steps[] }`, all text `{ ar, en }`. "Starting from", "EGP", "/ month", "How it works" and everything in the form card are interface text. Amounts use the existing number formatting (`useOfferFormat().amount`).
- **Rationale**: the 2026-12-21 rule: what the studio edits is data, interface wording is translation. The price is one number in one place (FR-017).
- **Alternatives**: form wording as data too (more admin fields to fill, no request for it).

## 8. Layout

- **Decision**: source order intro → form → benefits and steps, which is the phone order. From 1024 px a two-column grid (1.35fr / 1fr) puts the form in the second column across both rows, starting level with the label. The panel uses the page's existing width (75rem) and 24 px large-card radius, and inputs use the 12 px token, not the canvas's 1280 px, 36 px and 14 px.
- **Rationale**: one source order serves phone, desktop and screen readers with no duplicated form. Keeping the page's own width and radius keeps the panel in line with Memberships above and Women-only below; 007 did the same.

## 9. Colours

| Use | Value | On | Ratio | Token |
|---|---|---|---|---|
| Label, "How it works", icons | `#F4A26E` | ink | 8.2:1 | new `--color-orange-on-dark` |
| Field border | `#8C8478` (design: `#CFC7BA`, 1.7:1) | white | 3.7:1 | new `--color-field-border` |
| Error text and border | `#B3261E` | white | 6.5:1 | new `--color-error` |
| Focus ring inside the card | ink (site default orange is 2.9:1 on white) | white | 16.9:1 | existing `--color-ink` |
| Tick | `#A84A0E` | peach | 4.8:1 | existing |

## 10. Menu and header

- **Decision**: register `online-coaching` after `transformations`; label "Online coaching" / "أونلاين كوتشينج". Move only the menu's fold from 899/900 px to 959/960 px in `SiteHeader.module.css`.
- **Rationale**: measured with the real fonts: the five English items take 493 px plus gaps; the row wraps at 900 px and fits from 960 px. Arabic takes 367 px and always fits. Coaches (008), Visit us (009) and Challenges (011) will add items; each needs the same measurement.
