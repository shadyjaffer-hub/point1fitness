# Feature Specification: Online coaching

**Feature Branch**: `feature/012-online-coaching`

**Spec Folder**: `specs/012-online-coaching/`

**Created**: 2026-12-22

**Status**: Implemented; app badges added 2026-12-23 on `feature/012-app-badges`

**Input**: User description: "Feature 012: an Online coaching section on the landing page, Arabic (default) and English, placed right after Transformations. It presents online coaching by our coaches (training plan, nutrition plan, weekly check-ins) with a starting price, four benefits, three steps and its own short lead form (name and phone). No backend yet: validate and show the sent state through a lead-submission function the admin panel connects later. Form pieces reusable by the call-back form (010). Section content editable as data. No admin panel work."

## Clarifications

### Session 2026-12-22

- Q: Should a successful submission also open WhatsApp, given that nothing saves requests yet? → A: No. The intended flow is form → admin panel → a coach calls. The form is built as briefed now and shows the thank-you without saving; nobody uses the site yet, so no request is lost. Saving must be connected before the site is promoted (Assumptions).
- Q: Should "Online coaching" be in the site's menu? → A: Yes, in the header and footer menus. The header menu folds behind its button below 960 px instead of 900 px, so the longer English menu never wraps.
- Q: What happens when someone wants to send the form again? → A: The thank-you stays, with a "Send another request" link that brings back an empty form. The same number again shows the thank-you without a second request reaching the coaches.
- Q: Are the name and number kept in the browser after sending? → A: Only while the page is open. A reload or closing the page clears them.

### Session 2026-12-23 (app badges)

- Q: Should the app badges also appear in the footer or in the form's "Sent" state? → A: In the footer as well as the section. Not in the "Sent" state.
- Q: Should the "made for you" training perk in Memberships & offers link to the app? → A: No, it stays plain text.
- Q: Which stores have the app? → A: Both. The Google Play link arrived the same day, so both badges show from the start. Either one still hides when its link is empty.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand what online coaching is (Priority: P1)

A visitor who can't or doesn't want to train at the studio scrolls past the member results and reaches a dark panel: "Train with us from anywhere." / "اتمرن معانا من أي مكان.". In one screen they learn what they get (training plan, nutrition plan, weekly check-ins, a coach on WhatsApp), what it costs from, and how it starts.

**Why this priority**: Without the offer being clear, nobody leaves a number. The section is useful even before the form works.

**Independent Test**: Open the home page in both languages on a phone and a desktop. The section follows Transformations and shows the price, four benefits and three steps. Change the price in the content data and reload: the page follows.

**Acceptance Scenarios**:

1. **Given** the English page, **When** the section renders, **Then** it shows the label "Online coaching", the heading "Train with us from anywhere.", the intro, "Starting from 1,500 EGP / month", four benefits each with an icon, and "How it works" with steps numbered 1 to 3.
2. **Given** the Arabic page, **Then** the same content shows in Arabic, laid out right to left, with the price as "ابتداءً من 1,500 ج.م / شهر".
3. **Given** a desktop screen, **Then** the content is on the side where reading starts and the form card is beside it. **Given** a phone, **Then** the order is heading, intro, price, form card, benefits, steps.
4. **Given** the price, a benefit or a step changes in the content data, **When** the page reloads, **Then** the section follows in both languages with no code change.

---

### User Story 2 - Ask a coach to call (Priority: P1)

An interested visitor types their name and mobile number in the "Talk to a coach" / "كلّم كوتش" card and taps "Request a call" / "عايز حد يكلمني". The card thanks them by name and repeats the number the coach will call, so they can spot a typo.

**Why this priority**: The lead is the business result of the section.

**Independent Test**: Submit a valid name and number in each language and check the sent state and the lead handed over for saving (name, normalised number, interest, language).

**Acceptance Scenarios**:

