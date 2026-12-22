# Contract: Lead form and lead submission

For this feature, the call-back form (010) and the admin panel's leads work.

## `submitLead(lead: Lead): Promise<void>` — `src/lib/api/leads.ts`

- Checks `lead` with `leadSchema`. Resolves when the lead is safely handed over; rejects otherwise.
- **Today it saves nothing.** The leads work replaces its body with the real insert. No component changes.
- Must never log the lead or put its values in an error message.

## `useSubmitLead()` — `src/hooks/useSubmitLead.ts`

- A mutation around `submitLead`. Works offline by failing, not by waiting.
- A lead with the same phone and interest already sent since the page was opened succeeds without calling `submitLead` again.
- Nothing is written to `localStorage`, `sessionStorage`, cookies or the URL.

## `<LeadForm>` — `src/components/lead-form/LeadForm.tsx`

| Prop | Meaning |
|---|---|
| `interest: LeadInterest` | recorded on the lead |
| `whatsAppService: Service` | which service the WhatsApp message names |
| `copy: { title, intro, submit, privacy, sent }` | already translated; `sent` is `(number) => string` and gets the number as "010 1234 5678" |
| `children?` | extra fields, shown between the phone field and the button |

- Owns name, phone, hidden field, errors, sending, failed and sent. Field labels, errors, "Sending…", "Thanks, {name}!", the WhatsApp line and "Send another request" are shared wording under `leadForm.*`.
- Sizes itself to its container; the caller places it.
- **010**: add its interests to `leadInterestSchema`, keep the chosen interest in its own state, pass it as `interest`, and pass the choice control as `children`.

## `src/lib/phone.ts`

- `normalizeEgyptianMobile(text): string`: rules in research §2. Returns its best effort; the schema decides whether it is valid.
- `formatEgyptianMobile(phone): string`: "01012345678" → "010 1234 5678".
