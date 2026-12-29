import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { LIVE_SITES } from '../src/components/liveSites.ts';
import { LANGS, pathFor } from '../src/i18n/languages.ts';
import { registerUrl } from '../src/lib/crossLinks.ts';
import { sitesUrl } from '../src/lib/siteLinks.ts';
import { DRAWN_IN, PRICES, cardPrice, plain } from '../src/pricing/prices.ts';
import { FRAMES } from '../src/products/frames.ts';
import { productPage } from '../src/products/render.tsx';
import { SCREENS } from '../src/products/shots.ts';
import { PRODUCTS, questionsOf } from '../src/products/words.ts';

/**
 * LT-1022: the product pages: one for each thing Lightor does, told with the
 * system's own screens (src/products, blog/README.md "Product pages"). Their
 * title, description and search phrase are in blog/<lang>/pages/<slug>.md, and
 * scripts/blog/build.mjs has its own gates for them (the direct answer under
 * the headline, the questions, the links, the length). The dist/ checks run
 * after `npm run build`.
 */
const PAGES = Object.entries(PRODUCTS).flatMap(([lang, pages]) =>
  Object.keys(pages).map((slug) => {
    const root = lang === 'he' ? '' : `${lang}/`;
    const source = readFileSync(`blog/${root}pages/${slug}.md`, 'utf8');
    const entry = source.match(/^for:\s*(\w+)\s*$/m)?.[1];
    return { lang, slug, path: `/${root}${slug}/`, source, entry, html: productPage(lang, slug, entry).html };
  }),
);