1. **Given** the empty form, **When** the visitor enters "Ahmed" and "010 1234 5678" and submits, **Then** the button shows that it is sending, and the card is then replaced by "Thanks, Ahmed!" and "One of our coaches will call you soon on 010 1234 5678."
2. **Given** a number typed as "+20 10 1234 5678", "0020 10 1234 5678", "010-1234-5678" or "٠١٠١٢٣٤٥٦٧٨", **When** the form is submitted, **Then** it is accepted and treated as the same number, 01012345678.
3. **Given** a successful submission, **Then** the lead handed over holds the name, the normalised number, the interest "online-coaching" and the page's language.
4. **Given** the sent state, **When** the visitor taps "Prefer WhatsApp? Message us", **Then** WhatsApp opens in a new tab to the studio with a message naming online coaching in the page's language.
5. **Given** the sent state, **Then** screen readers announce it and keyboard focus is not lost.
6. **Given** the sent state, **When** the visitor taps "Send another request" / "ابعت طلب تاني", **Then** an empty form comes back with focus on the name field.
7. **Given** a request was already sent for 010 1234 5678 since the page was opened, **When** the visitor sends the form again with that number in any accepted format, **Then** they see the thank-you and no second lead is handed over.
8. **Given** the sent state, **When** the page is reloaded, **Then** the empty form shows and the name and number are nowhere in the browser.

---

### User Story 3 - Fix a mistake in the form (Priority: P1)

A visitor who leaves the name empty or mistypes the number sees what to fix, next to the field, without losing what they typed.

**Why this priority**: A wrong number is a lost lead that looks like a good one.

**Independent Test**: Submit the form empty, with a name only, and with a short number, in both languages, with a keyboard and a screen reader.

**Acceptance Scenarios**:

1. **Given** an empty name, **When** the form is submitted, **Then** "Enter your name." / "اكتب اسمك." shows under the name field and nothing is sent.
2. **Given** a missing number or one that is not an Egyptian mobile (e.g. "0101 234"), **When** the form is submitted, **Then** "Enter an 11-digit Egyptian mobile number, e.g. 010 1234 5678." / "اكتب رقم موبايل مصري من 11 رقم، مثلاً 010 1234 5678." shows under the phone field, with a red border and an icon, and the typed text stays.
3. **Given** errors after submitting, **Then** focus moves to the first field with an error, and the screen reader reads the field with its error.
4. **Given** a field with an error, **When** the visitor corrects it, **Then** the error goes away without submitting again.
5. **Given** the lead could not be sent (possible once saving is connected), **Then** the card says "That didn't send. Please try again." / "الطلب ما اتبعتش. جرّب تاني." with the same "Prefer WhatsApp? Message us" line under it, keeps the name and number, and never shows the thank-you.

---

### User Story 4 - Jump straight to the section (Priority: P3)

A visitor taps "Online coaching" / "أونلاين كوتشينج" in the header or footer menu and lands on the section.

**Why this priority**: Convenience; the section is found by scrolling anyway.

**Independent Test**: Use the menu links in both languages on phone and desktop.

**Acceptance Scenarios**:

1. **Given** the section is on the page, **When** the visitor uses the header or footer menu, **Then** the page scrolls to the section with its heading visible.
2. **Given** a screen 960 px wide or more, **Then** the header menu is one row in both languages. **Given** a narrower screen, **Then** the menu is behind the menu button.
3. **Given** the section is not on the page (Edge Cases), **Then** neither menu lists it.

---

### User Story 5 - Get the coaching app (Priority: P2)

A visitor who has read how online coaching works sees "Get the Point 1 coaching app" / "نزّل أبلكيشن Point 1 للكوتشينج" under the steps, taps their store's badge and lands on the app's page. The same badges are in the footer.

**Why this priority**: Supports the offer, but the lead form comes first.

**Independent Test**: Open the home page in both languages and follow each badge. Empty one store link in the gym data and reload: its badge is gone from the section and the footer. Empty both: the whole row is gone.

**Acceptance Scenarios**:

1. **Given** both store links are set, **Then** the section and the footer each show the App Store and Google Play badges, side by side where they fit and wrapped where they don't.
2. **Given** only one store link is set, **Then** only that store's badge shows. **Given** neither is set, **Then** the row, its title included, is not there.
3. **Given** the Arabic page, **Then** the Arabic badges show. **Given** the English page, **Then** the English ones.
4. **Given** a badge, **When** the visitor taps it, **Then** that store's page for the app opens in a new tab.

---

### Edge Cases

