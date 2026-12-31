# What Lightor really does - the facts articles may rely on

Checked against the code on `origin/main` of lightor-back, lightor-front,
lightor-dashboard, lightor-register and lightor-edge on **2026-10-29**
(LT-430; first version 2026-10-20), and walked through in the product itself
the same day for the guides. Products (sites that show products) checked the
same way on 2026-11-03 (LT-565), the blog on a business's site on 2026-11-08
(LT-615), an own domain for a site on 2026-11-15 (LT-661), the United States
and the customer texts' languages on 2026-11-24 (LT-715, "The United States"
below; Arabic customer texts, LT-719, the same day), Canada written in on
2026-12-08 (LT-760, "Canada" below, not live yet), selling products on the
site (cart, checkout, orders; LT-802, "Selling products on the site" below)
read from the code on 2026-12-15, the day it opened. An article may only
describe what is listed here
as live. Anything not listed: check the code first (and add it here), or leave
it out. When a feature ships or changes, update this file in the same mission.
`public/llms.txt` (LT-745) restates the plans, the prices, the free days and
the apps from here for AI readers: change it together with them.
The pricing page (LT-944: `/pricing.html` in Hebrew, `/en/pricing/`,
`/ar/pricing/`, `/fr/pricing/`, `/es/pricing/`, `/ru/pricing/`) states every
plan price (US, Canada, Israel), limit and extra in its six languages: the
amounts are in `src/pricing/prices.ts`, the words in `src/pricing/text/`.
Change it with them too.
**Lightor Max, the fourth plan (LT-886)**, was written in here on 2026-12-24,
on the branch that goes to main the day it goes on sale: once this line is on
`main`, Max is live and may be named.

**Who Lightor is for (Erel, 2026-12-16, LT-838).** Lightor is for anyone who
needs a website, a booking system or an online store, not a product for small
businesses. No sentence that says what Lightor is, or who it or the blog is
for, may say "small business(es)" / "עסקים קטנים" / "الأعمال الصغيرة". An
article may address a small business when that is its topic, but never
describes Lightor as a product for small businesses.

## The home page (lightor.app)
- The company's own site: it tells what the system does and asks nothing. The
  asking is the wizard's (register.lightor.app), one button away. (A question
  that stood on the first screen on 2026-12-27 is gone: never describe it.)
- Its first screen says what Lightor does, and beside the words (under them on a
  phone) Lighty stands on a violet panel with how it works, in three steps: a
  short chat with him, the site goes live, share the link (LT-1011). Under it
  are live sites, and then every ability is told once, in full (LT-1002): the
  site, bookings, inquiries and the online store, then the WhatsApp agent, the
  address, the languages, Lighty for visitors, payments, the dashboard, a card
  per customer, the blog, AI pictures, accessibility, the phone app, and Google
  and AI search. On a phone the long lists are in drawers that open with a tap.
- What is sold in some countries only is said so on the English, French and
  Spanish pages: the cart and orders (Israel), the WhatsApp agent (Israel, the
  United States and Canada).

## Help and contact, About us, and the footer (LT-1012)
- **The rule (Erel, 2026-12-28)**: the public pages say "Lightor is an Israeli
  website builder" ("Lightor היא מערכת ישראלית לבניית אתרים"; "the app" is only
  the phone app) and name no person and no company. EZ Webs is named only in
  the legal documents and on the pricing page's last line. The one way to reach
  us is support@lightor.app: no phone number and no street address.
- "עזרה ויצירת קשר" / "Help and contact": `/support.html` in Hebrew,
  `/en/support/`, `/ar/support/`, `/fr/support/`, `/es/support/`,
  `/ru/support/`. How to write to us (we usually answer within one business
  day), where to start, "דיווח על בעיה" in the dashboard, and nine short
  answers: opening an account, a forgotten password, editing the site,
  connecting a domain, notifications, the price, cancelling a subscription,
  deleting an account, and a customer's own booking. The Hebrew page also links
  the photo guides (`src/pages/guides.ts`).
- "מי אנחנו" / "About us": `/about/` in Hebrew, `/en/about/`, `/ar/about/`,
  `/fr/about/`, `/es/about/`, `/ru/about/`. Why Lightor was built, a short
  table (languages, contact, when we answer, the phone app), what to expect
  from us, and four customers' sites.
- Their words are in `src/pages/text/<lang>.ts`. The answers name buttons of
  the dashboard and the app: when one is renamed, or a step changes, change
  the answer in all six languages in the same mission. When the languages of
  the product change, the table on the about page changes too.
- The footer of every page has four groups (the product, what can be built,
  help, the legal pages), and under them only the address: "For any questions -
  support@lightor.app" ("לכל שאלה - support@lightor.app"; LT-1032).
- The documents stand in the site's own frame since 2026-12-28: the terms, the
  privacy policy, the refund policy, how data is deleted, and the accessibility
  statement. In Hebrew `/terms.html`, `/privacy.html`, `/refund.html`,
  `/data-deletion.html` and `/accessibility.html`, with the English text under
  the Hebrew one; in English `/en/terms/`, `/en/privacy/` and so on. The other
  languages (`/fr/terms/`) have the English text, in a frame of their own
  language. An article links the one in its language. The words are in
  `public/<name>.html` alone.
- An address that does not exist opens a page in the visitor's language with
  three ways on: the home page, the sites, and help and contact.

## Building the site
- The owner tells Lighty, the AI assistant, about the business, event or idea
  in plain words (register.lightor.app), or taps a starting chip (מספרה,
  חנות אונליין, אוכל ומסעדות, ציפורניים וקוסמטיקה, כושר ואימונים, טיפול
  וייעוץ, אירוע). Lighty writes the texts, picks a design and shows the site
  in about a minute, on a computer with a "מחשב" / "טלפון" switch, and says in
  a few words what it did. Under the site: "עריכה" (write to Lighty what to change),
  "פרסום בחינם" (sign up and publish), and above it "עיצוב מחדש", which tries
  the same site in another design, made for it (LT-659, LT-671, LT-1016: there is
  no list of styles, and no number of designs to name). The "what I
  understood" chips are gone since 2026-12-06 (LT-754): never describe them.
  Bookings, inquiries or products are asked of Lighty in the chat, not chosen
  on a chip. Without an account a visitor builds one site and changes it once
  (a chat edit); the "עיצוב מחדש" button has its own three tries a day
  (LT-679). Signing up is free and opens the rest (LT-664). Seen in the
  product on 2026-12-25 (LT-960, the photographed guide).
  It can also create the services, class places and a booking question from
  the description, and on a products site up to 5 sample products (see
  Products). No technical knowledge, no installation.
- What to check right after a build (LT-960, seen 2026-12-25): when nobody
  gave **opening hours**, Lighty fills them in, they show on the site and
  customers can book inside them at once, so the owner should look at "לוח
  זמנים וחופשות" first. A **group class** is not shown on the site until it
  has dates ("לא מוצג באתר עד שיהיו מועדים", under "סוגי שירותים"). Without a
  verified phone number the site has no call and WhatsApp buttons and carries
  the small Lightor badge (free plan).
- Signing up (LT-724, live 2026-11-26, checked 2026-11-30): **no phone is
  asked for**, on the web or in the phone apps, and no code. On the web the
  first screen has Google and Facebook, which open the account at once, with
  a line under them saying that continuing means agreeing to the terms and
  the privacy policy (both linked); or an email, then name, password, the
  password again and the terms box, then a 6-digit code sent to that email:
  the account opens only once the code is typed in (LT-751, checked
  2026-12-25: lightor-register `RegistrationForm.tsx`, `EmailCodeStep.tsx`,
  lightor-back `authController.ts`). Inside the phone apps the signup
  page has the email path only; the dashboard's sign-in screen has its own
  social buttons (Apple among them in the iPhone app), and a first sign-in
  there also opens an account, with no phone and no site yet (lightor-back
  `authController.ts`). The dashboard opens with a setup checklist (name,
  phone, address, hours, services, logo) and Lighty's page tours, and offers
  the phone step for the 60 free days (see Plans).
- When a new site is public: at once, since LT-751 (checked 2026-12-25), as
  every signup now proves its email first (Google's or Facebook's word, or
  the 6-digit code). The rest of this item is about accounts opened before
  that (LT-724, checked 2026-11-30): once the owner has
  proven the email or a phone (lightor-back `utils/liveOwner.ts`). An account
  opened with Google, Facebook or Apple counts as a proven email, so its site
  is public at once. An email signup's site is public once the verification
  link in its email is used, or sooner if the owner proves a phone. Until
  then the site does not open for visitors, and the AI that builds or edits
  the whole site answers the signed-in owner "verify your email or phone"
  (lightor-back `aiRoutes.ts`, 403 `ACCOUNT_NOT_VERIFIED`). An email signup
  also sees a reminder to verify the email, and 2 days after signup the
  dashboard locks until it is verified (lightor-dashboard
  `ProtectedRoute.tsx`; a proven phone keeps the site public but does not
  lift this lock).
