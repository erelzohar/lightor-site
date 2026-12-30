# The lightor.app blog (LT-430)

Every article is one Markdown file in `blog/posts/`. The blog is part of the
marketing site: its pages are the site's own React code (the same navbar,
footer, dark mode, language and accessibility menus as the home page, see
`src/blog/` and `src/components/SiteShell.tsx`), rendered to HTML when the
site is built, so a search engine reads the whole article without running a
script, and then taken over by the browser.

`npm run build` runs, in order:
1. `vite build` - the site, plus `blog.html`, the shell of every blog page;
2. `vite build --ssr src/blog/entry-server.tsx` - the same blog components,
   for rendering on the build machine (into `dist-ssr/`);
3. `scripts/blog/build.mjs` - reads the articles, checks them, and writes
   - `https://lightor.app/blog/` - the blog's page, arranged by subjects
     (see "Subjects")
   - `https://lightor.app/blog/<file-name>/` - one page per article (keep the
     trailing slash; nginx 301s the bare URL to it, as it does for `/en/`)

   and adds every URL to `dist/sitemap.xml`. `npm run blog` repeats steps 2-3.

An article page shows the byline "צוות לייטור" with its date (and "עודכן
ב-" when `updated` is set to a later day), and carries BlogPosting, BreadcrumbList and
FAQPage structured data (`scripts/blog/template.mjs`). The author and the
publisher are the site's Organization node (`https://lightor.app/#organization`,
the same one as on the home page); a named person is Erel's call.

After a deploy, the workflow tells Bing and the other IndexNow engines about
the blog pages dated today (`scripts/blog/indexnow.mjs`); Google reads the
sitemap.

## Adding an article

1. Pick the next unused topic in `blog/topics.md`.
2. Create `blog/posts/<english-words-with-dashes>.md`:

```markdown
---
title: The H1, at most 70 characters, the search phrase near the start
description: 70-165 characters, what the reader gets; Google shows it under the title
date: 2026-10-20
keyword: the search phrase this article answers
tags: קוסמטיקה, תורים
subject: beauty
related: other-slug, another-slug
image_alt: what the photo shows, in Hebrew, 15-160 characters
image_credit: Photographer Name / Unsplash
---

The answer first: two or three short sentences that answer the title's
question or say what its subject is, with the search phrase in them (no "# "
heading: the title is the page's heading). A story or a scene comes after it.

## A section, asked the way people ask it?

Its first sentence answers the heading on its own.
...
[[cta]]
...

## שאלות נפוצות

### A question people really search?

A short answer, one to three sentences.

### Two to four more, each with its answer
...
```

The <title> (LT-800): Google cuts it past about 60 characters, so the build
writes the title with " | לייטור" (" | Lightor", " | لايتور") after it when
that fits in 60 characters, and the title alone when it does not. A title
that is still over 60 needs `seo_title:`, a shorter one (at most 60) with
the main keyword first; the H1, the share card and the structured data keep
the full title. The build fails on a <title> over 60 characters.

Optional fields: `seo_title` (see above), `kind: guide` (see "Guides"), `updated: YYYY-MM-DD` (after a real revision), `cta_title`
and `cta_text` (the closing box), `draft: true` (left out of the build),
`place: 2` (a fixed place inside its subject, see "Subjects"; the recurring
tasks never write one).
`[[cta]]` on its own line puts a short call to action there;
`[[cta: your own sentence]]` changes its sentence. Link other articles as
`/blog/<slug>/` (with the slash), the showcase as `/sites`, pricing as
`/pricing.html`.

