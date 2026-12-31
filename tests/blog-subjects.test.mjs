import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { BLOG_LANGS, postsDir } from '../scripts/blog/languages.mjs';
import { blogIndex } from '../src/blog/render.tsx';
import { GUIDES_SUBJECT, SUBJECTS, arrange, inOrder, newestOf, shapesOf, splitRows, titleLines } from '../src/blog/subjects.mjs';
import { WORDS } from '../src/blog/words.ts';

/**
 * LT-1027: the blog by subjects (src/blog/subjects.mjs, blog/README.md
 * "Subjects"): the one subject of every post, how the blog's page is arranged
 * by them, and what an article shows of its own. scripts/blog/build.mjs has
 * its own gates: a post without a subject, and a post that is not on the page.
 * The dist/ checks run after `npm run build`.
 */
const LANGS = BLOG_LANGS.map(({ code, base, postsRel, ...L }) => {
  const posts = readdirSync(postsDir('.', { postsRel, ...L }))
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const front = readFileSync(join(postsRel, name), 'utf8').match(/^---\n([\s\S]*?)\n---\n/)[1];
      const { title, date, kind = 'article', subject, place, featured, draft } = Object.fromEntries([...front.matchAll(/^(\w+): *(["']?)(.*)\2$/gm)].map(([, key, , value]) => [key, value]));
      const slug = name.replace(/\.md$/, '');
      return { file: `${postsRel}/${name}`, slug, path: `${base}${slug}/`, title, date, kind, subject, ...(place ? { place: Number(place) } : {}), featured, draft };
    });
  return { code, base, posts, live: posts.filter(({ draft }) => draft !== 'true') };
});

const unescape = (text) => text.replace(/&(amp|lt|gt|quot|#x27);/g, (_, name) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'" })[name]);
const textOf = (html) => unescape(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const count = (text, part) => text.split(part).length - 1;
/** The posts that some of a page links, in their order. */
const linked = (html, base) => [...html.matchAll(new RegExp(` href="(${base}[a-z0-9-]+/)"`, 'g'))].map(([, path]) => path);
/** The blog's page in its parts: the tiles, and each subject's card (the guides' too). */
const partsOf = (html) => ({
  tiles: [...html.matchAll(/<a href="#([a-z]+)" class="bl-tile[^"]*">([\s\S]*?)<\/a>/g)].map(([, key, inside]) => ({ key, name: textOf(inside.match(/<b>(.*?)<\/b>/)[1]), says: textOf(inside.match(/<small>(.*?)<\/small>/)[1]) })),
  cards: [...html.matchAll(/<section id="([a-z]+)" class="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)].map(([, key, look, inside]) => ({ key, look, html: inside })),
});
/** A list in a card, the first or the one a drawer keeps, and the line of a drawer. */
const rowsIn = (card, kept = '') => card.html.match(new RegExp(`${kept && `<div class="lt-folded ${kept}">`}<ul class="bl-rows">[\\s\\S]*?</ul>`))?.[0] ?? '';
const drawerIn = (card, name) => textOf(card.html.match(new RegExp(`<details class="${name}"><summary>(.*?)</summary></details>`))?.[1] ?? '');

/* ---------- the posts ---------- */

test('every post is in a subject of its language, the guides alone in theirs, and one post leads each', () => {
  for (const { code, posts } of LANGS) {
    const keys = SUBJECTS[code].map(({ key }) => key);
    assert.ok(posts.length > 0, code);
    for (const { file, subject, kind, featured } of posts) {
      assert.ok(keys.includes(subject), `${file}: "${subject}" is not a subject (${keys.join(', ')})`);
      assert.equal(subject === GUIDES_SUBJECT, kind === 'guide', `${file}: a ${kind} in "${subject}"`);
      assert.equal(featured, undefined, `${file}: "featured" is gone; what leads a subject has "place: 1"`);
    }
    for (const subject of keys) {
      const placed = posts.filter((post) => post.subject === subject && post.place);
      const places = placed.map(({ place }) => place);
      assert.equal(new Set(places).size, places.length, `${code} ${subject}: two posts in one place`);
      if (subject !== GUIDES_SUBJECT && posts.some((post) => post.subject === subject)) assert.ok(places.includes(1), `${code} ${subject}: no post leads it ("place: 1")`);
    }
  }
});

test('a subject is told apart: its key, name, sign and colour are its own, and the guides alone have no colour', () => {
  for (const [lang, subjects] of Object.entries(SUBJECTS)) {
    for (const field of ['key', 'name', 'all', 'icon', 'tint']) assert.equal(new Set(subjects.map((subject) => subject[field])).size, subjects.length, `${lang}: ${field}`);
    assert.deepEqual(subjects.filter(({ tint }) => !tint).map(({ key }) => key), [GUIDES_SUBJECT], lang);
    assert.equal(subjects.at(-1).key, GUIDES_SUBJECT, `${lang}: the guides are last`);
    for (const { key } of subjects) assert.match(key, /^[a-z]+$/, lang);
  }
});

/* ---------- the arranging ---------- */

const TODAY = '2026-12-30';
const post = (slug, date, more = {}) => ({ slug, path: `/blog/${slug}/`, title: `${slug}: more of it`, date, kind: 'article', subject: 'site', image: { src640: '', src1200: '', width: 1200, height: 675, alt: '', thumb: `/blog/img/${slug}-thumb.webp` }, ...more });

test('a post that comes out without a place stands right after the one that leads its subject, for a month', () => {
  const placed = [post('third', '2026-05-01', { place: 3 }), post('lead', '2026-04-01', { place: 1 }), post('second', '2026-11-01', { place: 2 })];
  const order = (today) => inOrder([post('old', '2026-06-01'), ...placed, post('newer', '2026-12-28'), post('new', '2026-12-01')], today).map(({ slug }) => slug);
  assert.deepEqual(order(TODAY), ['lead', 'newer', 'new', 'second', 'third', 'old']);
  assert.deepEqual(order('2027-01-01'), ['lead', 'newer', 'second', 'third', 'new', 'old']);
  assert.deepEqual(order('2027-03-01'), ['lead', 'second', 'third', 'newer', 'new', 'old']);
});

test('the two newest articles of the last month are new; a guide never is', () => {
  const posts = [post('a', '2026-12-05'), post('b', '2026-12-20'), post('c', '2026-12-28'), post('guide', '2026-12-29', { kind: 'guide', subject: GUIDES_SUBJECT })];
  assert.deepEqual(newestOf(posts, TODAY), ['c', 'b']);
  assert.deepEqual(newestOf(posts, '2027-01-25'), ['c']);
  assert.deepEqual(newestOf(posts, '2027-03-01'), []);
});

test('on a computer the cards of any number of subjects leave no hole: every line of twelve columns is full', () => {
  const css = readFileSync('src/blog/subjects.css', 'utf8');
  const spans = Object.fromEntries(['big', 'small', 'half'].map((shape) => [shape, Number(css.match(new RegExp(`\\.is-${shape} \\{ grid-column: span (\\d+); \\}`))[1])]));
  assert.match(css, /\.is-wide \{ grid-column: 1 \/ -1; /);
  for (let subjects = 1; subjects <= 9; subjects++) {
    for (const rows of [Array(subjects).fill(2), Array(subjects).fill(6), Array.from({ length: subjects }, (_, i) => (i * 5) % 9), Array.from({ length: subjects }, (_, i) => 9 - i)]) {
      const shapes = shapesOf(rows);
      assert.equal(shapes.length, subjects, `${rows}`);
      let line = 0;
      for (const shape of shapes) {
        line += spans[shape] ?? 12;
        assert.ok(line <= 12, `${rows}: ${shapes}`);
        line %= 12;
      }
      assert.equal(line, 0, `${rows}: ${shapes}`);
    }
  }
});

test('the rows of a card: none is lost, and a drawer keeps more than one or is not there', () => {
  for (const [shape, shown] of Object.entries({ wide: 6, turned: 6, big: 6, small: 4, half: 4 })) {
    for (let n = 0; n <= 9; n++) {
      const rows = Array.from({ length: n }, (_, i) => i);
      const { first, more, rest, drawer } = splitRows(rows, shape);
      assert.deepEqual([...first, ...more, ...rest], rows);
      assert.equal(first.length + more.length, Math.min(n, shown), `${shape}: ${n} rows on a computer`);
      assert.equal(drawer, n > 4 ? n - 3 : 0, `${shape}: ${n} rows on a phone`);
      if (drawer) assert.equal(drawer, more.length + rest.length);
    }
  }
});

test('a title in two lines: cut at the colon, and in Hebrew at the comma before "and"; one that says one thing stays whole', () => {
  assert.deepEqual(titleLines('How to make a website with AI: a step-by-step guide'), ['How to make a website with AI', 'A step-by-step guide']);
  assert.deepEqual(titleLines('מה זה דף נחיתה, ומתי עסק קטן צריך אחד'), ['מה זה דף נחיתה', 'ומתי עסק קטן צריך אחד']);
  assert.deepEqual(titleLines('כמה עולה דף נחיתה'), ['כמה עולה דף נחיתה', '']);
  for (const { posts } of LANGS) {
    for (const { file, title } of posts) {
      const [about, inside] = titleLines(title);
      assert.ok(about, file);
      assert.equal(`${about}${inside}`.replace(/[\s:,]/g, '').toLowerCase(), title.replace(/[\s:,]/g, '').toLowerCase(), file);
    }
  }
});

test('the counts are said as each language says them', () => {
  const { he, en, ar } = Object.fromEntries(Object.entries(WORDS).map(([lang, { index }]) => [lang, index]));
  assert.deepEqual([he.articles(1), he.articles(7), he.more(1), he.more(4), he.guides(11), he.moreGuides(7)], ['כתבה אחת', '7 כתבות', 'עוד כתבה אחת', 'עוד 4 כתבות', '11 מדריכים', 'עוד 7 מדריכים']);
  assert.deepEqual([en.articles(1), en.articles(3), en.more(1), en.more(2), en.guides(1)], ['1 article', '3 articles', '1 more article', '2 more articles', '1 guide']);
  assert.deepEqual([1, 2, 3, 10, 11, 100, 103].map(ar.articles), ['مقال واحد', 'مقالان', '3 مقالات', '10 مقالات', '11 مقالًا', '100 مقالًا', '103 مقالات']);
  assert.deepEqual([1, 2, 3, 11].map(ar.more), ['مقال آخر', 'مقالان آخران', '3 مقالات أخرى', '11 مقالًا آخر']);
  assert.deepEqual([1, 2, 3, 11].map(ar.guides), ['دليل واحد', 'دليلان', '3 أدلة', '11 دليلًا']);
});

/* ---------- the page ---------- */

/** What holds for a blog's page, whatever is on it. */
const checkPage = (html, posts, { code, base }, today) => {
  const { tiles, cards } = partsOf(html);
  const parts = arrange(posts, code, today);
  const w = WORDS[code].index;
  assert.deepEqual(cards.map(({ key }) => key), parts.map(({ key }) => key), `${base}: its cards`);
  assert.deepEqual(tiles, parts.map(({ key, name, posts: { length } }) => ({ key, name, says: key === GUIDES_SUBJECT ? w.guides(length) : w.articles(length) })), `${base}: its tiles`);
  assert.deepEqual(linked(html, base).sort(), posts.map(({ path }) => path).sort(), `${base}: every post once`);
  const fresh = newestOf(posts, today);
  assert.equal(count(html, '<em>'), fresh.length, `${base}: "new" is on the newest alone`);
  parts.forEach(({ key, posts: own }, at) => {
    const card = cards[at];
    const where = `${base}#${key}`;
    if (key === GUIDES_SUBJECT) {
      assert.deepEqual(linked(card.html, base).sort(), own.map(({ path }) => path).sort(), where);
      return;
    }
    assert.deepEqual(linked(card.html, base), own.map(({ path }) => path), `${where}: its posts, in their order`);
    assert.equal(count(card.html, '<h2'), 1, where);
    assert.match(card.html, new RegExp(`<h2 id="${key}-title"`), where);
    // What each drawer says is what it keeps: a phone's all but the first three rows, a computer's the rows it has no room for.
    const [more, rest] = ['is-more', 'is-rest'].map((name) => linked(rowsIn(card, name), base).length);
    const drawer = drawerIn(card, 'bl-more');
    assert.equal(linked(rowsIn(card), base).length, Math.min(3, own.length - 1), where);
    assert.equal(drawer, own.length > 5 ? w.more(more + rest) : '', `${where}: the phone's drawer`);
    assert.equal(drawerIn(card, 'bl-more is-wide'), rest ? w.more(rest) : '', `${where}: the computer's drawer`);
    if (!drawer) assert.equal(rest, 0, `${where}: rows that a phone could not open`);
    // The big picture is of the post that leads; the title under it is the link's words, so it has none of its own.
    const lead = card.html.match(/<a href="[^"]+" class="bl-lead">[\s\S]*?<\/a>/)[0];
    assert.match(lead, / alt=""/, where);
    assert.match(lead, at === 0 ? / loading="eager"/ : / loading="lazy"/, where);
    assert.equal(count(card.html, 'loading="eager"'), at === 0 ? 1 : 0, where);
    for (const [tag] of card.html.matchAll(/<img\b[^>]*-thumb\.webp"[^>]*>/g)) assert.match(tag, / width="264" height="198" alt="" loading="lazy"/, where);
    assert.equal(count(card.html, '-thumb.webp"'), own.length - 1, `${where}: a small picture for every row`);
    for (const { slug } of own.filter(({ slug }) => fresh.includes(slug))) assert.match(card.html, new RegExp(` href="${base}${slug}/"[^>]*>\\s*<span class="bl-pic">(?:(?!</a>)[\\s\\S])*?<em>${w.fresh}</em>`), `${where}: ${slug} is new`);
  });
};

test('the page of a blog that has grown: a drawer for a computer too, a lone post with no box, and a name kept with its letter', () => {
  const he = LANGS.find(({ code }) => code === 'he');
  const many = (subject, n) => Array.from({ length: n }, (_, i) => post(`${subject}-${'abcdefghijkl'[i]}`, `2026-0${(i % 8) + 1}-01`, { subject, place: i + 1 }));
  const posts = [...many('site', 12), ...many('landing', 9), ...many('bookings', 6), ...many('marketing', 5), ...many('beauty', 1), post('fresh', '2026-12-29', { subject: 'landing', title: 'מה חדש ב-Lightor: הכול' })];
  const html = blogIndex('he', posts, TODAY);
  checkPage(html, posts, he, TODAY);
  const cards = Object.fromEntries(partsOf(html).cards.map((card) => [card.key, card]));
  assert.equal(drawerIn(cards.site, 'bl-more is-wide'), 'עוד 5 כתבות');
  assert.equal(drawerIn(cards.site, 'bl-more'), 'עוד 8 כתבות');
  assert.equal(drawerIn(cards.marketing, 'bl-more'), '');
  assert.equal(count(cards.beauty.html, 'bl-box'), 0, 'no rows, no box');
  assert.ok(cards.landing.html.includes('מה חדש <span class="whitespace-nowrap">ב-Lightor</span>'), 'the name and its letter stay on one line');
  assert.ok(!html.includes('id="guides"') && !html.includes('href="#guides"'), 'no guides, no part for them');
});

test('guides that have no card on the help page are links in a line, and no drawer says it keeps them', () => {
  const en = LANGS.find(({ code }) => code === 'en');
  const posts = [post('one', '2026-05-01', { path: '/en/blog/one/', place: 1 }), ...['a', 'b'].map((name) => post(`guide-${name}`, '2026-06-01', { path: `/en/blog/guide-${name}/`, title: `Guide ${name}: all of it`, kind: 'guide', subject: GUIDES_SUBJECT }))];
  const html = blogIndex('en', posts, TODAY);
  checkPage(html, posts, en, TODAY);
  const guides = partsOf(html).cards.at(-1).html;
  assert.equal(count(guides, '<details') + count(guides, '<ul'), 0);
  assert.equal(textOf(guides.match(/<p class="pg-more">.*?<\/p>/)[0]), 'Guide a, Guide b');
});

/* ---------- the built pages ---------- */

const skip = !existsSync('dist/blog/index.html') && 'no dist/: run `npm run build` first';
const read = (path) => readFileSync(join('dist', path, 'index.html'), 'utf8');
const mainOf = (html) => html.match(/<main[\s\S]*<\/main>/)[0];
const dataOf = (html) => JSON.parse(html.match(/<script type="application\/json" id="lt-blog-data">([\s\S]*?)<\/script>/)[1]);

test('in the built site each blog`s page has every post once, in its subject`s card, and is sent once', { skip }, () => {
  // What is new, and so stands first, is by the day the site was built.
  const built = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(statSync('dist/blog/index.html').mtime);
  for (const lang of LANGS) {
    const html = read(lang.base);
    checkPage(mainOf(html), lang.live, lang, built);
    assert.deepEqual(Object.keys(dataOf(html)).filter((key) => key !== 'lang'), ['kind'], `${lang.base}: the posts are in its HTML, not again in its data`);
    assert.equal(count(html, '<h1'), 1, lang.base);
    // The first page with a violet top that has a link in the bar: there it is white, as the others are.
    assert.match(html, / aria-current="page" class="[^"]* text-white /, `${lang.base}: its link in the bar`);
  }
});

test('the photo guides on the Hebrew page: the help page`s cards, four of them before the phone`s drawer, and the rest in a line', { skip }, () => {
  const { base, live } = LANGS.find(({ code }) => code === 'he');
  const guides = partsOf(mainOf(read(base))).cards.at(-1);
  const all = live.filter(({ kind }) => kind === 'guide').length;
  assert.equal(count(guides.html.match(/<ul class="pg-guides">[\s\S]*?<\/ul>/)[0], '<li'), 4);
  assert.equal(drawerIn(guides, 'bl-more'), WORDS.he.index.moreGuides(all - 4));
  const card = (html) => [...html.matchAll(/<a [^>]*class="pg-guide [^>]*>[\s\S]*?<\/a>/g)].map(([tag]) => tag);
  assert.deepEqual(card(guides.html), card(readFileSync('dist/support.html', 'utf8')));
});

test('an article names its one subject over the headline and at its end, each a way to it on the blog`s page', { skip }, () => {
  for (const { code, base, live } of LANGS) {
    const ids = new Set([...read(base).matchAll(/ id="([a-z]+)"/g)].map(([, id]) => id));
    for (const { path, subject, slug } of live) {
      const html = read(path);
      const main = mainOf(html);
      const own = SUBJECTS[code].find(({ key }) => key === subject);
      const to = `${base}#${subject}`;
      assert.ok(ids.has(subject), `${path}: ${base} has no #${subject}`);
      const chips = [...main.matchAll(/<a href="([^"]+)" class="bl-chip[^"]*">([\s\S]*?)<\/a>/g)].map(([, href, inside]) => [href, textOf(inside)]);
      assert.deepEqual(chips, [[to, own.name]], `${path}: its chip`);
      assert.ok(main.indexOf('bl-chip') < main.indexOf('<h1'), `${path}: the chip is over the headline`);
      const end = main.match(/<section class="bl-next"[\s\S]*?<\/section>/)[0];
      const rows = linked(end, base);
      assert.equal(new Set(rows).size, 3, `${path}: three to read next`);
      assert.ok(!rows.includes(path), `${path} at its own end`);
      const [, href, says] = end.match(/<a href="([^"]+)" class="bl-all"><span>(.*?)<\/span>/);
      assert.deepEqual([href, textOf(says)], [to, own.all], `${path}: its last link`);
      // Forward is to the left in Hebrew and in Arabic.
      assert.match(end, code === 'en' ? /<path d="M9\.5 / : /<path d="M14\.5 /, path);
      const data = dataOf(html);
      assert.deepEqual([data.post.subject.key, data.post.tags, data.post.tag, data.post.slug], [subject, undefined, undefined, undefined], `${path}: its data`);
      assert.deepEqual(data.related.map((row) => Object.keys(row)), Array(3).fill(['path', 'lines', 'thumb']), `${path}: its data`);
      assert.ok(html.includes(`"articleSection": ${JSON.stringify(own.name)}`), `${path}: its subject, for a search engine`);
      for (const other of SUBJECTS[code]) if (other !== own) assert.ok(!html.includes(other.all), `${slug} carries "${other.name}" too`);
    }
  }
});

test('the list of subjects is not in the code a browser runs', { skip }, () => {
  for (const name of readdirSync('dist/assets').filter((file) => file.endsWith('.js'))) {
    const code = readFileSync(join('dist/assets', name), 'utf8');
    for (const { all } of Object.values(SUBJECTS).flat()) assert.ok(!code.includes(all), `${name}: ${all}`);
  }
});

test('the landing pages of the first form keep their cards', { skip }, () => {
  for (const path of ['/en/small-business-website/', '/en/website-builder-app/']) {
    const main = mainOf(read(path));
    const cards = main.match(/<section aria-labelledby="related-title"[\s\S]*?<\/section>/)[0];
    assert.equal(count(cards, '<h3'), 3, path);
    assert.equal(linked(cards, '/en/blog/').length, 3, path);
    assert.equal(count(main, 'bl-'), 0, path);
  }
});