- A site with no phone (LT-724, checked 2026-11-30): since the signup asks
  for none, a new site may have no phone. Then it shows no call button, no
  WhatsApp button and no phone line anywhere (lightor-front). An Israeli
  landline the owner gave Lighty in the chat stays on the site; any other
  number does not (a mobile would need its own code, lightor-register
  `siteForSignup.ts`). The first phone the owner proves fills the
  site's phone (lightor-back `businessPhone.ts`), or the owner sets one in
  Settings.
- A site's sections: the opening, an introduction, highlights, a gallery,
  services and prices, products, a blog (Pro and Max), questions and answers, opening
  hours, the address, a contact form and social links. **No countdown**, no
  forum or comments, no members' area, no newsletter, no ticket sales
  (lightor-back `aiController.ts`, the build's and the editor's
  instructions, checked 2026-11-17). The cart and the checkout are no
  section: an Israeli business with the payments add-on switches them on
  for its products (see "Selling products on the site", live since
  2026-12-15). The build's and the editor's AI still answer that a store
  checkout does not exist (`aiController.ts`, checked 2026-12-15): a post
  never says to ask Lighty for one.
- Any kind of site: a business, a brochure site (אתר תדמית), a landing page, an
  event, a workshop or course, a personal project. A site either takes
  bookings (calendar plus a contact form) or collects inquiries (form only),
  and any site can also show products; an Israeli business with the payments
  add-on can also sell them on the site (LT-802). A products site (the build's
  "אתר מוצרים") is an inquiries site whose products sit high on the page.
- Address: every site gets `<name>.lightor.app`. Lighty picks the name from
  the business name; the owner can change it at any time in Settings
  ("הלינק שלך"): 2 to 20 English letters, digits and hyphens, with a live
  availability check. The previous link stops working, and Settings warns
  about that first. On every paid plan the owner can also connect an own domain
  (see "An own domain").
- Editing (dashboard, "עיצוב האתר"): click any text, picture or section and
  change it, by hand or with Lighty; add sections, reorder them; one button,
  "עיצוב אחר", gives the whole site another design (LT-1016: the texts, the
  pictures and the colours stay, the fonts, buttons and corners change with it,
  and "back" returns the one before); set the main colour, fonts, buttons and
  corners; save and publish in one click. AI pictures in the editor: 10 a month on Lightor+, 40 on Lightor
  Pro, 100 on Lightor Max; the free plan's 5 are for the site build and for products made from a
  few words (LT-568).
- Languages (six, LT-793): English, Hebrew, Arabic, French, Spanish and Russian, right-to-left included.
  A visitor's language switch changes the buttons and the booking flow, **not
  the owner's own texts** (they exist once, in one language).
- Currency per business: ₪, $, Canadian $, € or £ (chosen by the AI from the country,
  changeable in Settings). A category and sub-category per site (Settings).
- Settings also has: a popup message ("הודעה קופצת": a switch and a text;
  the site shows it in a "הודעת מערכת" box a few seconds after a visitor
  enters, with "סגור"), "הסתרת האתר ממנועי חיפוש" (the site keeps
  working for anyone with the link; Google may take days to drop it), and
  the accessibility menu switch.
- On the site: who you are and what you offer, services with duration and price,
  gallery, testimonials the owner types in (no Google-reviews import), FAQ,
  WhatsApp and phone buttons, opening hours, Instagram/Facebook/X/TikTok icons,
  the address with **Google Maps and Waze link buttons (no embedded map)**.
- Accessibility: every site comes with an accessibility menu (on by default,
  the owner can switch it off) and an accessibility statement. Never say a
  site is "accessible by law" or "compliant".

## Bookings (תורים)
- Services ("סוגי שירותים"): name, optional picture, price, length in minutes
  (at least 5). A **group class** ("שיעור קבוצתי") has a number of places and
  fixed weekly times (day + hour, as many as needed), single dates
  ("תאריכים חד-פעמיים") or both: with single dates only it is a one-off
  workshop (LT-904, live since 2026-12-24); booking stops when full,
  one seat per phone per session, and a class time takes that time in the
  calendar for other services too.
  A cancelled class booking frees its place, and a session that falls inside
  a vacation is not offered (lightor-back `appointmentController.ts`, checked
  2026-11-10).
- Hours ("לוח זמנים וחופשות"): per weekday on/off and start-end, breaks
  ("הוספת הפסקה"), special hours for one date ("שעות מיוחדות"), vacations with a
  title and start/end date and hour ("ניהול חופשות"). Changes to the hours
  show a save bar; a vacation saves when added. Customers see the change at
  once.
- The owner chooses how far ahead customers can book: 7 to 180 days (60 by
  default).
  The window binds customers on the site only: the owner can book any date
  from the dashboard (Settings' tooltip "אתם עצמכם יכולים לקבוע תור לכל
  תאריך"; lightor-back `appointmentController.ts` checks it for visitors only;
  checked 2026-11-30, LT-430).
- Lightor texts a customer only about a booking: the code, the confirmation,
  the reminders, a move and a cancel. **No message inviting a customer to
  book again, no marketing or bulk messages** (lightor-back
  `utils/notificationService.ts`, checked 2026-11-30, LT-430); a follow-up is
  the owner's own, from the customer card's WhatsApp button.