const unescape = (text) => text.replace(/&(amp|lt|gt|quot|#x27);/g, (_, name) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'" })[name]);
/** What is read on a page, its blocks apart. */
const textOf = (html) => plain(unescape(html.replace(/<\/(?:p|li|h1|h2|h3|td|th|small|summary|a|b)>|<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ')).trim();
const count = (text, part) => text.split(part).length - 1;

/* ---------- what each page has ---------- */

test('there are six in Hebrew and four in English, each with a file of its own in blog/ that holds only what a search engine is told', () => {
  assert.deepEqual(
    PAGES.map(({ path }) => path).sort(),
    [
      '/booking-system/',
      '/en/ai-website-builder/',
      '/en/booking-system/',
      '/en/free-online-store/',
      '/en/landing-page-builder/',
      '/free-website-builder/',
      '/landing-page/',
      '/leads-system/',
      '/online-store/',
      '/website-with-payments/',
    ],
  );
  for (const { path, source, lang, slug } of PAGES) {
    const [, front, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    for (const key of ['title', 'description', 'keyword', 'date']) assert.match(front, new RegExp(`^${key}: \\S`, 'm'), `${path}: ${key}`);
    assert.doesNotMatch(front, /^(?:eyebrow|shots|related|cta_title|cta_text):/m, path);
    assert.equal(body.replace(/<!--[\s\S]*?-->/g, '').trim(), '', `${path}: its words are in src/products/${lang}/${slug}.ts`);
  }
});

test('the headings: one h1, a named h2 for every part, h3 inside a part only, and every id once', () => {
  for (const { path, html } of PAGES) {
    const levels = [...html.matchAll(/<h([1-6])\b/g)].map(([, level]) => Number(level));
    assert.equal(levels.filter((level) => level === 1).length, 1, path);
    assert.equal(levels[0], 1, path);
    levels.reduce((before, level) => {
      assert.ok(level <= before + 1 && level <= 3, `${path}: h${level} after h${before}`);
      return level;
    });
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id);
    assert.deepEqual(ids, [...new Set(ids)], path);
    for (const [, id] of html.matchAll(/ aria-labelledby="([^"]+)"/g)) assert.ok(ids.includes(id), `${path}: nothing is called ${id}`);
  }
});

test('both start buttons open the wizard in the page`s language, on the page`s entry', () => {
  for (const { path, lang, entry, html } of PAGES) {
    const wizard = `${registerUrl(lang)}${entry ? `&for=${entry}` : ''}`;
    const starts = [...html.matchAll(/<a\b[^>]*class="pd-go"[^>]*>/g)].map(([tag]) => unescape(tag.match(/ href="([^"]+)"/)[1]));
    assert.deepEqual(starts, [wizard, wizard], path);
    assert.equal(count(html, ' id="opening-start"'), 1, path);
  }
});

test('a strip has a dot for every card, for the eye alone, and the first one is lit', () => {
  for (const { path, html } of PAGES) {
    const strips = [...html.matchAll(/<(ol|div)\b[^>]* data-strip=""[^>]*>/g)];
    const dots = [...html.matchAll(/<p class="pd-dots" aria-hidden="true">(.*?)<\/p>/g)].map(([, inside]) => inside);
    assert.ok(strips.length >= 1 && strips.length === dots.length, `${path}: ${strips.length} strips, ${dots.length} rows of dots`);
    for (const row of dots) assert.match(row, /^<i class="is-here"><\/i>(?:<i><\/i>)+$/, path);
    const steps = PRODUCTS[path.startsWith('/en/') ? 'en' : 'he'][path.split('/').at(-2)].parts.find(({ kind }) => kind === 'steps').steps;
    assert.equal(count(dots[0], '<i'), steps.length, path);
  }
});

test('in the tables a value says which column it is in, and ✓ and - are words to a screen reader', () => {
  for (const { path, lang, html } of PAGES) {
    const plans = [FRAMES[lang].freePlan, 'Lightor+', 'Pro', 'Max'];
    for (const [table] of html.matchAll(/<table\b[\s\S]*?<\/table>/g)) {
      const columns = [...table.match(/<thead[\s\S]*?<\/thead>/)[0].matchAll(/<th\b/g)].length - 1;
      for (const [row] of table.match(/<tbody[\s\S]*<\/tbody>/)[0].matchAll(/<tr\b[\s\S]*?<\/tr>/g)) {
        const names = [...row.matchAll(/<td role="cell" data-of="([^"]+)"/g)].map(([, name]) => plain(unescape(name)));
        assert.equal(names.length, columns, `${path}: ${textOf(row)}`);
        if (columns === 4) assert.deepEqual(names, plans, path);
      }
      for (const [, has] of table.matchAll(/<i class="is-(yes|no)" aria-hidden="true">.*?<\/i>(?!<span class="sr-only">(?:כלול|לא כלול|Included|Not included)<\/span>)/g)) assert.fail(`${path}: a ${has} without its word`);
    }
  }
});

/* ---------- the screens ---------- */

test('every screen is there at the size its list gives, light enough for a phone, and stands on a page of its language', async () => {
  for (const [lang, screens] of Object.entries(SCREENS)) {
    const folder = `public/products/${lang}`;
    assert.deepEqual(readdirSync(folder).sort(), Object.keys(screens).map((name) => `${name}.webp`).sort(), folder);
    const shown = new Set(PAGES.filter((page) => page.lang === lang).flatMap(({ html }) => [...html.matchAll(/ src="\/products\/([a-z]+)\/([a-z0-9-]+)\.webp"/g)].map(([, from, name]) => (from === lang ? name : `${from}/${name}`))));
    assert.deepEqual([...shown].sort(), Object.keys(screens).sort(), `${lang}: a screen that no page shows, or one of another language`);
    await Promise.all(
      Object.entries(screens).map(async ([name, [width, height, ground]]) => {
        const file = join(folder, `${name}.webp`);
        const picture = await sharp(file).metadata();
        assert.deepEqual([picture.format, picture.width, picture.height], ['webp', width, height], file);
        assert.ok(statSync(file).size <= 100_000, `${file}: ${statSync(file).size} bytes`);
        if (ground) assert.match(ground, /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/, file);
      }),
    );
  }
});

test('a site on a page is one of ours: a customer`s only while the home page has it too', () => {
  const onHome = new Set(Object.values(LIVE_SITES).flat().map(({ sub }) => sub));
  for (const { path, html } of PAGES) {
    for (const [, live, sub] of html.matchAll(/ src="\/showcase\/(live\/)?([a-z0-9-]+)\.webp\?/g)) {
      assert.ok(existsSync(`public/showcase/${live ?? ''}${sub}.webp`), `${path}: ${sub}`);
      if (live) assert.ok(onHome.has(sub), `${path}: ${sub} is not on the home page any more (src/components/liveSites.ts)`);
    }
    // Beside "whom it is for" a picture opens its site, and says whose it is.
    const [, list] = html.match(/<ul class="pd-who-sites" aria-label="[^"]+">([\s\S]*?)<\/ul>/) ?? [];
    if (!list) continue;
    const links = [...list.matchAll(/<a href="https:\/\/([a-z0-9-]+)\.lightor\.app" aria-label="([^"]+)"><img src="\/showcase\/(?:live\/)?([a-z0-9-]+)\.webp\?/g)];
    assert.equal(links.length, 3, `${path}: three sites`);
    for (const [, sub, name, picture] of links) assert.ok(sub === picture && name.length > 5, `${path}: ${sub} opens under the picture of ${picture}`);
  }
});

test('on a tablet, two cards in a row, no card is left beside an empty half', () => {
  for (const { path, html } of PAGES) {
    // The cards that take half a row there, between those that take a whole one.
    const looks = [...html.matchAll(/<section class="pd-card ([^"]+)"/g)].map(([, look]) => (/is-(?:band|wide|alone)/.test(look) ? '|' : 'x')).join('');
    for (const run of looks.split('|')) assert.equal(run.length % 2, 0, `${path}: ${looks}`);
  }
});

test('the pictures repeat what is written beside them, so a screen reader passes over them; the one in the opening does not wait', () => {
  for (const { path, lang, slug, html } of PAGES) {
    const pictures = [...html.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag);
    for (const tag of pictures) {
      assert.match(tag, / alt=""/, path);
      assert.match(tag, / width="\d+" height="\d+"/, `${path}: ${tag}`);
    }
    // The opening's first phone may hold two (a site's bar, and what is under it).
    const opening = [PRODUCTS[lang][slug].top.first].flat().length;
    const shown = pictures.filter((tag) => !tag.includes('/lightor192.png'));
    assert.ok(shown.slice(0, opening).every((tag) => !tag.includes(' loading=')), path);
    // What a phone does not show at once: the second phone, and all that is under the opening.
    assert.ok(shown.slice(opening).every((tag) => tag.includes(' loading="lazy"')), path);
    assert.match(html, /<div class="pd-stage" aria-hidden="true">/, path);
  }
});

/* ---------- the words ---------- */

test('the words: a plain "-" and no "…", nobody else`s names on a payment, no AI`s name, and nothing of ours that is not told', () => {
  for (const { path, html } of PAGES) {
    const text = textOf(html);
    assert.doesNotMatch(text, /[—–…]/, path);
    assert.doesNotMatch(text, /paddle|takbull|תקבול|paypal|פייפאל|stripe|apple pay|google pay|\bvisa\b|ויזה|mastercard|מאסטרקארד|(?<![א-ת])ביט(?![א-ת])/i, path);
    assert.doesNotMatch(text, /\b(?:gemini|claude|chatgpt|gpt|openai|nemotron|llama)\b/i, path);
    assert.doesNotMatch(text, /EZ\s*Webs|איזי\s*וובס/i, path);
    // Lightor is for anyone who needs a website.
    assert.doesNotMatch(text, /לעסקים קטנים|for small business/i, path);
    // No mark of how a text is written is left on the page (rich.tsx, prices.ts).
    assert.doesNotMatch(text, /\*\*|[‹›{}]|\]\(/, path);
  }
});

test('the prices are the pricing page`s, and on the page about payments the sum of both', () => {
  for (const { path, lang, html } of PAGES) {
    const { plans } = PRICES[DRAWN_IN[lang]];
    const heads = [...html.matchAll(/<th role="columnheader" scope="col"><bdi>[^<]+<\/bdi> <b>([^<]+)<\/b>/g)].map(([, price]) => plain(price));
    assert.deepEqual(heads, ['free', 'plus', 'pro', 'max'].map((id) => plain(cardPrice(id, plans, lang).month)), path);
  }
  const text = textOf(PAGES.find(({ slug }) => slug === 'website-with-payments').html);
  assert.match(text, /₪0 Lightor\+ ₪89 Pro ₪119 Max ₪209 /);
  assert.match(text, /₪39 ₪128 ₪158 ₪248 /);
});

test('what an English reader is told: messages as they reach a phone in the US and Canada, and a store as the demand test has it (blog/FACTS.md)', () => {
  const [booking, store] = ['booking-system', 'free-online-store'].map((slug) => textOf(PAGES.find((page) => page.lang === 'en' && page.slug === slug).html));
  assert.match(booking, /WhatsApp/);
  // The code comes by text; a confirmation, a reminder or a change does not, until Lightor's sender there is live.
  assert.doesNotMatch(booking, /(?:confirmations?|reminders?|updates?|changes?)[^.?!]{0,40}(?<!not) by (?:text|SMS)|(?:text|SMS) (?:confirmations?|reminders?)/i);
  assert.doesNotMatch(store, /israel|coming soon|no orders|only on whatsapp|add-on|shipping|tax\b|commission/i);
  for (const page of PAGES.filter(({ lang }) => lang === 'en')) assert.doesNotMatch(textOf(page.html), /[₪\u0590-\u05ff]/, page.path);
});

/* ---------- the style ---------- */

test('no size on the pages is in px, and nothing moves but the lit dot', () => {
  const css = readFileSync('src/products/product.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.doesNotMatch(css, /\d\s*px\b/);
  assert.doesNotMatch(css, /animation|@keyframes/);
  assert.deepEqual(css.match(/^.*transition.*$/gm).map((line) => line.slice(0, line.indexOf(' {'))), ['.pd-dots i']);
});

/* ---------- the built site ---------- */

const fileOf = (path) => join('dist', path.endsWith('/') ? `${path}index.html` : path);
const skip = !PAGES.every(({ path }) => existsSync(fileOf(path))) && 'no dist/: run `npm run build` first';

test('the built pages: the words once, in the page and not in a script, with their own style', { skip }, () => {
  for (const { path, lang, html, entry, source } of PAGES) {
    const built = readFileSync(fileOf(path), 'utf8');
    assert.match(built, new RegExp(`<html lang="${lang}" dir="${lang === 'he' ? 'rtl' : 'ltr'}">`), path);
    assert.equal(count(built, '<div class="pg pd"'), 1, path);
    const title = html.match(/<h2 id="pd-faq"[^>]*>[^<]+<\/h2>/)[0];
    assert.equal(count(built, title), 1, `${path}: ${title}`);
    const data = JSON.parse(built.match(/<script type="application\/json" id="lt-blog-data">([\s\S]*?)<\/script>/)[1]);
    const twin = PAGES.find((page) => page.path === source.match(/^twin:\s*(\S+)\s*$/m)?.[1]);
    const pages = twin && { [lang]: path, [twin.lang]: twin.path };
    assert.deepEqual(data, { kind: 'product', ...(lang === 'he' ? {} : { lang }), ...(entry ? { entry } : {}), ...(pages ? { pages } : {}) }, path);
    // The language switch opens the same page in the languages that have it, a home in the others (the wide bar's menu and the phone's).
    const switchTo = [...built.matchAll(/<a href="([^"]+)" hrefLang="([a-z]{2})"/g)].map(([, href, to]) => [to, href]);
    assert.equal(switchTo.length, 2 * LANGS.length, path);
    for (const [to, href] of switchTo) assert.equal(href, pages?.[to] ?? pathFor(to), `${path}: ${to}`);
    const styles = [...built.matchAll(/href="(\/assets\/[^"]+\.css)"/g)].map(([, href]) => readFileSync(`dist${href}`, 'utf8')).join('');
    for (const rule of ['.pd-stage', '.lt-how', '.pg-top', '.lt-lines']) assert.ok(styles.includes(rule), `${path}: ${rule}`);
  }
  // A page's words are in its HTML: a script that holds them would send them twice.
  const scripts = readdirSync('dist/assets').filter((name) => name.endsWith('.js')).map((name) => readFileSync(`dist/assets/${name}`, 'utf8')).join('\n');
  for (const { lang, slug } of PAGES) assert.ok(!scripts.includes(PRODUCTS[lang][slug].top.lead.slice(0, 40)), `${lang}/${slug}`);
});

test('a search engine reads the questions as they stand on the page', { skip }, () => {
  for (const { path, lang, slug, html } of PAGES) {
    const asked = [...html.matchAll(/<h3[^>]*>((?:(?!<\/h3>)[\s\S])*)<\/h3>/g)].map(([, inside]) => textOf(inside));
    const data = [...readFileSync(fileOf(path), 'utf8').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
    const faq = data.flatMap((one) => one['@graph'] ?? [one]).find((one) => one['@type'] === 'FAQPage').mainEntity;
    assert.deepEqual(faq.map(({ name, acceptedAnswer }) => ({ question: name, answer: acceptedAnswer.text })), questionsOf(lang, slug), path);
    for (const { name } of faq) assert.ok(asked.includes(textOf(name)), `${path}: "${name}" is not on the page`);
  }
});

test('every link on the pages leads to a page that is there', { skip }, () => {
  for (const { path, html } of PAGES) {
    for (const [, link] of html.matchAll(/<a\b[^>]* href="([^"]+)"/g)) {
      const to = unescape(link).replace(/^https:\/\/lightor\.app(?=\/)/, '');
      // The sites built with Lightor are answered by lightor-edge.
      if (!to.startsWith('/') || Object.keys(PRODUCTS).some((lang) => sitesUrl(lang).endsWith(to))) continue;
      assert.ok(existsSync(fileOf(to)), `${path} links to ${to}`);
    }
  }
});