3. Add its photo as `blog/images/<the same file name>.jpg` (see "The
   photo" below). The build cuts it into the page's sizes and the share
   preview.
4. `npm run build`. It fails, and writes nothing, when an article has a
   missing field, no `subject:` or one its language does not have, a title or
   description out of range, fewer than 800 or more
   than 1,600 words, an em-dash, a link to an article that does not exist, a
   date in the future, the same title/description as another article, or no
   photo (or one smaller than 1200x630, or not landscape). It also fails when
   the text does not open with a paragraph of 15-90 words before any heading,
   or when its last `##` section is not `## שאלות נפוצות` with 3-5 `###`
   questions, each ending in "?", not the same as a section heading, and each
   followed by one answer paragraph of at most 80 words. The build turns that
   section into the page's FAQPage structured data, word for word.
5. Look at it: `npm run preview`, then `/blog/<slug>/`.
6. Mark the topic as used in `blog/topics.md`, commit, push to main.

## Subjects (LT-1027)

The blog's page is arranged by subjects: a tile for each at the top, and under
them a card for each in its own colour. The list, in each language's own words
and order, is `src/blog/subjects.mjs`; `subject:` is one of its keys. Today:

- Hebrew: `site` (building a site: how, what it costs, what goes in it),
  `landing` (landing pages of any kind), `bookings` (appointments, reminders,
  customers who come back), `marketing` (Google, Instagram, finding
  customers), `beauty` (cosmetics and nails), `events` (workshops, events,
  courses), and `guides` for a guide (`kind: guide`) and nothing else.
- English: `site` (building one), `choosing` (which builder or provider),
  `landing`, `bookings` (bookings and reminders); `guides` when there are any.
- Arabic: `site`, `fields` (a site for one profession or trade), `beauty`
  (salons), `marketing` (Google, landing pages, ads); `guides` when there are any.

**Which one:** the subject a reader would look for it under. A landing page for
an event stands with the events in Hebrew, next to its registration form.

**The order inside a subject** needs nothing: a new post comes right after the
one that leads the subject and stays there for a month, and the two newest
articles of a language carry "חדש". `place: 1` leads the subject, with the big
picture; `place: 2` and on are fixed places after the new ones. One post to a
place. A phone shows the lead and three rows, a computer the lead and up to six;
the rest are in a drawer in the card, so no post ever leaves the page.

**In the article** its subject is over the title, in the subject's colour, and
at the end stand three posts (the ones in `related:` first, then others of the
same subject) and a link to all of the subject. `tags` are not shown; they help
to pick those posts.

**A new subject** is a line in `src/blog/subjects.mjs` (its colour is one of the
six in `src/pages/pages.css`, its sign one of `src/blog/SubjectIcon.tsx`), once
there are at least two posts for it. Never change the key of a live one: it is
an address (`/blog/#landing`).

## The photo

Every article has one real photo: the cover under the title, the card on
the blog's pages, and the share preview on WhatsApp and Facebook.

- Free licence only, from Unsplash: open
  `https://unsplash.com/s/photos/<english-query>?license=free&orientation=landscape`
  in the browser (its JSON API needs a key). A photo page whose title ends
  "Free Photo on Unsplash" is free; never one marked Unsplash+.
- It shows the article's world: a person at work in a studio, a client with
  a phone, a treatment, products on a table. No brand logos, readable product
  names or app logos; no photo another article already uses.
- Download the 16:9 crop straight into the repo:
  `curl -sf -o blog/images/<slug>.jpg "https://images.unsplash.com/<photo-id>?w=1600&h=900&fit=crop&crop=entropy&q=80&fm=jpg"`
  (`photo-id` is the `photo-...` part of the image address; for people use
  `crop=faces,entropy`). Look at it before committing.
- `image_alt`: what the photo shows, in Hebrew. `image_credit`: the
  photographer's name as Unsplash shows it, then ` / Unsplash`.

## Guides

A guide (`kind: guide`) shows how to do one thing in Lightor itself, as the
product is on the day in `verified: YYYY-MM-DD`. Every step in it was done
in the product and photographed; nothing is written from memory or from the
code alone. Guides may be shorter than articles (450 words or more): the
screenshots carry part of them.

- **Screenshots** go in `blog/shots/<slug>/<name>.png` (PNG, 600-1600 wide)
  and into the text on a line of their own:
  `![what it shows, in Hebrew](shots/<name>.png "short caption")`.
  The build turns each into a figure that opens full size when tapped.
- **Cover:** `node scripts/blog/guide-cover.mjs blog/shots/<slug>/<name>.png blog/images/<slug>.jpg`
  frames one screenshot on the brand gradient; `image_credit: מסך מתוך Lightor`.
- **Made in batches** by a session that runs the whole product locally with
  nothing sent: the API from a lightor-back worktree with
  `scripts/qa/outbox.js` (see the header of `scripts/qa/lib.js`), its own
  Redis, the dashboard, register and front dev servers (`VITE_CLIENT_APP_URL`
  pointing the editor and the wizard at the local front, Cloudflare's test
  Turnstile key, a dummy `VITE_GOOGLE_CLIENT_ID`), and headless Chrome
  (Playwright) at 2x for the screenshots. The demo site of the first batch is
  "סטודיו אורה" (`studio-ora`, owner `guide.ora.mvtubzjz@example.com` in
  Lightor-test); reuse it so the guides look alike. Never use a real
  customer's site or a production account.
- **Ready guides wait** with `draft: true` under "Guides ready" in
  `blog/topics.md`; the recurring task publishes them in turn with articles. A
  link from a published article to a draft shows as plain text until the
  draft is live, so guides can link to each other ahead of time.
- **Screenshot tips** from the second batch: element screenshots inside the
  dashboard's scroll container come out blank, so use a tall viewport
  (2300-3000) and crop; hide the site's floating buttons before shooting;
  a modal is `[role=dialog]:visible` (hidden ones stay in the page).
- **Clips:** a post can open with a short silent clip instead of its photo:
  `video: <name>` and `video_alt: <what it shows, in Hebrew>` in the front
  matter, with `blog/videos/<name>.mp4`, `.webm` and a 16:9 poster `.jpg`
  (the clip's last state). Encode before adding: 1280 wide, no sound,
  H.264 `-crf 23 -movflags +faststart` and VP9 `-crf 36` (well under 1 MB
  each). The page plays it once when it comes into view, then it rests on its
  last frame, with a pause / play-again button; with reduced motion it only
  plays when tapped. The photo stays the share image and the blog's card.
  The clips are made in Remotion from real 2x screenshots and real texts.
- **When the product changes,** a guide whose steps changed is re-done in the
  product (screenshots too) and gets a new `verified` date, or is taken down.
- **A guide follows the writing rules too** (the opening answer, question
  headings where natural, `## שאלות נפוצות`), but its opening and its
  questions use only what the guide itself shows and `blog/FACTS.md`.

## Landing pages (LT-698)

A landing page answers one search a business owner types ("מערכת תורים
לעסק", "בניית אתר בחינם") and sits at the site's root, not under /blog/:
`blog/pages/<slug>.md` becomes `https://lightor.app/<slug>/` (with the
slash; nginx 301s the bare URL to it). Since LT-766 there are English ones
too, for the United States (and Canada): `blog/en/pages/<slug>.md` becomes
`https://lightor.app/en/<slug>/`. The same script builds them, from the
same front matter as a post:

```markdown
---
title: The H1, at most 70 characters
seo_title: optional, the <title> when the H1 is too long for it (see "The <title>")
description: 70-165 characters, the subtitle under the heading
keyword: the search phrase the page answers
date: 2026-11-19
eyebrow: a few words above the heading
shots: hakise-barbershop, noga-nails, neshima-yoga
related: booking-system-for-cosmetician, appointment-reminder-message
cta_title: optional, the closing box's heading
cta_text: optional, its sentence
for: optional, shop or booking
twin: optional, /en/landing-page-builder/
---
```

- `shots`: 2-3 showcase sites of the page's language
  (`src/components/showcaseSites.ts`, `SITES.he` or `SITES.en`), shown as
  phones under the heading from `public/showcase/<sub>.webp`.
- `related`: 1-3 published posts of the page's language, shown as cards
  under the text.
- `for` (LT-766): every button to the wizard on the page (the top one,
  `[[cta]]` and the closing box) opens it on that entry,
  `https://register.lightor.app/?lang=<lang>&for=shop` (lightor-register's
  ad-matched entries, LT-736): `shop` on a store page, `booking` on a booking
  page. Without it the buttons carry `?lang=` only.
- `twin` (LT-766): the path of the page on the same subject in the other
  language, which must name this one back. Both pages then carry hreflang
  for the pair (the English one as x-default, LT-921), in their heads and in the
  sitemap. Only for pages that truly match: today `/free-website-builder/` and
  `/en/ai-website-builder/`, `/landing-page/` and `/en/landing-page-builder/`,
  `/online-store/` and `/en/free-online-store/`, `/booking-system/` and
  `/en/booking-system/` (LT-780).
- No photo, byline, date or table of contents. The page shows the heading,
  two buttons (sign up, the sites built), the phones, the text, the related
  posts and the blog's closing box.
- The same gates as a post (the opening answer, the language's questions
  section with 3-5 questions, no em-dash, safe HTML, links that exist), with
  600-1,400 words in Hebrew and 700-1,600 in English. A link to `/<name>/`
  must be a Hebrew landing page and one to `/en/<name>/` an English one
  (the blog, the showcase and the pricing page aside); a slug may not take a
  name already at its folder's root (at the site's root: blog, sites, the
  language folders, anything in `dist/`; under /en/: blog, sites, pricing,
  anything in `dist/en/`).
- Its head, in its language: canonical, share card (`og-image-he.jpg` or
  `og-image-en.jpg`), WebPage, BreadcrumbList (the language's home > the
  page) and FAQPage; hreflang only with a `twin`. It goes into the sitemap at
  priority 0.8, dated by `date` (or `updated`), so IndexNow sends it on that
  day.
- The home page links the pages from its cards and footer, each language its
  own (`MORE` in `src/components/SiteKinds.tsx` with `kinds.<id>.more` in the
  language's locale, a text or a list in the same order; `LINKS` in
  `src/components/Footer.tsx` with `footer.links.<key>`); a language without
  the text shows no link. Hebrew: the "כל אתר" card links
  `/free-website-builder/` and `/landing-page/`, the booking, leads and
  store cards `/booking-system/`, `/leads-system/` and `/online-store/`.
  The Hebrew footer also links `/website-with-payments/` (LT-790).
  English: the "Every site" card links the three English site pages, the
  booking card `/en/booking-system/` (LT-780), the store card
  `/en/free-online-store/`. The English footer also links
  `/en/website-builder-app/`, the phone app page (LT-807).
- The pricing page is not one of these pages (LT-944): it is written in the
  site's six languages, its words in `src/pricing/text/<lang>.ts` and its
  amounts in `src/pricing/prices.ts`. Each language's navbar, footer and home
  FAQ open its own (`pricingUrl` in `src/lib/crossLinks.ts`).
- The English store page is a demand test (Erel 2026-12-08, LT-766; the
  Hebrew one was too, until LT-1022): read FACTS.md, "Payments on business
  sites", before touching either or writing about stores.
- One page per search phrase: a post must not chase a landing page's
  keyword; it links to the page instead.

### Product pages (LT-1022)

Ten of these pages show a part of the system with its own screens: in Hebrew
`/booking-system/`, `/leads-system/`, `/online-store/`, `/landing-page/`,
`/free-website-builder/` and `/website-with-payments/`, in English
`/en/booking-system/`, `/en/free-online-store/`, `/en/landing-page-builder/`
and `/en/ai-website-builder/`. `/en/small-business-website/` and
`/en/website-builder-app/` are still written in Markdown, as above. What is
different on the ten:

- **The words** are in `src/products/<lang>/<slug>.ts` (its shape:
  `src/products/types.ts`), listed in `src/products/words.ts`. In a text
  `**bold**`, `[words](place)` (the places: `src/products/places.ts`) and
  `‹words that stay on one line›` are drawn. A price is a name, `{il.plusMonth}`
  or `{us.plusMonth}` (`src/pricing/prices.ts`), never a number.
- **The file in `blog/`** keeps only the front matter a search engine needs:
  `title` (the page's name; the H1 is in the words file), `seo_title`,
  `description`, `keyword`, `date`, `updated`, `for`, `twin`. `eyebrow`,
  `shots`, `related`, `cta_title` and `cta_text` are not used, and there is no
  text under it. Change the words, change `updated`.
- **The screens** are real ones with made-up data, `public/products/<lang>/
  <name>.webp`, 840-900 wide (a computer's up to 1400), 100 KB at most, each
  with its size in `SCREENS` (`src/products/shots.ts`; the third value is the
  colour that goes on under a short one). A screen no page shows fails the
  tests. When the product changes, photograph it again. No payment provider,
  wallet or card brand inside a picture either.
- **The sites** beside "whom it is for" open when their picture is pressed:
  an example of ours by its name (`src/components/showcaseSites.ts`), a
  customer's as `live/<name>` and only while the home page shows it too
  (`src/components/liveSites.ts`).
- **The drawing** is `src/products/ProductBody.tsx` with `product.css`; it is
  made on the build machine alone (`render.tsx`), so a page's words are in its
  HTML and not in a script. The only script moves the dots under a strip and
  fetches its pictures (`strips.ts`).
- **The gates** (`scripts/blog/build.mjs`, `productContent`): 10-60 words
  right under the headline, 3-7 questions that end in "?" with answers of 80
  words at most, 450-1,500 words, posts to read that are published.
  `tests/products.test.mjs` holds the rest: the facts of the US on the English
  pages, the prices, the names that never stand on the site, the screens.
- **What they may say** is `blog/FACTS.md`, as for a post.

## Other languages (LT-715)

The blog is also written in English, for readers in the United
States, and in Arabic, for businesses in Israel that read Arabic. Each
language has its own posts, written for its own searches, never translated:

| | Posts | Topics | Address | Words | Last section |
|---|---|---|---|---|---|
| Hebrew | `blog/posts/` | `blog/topics.md` | `/blog/<slug>/` | 800-1,600 | `## שאלות נפוצות` |
| English | `blog/en/posts/` | `blog/en/topics.md` | `/en/blog/<slug>/` | 1,000-1,800 | `## Frequently asked questions` |
| Arabic | `blog/ar/posts/` | `blog/ar/topics.md` | `/ar/blog/<slug>/` | 800-1,600 | `## الأسئلة الشائعة` |

- **Everything else is the same**: the front matter, the gates, the photo
  (one folder, `blog/images/<slug>.jpg`, so a file name is used once across
  all three languages; the Arabic ones end in `-ar`), the opening answer and
  3-5 questions (an Arabic question ends with "؟").
- **The page follows the language**: `<html lang dir>` (Arabic right to left),
  the dates written by `Intl` in the language (`en-US`, Arabic with Western
  digits), `og:locale` (`en_US`, `ar_AR` since LT-717), `inLanguage`, the breadcrumbs, the
  `[[cta]]` box and the register links (`?lang=en`, `?lang=ar`). The head's
  words are in `scripts/blog/languages.mjs`, the page's own words in
  `src/blog/words.ts`.
- **Links**: a post links its own language's posts (`/en/blog/<slug>/`,
  `/ar/blog/<slug>/`, with the slash), the showcase in its language (`/en/sites`,
  `/ar/sites`) and its own pricing page (`/en/pricing/`, `/ar/pricing/`).
- **Search engines**: every page is in the sitemap and sent to IndexNow on its
  date, like the Hebrew ones. Only the three blog index pages name each other
  with `hreflang`: a post has no twin in another language.
- **The navbar and the footer** of a language link its blog once it has at
  least three published posts (`linkedBlogLanguages` in
  `scripts/blog/languages.mjs`, read by `vite.config.ts`); until then French
  and Spanish keep "Blog (Hebrew)" in the footer, and Russian (LT-793, no
  Russian blog) links the English blog there, marked as English.
- **Facts**: `blog/FACTS.md` as for Hebrew. English articles use its section
  "The United States" and dollar prices; Arabic ones shekels and Israeli
  towns, and the dashboard's own Arabic words (lightor-dashboard
  `src/i18n/locales/ar.json`). **Customer texts exist in Hebrew, English and
  Arabic** (LT-719): an Arabic article may say an owner who uses Lightor in
  Arabic has customers who get the confirmation and reminders in Arabic, never
  that they come on WhatsApp in Arabic until FACTS says Meta approved those
  templates; French and Spanish owners' customers still get English. An
  English article never promises a US customer text-message reminders while
  FACTS says they go on WhatsApp only.
- **Autocomplete** for the questions: `hl=en&gl=us` for English,
  `hl=ar&gl=il` for Arabic (the Arabic results mix in Egypt, Jordan and Syria:
  keep the questions a business in Israel would ask).
- **Style**: English in plain American English, second person; Arabic in
  فصحى مبسطة, plural address (أنتم). Plain "-" in every language.

## Writing rules

- **Answer one real search.** Use the phrasing people type (Google
  autocomplete, Bing's related searches). One article per question; no two
  articles chasing the same phrase.
- **Be useful first.** Concrete steps, checklists, examples, ready-to-copy
  texts. A reader who never signs up should still leave with something.
  No filler, no generic intros ("in today's digital world").
- **The answer comes first** (LT-619). The opening paragraph, before any
  heading, answers the title's question or says what its subject is, directly,
  in two or three short sentences, with the search phrase (`keyword`) in it
  where it reads naturally. A story, a scene or "in this guide we will..."
  comes after it, never before. AI answer engines (Google's AI Overviews,
  ChatGPT search, Perplexity, Copilot) lift one paragraph; make it this one.
- **Headings people would ask.** Phrase a `##` heading as the question people
  search wherever that reads naturally ("מה זה דף נחיתה?", "כמה זמן לפני
  התור לשלוח תזכורת?"); a step, a list of templates or "לסיכום" stays as it
  is, do not force it. The first sentence under every heading answers it on
  its own: a reader who sees only that sentence has the answer. The details,
  lists and examples follow.
- **End with `## שאלות נפוצות`**, after the last content section (the
  `[[cta]]` may come just before it or after it, whichever reads better; the
  closing box is added by the page). 3-5 questions, each `### question?`
  followed by one short answer paragraph (1-3 sentences) that makes sense on
  its own. The questions are what people really search: Google autocomplete,
  `curl -s "https://suggestqueries.google.com/complete/search?client=firefox&hl=iw&gl=il&q=<url-encoded>"`
  (try the keyword, the keyword with a space, and "מה", "איך", "כמה", "האם",
  "מתי" in front of the subject). No invented filler, no question that only
  repeats a section heading. A question about prices outside Lightor is
  answered with what the price depends on, never with a number nobody
  published.
- **Source outside facts.** When a post states a fact from outside Lightor
  (a platform's rule or behaviour, a law, a price, a statistic), link the
  primary source: Google's own help pages, gov.il, the platform's own
  documentation. Link only a page you fetched and read, and that says what
  you claim; if no such page can be read, write the claim more carefully or
  leave it out. Never invent statistics, quotes or sources. Lightor's own
  facts come from `blog/FACTS.md` only, and need no link.
- **`updated:` means a real revision**: a fact, a section or the questions
  changed, never a comma or a new photo, and never to look fresh. The page
  then shows "עודכן ב-<date>" beside the publish date, and the structured data
  and the sitemap carry the same date.
- **Lightor appears naturally**, usually in one section near the end ("how it
  works in Lightor") plus the `[[cta]]` and the closing box. Never claim a
  feature that is not in `blog/FACTS.md`; when in doubt, check the code and
  update FACTS.md, or leave it out. Say plainly what Lightor does not do when
  the reader would otherwise assume it does (a domain on the free plan, a
  waitlist). Never say there is no cart, orders or online payment (deposits
  included) (LT-766). A post may say that Lightor sites take payments on the
  site: deposits, booking payments and product payments (LT-789; FACTS.md,
  "Payments on business sites").
- **Never promise results**: no "first page on Google", no "zero
  cancellations". No invented statistics or quotes. No medical claims.
  Promise nothing, and never write a sentence saying that no one (or
  Lightor) can promise a ranking or first place on Google (Erel had such
  lines removed, LT-682).
- **Hebrew, plural address** ("אתם", "לכם"), short sentences, plain words.
  Product names stay as written: Lighty, Lightor+, SMS.
- **Plain "-" only, never an em-dash** (LT-350). The build rejects one.
- **800-1,300 words** is the target (Hebrew is compact; the build allows up to
  1,600).
- **Link**: 1-3 related articles, `/sites`, and `/pricing.html` when plans are
  mentioned.
- Do not name or criticise competitors.