- Customers book on the site themselves: pick a service, then a day in a month
  calendar marked free / last places / vacation / closed-full, then a time
  (slots follow the service's length), then name, phone and the booking
  questions, then a 6-digit code to their phone. "התור נקבע בהצלחה" offers
  add-to-Google/Apple-calendar.
- Booking questions: short text, address (with Google suggestions), long note,
  multiple choice, tick-box confirmation, and on every paid plan a document
  ("מסמך", LT-982, live since 2026-12-27: at most 2 such questions in a form,
  up to 5 files each, 10 MB a file, documents or pictures; the files are
  private, scanned for viruses and deleted with the history; never suggest it
  for ID, medical or card papers). Each can be required and limited to
  chosen services. A question can be marked "להציג בהתראה על תור
  חדש": its answer then shows in the app alert for every new booking.
- If the same phone already has a booking that day, after the code the
  customer is offered to book another or update the one they have.
- Every text to the customer names the business: the confirmation ("נקבע לך
  תור ל<עסק>"), the morning and hour-before reminders, a move and a cancel
  by the owner (lightor-back `notificationService.ts`, checked 2026-11-18).
- Confirmation by SMS or WhatsApp - **the customer chooses** with a switch on
  the form (SMS preselected) for an Israeli number; a US or Canadian number
  has the same switch, with a box for text messages under SMS (LT-968, see
  "The United States"). A failed WhatsApp is
  resent by SMS to an Israeli number. Texts in
  Hebrew, English and Arabic (LT-719), written by Lightor (the owner does not
  edit them).
- **The customer's messages are in the customer's language** (LT-843,
  lightor-back `notificationService.ts` `customerLanguageOf`, read again
  2026-12-29; until then this line said the owner's): the language they saw
  the site in when they booked, else the site's default language, else the
  owner's account language. The confirmation, the reminders, a move and a
  cancel are written in all six languages. On WhatsApp a message goes only
  in a language whose templates Meta has approved
  (`CUSTOMER_TEMPLATE_LANGUAGES`: Hebrew, English, Arabic and Russian). In
  French or Spanish a customer a text can reach gets the SMS in their
  language, and one abroad gets the WhatsApp in English. The owner's own
  alerts stay in the owner's language. An Arabic article may say that a
  customer who used the site in Arabic gets the messages in Arabic, by SMS or
  on WhatsApp. The dashboard, the site's buttons and the booking flow are in
  all six languages too.
  The confirmation carries the manage link and says until when it can be used,
  e.g. "לינק לניהול התור עד שעה לפני התור".
- Reminders to customers:
  - **07:00 (Israel time) on the day of the appointment**, every paid plan
    and the free days, with the manage link. The free plan sends no
    reminders.
  - **About an hour before** (45-75 minutes), **Lightor Pro and Lightor Max
    only** (LT-504,
    `hourlyReminder` in lightor-back `src/utils/entitlements.ts`, checked
    2026-11-08 in LT-619; Lightor+ and the free days get the morning one only),
    between 07:00 and 21:45, no link. Not for a booking before noon whose
    morning reminder went out: one reminder is enough.
  - None while a Lightor+ payment has failed.
- The manage link lets the customer cancel, move the appointment, change the
  service or edit their answers. The owner sets how close to the appointment
  this is still allowed: default 1 hour, from 30 minutes up to a week. A
  booking can be moved or have its service changed **at most 3 times**; after
  that the page asks to call the business. The customer gets no text for their
  own move; a reschedule by the owner re-sends the confirmation.
- Bookings the owner makes, moves or cancels text the customer up to 40 a day
  (Lightor+, Lightor Pro and the free days), 80 a day on Lightor Max, or 10 a
  day (free); past that the change is
  saved and the customer is not told.
- The owner's calendar ("יומן"): week or day view and a list of upcoming
  bookings, a month picker, a filter per service ("היומנים שלי"). "תור חדש":
  service, then a day and a free time, or "שעה אחרת" (any time, even outside
  the hours; a time that overlaps a booking is refused), then name, phone and
  the booking questions. The customer gets the usual confirmation with the
  manage link. A booking's card: change time ("שינוי מועד"), the customer's
  card, call/WhatsApp, the answers, price, "סימון כהושלם", "ביטול תור". A move
  shows both times first and texts the customer "התור שלך ב-<עסק> עודכן
  ל..."; a cancel asks first and texts "...בוטל על ידי העסק. לקביעת מועד
  חדש: <site>".
- Dragging a booking in the week view to another day or time (checked
  2026-10-30) opens "להעביר את התור?" with the customer, the service, the
  current and the new time and "הלקוח יקבל הודעה על המועד החדש"; "העברה"
  saves ("התור הועבר") and texts the customer like a move, "ביטול" leaves it.
  Outside the opening hours it warns "שימו לב: זה מחוץ לשעות הפתיחה."
- **One calendar per business** (checked 2026-12-03, LT-430; lightor-back
  `services/slotConflicts.ts` `findOverlappingAppointments` /
  `oneToOneConflict`, used by `queue/appointmentWorker.ts` for every new
  booking, from the site or by the owner, and by `appointmentController.ts`
  and `services/lightyActions.ts` for a move): a one-to-one booking cannot
  overlap any other booking of the business, whatever the service, so the
  business takes one appointment at a time (a group class holds its places in
  one time). There is no staff member anywhere: no calendar per stylist,
  barber or therapist, and the customer never chooses one (no staff or
  employee model in lightor-back, lightor-dashboard or lightor-front). A
  business where two people take customers at the same hour cannot book them
  side by side on one site.
- **Not available**: a waitlist, no-show tracking, memberships or punch
  cards. Blocking a customer exists (a blocked customer cannot book online).
  A deposit or payment at booking is the payments add-on: see "Payments on
  business sites" below (live for Israeli businesses since 2026-12-13,
  LT-784).

## Leads (לידים / פניות)
- An inquiry form with the owner's own questions (quotes, sign-ups,
  call-backs); a booking site has a short contact form too.
- Every inquiry in one place ("לידים") with a status: new (חדש), contacted
  (נוצר קשר), closed (סגור).
- The contact form has name, phone, the owner's questions and an optional
  message. Questions (Settings, "יצירת קשר", "שאלות בטופס יצירת הקשר"): up to 8,
  at most 40 characters each, an answer type (the booking questions' own:
  short text, address, long note, multiple choice of 2-10 options, tick-box
  confirmation, and a document on every paid plan), a required switch, a preview; shown exactly as written, never
  translated. The answers show on the lead.
- The leads page: filters with counts, a badge on its menu icon for new ones,
  call and WhatsApp buttons, a status menu, and behind the three dots delete
  and "הוספה ללקוחות" (a new or an existing customer; then "כרטיס לקוח"). The
  owner's email reads "ליד חדש מ-<name> דרך האתר שלך".
- The site's type is bookings (calendar plus contact form), leads (form only)
  or products. It is set when the site is built and changes only by asking
  Lighty (LT-556): there is no switch for the owner, and since 2026-12-22
  Settings no longer shows it (LT-894). The main button's text is the owner's
  to write in the site editor: click the button, "טקסט הכפתור", up to 24
  characters.
- The person who sends the form gets **no text or email from Lightor**: only
  the owner is told. A form has **no number of places**: it closes only at the
  plan's monthly limit (lightor-back `messagingController.ts`,
  `sendContactMessage`/`announceLead`, checked 2026-11-17). Places exist only
  in a group class (see Bookings).
- An inquiry about a product carries the product: the lead names it and
  links to its page.
- The site's main button can say what the owner wants ("להרשמה", "לקבלת
  הצעת מחיר").
- **The home screen of a site that collects inquiries** (lightor-dashboard
  `components/dashboard/LeadsStats.tsx` and `LeadsTopics.tsx`, read
  2026-12-29 for LT-1022; on every plan): the leads this month beside the
  same day last month, how many wait for an answer ("מחכים לתשובה"), the
  average time to answer over 30 days ("זמן תגובה ממוצע"), how many of the
  last 30 days' leads were handled ("טופלו"), the month's visits and the
  conversion rate, and a chart of the last 30 days. "על מה פונים" counts the
  answers to the form's **first multiple-choice question** over the last 30
  days, the four most common ones and the rest as "אחר"; it shows only when
  there are such answers.
- Free plan: 15 inquiries a month, Lightor+ 200 (the free days too), Lightor
  Pro and Lightor Max unlimited. At the limit the form gives way to call and WhatsApp buttons
  until the next month. Closed while a payment has failed.

## Products (מוצרים)
- Any site can show products (the dashboard's "מוצרים" page). A product has a
  name, a short summary, a description, a category, a price (optional: with
  none, no price is shown), up to 6 pictures and short details (bullet
  points); it is shown or a draft, and can be marked sold out ("אזל
  מהמלאי"). The owner drags them into order. Where the site sells (LT-802,
  below) the form also has a stock count: empty means not counted; when it
  reaches 0 the product shows sold out.
- Colours and sizes (LT-587/588, 2026-11-05): on the product's form the owner
  adds colours ("צבעים": a name and a swatch, up to 12) and sizes ("מידות":
  short words, up to 16). The product page shows them to pick; the visitor's
  pick goes with the "מעוניין/ת" inquiry (the lead shows it beside the
  product's name) and into the ready WhatsApp message. A pick in an inquiry
  is not an order; on a site that sells, the customer must pick before
  "הוספה לסל" and the pick goes with the cart line. There is no stock count
  per colour or size: a counted product has one number for all of them
  (lightor-dashboard `ProductOptionsField.tsx`, lightor-front
  `ProductParts.tsx` `ProductOptions`, lightor-back `messagingController.ts`
  `pickedOptions`, checked 2026-11-23; the stock, lightor-back
  `services/payments/orders.ts`, checked 2026-12-15).
- Adding them: one by one, "כמה תמונות בבת אחת" (a draft product for each
  picture), "לייטי ימלא מהתמונה" (Lighty writes the name, summary,
  description and category from the first picture - never the price), and a
  gallery can become products in one step ("להפוך למוצרים"). Since LT-564
  the dashboard's Lighty can add and change them too, on a card.
- From a few words (LT-568): a new product's form has "כמה מילים על המוצר"
  and "Lighty ייצור את המוצר": Lighty writes the name, summary, full
  description and category from the owner's words (never a material, size,
  brand, origin or price they did not write), and, when the product has no
  picture yet, makes one with AI. That picture is one of the plan's monthly AI
  pictures (the free plan 5, Lightor+ and the free days 10, Lightor Pro 40,
  Lightor Max 100);
  once the month's are used, Lighty writes the texts and the owner adds a
  picture. Everything stays editable until the owner saves.
- From pictures in Lighty's chat (LT-568): the owner attaches up to 6
  pictures to a message and asks for a product; Lighty proposes it on a card
  with the pictures, its texts from what they show, and the product is made
  when the owner confirms (a draft unless they said to show it).
- "הצגת המוצרים באתר" on the Products page hides or shows them all at once;
  hidden products stay stored.
- On the site: a products section on the home page (each style has its own
  layouts; the editor designs the card, the products page and the product
  page). With two products or more, "/products" lists them all with category
  chips, and each product has its own page: pictures, price, category,
  description, details, a "מעוניין/ת" button that opens the contact form
  with the product, "בוואטסאפ" beside it (with a ready message naming the
  product), a share button and "עוד מוצרים" (the same category first). On
  a site that sells, a product with a price that is not sold out has
  "הוספה לסל" instead of "מעוניין/ת" (lightor-front `services/shop.ts`
  `productAction`); a product with no price stays an inquiry.
- Google: each product page has its own title, description and structured
  data (a Product, with its price when it has one), and is in the site's
  sitemap.
- On a products site the dashboard's menu has "מוצרים" in its first section
  ("ראשי"), and "סוגי שירותים" only when there are services.
- Plans: free 5 products (with their pages), Lightor+ 15 (the free days too),
  Lightor Pro 100, Lightor Max 1,000. Past the plan's number the rest are kept and hidden: the
  site shows the first ones in the owner's order, and an upgrade shows the
  rest again. On the free plan adding stops at 5.
- The build makes up to 5 sample products for a products site. They show on
  the site like any other and are marked "דוגמה, כדאי להחליף" in the
  dashboard until the owner edits them.
- **A cart, checkout and orders are live since 2026-12-15** (LT-802) for
  every Israeli business with the payments add-on: see "Selling products on
  the site" below. A business without the add-on, outside Israel or with
  the switch off keeps the inquiry and WhatsApp buttons, as before.
- **Several products at once** ("ייבוא מוצרים" under "הוספה", LT-922, live
  since 2026-12-24): from pictures, each one a draft product, or from a CSV
  file, a row per product, up to 6 pictures each by link; exports from
  Shopify, Wix and WooCommerce work as they are. The gallery's pictures become
  products in one step, on the site at once and in the gallery's place.
- **Not built** (the code on main, 2026-12-15): coupons and discounts,
  importing from Instagram, a Google Shopping feed, product
  reviews, and the shop's own gaps listed under "Selling products on the
  site". (Until 2026-12-15 this line also listed a cart, checkout, orders,
  delivery and stock counts, and marketing's product payments were a demand
  test, Erel 2026-12-13, LT-789: superseded on 2026-12-15, they are built.)
  A post never says there is no cart, no orders or no payment, and for a
  full store it links to the store page.
