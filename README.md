# lightor-site

The public marketing site of **Lightor**, an AI website builder: you describe a business, an event or an idea to Lighty, and the site is built in about a minute. Sites take bookings and inquiries and show products. Served at `lightor.app`.

It is deliberately separate from the three product apps:

| App | Address | What it is |
|---|---|---|
| **this repo** | `lightor.app` | public marketing page, no login |
| `lightor-register` | `register.lightor.app` | AI onboarding wizard and signup |
| `lightor-front` | `<business>.lightor.app` | the generated sites |
| `lightor-dashboard` | `dashboard.lightor.app` | the owner portal |

## Why it exists

Beyond marketing, two external reviews require a public page that explains the
product without a login:

- **Google's OAuth branding verification**, which gates Google sign-in for the
  mobile app. It rejected `dashboard.lightor.app` for being behind a login and
  for not explaining the app's purpose.
- **Apple's App Store submission**, which requires a marketing URL.

Both are automated checks that may not run JavaScript, so `index.html` carries a
real `<noscript>` summary of the product. **Keep it in step with the hero and
feature copy** — it is what those reviewers actually read.

## Stack

React 18 + Vite + TypeScript + Tailwind, `react-i18next` (Hebrew and English,
right-to-left included), framer-motion, and a Vanta/three.js hero background.

```bash
npm install
npm run dev      # http://localhost:5177
npm run build    # -> dist/
```

All page copy lives in `src/i18n/locales/{en,he}.ts`. The three getting-started
steps carry their own images and live in `src/components/Projects.tsx`.

The pricing page (`/pricing.html`, `/en/pricing/` and one per language) is in
`src/pricing/`: its words in `text/<lang>.ts`, every amount in `prices.ts`,
drawn into HTML by `scripts/prerender-pricing.mjs`.

The other pages inside the site's frame share one shell (`page.html`) and one
folder, `src/pages/`, and are drawn by `scripts/prerender-pages.mjs`:

- "Help and contact" (`/support.html`, `/en/support/`) and "About us"
  (`/about/`, `/en/about/`), each in every language, with their words in
  `text/<lang>.ts`. What a new kind of page needs is listed at the top of
  `page.ts`.
- The WhatsApp agent (`/whatsapp-agent/`, `/en/whatsapp-agent/`), in every
  language as well, with a style sheet of its own (`agent.css`). Its price is
  the visitor's country's, from `src/pricing/prices.ts`.
- The documents: terms, privacy, refund, data deletion and accessibility. Their
  words are in `public/<name>.html` alone, in Hebrew and in English: change
  them there, both languages and the date. The build puts them into the frame
  (`documents.ts`): `/<name>.html`, the address the stores, Google, Meta and
  AWS have, shows both texts, and `/<lang>/<name>/` the English one. The phone
  apps open these pages from their buying screen, so their bar and footer lead
  to no price, signup, dashboard or store (`quiet` in
  `src/components/SiteShell.tsx`).
- The page for an address we do not have (`missing.ts`): `dist/404.html`, one
  file with all the languages in it, opens in the visitor's own.

An email address stands in a page only through `src/components/MailLink.tsx`:
the build marks those links (`scripts/keep-mail.mjs`), so that Cloudflare does
not rewrite them.

## History

Adapted from an unused commercial agency site. Two things were removed rather
than rebranded: a contact form that called the Meta Graph API directly from the
browser using a WhatsApp token read from `import.meta.env` — which shipped that
token inside the public bundle — and the tracked `.env` that held it. This repo
starts from a fresh history so neither is carried over.