- **Content still loading**: the section keeps its place so the page doesn't jump. **Content failed to load**: the section and any menu link to it are left out; the rest of the page works.
- **Studio's WhatsApp number unavailable**: the "Prefer WhatsApp?" line is left out; the form still works.
- **Submit tapped twice quickly**: only one lead is sent; the button does nothing while sending.
- **Submitting again after it was sent**: see User Story 2, scenarios 6 and 7. A different number is a new request.
- **Name of only spaces**: counts as empty. **Very long name** (over 80 characters): not accepted beyond that length; a long name wraps in the thank-you and never overflows.
- **Name in the other language's script** (e.g. "Ahmed" on the Arabic page): the thank-you still reads in the right order.
- **Landline, foreign number, or 11 digits not starting 01**: rejected with the same phone message.
- **Number pasted with hidden formatting characters, dashes, dots or brackets**: these are ignored.
- **Language switched halfway**: what was typed stays, and any visible error changes language.
- **Store links still loading**: no app badges yet; the section holds the row's space, so the page doesn't jump when they appear. **Failed to load**: no badges and no space held; the rest of the section and the footer work.
- **Bots**: the form has a hidden field only bots fill in; a submission with it filled is not passed on.

## Design *(mandatory for any feature with screens)*

- **Screens**: `specs/012-online-coaching/design/`
  - `online-coaching-en-desktop.png`, `online-coaching-ar-desktop.png`: a rounded ink panel on the light ground. At the reading start: small light-orange label, display heading, intro, price line, benefits in two columns (icon tile, title, one line), a hairline, then "How it works" with three steps in a row, each with an orange number circle. At the reading end: a white form card, level with the label.
  - `online-coaching-ar-phone.png`: one column: label, heading, intro, price, form card, benefits, hairline, steps stacked.
  - `online-coaching-form-states-en.png`: the card empty, with a phone error (red border, icon and text under the field), and sent (tick in a peach circle, thank-you heading, number, WhatsApp line).
- **Live canvas**: https://claude.ai/artifact/77K6hC1JmYQwwCn2YtJ6iv (page "Online coaching (proposal)")
- **Design system**: landing-v2 (tokens in `/docs/architecture.md` → Styling)
- **Not drawn, defined here**: English phone (same order as Arabic, mirrored), Arabic form states, name error, sending and could-not-send states, and the "Send another request" link under the WhatsApp line.
- **App badges** (added 2026-12-23, not drawn): the last row of the steps block, on the dark panel, desktop and phone. A bold line of text, then the badges side by side at the reading start, wrapping on narrow screens. In the footer: the badges alone on their own row. Both badges are drawn 48 px high at every width. The artwork is the stores' own, unmodified; Apple's black badge carries its official grey outline, which keeps it visible on the dark panel.
- **Changed from the design**: the input border `#CFC7BA` is only 1.7:1 against the white card; WCAG AA asks 3:1 for the edge of a form field, so it becomes darker (FR-021).

## Requirements *(mandatory)*

### Functional Requirements

**Section**