- The Products page is in the dashboard on the web and in the phone apps
  (checked 2026-12-14, LT-807: the apps load the same dashboard code and get
  its updates over the air, LT-608; lightor-dashboard `pages/Products.tsx`
  hides only its upgrade link in the apps).

## Payments on business sites (סליקה באתר; LT-574, LT-766, LT-784, LT-789, LT-790, LT-802, LT-995)
**Live for Israeli businesses since 2026-12-13 (LT-784)**: Erel "תעלה את
האופציה לסליקה עם תקבול רק בארץ". The LT-678…743 branches were merged to
main (BE `1056cc1`, EDGE `3e43eda`, DASH `4a5b9a7`, CLI `c25d051`) and
switched on in production for every business in Israel. What it does:
- **A separate add-on**, "סליקה באתר": **₪39 a month on every plan, the free
  plan included, plus a one-time ₪149 setup fee** (Erel 2026-11-13 and
  2026-11-19; none on a yearly Lightor Max subscription, LT-886), bought on
  the web through Paddle. Since 2026-12-24 it is sold inside the phone apps too, through the App Store or Google Play, dearer
  there (LT-901, version 1.2.2, Israel; checked 2026-12-25 in
  lightor-dashboard `pages/Payments.tsx` and on both store pages; see "The
  plans are sold in the app too").
- **Israel only, in shekels.** The gate is the business's country (its
  business phone): Israel -> Takbull, an Israeli terminal, clearing by Upay.
  A business in another currency or with no business phone sees no payments
  anywhere. **A US or Canadian business cannot take payments.** Since
  2026-12-27 (LT-995) its dashboard menu shows "Payments & orders" marked
  "Soon", and the page behind it has one button, "I want this": pressing it
  only tells Lightor that the business is interested, and the page promises
  an email when payments open in its country. Nothing can be bought, set up
  or paid there, and no date is given (checked in lightor-dashboard
  `components/payments/PaymentsRequestCard.tsx`). **So a post never says that
  payments are coming to the US or Canada, not "soon" and not by any date**;
  a guide that shows that menu says what the button does and no more.
  In plain facts (a post, an English page, llms.txt) never say
  payments work outside Israel; the home page says payments without the
  country (Erel 2026-12-13), the terms and the pricing page say Israel only.
- **Each business gets its own terminal**, opened under Lightor's dealer
  account after a details form (business type, ID, bank account) and the
  provider's verification call; a ₪1 check charge, refunded at once, proves
  it. The money goes to the business's terminal, never through Lightor.
- **What a customer pays for in the product today: a booking, and since
  2026-12-15 an order of products** (see "Selling products on the site"
  below; the same add-on covers both). For a booking: per service
  and per group class the owner chooses no payment, a deposit or the full
  price: a whole amount of ₪1 to ₪5,000 (no percentage: a service's price is
  free text). In a class each attendee pays for their own seat. The owner's
  own bookings (dashboard, Lighty) take no payment.
- **Product payments (Erel 2026-12-13, LT-789):** "תוסיף ... שיש סליקה
  דרך האתר גם למקדמות גם לתורים וגם למוצרים". Marketing (the home page, the
  landing pages, the posts) may say that customers pay on the site for
  deposits, bookings and products. Until 2026-12-15 this was a demand test
  (no cart, checkout or orders yet; say it in one line, never describe a
  product checkout flow). **Superseded on 2026-12-15**: the shop is built
  and open (LT-802), so a post may describe it, only as "Selling products
  on the site" says.
- **The flow**: the site says it before booking ("בקביעת התור משלמים
  ₪50"); after the time and the phone code the customer goes to the
  provider's secure payment page (a full redirect) and the time is held for
  10 minutes; the booking is confirmed, and the usual confirmation sent, only
  after the server checks the payment with the provider. A payment after the
  hold still books the time if it is free, and is refunded in full if not.
- **Receipts**: the provider issues a receipt, or a tax invoice-receipt by
  the business's type; the booking has no customer email, so the manage page
  shows the receipt's number. The confirmation SMS adds "שולם", the owner's
  alert carries the payment.
- **Refunds**: a customer's cancel from the manage link (inside the cancel
  window) and an owner's cancel refund in full, automatically; the owner can
  refund all or part from the dashboard's payments page; a failed refund
  emails the owner. Lighty answers "is there a deposit?" on the site and can
  propose a refund in the dashboard, done only when the owner confirms.
- **Not built**: payment links, saved cards, installments or no-show fees,
  payments outside Israel or in another currency. (A cart, checkout and
  orders for products were on this line until 2026-12-15: built since,
  LT-802.) Which wallets the provider's page offers (Bit, Apple Pay, Google
  Pay) was not tested: do not name them, nor card brands, nor the provider.
- **Where the site says it** (LT-789): the home page in all six languages
  (a feature card "סליקה באתר" and the FAQ "אפשר לקבל תשלומים דרך
  האתר?"), the pricing page in all six languages (a green band and a
  question, Israel only; LT-944),
  `/free-website-builder/`, `/landing-page/`, `/booking-system/`,
  `/website-with-payments/` (LT-790, the page for the search "בניית אתר עם
  סליקה"), the
  English `/en/ai-website-builder/`, `/en/landing-page-builder/` and
  `/en/small-business-website/` (each "for businesses in Israel for now"),
  llms.txt, and the terms (the payments clause: the money
  goes to the business's terminal through a payment provider, Lightor is no
  party to the deal, the business answers for prices, receipts and refunds,
  ₪39 + ₪149, and "available only to businesses in Israel, in shekels").
  Since 2026-12-15 (LT-802) the terms also have the orders clauses (the
  seller is the business, the customer cancels alone while the order is new,
  the order messages) and the privacy page the product orders' data.

**The store pages were a demand test (Erel 2026-12-08, LT-766):** "אל
תכתוב שאין הזמנות ואל תכתוב שזה רק פניות בוואטסאפ אני רוצה לבדוק היתכנות
אפילו שזה לא מוכן". `/online-store/` (Hebrew) and `/en/free-online-store/`
(English, for the US too) describe a full online store: product pages, a
cart, orders that reach the dashboard, and online payment. They name no
payment provider or card brands, no fees or percentages, no delivery,
shipping, stock or tax, and no dates, and they keep the real plan prices
and product caps (5 / 15 / 100 / 1,000). Erel 2026-12-14 (LT-802, decision 9):
the pages stay as they are. **Superseded in Israel on 2026-12-15**: for an
Israeli business with the payments add-on that store is built. Still not
true for a business in the US or Canada (the English page is read there),
and it does not say that selling needs the add-on (₪39 a month plus
₪149 once): for those readers the page stays the demand test. **Since
LT-1022 the Hebrew page is no demand test** (Erel's yes to its drawing,
2026-12-29): it shows the store as it works in Israel, only as "Selling
products on the site" below says, and says that selling is an add-on, for
businesses in Israel for now. The rules above (no provider, no "no orders",
no "coming soon", no made-up detail) go on for the English page.
- **The automatic blog tasks (all three languages)**, since LT-789, updated
  2026-12-15 (LT-802): a post may say that Lightor sites take payments on
  the site: deposits, booking payments and product orders (the add-on, ₪39
  a month plus ₪149 once; in an English or Arabic post add "for businesses
  in Israel for now"). A post may now describe the shop step by step (the
  cart, the checkout, pickup or delivery, stock, the order page, the
  customer's cancel, the owner's orders page), only as "Selling products on
  the site" below says, and only for Israeli businesses with the add-on:
  never that it works in the US or Canada or is coming there, in another
  currency or without the add-on, and none of its "Not there" items. (Until 2026-12-15 the rule
  was "never describe a cart or checkout step by step": superseded.) Never
  name the payment provider, wallets or card brands. A post about selling
  online links to the store page in its language. Never write that there is
  no cart, no orders or no online payment (LT-766).

## Selling products on the site (מכירה באתר; LT-802)
**Open since 2026-12-15** to every Israeli business with the payments add-on
("סליקה באתר", above) and its own Takbull terminal (Erel 2026-12-14,
decision 8: open to every Israeli business with payments once every check
passed, no separate pilot). The same add-on covers bookings and products:
no other price and no commission on orders (decision 1). The plan:
`Projects/lightor-products-checkout-plan.md`. Read from the code on main on
2026-12-15: lightor-back `services/payments/orders.ts`, `orderCancel.ts`,
`ownerOrders.ts`, `orderMessages.ts`, `models/orderModel.ts`,
`models/shopSettingsModel.ts`; lightor-front `components/shop/`;
lightor-dashboard `pages/Orders.tsx`, `pages/OrderDetail.tsx`,
`components/orders/ShopSettingsPanel.tsx`.
- **Who sells**: a business whose payments work (Israel, shekels, an active
  terminal, the add-on) and whose owner switched on "מכירה באתר" on the
  Products page, with at least one way to hand the order over (pickup or
  delivery). The plan's product caps stay (see Products): only products the
  site shows can be bought. Everyone else keeps the inquiry button.
- **The owner's settings** ("מכירה באתר" on the Products page): pickup (an
  address and notes); delivery at one flat fee (₪0 is free), with an
  optional "free delivery over" amount, an estimated delivery time and the
  delivery areas (free text); the seller's details the law asks the site to
  show (name, business number, address); and the cancellation policy (a
  default text in the site's language until the owner writes their own).
- **Stock**: optional, one count per product (see Products). The checkout
  holds the items while the customer pays; a hold that ends unpaid gives
  them back. When a counted product runs out, the owner gets an email.
- **The cart and the checkout** on the business's site: "הוספה לסל" (a
  colour and a size picked first when the product has them), a cart page
  and a checkout page. Prices, the delivery fee and the total always come
  from the server. The checkout asks a full name and a phone (required), an
  email (optional, decision 7), pickup or delivery (a street and a city, an
  optional zip and courier note), an optional note to the business, and a
  tick that the customer accepts the purchase terms and the cancellation
  policy. Before paying it shows the items, the delivery, the final total,
  the seller's details and the policy. An order has a minimum and a maximum
  amount: never give the numbers. No phone code at the checkout (decision
  6).
- **Paying**: by card on the provider's secure payment page (a full
  redirect), with the items held for a few minutes (the checkout says how
  many). The order is confirmed only after the server checks the payment
  with the provider. Paid after the hold: the order still goes through if
  the items are still there; if not, all the money goes back automatically.
- **After paying**: the customer's own order page (a private link): the
  order number, the items, the amount, the receipt's number, pickup or
  delivery, the business's details and the cancel button. A confirmation
  SMS with that link always goes (it is the written record of the sale),
  and a full confirmation email when the customer gave an email. Later
  messages, by SMS (and email when given): ready for pickup, shipped,
  cancelled, refunded, a cancel request received or closed. The provider
  issues the receipt, as for bookings.
- **The customer cancels** (decision 5, changed by Erel on 2026-12-15):
  while the order is new, alone on the order page: the order is cancelled,
  the items go back to stock and all the money goes back automatically,
  with no fee. From the moment the owner marks it ready, only a request to
  the business (after shipping or pickup, within 14 days of it): the owner
  refunds by button once the item is back, or closes the request, and the
  customer is told. The dashboard shows the days left and emails a
  reminder.
- **The owner's "הזמנות" page** (dashboard, web and apps): paid orders only;
  this month's sums, filters (new, ready, handed over, cancel requests,
  cancelled), a search by the order's number, the customer's name or phone.
  An order's card: the items, the customer, the address, the note, the
  receipt's number, the history; the steps new -> ready -> shipped or picked
  up, a cancel (with or without a refund, the items back to stock or not),
  a full or partial refund. A new paid order reaches the owner by app
  notification and email (the new-order alert, on by default; never by
  phone).
- **Lighty in the dashboard** reads the orders (the ones waiting, the cancel
  requests, one by its number, the last 7 days' sales; the customer's name,
  never a phone, email or street) and proposes an order's next step or a
  refund on a card, done only when the owner confirms.
- **Not there** (the code on main, 2026-12-15): order messages by WhatsApp
  (built, waiting for Meta's templates: SMS and email until then); shipping
  companies, tracking, a fee by area or weight; coupons and discounts;
  installments and saved cards; digital products and subscriptions; stock
  per colour or size; a cart without payment (no add-on: the inquiry
  stays); selling outside Israel or in another currency (a US or Canadian
  business cannot sell); the build's AI setting up the shop (the owner
  switches it on).

## The WhatsApp agent (סוכן וואטסאפ; LT-930, LT-886)

On sale from the day Lightor Max is, by the same upload. Checked 2026-12-27 in
the code (lightor-back `services/whatsappAgent/`, lightor-dashboard
`whatsappAddon.*`), in the terms (section 5) and against the prices saved in
Paddle.

- **Its page** (LT-1020): `/whatsapp-agent/` in Hebrew, `/en/whatsapp-agent/`,
  `/ar/whatsapp-agent/`, `/fr/whatsapp-agent/`, `/es/whatsapp-agent/`,
  `/ru/whatsapp-agent/`. Its words are in `src/pages/text/<lang>.ts`: what
  changes here changes there too.
- **What it is**: an AI agent that answers the business's customers on WhatsApp
  at any hour, in the business's name, on one of two numbers, **at the same
  price**: **a new number** that Lightor supplies with the business's name and
  picture (the owner's own number then stays exactly as it is, and the new one
  cannot be moved to another provider), or **the number the owner already uses
  in the WhatsApp Business app** (not regular WhatsApp). Existing number: open
  to every owner since 2026-12-31 (LT-1021, LT-1035).
- **On the owner's existing number**: they keep using WhatsApp Business on the
  phone as usual, and the agent answers customers on that same number. By
  default it answers only people **not saved in the phone's contacts**; a
  switch in the number's settings makes it answer everyone. When the owner
  answers someone from the phone, it stays quiet in that conversation for 12
  hours. Chat history is not taken and not kept.