- **FR-001**: The landing page MUST show the Online coaching section directly after Transformations and before Memberships, with the section id `online-coaching`.
- **FR-002**: It MUST show, in both languages: label, heading (one level below the page's main heading), intro, starting price, exactly the benefits and steps in the content data, in data order, and the form card.
- **FR-003**: The shipped copy MUST be the design's:

  | | English | Arabic |
  |---|---|---|
  | Label | Online coaching | أونلاين كوتشينج |
  | Heading | Train with us from anywhere. | اتمرن معانا من أي مكان. |
  | Intro | Our coaches build your training and nutrition plan around your goal and your day, then check in every week to adjust it. All you need is your phone. | الكوتشز بتوعنا بيعملولك برنامج تمرين ونظام أكل على حسب هدفك ويومك، وبيتابعوا معاك كل أسبوع يعدّلوه. كل اللي محتاجه موبايلك. |
  | Price | Starting from 1,500 EGP / month | ابتداءً من 1,500 ج.م / شهر |
  | Benefit 1 | **Training plan made for you** For the gym or for home, every exercise on video in our app. | **برنامج تمرين معمول مخصوص ليك** في الجيم أو في البيت، وكل تمرينة مشروحة بالفيديو على الأبلكيشن. |
  | Benefit 2 | **Nutrition plan you can stick to** Built around food you already eat, with simple portions. | **نظام أكل تقدر تمشي عليه** من الأكل اللي انت متعود عليه، وبكميات سهلة. |
  | Benefit 3 | **Weekly check-ins** Your coach reviews your progress and updates the plan. | **متابعة كل أسبوع** الكوتش بيشوف تقدمك ويعدّل البرنامج. |
  | Benefit 4 | **Your coach on WhatsApp** Questions answered, no waiting for your next session. | **الكوتش معاك على واتساب** أي سؤال بيترد عليه، من غير ما تستنى. |
  | Steps heading | How it works | بنبدأ إزاي |
  | Step 1 | Leave your name and number | سيب اسمك ورقمك |
  | Step 2 | A coach calls you to learn your goal | كوتش هيكلمك يعرف هدفك |
  | Step 3 | Get your plans and start | استلم برنامجك وابدأ |

- **FR-004**: The three steps MUST be an ordered list, so their numbers reach screen readers.

**Form**

- **FR-005**: The card MUST show "Talk to a coach" / "كلّم كوتش", "Leave your number and one of our coaches will call you." / "سيب رقمك وحد من الكوتشز هيكلمك.", the fields "Your name" / "اسمك" and "Phone number" / "رقم الموبايل", the button "Request a call" / "عايز حد يكلمني", and "We only use your number to contact you about online coaching." / "هنستخدم رقمك بس عشان نكلمك بخصوص الأونلاين كوتشينج.". It MUST ask for nothing else.
- **FR-006**: The name MUST be required after trimming spaces, and at most 80 characters.
- **FR-007**: The phone MUST be an Egyptian mobile number: 11 digits starting 01. Before checking, the form MUST ignore spaces, dashes, dots, brackets and hidden formatting characters, turn Arabic-Indic digits into Western ones, and turn a leading +20, 0020 or 20 into the local form.
- **FR-008**: The phone number MUST read left to right in both languages, in the field, in the error example and in the thank-you.
- **FR-009**: Fields MUST be checked on submit; after a failed submit, an error MUST clear as soon as its field is corrected. Errors MUST be shown as text beside the field, not by colour alone, and be announced to screen readers (User Story 3).
- **FR-010**: While sending, the button MUST show "Sending…" / "بنبعت…" and ignore further taps.
- **FR-011**: When sent, the card MUST be replaced by "Thanks, {name}!" / "شكرًا يا {name}!", "One of our coaches will call you soon on {number}." / "حد من الكوتشز هيكلمك قريب على {number}.", and "Prefer WhatsApp? Message us" / "تفضّل واتساب؟ ابعتلنا رسالة". The change MUST be announced.
- **FR-012**: The WhatsApp line MUST use the site's shared WhatsApp link with the existing "I'm interested in …" message naming online coaching, and its accessible name MUST say it opens in a new tab.
- **FR-013**: The sent state MUST NOT open WhatsApp by itself. It MUST offer "Send another request" / "ابعت طلب تاني", which brings back an empty form. A number already sent for online coaching since the page was opened MUST NOT be handed over again; the visitor sees the thank-you.
- **FR-014**: The name and number MUST NOT appear in the page address, logs or error reports, and MUST NOT be written to any browser storage: they are held only while the page is open.

**Lead hand-over**

- **FR-015**: A valid submission MUST go through one lead-submission step that receives name, normalised phone, interest and page language, checks them against the shared lead rules, and reports sent or not sent. Connecting real saving later MUST need no change to the form.
- **FR-016**: The form's fields, phone rules, error display, sending and sent behaviour MUST be reusable by the call-back form (010), which adds an interest choice and its own wording.

**App badges** (added 2026-12-23)

- **FR-023**: Under the "How it works" steps the section MUST show "Get the Point 1 coaching app" / "نزّل أبلكيشن Point 1 للكوتشينج" with the App Store and Google Play badges. The footer of every public page MUST show the same badges. They MUST NOT appear in the form's "Sent" state, and the Memberships perks MUST NOT link to the app.
- **FR-024**: The store links MUST come from the gym data (`apps.appStoreUrl`, `apps.googlePlayUrl`), both optional, each checked to be a secure link to its own store. A badge MUST show only when its link is set; with neither set, the whole row MUST be hidden. Adding or emptying a link MUST need no code change.
- **FR-025**: Badges MUST be the stores' official artwork, unmodified (no recolouring, cropping or effects), in the page's language. Both MUST be the same height, about 48 px and never below 40 px, with clear space of at least a quarter of that height around each.
- **FR-026**: Each badge MUST be one link with a touch target of at least 44 px, opening in a new tab without giving the store page access to ours. The image's text alternative MUST be "Download on the App Store" / "حمّل من App Store" and "Get it on Google Play" / "نزّله من Google Play", and the link's accessible name MUST also say that it opens the store.

**Data**

- **FR-017**: Label, heading, intro, starting price, benefits and steps MUST come from one content record in Arabic and English, checked when loaded. The price MUST be a number in exactly one place. Each benefit names one of a fixed set of icons. Form wording, errors and button text are interface text in the translation files. Nothing is written into components.

**Navigation**

- **FR-018**: The header and footer menus MUST list "Online coaching" / "أونلاين كوتشينج" after Results while the section is on the page or loading, and leave it out otherwise.
- **FR-019**: The header menu MUST fold behind the menu button below 960 px (today 900 px), so it never takes two rows.

**Layout & accessibility**

- **FR-020**: Arabic is right to left and English left to right, with logical directions only, and no letter-spacing or uppercase on Arabic. No sideways scrolling from 320 px up.
- **FR-021**: The section MUST meet WCAG 2.1 AA in both languages: text contrast (the label on the dark panel uses the light orange, never brand orange as text), field borders at least 3:1, a visible keyboard focus ring of at least 3:1 on the white card (the site's orange ring is only 2.9:1 there), labelled fields, heading order, and touch targets of at least 44 px.

**Scope limits**

- **FR-022**: This feature MUST NOT build saving to a backend, admin screens, the call-back form (010), online payment, or a separate online coaching page.

### Key Entities

- **Store links** (new, part of the gym data; admin-editable later): the coaching app's App Store page and Google Play page, each optional.
- **Online coaching content** (new; admin-editable later): label, heading, intro, starting monthly price in EGP, benefits (icon, title, text), steps (text). All text in Arabic and English.
- **Lead** (new shape; saved later): name, phone (local 11-digit form), interest (`online-coaching` here; 010 adds more), page language. Status, note and dates belong to the admin panel work.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor can fill in and send the form in under 30 seconds on a phone.
- **SC-002**: 100% of valid Egyptian mobile numbers written in the listed formats are accepted and stored as the same 11 digits; numbers that are too short, too long or not starting 01 are always rejected.
- **SC-003**: Changing the price once updates both languages with zero code changes.
- **SC-004**: The whole form can be completed, corrected and sent with a keyboard alone and with a screen reader, in both languages.
- **SC-005**: The section matches the approved screens at desktop and phone widths in both languages, with no sideways scrolling from 320 px up, and passes a WCAG 2.1 AA check. The app badges have no approved screen; they match their description in the Design section.
- **SC-006**: The page still becomes interactive within ~3 s on a mid-range Android phone over 4G.
- **SC-007**: From the section or the footer, a visitor reaches the app's page in their store in one tap, in both languages. Adding or emptying a store link changes both places with zero code changes.

## Assumptions

- **Saving is not connected yet.** Until the admin panel's leads work is done, the thank-you shows but the request goes nowhere. The user accepted this on 2026-12-22 because nobody uses the site yet. The leads work must connect the lead-submission step, and must do so before the site is promoted.
- The starting price is 1,500 EGP / month (confirmed by the user, 2026-12-22).
- The Arabic wording for the name error, phone error, sending, sent, send-another and could-not-send states isn't in the design; it is proposed here for the user to approve.
- Clients outside Egypt are not served by the form for now (Egyptian mobiles only); they can use WhatsApp.
- The interest value `online-coaching` follows the brief. The planned `leads` table in `/docs/architecture.md` lists values with underscores (`personal_training`); the two are lined up when that table is built.
- Server-side validation, rate limiting and access rules for leads arrive with saving (admin-panel work); the shared lead rules are written now so the server can use the same ones.
- The Arabic wording that tells screen readers a badge opens the store is proposed here for the user to approve.
- Dependencies: gym info (WhatsApp number, store links) from 001; 004's Transformations section for placement.