- **What changes in their app** (Meta's rules): linked devices are unlinked
  once and can be linked again; WhatsApp for Windows does not work with it; in
  one-to-one chats disappearing messages, view-once and live location are
  turned off; broadcast lists become read-only. The app must be opened at least
  once every 14 days. The owner disconnects from the WhatsApp Business app; the
  agent then stops, and an email with a button to connect again goes out.
- **What it does**: answers questions from the business's details; offers free
  times as buttons and books once the customer taps to confirm; cancels a
  booking the same way; sends a link to move one; passes an inquiry on to the
  owner, and the conversation too when a person is needed. On a site with
  products it answers about them. In Israel, on a site that takes payments, it
  also takes an order, or a payment for a booking, and sends a link to pay on
  the payment provider's secure page.
- It answers in the customer's language: Hebrew, English, Arabic, Russian,
  French or Spanish. It reads **text only**: to a voice message or a picture it
  says so. It can make mistakes (the terms say so).
- **The owner**: every conversation is in the dashboard, where they can answer
  in it; the agent then stays out of that conversation for 12 hours. WhatsApp
  lets a business write freely only within 24 hours of the customer's last
  message. Conversations are deleted after 30 days.
- **Price**: ₪64.90 a month in Israel, $20.90 in the United States, 28.60
  Canadian dollars in Canada; **sold in these three countries only**. A monthly
  add-on to any plan, the free one included; **included in Lightor Max**. Paid
  from the first day, in the 60 free days too. Bought in the dashboard in a
  browser, or in the phone apps (LT-1000), where the store charges 15% more:
  ₪74.90, $24.99 or 32.99 Canadian dollars a month. In the Android app since
  2026-12-27; in the iPhone app from the day Apple approves it (sent to Apple on
  2026-12-27).
- **Up to 1,000 messages a month** from the number (a calendar month; the
  owner's own replies count, the customers' messages do not; on the owner's
  existing number, messages they send from the phone do not count, replies from
  the dashboard do). The owner gets an email when most are used and when all
  are; then the agent is quiet until the next month. On the free plan its
  bookings count in the plan's 15 a month.
- **How it starts**: pay (or, on Lightor Max, just ask for the number), choose
  a new number or the existing one, and confirm it once in Meta's window, which
  needs a Facebook account. The existing number: a few minutes, from a browser (not
  inside the phone apps), by scanning a code with WhatsApp Business 2.24.17 or
  newer. A new number: when none is free in the country, the owner is put in
  line and gets an email.
- **Leaving**: cancel at any time, and it answers to the end of the paid month.
  A number from Lightor is kept for 60 days, and coming back in them brings the
  agent back on it; then it is released.
- Never write that it sends campaigns or writes to customers first; that the
  owner's number moves to Lightor; that Lightor reads old chats; that it works
  with regular (non-Business) WhatsApp; or that a number that is not on
  WhatsApp can be brought.

## The blog on the business's site (בלוג)
- **Lightor Pro and Lightor Max only.** Not in the free plan, Lightor+ or the 60 free days
  (which are Lightor+). On those the dashboard menu shows "בלוג" locked, and
  the site has no blog.
- The dashboard's "בלוג" page: the owner writes a post ("אני כותב") or asks
  Lighty ("Lighty כותב"). A post is made of blocks: headings, paragraphs,
  lists, a quote and pictures with a caption; no rich-text editor. It is
  previewed in the site's own look before publishing.
- Lighty proposes topics from the business, its services or products and the
  season, or the owner writes a topic ("נושא שחשבת עליו") and may add their
  own words. Lighty writes a draft from what the site says and the owner's
  words: a title, a line for Google and the body (500-900 words). Prices or
  numbers about the business that the site and the owner did not give are
  taken out; a health or therapy business's post ends with a line that it is
  not personal advice. A draft takes up to a minute. **10 Lighty drafts a
  month** on Lightor Pro, **30** on Lightor Max; a failed one is not counted.
- Every Lighty draft gets a main picture and two pictures inside. Lighty first
  looks at the site's own pictures and uses one only when it really shows that
  part of the post; where none fits it makes one with AI, from the plan's
  AI pictures (40 a month on Lightor Pro, 100 on Lightor Max).
- **Nothing is published on its own**: the owner reads, corrects and
  publishes. Posts the owner writes are unlimited; up to 30 first
  publications a month (an anti-spam ceiling).
- A post's address (/blog/<address>, Latin letters) follows its title until
  the first publication and is fixed from then on, so shared links keep
  working. After publishing, the editor shows the address with "שיתוף
  בוואטסאפ", and "הורדה מהאתר" takes a post off the site.
- On the site: a blog page (/blog), a page for each post (/blog/<address>)
  and a "latest posts" section on the home page. In the site editor: three
  looks for the blog page, three for the home section, two for the post page.
- Google: each post has its own title, description and sharing picture,
  structured data (a blog post), and is in the site's sitemap.
- Moving to a plan without a blog hides the posts and never deletes them; they
  show again on Lightor Pro or Lightor Max.
- **Not available**: comments, scheduled publishing, an email newsletter,
  importing posts from another blog, several authors. Lighty never
  publishes a post by itself.

## An own domain (דומיין משלך)
- **Every paid plan** (Lightor+, Lightor Pro and Lightor Max; LT-661, live
  2026-11-15), the 60 free days included (they are Lightor+). **Not on the free
  plan.**
- **The owner buys the domain** at any registrar and renews it there. Lightor
  does not sell, register or renew domains.
- Connecting (dashboard, Settings, the "האתר" tab, the own-domain card): the
  owner types the domain, adds **one record** at the registrar (a CNAME for
  `www` pointing to `sites.lightor.app`), and forwards the bare domain
  (without www) to the `www` address, also at the registrar.
- The security certificate (HTTPS) is issued and renewed automatically.
  Usually minutes, sometimes a few hours: never promise "at once".
- The site lives at `www.<domain>`. The `<name>.lightor.app` address keeps
  working and forwards to the domain.
- **One domain per site.** Booking-management links in text messages stay on
  the lightor.app address.
- While connecting, the card shows the record to add with copy buttons, checks
  again by itself every few seconds ("בדיקה עכשיו" checks at once), and names
  a date: a domain not connected by then (3 days) is released and can be
  connected again.
- The server looks at a waiting domain every three minutes by itself, also with
  the screen closed (2026-12-30, LT-1031).
- Once connected, the dashboard's own links carry the domain: "הלינק שלך"
  (Settings, "כללי") shows it, with the lightor.app address on a line under it
  behind "שינוי" (LT-1031); so do the share buttons and the QR code.
- **Disconnecting** is a button on the same card, on any plan: the site stops
  answering on the domain and stays on its lightor.app address. The domain can
  be connected again.
- No extra charge for the connection itself; the domain's own price is
  between the owner and the registrar.
- Down to the free plan: the domain is **paused, not deleted**, and the site
  goes back to its lightor.app address. Upgrading again brings it back; after
  30 paused days it has to be connected again.
- **Not available**: buying a domain through Lightor, mailboxes on the domain
  (mail that already runs on the domain is not touched), more than one domain
  for a site, a domain on the free plan.

## The owner
- Dashboard (web, phone or computer): home with the setup checklist, Lighty,
  site design, calendar, customers, leads, hours and vacations, services,
  products, gallery, settings, account; and "הזמנות" (orders) on a site that
  sells (since 2026-12-15, see "Selling products on the site").
- Alerts (Account page): each event has its own channels - **the app**,
  **email**, and **the phone (WhatsApp, with SMS only as a fallback)**.
  Events: new booking, cancellation, change, morning summary, new inquiry;
  and a new order on a site that sells (app and email only, LT-802).
  Defaults: app and email on, phone off. **A new booking never goes by
  phone**; the phone carries only the morning summary, inquiries, and
  cancellations or changes within the next 24 hours - and on the free plan
  only the morning summary (LT-489); in the free days none by WhatsApp
  (LT-600). If nothing reached the
  owner, the alert goes by email anyway. The first time the app connects,
  booking emails are switched off unless the owner already chose.
- Customers: list, visit history, private notes, blocking (every plan).
  Every paid plan: customer insights (top customers) and CSV export.
  Customers enter by phone from every booking (site or owner), by hand
  ("הוספת לקוח") or from a lead. Top of the page: customers, new this month,
  returning (2 bookings or more), blocked. The card: call, WhatsApp, book,
  block; visits, cancellations, upcoming, estimated income (from the service
  prices, not payments); last, next and first visit; source; private notes
  (2,000 characters, the customer never sees them); the booking history with
  the answers. On a bookings site the customers table sorts by a click on a
  column's heading (the name, visits, "ביקור אחרון"; a second click reverses
  the order); on a narrow phone screen the last-visit column is hidden
  (lightor-dashboard `Customers.tsx`, lightor-back `customerController.ts`,
  checked 2026-11-30, LT-430). Blocking: the customer can no longer book or change on the
  site but can still cancel; the owner may also cancel their upcoming
  bookings (the customer gets one cancellation message for them all, LT-562)
  and note a private reason.
- Lighty in the dashboard answers questions from the owner's data ("מה יש לי
  היום?", "מתי אני פנוי מחר?", "סכם לי את השבוע", "יש לידים שלא טיפלתי
  בהם?", "מי הלקוחות הקבועים שלי?"). Since LT-561 it also prepares changes
  the owner asks for - days off, opening hours and special dates, booking
  rules, appointments (book, move, change the service, cancel, mark done),
  leads (status, add to the customers) and customers (a note, block) - each
  shown on a card and done only when the owner confirms it; customers get the
  same messages as when the owner does it by hand. Since LT-564 also
  services (add, name, price, length), products (add, name, price, texts,
  shown or a draft, sold out; pictures on the products page), the owner's
  alerts and the business's name, address and social links; since LT-567 an
  answer to a lead (drafted, sent from the owner's own phone by WhatsApp or
  SMS) and several appointments moved together; since 2026-12-15 (LT-802)
  on a site that sells, reading the orders and an order's next step or a
  refund, on a card. Never deletes,
  never the phone, the email, the plan or the payments set-up (a refund only
  on a card, as above). The web dashboard and the
  phone apps both have it, confirm cards included (checked 2026-12-14,
  LT-807: the same dashboard code, no app-only gate in lightor-dashboard
  `pages/Lighty.tsx`). Requests to change the site open the editor.
  The percentage beside "שיחה חדשה" is the share of the month's AI quota
  already used.
- Site Lighty (every paid plan and the free days; on Lightor Max with twice the
  room for chats): answers visitors' questions on the
  site ("יש לכם שאלה? אני כאן") from the site's public information, and
  since LT-563 tells the free times the booking calendar shows ("מה פנוי
  מחר?"), times only, never who booked. It cannot book. It is on
  automatically for those sites.
- The phone app is the dashboard with push alerts, public in both stores
  (checked 2026-11-08, LT-618): **Google Play**
  https://play.google.com/store/apps/details?id=app.lightor.dashboard and the
  **App Store** https://apps.apple.com/app/lightor/id6819305092 (Israel; the
  US and Canadian App Stores too, checked 2026-12-14, LT-807). The apps load
  the same dashboard code as the web and get its updates over the air
  (LT-608); no page or feature is hidden in them. Only push permission, the
  Face ID / fingerprint lock (off by default, offered once), sign-in details,
  haptics and purchases differ (lightor-dashboard `lib/platform.ts`, checked
  2026-12-14, LT-807).
  The plans are sold in the app too (LT-580), **dearer there than on the
  website**. **Lightor Max is among them** (LT-886): in the Android app since
  2026-12-27, and in the iPhone app from the day Apple approves it (sent to Apple
  on 2026-12-27). Until that day an article that names Max and the iPhone app says
  that Max is bought on the website.
  The App Store's prices since 2026-12-24 (read on Apple's public
  pages that day, LT-944): in the United States Lightor+ $33.99 a month /
  $339 a year, Lightor Pro $56.99 / $569, 100 extra bookings $19.99; in
  Canada, in Canadian dollars, $44.99 / $449, $59.99 / $599 and the pack
  $17.99; in Israel ₪102.90 / ₪1,029.90, ₪136.90 / ₪1,369.90, the pack
  ₪40.90, and the payments add-on ₪44.90 a month and ₪171.90 setup. Google
  Play's prices were not read. An article gives the website's prices, as the
  website's, and writes nothing about what the stores charge (Erel, 2026-12-27).
- A private calendar link for the owner's own calendar app (Apple Calendar,
  Google Calendar or Outlook), and, on every plan, a direct Google Calendar
  connection (Settings, "תורים", "סנכרון ל-Google Calendar"; LT-045): every
  booking, change and cancellation goes to the owner's Google Calendar.
  Checked 2026-11-09 (LT-621) from the card and the code; no real Google
  account was connected in the guides batch.
- Support: "דיווח על בעיה" in the dashboard, support@lightor.app, and the
  help page (`/support.html`, `/en/support/`; "Help and contact" above).
- No Instagram integration: the owner shares the site link (bio, stories,
  WhatsApp status, Google business profile). The dashboard's home offers the
  link, WhatsApp sharing and a QR code.

## Found on Google and AI search
- Every site carries structured data (LocalBusiness with the services, and a
  Product on each product page), its own sitemap, change notices to search engines (IndexNow: Bing and others, not
  Google), is open to AI search crawlers, and is linked from lightor.app/sites.
- LT-913: lightor.app/sites is in six languages (/sites Hebrew, /en/sites,
  /ar/sites, /fr/sites, /es/sites, /ru/sites). Every page lists every site,
  with a search, the trades and a map. The English and Arabic pages put the
  sites written in their own language first (LT-988, LT-996) and end with
  example sites, marked as such. An owner can take the site off these pages
  (Settings, next to the category: "Show my site in the Lightor directory");
  it stays in Google.
- LT-913 (opened 2026-12-23): a sites directory by country, trade and city:
  lightor.app/sites/il/... in Hebrew, /en/sites/us/... and /en/sites/ca/...
  in English (for example /sites/il/tel-aviv/beauty, /en/sites/us/austin-tx).
  A page exists only when it has at least 3 sites, so most trades and cities
  have none yet: never link a page without checking it answers. Each listing
  shows the site's name, logo, trade, city and street, its line of
  description, up to 5 services and whether it takes bookings, inquiries or
  orders; never phone, email or prices. Owners leave it with the same switch
  as the sites pages. All pages are in lightor.app/sitemap-directory.xml.
- LT-925 (December 2026): lightor.app/sites shows a phone picture of the top
  of each site, a search, a filter by trade, and a map with the businesses
  that published a city or an address (the exact place when the address was
  found, the city otherwise). No phone, email or price is shown. A business
  that switches the listing off leaves the page, its picture and its point
  too.
- Never promise a ranking or "first page on Google", and never write a
  sentence saying that no one (or Lightor) can promise a ranking or first
  place on Google either: Erel had such lines removed (LT-682).

## The United States (LT-715)
Checked on 2026-11-24 against `origin/main` of lightor-back (`65f156a`),
lightor-front (`3847224`), lightor-dashboard (`1617f2f`) and lightor-register
(`2e95d71`), and against the live API where it says so. An English article for
a US business may rely on this section, and on the rest of this file where it
is not about Israel only (shekel prices, the 07:00 Israel time, Israeli
numbers).

**LT-716, 2026-11-24:** the customer-messages and consent-line items below
describe the booking form and the server after LT-716 (back `phoneHelper.ts`
`canSmsTo` / `channelFor`, front `Schedule.tsx` and `services/phoneCountries.ts`,
from the LT-716 branches; LT-717 wrote them). **Do not push this file, or a
post that relies on these two items, before LT-716 is live.**

- **Open countries**: a phone number from outside Israel is accepted only for
  a country the server names (`FIREBASE_PHONE_CODE_REGIONS`, back
  `phoneHelper.ts` `isOpenAbroadPhone`). Live: the United States only
  (`GET https://api.lightor.app/api/messaging/phone-countries` answered
  `{"home":"IL","abroad":["US"]}`). An owner, a business phone and a customer
  may have a US number; the phone fields of the dashboard (the free days'
  phone step included) and of the sites' booking and contact forms offer the
  country (LT-677: dashboard and front `services/phoneCountries.ts`). The
  signup has had no phone field since LT-724 (checked 2026-11-30).
  A business's country is its business phone's country.
- **Phone codes to a US number** (LT-673, LT-676): the 6-digit code is sent by
  Google's Firebase phone sign-in, not by Lightor's Israeli SMS provider; the
  server checks Firebase's answer (back `POST /api/messaging/otp/firebase`)
  and a gate limits the sends (`/otp/firebase/gate`: never an Israeli number,
  a wait between sends, a daily cap per number).
- **Prices** (LT-695, back `billingMoney.ts` `planPricesFor`, site
  `src/pricing/prices.ts` and `src/lib/localPrices.ts`): a US business is offered
  Lightor+ at **$29 a month or $290 a year** and Lightor Pro at **$49 a month
  or $490 a year**, and Lightor Max at **$89 a month or $890 a year** (from the
  day it goes on sale, LT-886); lightor.app's pricing page and the home's answer about
  prices show a US visitor these. Live on 2026-11-24 (`/api/paddle/prices?country=US`:
  `local: true`, 2900 / 29000 / 4900 / 49000 cents, `included` 500,
  `plusIncluded` 200, an extra booking 17 cents with a $3 smallest charge).
  The plans hold the same as in Israel (Plans, above): 200 bookings a period
  on Lightor+, 500 on Lightor Pro, 800 on Lightor Max. The 60 free days of Lightor+ are for every new
  account that proves a phone, a US number included (see Plans; LT-724,
  checked 2026-11-30). Sales tax at checkout was not checked in the code: do
  not state it.
- **Customer messages for a US customer** (LT-694; LT-716, 2026-11-24): the
  6-digit code comes **by text** (Firebase, above); the confirmation, the
  morning reminder, the hour-before reminder (Pro and Max), a move and a cancel go
  **on WhatsApp**, automatically. Lightor has **no SMS sender for the United
  States yet** (back `SMS_REGIONS` empty). The booking form has
  the usual SMS / WhatsApp switch for a US number, starting on WhatsApp while
  no text reaches it, with the text-message box under SMS (below; front
  `useTextConsent.ts`); the server sends
  WhatsApp to a number no text reaches even when a booking says SMS (back
  `channelFor`, so older bookings stored as SMS reach their customer too). A
  booking the owner makes by hand for a US number is stored as WhatsApp (back
  `appointmentController.ts`). A WhatsApp that Meta refuses is not resent by
  SMS abroad, so **a US customer needs WhatsApp to receive the updates**
  until Lightor's US text sender is live. **Never promise a US customer
  text-message confirmations or reminders** until this section says
  otherwise.
- **The texts' language and formats**: the customer's language (see
  Bookings); a US business's customer messages write the date and time
  the American way, "Dec 2" and "3:00 PM" (back `notificationService.ts`
  `momentFor`).
- **Text-message box** (LT-968, 2026-12-26, front `TextConsent.tsx`, back
  `phoneHelper.ts` `maySmsTo`): a US or Canadian number has the usual
  SMS / WhatsApp choice on the booking form and at the shop checkout, and under
  SMS a box for text messages from Lightor (alone, in a shop with no WhatsApp).
  It is **optional and never ticked in advance**: texts about the appointment
  or the order only when it is ticked, otherwise WhatsApp. A ticked box is
  remembered per site, per device and per number, separately for bookings and
  orders: the form says so in the box's place, and the customer can change it
  there. Its
  words name "Msg & data rates may apply", HELP and STOP, with links to the
  text-message sections of Lightor's terms and privacy (`#en-sms`). Other
  countries are unchanged. An article must not say Lightor acts on a reply.
- **Reminders by the business's own clock** (LT-692, back
  `reminderDelivery.ts`): the morning reminder leaves at **07:00 on the
  business's clock**, the hour-before one only between 07:00 and 21:59 there.
- **Time zone by address** (LT-692, back `zoneByAddress.ts`): a US business's
  time zone follows the state in its address (a state field, "Austin, TX", a
  large city's name, a ZIP prefix or town for a split state), set when the
  site is made and again whenever a save changes the address or the business
  phone; an address that names no state leaves the zone as it was (at first,
  the signing-up device's). The owner has **no time-zone setting**.
- **American formats** (LT-702, live 2026-11-23; back
  `utils/businessFormats.ts`, dashboard `utils/businessFormats.ts`, front
  `utils/siteFormats.ts`, all `usesAmericanFormats`): a US business reads the
  12-hour clock and the month before the day in its dashboard, on its site and
  in the owner's own texts. Display only.
- **The phone apps** (checked 2026-12-14, LT-807): the US App Store lists
  the iPhone app (version 1.2.1, iOS 15.0 or later), and the Android app is
  on Google Play in the United States and Canada (the product owner's word,
  2026-12-14, LT-807; a Google Play page answers 200 for every country code,
  so the page itself proves nothing).
- **Not checked**: sales tax, a real US number receiving a real code. Do not
  promise them.

## Canada (LT-760)
**Live** (checked 2026-12-12, LT-780: `/api/paddle/prices?country=CA` answers
`local: true`, 3900 / 38900 / 5200 / 51900 Canadian cents, an extra booking 15
with a 440 floor, and `phone-countries` lists `CA`). The paragraph below is
the rule it was written under on 2026-12-08, kept for the record:
Written on 2026-12-08 from the LT-760 plan and branches, **not live yet**:
Canada is open only once `GET https://api.lightor.app/api/messaging/phone-countries`
lists `CA` in `abroad` and `/api/paddle/prices?country=CA` answers
`local: true` in Canadian dollars. **Do not publish an article that relies on
this section before both are true**, and then mark it live here.

- **Opens like the United States**: a Canadian number is accepted for an
  owner, a business phone and a customer, its 6-digit code comes by text
  through Firebase, and a Canadian customer's confirmation, reminders, moves
  and cancels go on WhatsApp (no SMS sender abroad yet), with the same
  text-message box (LT-968), as in "The United States" above. A business's country is its business phone's country.
- **Prices in Canadian dollars**: Lightor+ is **39 Canadian dollars a month
  or 389 Canadian dollars a year**, Lightor Pro **52 Canadian dollars a month
  or 519 Canadian dollars a year**, Lightor Max **92 Canadian dollars a month
  or 919 Canadian dollars a year** (from the day it goes on sale, LT-886); an
  extra booking on Pro or Max is 15 Canadian cents, with a smallest charge of 4.40 Canadian dollars. On lightor.app a
  Canadian visitor reads them written with a plain "$" ("$39", the way
  Canadians write them), and the pricing page adds a small line under the
  paid plans' price saying they are Canadian dollars. An article must name the
  currency in words ("39 Canadian dollars"), never a bare "$39" that reads as
  American.
- **Terms**: the text-message section of the terms (`#en-sms`, `#he-sms`)
  names United States and Canadian numbers, the box, appointments and orders.
  No Canadian legal wording beyond
  that.
- **Time zone by address**: a Canadian business's zone follows the province
  in its address (a province with several zones gets its main one).
- **The phone apps** (checked 2026-12-14, LT-807): the Canadian App Store
  lists the iPhone app (version 1.2.1), and the Android app is on Google Play
  in the United States and Canada (the product owner's word, 2026-12-14,
  LT-807; a Google Play page answers 200 for every country code, so the page
  itself proves nothing).
- **Not checked**: date and time formats for a Canadian business, sales tax
  (GST/HST), a real Canadian number receiving a real code. Do not state them.

## Plans (the pricing page: lightor.app/pricing.html, /en/pricing/)
- Free forever: 15 bookings a month (cancelled ones and the owner's own count),
  3 services, 5 products, 15 inquiries a month, 3 AI site rebuilds a month, 5 AI pictures
  a month for the site build and products made from a few words (none from the
  editor), WhatsApp alerts for the
  owner's morning summary only,
  the "Built with Lightor" badge, the booking confirmation only (no reminders),
  no own domain. At the limit
  the site shows call/WhatsApp buttons. AI editing and the dashboard Lighty run
  on a basic AI model; the free days and the paid plans on a more advanced one
  (the build is the same model on every plan). Never name the models.
- Lightor+: ₪89 a month or ₪890 a year. **Up to 200 bookings a period**, then
  bookings close until the next period; no extras. Unlimited services, 15
  products, **up to 200 inquiries a month**, then the form gives way to call and WhatsApp buttons
  until next month. The morning reminder only, 20 rebuilds a month, 10 AI pictures,
  insights + CSV, no badge, priority support, site Lighty, an own domain.
- History (bookings and inquiries) shown: 2 months on free, 1 year on Lightor+,
  2 years on Lightor Pro and Lightor Max. Older is hidden, and an upgrade brings it back; past
  2 years it is deleted on every plan. Customers stay.
- Lightor Pro: ₪119 a month or ₪1,190 a year. **500 bookings a period included**
  (a cancelled booking and each class attendee count) - **not unlimited**.
  Past 500, bookings close until the next period, unless the owner switches on
  "automatic charge for extra bookings" (off by default): then ₪0.35 each.
  Unlimited services and inquiries, 100 products, the hour-before reminder,
  20 rebuilds a month, 40 AI pictures, insights + CSV, no badge, priority support, site
  Lighty, an own domain. A failed payment keeps the site live but closes bookings, inquiries
  and reminders.
- Lightor Max (LT-886): ₪209 a month or ₪2,090 a year. Everything in Lightor
  Pro, and **800 bookings a period included** - **not unlimited**: past 800,
  extras by the same rule and price as Lightor Pro's (off by default).
  Unlimited services and inquiries, **1,000 products**, both reminders, a blog
  with **30 Lighty drafts a month**, **100 AI pictures a month**, 20 rebuilds a
  month, a monthly AI budget 10 times the free plan's (Lightor+ 2 times,
  Lightor Pro 5 times), site Lighty with twice the room for chats, 2 years of
  history, insights + CSV, no badge, an own domain, support first in line.
  **The WhatsApp agent is included**, where it is sold (see "The WhatsApp
  agent"): the owner asks for the number in the dashboard, and an add-on
  they already pay for is cancelled.
  **On a yearly subscription, once per account**: Lightor moves the customer
  list and the future bookings over from a previous system, from data the
  owner gives and has the right to give, and an Israeli business pays no setup
  fee for payments on its site. **Paid from day one**: no free days on it.
- Every country other than Israel, the United States and Canada is sold the
  US dollar prices (LT-770, live 2026-12-09; checked 2026-12-12:
  `/api/paddle/prices?country=DE` and `GB` answer `pricedAs: US`, 2900 / 29000
  / 4900 / 49000 US cents). Lightor Max is $89 / $890 there too.
- The prices follow the visitor's country (LT-695, 2026-11-19). The shekel
  prices above are Israel's. lightor.app's home (its answer about prices and
  its data for search engines, since 2026-12-25) and the pricing page
  (LT-944) are written in shekels in Hebrew, Arabic and Russian and in US
  dollars in English, French and Spanish. The home's answer and the pricing
  page's cards then show the prices of the visitor's own country, Israel's
  included, and the pricing page's answers name the prices of all three.
  The United States, as Erel decided on 2026-11-15: Lightor+ $29 a month or
  $290 a year, Lightor Pro $49 a month or $490 a year; and on 2026-12-22
  (LT-886) Lightor Max $89 a month or $890 a year. In the app stores the
  plans cost more (see "The plans are sold in the app too").
  Live: on 2026-11-24 `GET https://api.lightor.app/api/paddle/prices?country=US`
  answered `local: true` with the Lightor+ and Lightor Pro amounts (see "The
  United States"); it carries `plans.max` only while Max is on sale.
  Canada (LT-760, live, see "Canada"): Lightor+ 39 Canadian
  dollars a month or 389 a year, Lightor Pro 52 Canadian dollars a month or
  519 a year, Lightor Max 92 Canadian dollars a month or 919 a year.
  Articles in Hebrew and Arabic, for Israel, keep the shekel prices; English
  articles for the United States use the dollar ones.
- Every new account can have 60 days of Lightor+ free, no credit card, no
  commitment, up to 200 bookings in each 30-day month. They start on the day
  the owner proves a phone by a 6-digit code (LT-724, checked 2026-11-30): an
  account opens on the free plan with its free days waiting, and the first
  phone it proves starts them, or withholds them when that phone, email,
  Google, Apple or Facebook account already had them (lightor-back
  `userController.ts`, `services/freePeriod.ts`). The dashboard offers it to
  an account with a site and no proven phone: a popup "חודשיים של Lightor+
  בחינם" ("לאמת עכשיו" / "אחר כך"), then a standing banner with the same
  button; the Account page offers it too. The popup says that without a phone
  the site shows no call or WhatsApp buttons (lightor-dashboard
  `FreeMonthsOffer.tsx`, `FreeMonthsBanner.tsx`). Joining Lightor Pro or Lightor
  Max in the free days is paid at once and opens all of it at once; the free
  days left end (LT-589, 2026-11-05). Joining Lightor+ in the free days charges only at
  day 60.
- In the free days (a card added in them included) the **owner's alerts**
  have no WhatsApp: they come in the app and by email, and the Account page
  offers no WhatsApp (LT-600, Erel 2026-11-06). It is back when the free days
  end, on any plan. Customers still choose SMS or WhatsApp on the booking
  form. Do not promise the owner WhatsApp alerts in the free days.
