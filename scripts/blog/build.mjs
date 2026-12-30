/**
 * LT-430: the blog. Every article is one Markdown file in blog/posts/; this
 * script, run by `npm run build` after `vite build` (the site, and blog.html,
 * the blog pages' shell) and `vite build --ssr` (src/blog/entry-server), turns
 * them into pages of the site:
 *
 *   dist/blog/index.html          https://lightor.app/blog/
 *   dist/blog/<slug>/index.html   https://lightor.app/blog/<slug>/
 *
 * and, since LT-698, the landing pages in blog/pages/ (one subject people
 * search for, such as a booking system), at the site's root:
 *
 *   dist/<slug>/index.html        https://lightor.app/<slug>/
 *
 * and, since LT-766, the English ones in blog/en/pages/, under /en/:
 *
 *   dist/en/<slug>/index.html     https://lightor.app/en/<slug>/
 *
 * (since LT-1022 most of them are product pages: the Markdown file keeps what
 * a search engine is told, and the page itself is src/products, with a shell
 * of its own, product.html)
 *
 * and, since LT-715, the English and Arabic blogs (blog/en/posts,
 * blog/ar/posts; see scripts/blog/languages.mjs):
 *
 *   dist/en/blog/index.html, dist/en/blog/<slug>/index.html   https://lightor.app/en/blog/...
 *   dist/ar/blog/index.html, dist/ar/blog/<slug>/index.html   https://lightor.app/ar/blog/...
 *
 * Each page is the site's own navbar, article and footer rendered to HTML, so
 * a search engine reads it without running a script, plus the JSON the
 * browser needs to take it over. They are added to dist/sitemap.xml. nginx
 * serves a folder's index.html at its URL with the trailing slash (and 301s
 * the bare one there), as it does for /en/.
 *
 * It is also the gate: an article with a missing field, a broken link, an
 * em-dash (LT-350), too few words, a duplicate title, no opening answer or no
 * "## שאלות נפוצות" (LT-619) fails the build, so nothing half-written can
 * deploy. See blog/README.md.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { Marked } from 'marked';
import sharp from 'sharp';
import { ORIGIN, TITLE_LIMIT, articleHead, charCount, dateLabel, docTitle, esc, indexHead, inlineCta, landingAlternates, landingHead } from './template.mjs';
import { BLOG_LANG, BLOG_LANGS, ENTRIES, pagesDir, postsDir } from './languages.mjs';
import { blurStyle, blurWebp } from '../blur.mjs';
import { keepMail } from '../keep-mail.mjs';
import { GUIDES_SUBJECT, SUBJECTS, subjectOf, titleLines } from '../../src/blog/subjects.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const HE = BLOG_LANG.he;
const IMAGES_DIR = join(ROOT, 'blog', 'images');
const SHOTS_DIR = join(ROOT, 'blog', 'shots');
const VIDEOS_DIR = join(ROOT, 'blog', 'videos');
const KINDS = ['article', 'guide'];
const DIST = join(ROOT, 'dist');
const SSR = join(ROOT, 'dist-ssr');
// Outside dist-ssr, which `vite build --ssr` empties on every run.
const SHELL_COPIES = join(ROOT, 'node_modules', '.cache', 'lightor-blog');
// The shells are Hebrew: a page in another language says its own language and direction.
const SHELL_HTML = '<html lang="he" dir="rtl">';
const MARKS = ['<!--lt-blog-head-->', '<!--lt-blog-app-->', '<!--lt-blog-data-->'];

// An article's words: per language (scripts/blog/languages.mjs, `words`).
const MIN_GUIDE_WORDS = 450;
// LT-698: a landing page's words: per language (scripts/blog/languages.mjs, `pageWords`).
const PAGE_SHOTS = [2, 3];
const PAGE_RELATED = [1, 3];
const EYEBROW_MAX = 40;
/** LT-1022: what a Markdown landing page says of itself, and a product page has in its words file. */
const MARKDOWN_ONLY = ['eyebrow', 'shots', 'related'];
const PRODUCT_LEAD_WORDS = [10, 60];
const PRODUCT_WORDS = [450, 1500];
const PRODUCT_FAQ = [3, 7];
/**
 * Names at the site's root a landing page may never take: what the build
 * writes there later (blog), what another part of lightor.app answers on
 * (sites: the edge Worker; the language folders), the "About us" page and the
 * WhatsApp agent's (src/pages) and the language codes the site reads from the
 * path. Anything else already in dist/ is checked too.
 */
const RESERVED_ROOT = new Set(['blog', 'sites', 'about', 'whatsapp-agent', 'he', 'en', 'ar', 'fr', 'es', 'ru', 'assets', 'showcase', 'api', 'app-updates']);
/**
 * LT-766: the same under a language's folder (/en/): its blog, its showcase
 * (lightor-edge), since LT-944 its pricing page (src/pricing), since LT-1012
 * its help and about pages and the documents, and since LT-1020 the WhatsApp
 * agent's page (src/pages).
 */
const RESERVED_IN_LANG = new Set(['blog', 'sites', 'pricing', 'support', 'about', 'whatsapp-agent', 'terms', 'privacy', 'refund', 'data-deletion', 'accessibility']);
const TITLE_MAX = 70;
/**
 * LT-800: the <title> a search engine shows (docTitle: the headline, with the
 * brand when it fits) must be at most TITLE_LIMIT characters; a longer
 * headline needs `seo_title:`, a shorter one with the main keyword first.
 */
const seoTitleOf = (meta, file, L) => {
  const seoTitle = meta.seo_title || '';
  if (seoTitle && charCount(seoTitle) > TITLE_LIMIT) fail(file, `seo_title is ${charCount(seoTitle)} characters, at most ${TITLE_LIMIT}`);
  const shown = docTitle({ title: meta.title || '', seoTitle }, L);
  if (!seoTitle && charCount(shown) > TITLE_LIMIT)
    fail(file, `the page title is ${charCount(shown)} characters and Google cuts it past ${TITLE_LIMIT}: add "seo_title:", a shorter title with the main keyword first`);
  return seoTitle;
};
const DESCRIPTION_RANGE = [70, 165];
const DASHES = /[—―]/; // em-dash, horizontal bar: never in what a reader sees
// LT-619: answer-shaped posts. The opening paragraph is the direct answer
// (two or three short sentences); the last section is the questions, under
// the language's own heading (`faqTitle`: "שאלות נפוצות", LT-715 also
// "Frequently asked questions", "الأسئلة الشائعة").
const LEAD_WORDS = [15, 90];
const FAQ_COUNT = [3, 5];
const FAQ_ANSWER_MAX_WORDS = 80; // one short paragraph, one to three sentences

const errors = [];
/**
 * Articles waiting to be published (`draft: true`), by language: a link to
 * one shows as plain text until it is live.
 */
const drafts = Object.fromEntries(BLOG_LANGS.map((L) => [L.code, new Set()]));
const fail = (where, message) => errors.push(`${where}: ${message}`);

/** Today in Israel, as YYYY-MM-DD: a CI runner is on UTC. */
export const todayIL = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date());

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const validDate = (s) => ISO_DATE.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));

/** `key: value` lines between two `---` lines; nothing fancier is needed. */
const parseFrontMatter = (raw, file) => {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) {
    fail(file, 'no front matter (--- ... ---) at the top');
    return { meta: {}, body: raw };
  }
  const meta = {};
  for (const line of m[1].split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const i = line.indexOf(':');
    if (i < 1) {
      fail(file, `front matter line is not "key: value": ${line}`);
      continue;
    }
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^(["'])(.*)\1$/, '$2');
  }
  return { meta, body: m[2] };
};

const list = (s) => (s ? s.split(',').map((x) => x.trim()).filter(Boolean) : []);

const textOf = (html) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** What a reader sees of some HTML, as the browser's textContent: tags dropped, entities decoded, spaces collapsed. */
const plainText = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
      e[0] !== '#' ? ENTITIES[e.toLowerCase()] ?? m : String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)),
    )
    .replace(/\s+/g, ' ')
    .trim();

const wordCount = (text) => text.split(' ').filter(Boolean).length;

/**
 * LT-619: a post answers before it tells a story, and ends with the questions
 * people search (blog/README.md, "Writing rules"). Checked on the rendered
 * HTML, so it holds however the Markdown is written:
 *   - the first block, before any heading, is a paragraph of LEAD_WORDS words;
 *   - the last "## " section is "## שאלות נפוצות" (or the post's language's
 *     own, `faqTitle`), nothing in it but 3-5 "### question?" headings, each
 *     followed by one answer paragraph (and, at its end, a [[cta]] box if the
 *     post puts one there).
 * Returns the questions and answers as a reader sees them, for the FAQPage
 * structured data.
 */
const answerShape = (html, file, FAQ_TITLE = HE.faqTitle) => {
  const firstHeading = html.search(/<h[1-6][\s>]/);
  const lead = (firstHeading < 0 ? html : html.slice(0, firstHeading)).trim().match(/^<p>([\s\S]*?)<\/p>/);
  if (!lead) fail(file, 'the text must open with a paragraph, before any heading, picture or box: two or three short sentences that answer the title');
  else {
    const n = wordCount(plainText(lead[1]));
    if (n < LEAD_WORDS[0] || n > LEAD_WORDS[1])
      fail(file, `the opening paragraph is ${n} words; the direct answer is ${LEAD_WORDS[0]}-${LEAD_WORDS[1]} (two or three short sentences, the story after it)`);
  }

  const sections = [...html.matchAll(/<h2 id="[^"]*">([\s\S]*?)<\/h2>/g)];
  const titles = sections.map((m) => plainText(m[1]));
  const at = titles.indexOf(FAQ_TITLE);
  if (at < 0) {
    fail(file, `no "## ${FAQ_TITLE}" section: the post ends with ${FAQ_COUNT[0]}-${FAQ_COUNT[1]} real questions, each "### question?" and a short answer`);
    return [];
  }
  if (titles.lastIndexOf(FAQ_TITLE) !== at) fail(file, `"## ${FAQ_TITLE}" appears more than once`);
  if (at !== sections.length - 1) fail(file, `"## ${FAQ_TITLE}" must be the last "## " section (it is followed by "## ${titles[at + 1]}")`);
  const start = sections[at].index + sections[at][0].length;
  const end = at + 1 < sections.length ? sections[at + 1].index : html.length;
  const body = html
    .slice(start, end)
    .trim()
    .replace(/<div class="cta-inline">[\s\S]*?<\/div>$/, '')
    .trim();
  // A lookahead split yields no empty first piece when the body starts with "<h3".
  const items = body.split(/(?=<h3[\s>])/).filter(Boolean);
  const before = items.length && !/^<h3[\s>]/.test(items[0]) ? items.shift() : '';
  if (before.trim()) fail(file, `"## ${FAQ_TITLE}" starts straight with its first "### question?", nothing before it`);
  if (items.length < FAQ_COUNT[0] || items.length > FAQ_COUNT[1])
    fail(file, `"## ${FAQ_TITLE}" has ${items.length} questions; it needs ${FAQ_COUNT[0]}-${FAQ_COUNT[1]}, each a "### " heading`);
  // LT-715: Arabic asks with its own mark, "؟".
  const bare = (s) => s.replace(/[?؟\s]+$/, '');
  const sectionTitles = new Set(titles.map(bare));
  const faq = [];
  for (const item of items) {
    const m = item.trim().match(/^<h3 id="[^"]*">([\s\S]*?)<\/h3>\s*([\s\S]*)$/);
    const question = plainText(m?.[1] || '');
    const rest = (m?.[2] || '').trim();
    const answer = rest.match(/^<p>([\s\S]*?)<\/p>$/);
    if (!/[?؟]$/.test(question)) fail(file, `the question "${question}" must end with "?" (in Arabic "؟")`);
    if (sectionTitles.has(bare(question))) fail(file, `the question "${question}" repeats a section heading; ask something the article does not already answer under a heading`);
    if (!answer || /<p>/.test(answer[1])) {
      fail(file, `the question "${question}" needs one answer paragraph right under it (no list, table or second paragraph)`);
      continue;
    }
    const text = plainText(answer[1]);
    if (!text) fail(file, `the question "${question}" has an empty answer`);
    else if (wordCount(text) > FAQ_ANSWER_MAX_WORDS)
      fail(file, `the answer to "${question}" is ${wordCount(text)} words; keep it to one short paragraph, at most ${FAQ_ANSWER_MAX_WORDS}`);
    faq.push({ question, answer: text });
  }
  return faq;
};

/** A heading's anchor: its words, Hebrew letters kept, joined by "-". */
const anchor = (text, used) => {
  const base =
    textOf(text)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .trim()
      .replace(/\s+/g, '-') || 'section';
  let id = base;
  for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
  used.add(id);
  return id;
};

const marked = new Marked({ gfm: true });

const hash8 = (buf) => createHash('sha1').update(buf).digest('hex').slice(0, 8);

/** A PNG's size, read from its header (the render is synchronous). */
const pngSize = (buf) =>
  buf.length > 24 && buf.toString('ascii', 1, 4) === 'PNG' ? { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) } : null;

/** Screenshots waiting to be written: [png, width, height, published path, its blur preview's path]. */
const shotJobs = [];

/**
 * A guide's screenshot: `![what it shows](shots/<name>.png "caption")` on a
 * line of its own, the file in blog/shots/<slug>/. It becomes a figure with a
 * webp at most 1600 wide, named by the file's hash.
 */
const screenshots = (html, file, slug) => {
  html = html.replace(/<p>(<img [^>]*>)<\/p>/g, (_m, img) => {
    const src = (img.match(/ src="([^"]*)"/) || [])[1] || '';
    const alt = (img.match(/ alt="([^"]*)"/) || [])[1] || '';
    const caption = (img.match(/ title="([^"]*)"/) || [])[1] || '';
    const name = (src.match(/^shots\/([a-z0-9-]+)\.png$/) || [])[1];
    if (!name) {
      fail(file, `image "${src}": a screenshot is written ![what it shows](shots/<name>.png "caption")`);
      return '';
    }
    const path = join(SHOTS_DIR, slug, `${name}.png`);
    if (!existsSync(path)) {
      fail(file, `no screenshot at blog/shots/${slug}/${name}.png`);
      return '';
    }
    if (alt.length < 10) fail(file, `screenshot ${name}.png needs its alt text: what it shows, in Hebrew`);
    const buf = readFileSync(path);
    const size = pngSize(buf);
    if (!size || size.width < 600) {
      fail(file, `blog/shots/${slug}/${name}.png is not a PNG at least 600 wide`);
      return '';
    }
    const width = Math.min(1600, size.width);
    const height = Math.round((size.height * width) / size.width);
    const out = `/blog/shots/${slug}-${hash8(buf)}/${name}.webp`;
    // LT-898: its blurred copy, a file beside it, drawn until the screenshot arrives.
    const blur = out.replace(/\.webp$/, '.blur.webp');
    shotJobs.push([buf, width, height, out, blur]);
    // A tap opens it full size: on a phone a wide screenshot is small.
    return `<figure class="shot"><a href="${out}" target="_blank" rel="noopener"><img src="${out}" width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async" data-lt-blur="wait" style="${blurStyle(blur)}" /></a>${
      caption ? `<figcaption>${caption}</figcaption>` : ''
    }</figure>`;
  });
  if ((html.match(/<img /g) || []).length !== (html.match(/<figure class="shot">/g) || []).length)
    fail(file, 'a screenshot must stand on a line of its own');
  return html;
};

const render = (body, file, slug, L = HE, entry) => {
  let html = screenshots(marked.parse(body), file, slug);
  const used = new Set();
  const headings = [];
  html = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, level, inner) => {
    const id = anchor(inner, used);
    if (level === '2') headings.push({ id, html: inner });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  html = html.replace(/<p>\[\[cta(?::\s*([^\]]+))?\]\]<\/p>/g, (_m, text) => inlineCta(text?.trim(), L, entry));
  // "Lightor+" in a right-to-left line: the plus would jump to the word's other side.
  html = html.replace(/>([^<]*)/g, (_m, text) => `>${text.replace(/Lightor\+/g, '<bdi>Lightor+</bdi>')}`);
  html = html.replace(/<table>/g, '<div class="table"><table>').replace(/<\/table>/g, '</table></div>');
  // External links leave lightor.app without handing it the reader's page.
  html = html.replace(/<a href="(https?:\/\/[^"]+)"/g, (m, href) =>
    href.startsWith(ORIGIN) || /^https:\/\/[a-z0-9-]+\.lightor\.app/.test(href) ? m : `<a href="${href}" rel="noopener"`,
  );
  if (/<h1[\s>]/.test(html)) fail(file, 'the article has its own "# " heading; the title is the page heading, start sections with "## "');
  if (!headings.length) fail(file, 'no "## " section headings');
  if (/\[\[/.test(html)) fail(file, 'an unknown [[...]] marker is left in the text');
  if (/\*\*/.test(textOf(html))) fail(file, 'Markdown bold did not render ("**" left in the text): after a Hebrew prefix letter write ו**מילה**, without quotes inside');
  const faq = answerShape(html, file, L.faqTitle);
  return { html, headings, faq };
};

/**
 * LT-1022: a product page's content comes drawn from src/products. Its .md has
 * only the front matter, and the same gates as a landing page's: the short
 * answer at its top, and real questions with short answers.
 */
const productContent = ({ html, faq }, file, meta, body) => {
  const own = file.replace(/^blog\/(?:(en)\/)?pages\/(.*)\.md$/, (_m, lang, slug) => `src/products/${lang || 'he'}/${slug}.ts`);
  for (const key of [...MARKDOWN_ONLY, 'cta_title', 'cta_text']) if (meta[key]) fail(file, `a product page has no "${key}": what it shows is in ${own}`);
  if (body.replace(/<!--[\s\S]*?-->/g, '').trim()) fail(file, `a product page has no text here: its words are in ${own}`);
  const lead = wordCount(plainText((html.match(/<p class="pg-lead">([\s\S]*?)<\/p>/) || [])[1] || ''));
  if (lead < PRODUCT_LEAD_WORDS[0] || lead > PRODUCT_LEAD_WORDS[1]) fail(own, `the text under the headline is ${lead} words; the direct answer is ${PRODUCT_LEAD_WORDS.join('-')}`);
  if (faq.length < PRODUCT_FAQ[0] || faq.length > PRODUCT_FAQ[1]) fail(own, `${faq.length} questions; a product page has ${PRODUCT_FAQ.join('-')}`);
  for (const { question, answer } of faq) {
    if (!question.endsWith('?')) fail(own, `the question "${question}" must end with "?"`);
    if (wordCount(answer) > FAQ_ANSWER_MAX_WORDS) fail(own, `the answer to "${question}" is ${wordCount(answer)} words, at most ${FAQ_ANSWER_MAX_WORDS}`);
  }
  return { html, headings: [], faq };
};

/** A language's published posts (LT-715: blog/posts for Hebrew, blog/<lang>/posts for the others). */
const loadPosts = (L = HE) => {
  const dir = postsDir(ROOT, L);
  if (!existsSync(dir)) return [];
  const today = todayIL();
  const posts = [];
  const [MIN_WORDS, MAX_WORDS] = L.words;
  for (const name of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
    const file = `${L.postsRel}/${name}`;
    const raw = readFileSync(join(dir, name), 'utf8').replace(/\r\n/g, '\n');
    const { meta, body } = parseFrontMatter(raw, file);
    const slug = name.replace(/\.md$/, '');
    if (meta.draft === 'true') {
      drafts[L.code].add(slug);
      continue;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(file, 'the file name (the URL) must be lowercase English words joined by "-"');
    for (const key of ['title', 'description', 'date', 'keyword', 'image_alt', 'image_credit']) if (!meta[key]) fail(file, `"${key}" is missing`);
    if (meta.image_alt && (meta.image_alt.length < 15 || meta.image_alt.length > 160)) fail(file, `image_alt is ${meta.image_alt.length} characters, keep it 15-160 (what the photo shows, in the post's language)`);
    if (meta.title && meta.title.length > TITLE_MAX) fail(file, `title is ${meta.title.length} characters, at most ${TITLE_MAX}`);
    const d = meta.description || '';
    if (d && (d.length < DESCRIPTION_RANGE[0] || d.length > DESCRIPTION_RANGE[1]))
      fail(file, `description is ${d.length} characters, keep it ${DESCRIPTION_RANGE[0]}-${DESCRIPTION_RANGE[1]}`);
    if (meta.date && !validDate(meta.date)) fail(file, `date "${meta.date}" is not YYYY-MM-DD`);
    if (meta.date && validDate(meta.date) && meta.date > today) fail(file, `date ${meta.date} is in the future (today is ${today})`);
    if (meta.updated && (!validDate(meta.updated) || meta.updated < (meta.date || ''))) fail(file, `updated "${meta.updated}" must be a YYYY-MM-DD on or after the date`);
    if (DASHES.test(raw)) fail(file, 'contains an em-dash; write a plain "-" (LT-350)');
    const { html, headings, faq } = render(body, file, slug, L);
    const kind = meta.kind || 'article';
    if (!KINDS.includes(kind)) fail(file, `kind "${kind}" is not one of ${KINDS.join(', ')}`);
    if (kind === 'guide' && (!validDate(meta.verified || '') || meta.verified > today))
      fail(file, 'a guide needs "verified: YYYY-MM-DD", the day its steps were checked in the product');
    // LT-1027: where it stands on the blog's page. The guides have a subject of their own.
    const subjects = SUBJECTS[L.code].map(({ key }) => key).filter((key) => (key === GUIDES_SUBJECT) === (kind === 'guide'));
    if (!subjects.includes(meta.subject)) fail(file, `"subject" is ${meta.subject ? `"${meta.subject}"` : 'missing'}: one of ${subjects.join(', ')} (src/blog/subjects.mjs, blog/README.md "Subjects")`);
    if (meta.place && !/^[1-9]\d*$/.test(meta.place)) fail(file, `place "${meta.place}" is not a whole number from 1 (blog/README.md "Subjects")`);
    const taken = meta.place && posts.find((p) => p.subject === meta.subject && p.place === Number(meta.place));
    if (taken) fail(file, `"place: ${meta.place}" in "${meta.subject}" is taken by ${taken.file}; one post to a place (blog/README.md "Subjects")`);
    if (meta.video) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.video)) fail(file, `video "${meta.video}" must be a file name in blog/videos, without its extension`);
      for (const ext of ['mp4', 'webm', 'jpg'])
        if (!existsSync(join(VIDEOS_DIR, `${meta.video}.${ext}`))) fail(file, `no blog/videos/${meta.video}.${ext} (a clip needs its mp4, webm and poster jpg)`);
      if (!meta.video_alt || meta.video_alt.length < 15 || meta.video_alt.length > 200)
        fail(file, 'a video needs "video_alt", 15-200 characters on what it shows, in Hebrew');
    }
    const words = textOf(html).split(' ').filter(Boolean).length;
    // A guide's screenshots carry part of it: it may be shorter than an article.
    const minWords = (meta.kind || 'article') === 'guide' ? MIN_GUIDE_WORDS : MIN_WORDS;
    if (words < minWords || words > MAX_WORDS) fail(file, `${words} words; ${meta.kind === 'guide' ? 'a guide' : 'an article'} is ${minWords}-${MAX_WORDS}`);
    posts.push({
      file,
      slug,
      lang: L.code,
      path: `${L.base}${slug}/`,
      title: meta.title || slug,
      seoTitle: seoTitleOf(meta, file, L),
      description: d,
      date: meta.date || today,
      updated: meta.updated || '',
      keyword: meta.keyword || '',
      tags: list(meta.tags),
      relatedSlugs: list(meta.related),
      kind,
      subject: meta.subject,
      ...(meta.place ? { place: Number(meta.place) } : {}),
      verified: meta.verified || '',
      imageAlt: meta.image_alt || '',
      imageCredit: meta.image_credit || '',
      videoName: meta.video || '',
      videoAlt: meta.video_alt || '',
      ctaTitle: meta.cta_title || '',
      ctaText: meta.cta_text || '',
      html,
      headings,
      faq,
      words,
      minutes: Math.max(1, Math.round(words / 200)),
    });
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
};

/**
 * LT-698: the landing pages, blog/pages/<slug>.md, served at /<slug>/; since
 * LT-766 also in English, blog/en/pages/<slug>.md at /en/<slug>/. The same
 * front matter and the same gates as a post (the opening answer, the
 * questions at the end, no em-dash, safe HTML, links that exist), plus their
 * own fields: `eyebrow`, the showcase phones they show (`shots`, from the
 * language's list in src/components/showcaseSites.ts), the posts they send the
 * reader to (`related`, of their language) and, optionally, the wizard's entry
 * their buttons open (`for`: shop or booking, LT-736) and their twin in the
 * other language (`twin`: its path, named back by it). No photo: the phones
 * are the page's pictures. LT-1022: `productPage` gives a product page's
 * content (src/products/render.tsx), nothing for a page written in Markdown.
 */
const loadPages = (L, showcase, productPage) => {
  const dir = pagesDir(ROOT, L);
  if (!existsSync(dir)) return [];
  const today = todayIL();
  const known = new Set(showcase.map((s) => s.sub));
  const pages = [];
  for (const name of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
    const file = `${L.pagesRel}/${name}`;
    const raw = readFileSync(join(dir, name), 'utf8').replace(/\r\n/g, '\n');
    const { meta, body } = parseFrontMatter(raw, file);
    const slug = name.replace(/\.md$/, '');
    if (meta.draft === 'true') continue;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(file, 'the file name (the URL) must be lowercase English words joined by "-"');
    const entry = meta.for || '';
    if (entry && !ENTRIES.includes(entry)) fail(file, `for "${entry}" is not one of ${ENTRIES.join(', ')} (the wizard's entries, LT-736)`);
    const product = productPage(L.code, slug, entry || undefined);
    for (const key of ['title', 'description', 'date', 'keyword', ...(product ? [] : MARKDOWN_ONLY)]) if (!meta[key]) fail(file, `"${key}" is missing`);
    if (meta.title && meta.title.length > TITLE_MAX) fail(file, `title is ${meta.title.length} characters, at most ${TITLE_MAX}`);
    const d = meta.description || '';
    if (d && (d.length < DESCRIPTION_RANGE[0] || d.length > DESCRIPTION_RANGE[1]))
      fail(file, `description is ${d.length} characters, keep it ${DESCRIPTION_RANGE[0]}-${DESCRIPTION_RANGE[1]}`);
    if (meta.eyebrow && meta.eyebrow.length > EYEBROW_MAX) fail(file, `eyebrow is ${meta.eyebrow.length} characters, keep it to a few words (at most ${EYEBROW_MAX})`);
    if (meta.date && !validDate(meta.date)) fail(file, `date "${meta.date}" is not YYYY-MM-DD`);
    if (meta.date && validDate(meta.date) && meta.date > today) fail(file, `date ${meta.date} is in the future (today is ${today})`);
    if (meta.updated && (!validDate(meta.updated) || meta.updated < (meta.date || ''))) fail(file, `updated "${meta.updated}" must be a YYYY-MM-DD on or after the date`);
    if (DASHES.test(raw)) fail(file, 'contains an em-dash; write a plain "-" (LT-350)');
    const twin = meta.twin || '';
    if (twin && !/^\/(?:[a-z]{2}\/)?[a-z0-9-]+\/$/.test(twin)) fail(file, `twin "${twin}" must be the other page's path, such as /en/landing-page-builder/`);
    const shots = list(meta.shots);
    if (meta.shots && (shots.length < PAGE_SHOTS[0] || shots.length > PAGE_SHOTS[1])) fail(file, `${shots.length} shots; a landing page shows ${PAGE_SHOTS[0]}-${PAGE_SHOTS[1]} phones`);
    if (new Set(shots).size !== shots.length) fail(file, 'the same shot appears twice');
    for (const sub of shots) {
      if (!known.has(sub)) fail(file, `shot "${sub}" is not a showcase site of this language (src/components/showcaseSites.ts, SITES.${L.code})`);
      else if (!existsSync(join(ROOT, 'public', 'showcase', `${sub}.webp`))) fail(file, `no public/showcase/${sub}.webp for shot "${sub}"`);
    }
    const relatedSlugs = product ? product.posts : list(meta.related);
    if (meta.related && (relatedSlugs.length < PAGE_RELATED[0] || relatedSlugs.length > PAGE_RELATED[1]))
      fail(file, `${relatedSlugs.length} related posts; a landing page names ${PAGE_RELATED[0]}-${PAGE_RELATED[1]}`);
    const { html, headings, faq } = product ? productContent(product, file, meta, body) : render(body, file, slug, L, entry);
    const words = wordCount(textOf(html));
    const [min, max] = product ? PRODUCT_WORDS : L.pageWords;
    if (words < min || words > max) fail(file, `${words} words; a ${product ? 'product' : 'landing'} page is ${min}-${max}`);
    pages.push({
      file,
      slug,
      product: !!product,
      lang: L.code,
      path: `${L.home}${slug}/`,
      title: meta.title || slug,
      seoTitle: seoTitleOf(meta, file, L),
      description: d,
      date: meta.date || today,
      updated: meta.updated || '',
      keyword: meta.keyword || '',
      eyebrow: meta.eyebrow || '',
      shots,
      relatedSlugs,
      entry,
      twinPath: twin,
      ctaTitle: meta.cta_title || '',
      ctaText: meta.cta_text || '',
      html,
      headings,
      faq,
      words,
    });
  }
  return pages;
};

/**
 * LT-766: a page's twin must be a landing page of another language that names
 * it back, so the two always say the same pair. Returns path -> twin page.
 */
const checkTwins = (pages) => {
  const byPath = new Map(pages.map((p) => [p.path, p]));
  const twins = new Map();
  for (const p of pages) {
    if (!p.twinPath) continue;
    const t = byPath.get(p.twinPath);
    if (!t) fail(p.file, `twin ${p.twinPath} is not a landing page`);
    else if (t.lang === p.lang) fail(p.file, `twin ${p.twinPath} is in the same language; a twin is the page in the other language`);
    else if (t.twinPath !== p.path) fail(p.file, `twin ${p.twinPath} does not name this page back (its "twin: ${p.path}")`);
    else twins.set(p.path, t);
  }
  return twins;
};

/** Where a landing page is built: its address without the leading "/". */
const landingRel = (p) => `${p.path.slice(1)}index.html`;

/** A folder that an earlier run of this script wrote for a landing page (`npm run blog` runs again). */
const ownLanding = (dir) => {
  try {
    return statSync(dir).isDirectory() && readdirSync(dir).join() === 'index.html' && /"kind":"(?:landing|product)"/.test(readFileSync(join(dir, 'index.html'), 'utf8'));
  } catch {
    return false;
  }
};

/**
 * LT-698: a landing page lives at the site's root (LT-766: an English one in
 * /en/), so it must not take a name something else answers on there.
 */
const checkRoot = (pages) => {
  for (const p of pages) {
    const he = p.lang === 'he';
    const folder = he ? DIST : join(DIST, p.lang);
    const reserved = he ? RESERVED_ROOT : RESERVED_IN_LANG;
    const top = new Set(existsSync(folder) ? readdirSync(folder) : []);
    const at = he ? 'dist' : `dist/${p.lang}`;
    if (reserved.has(p.slug)) fail(p.file, `${p.path} is taken (${[...reserved].join(', ')}); choose another file name`);
    else if (top.has(p.slug) && !ownLanding(join(folder, p.slug))) fail(p.file, `${p.path} collides with ${at}/${p.slug}, already there; choose another file name`);
    if (top.has(`${p.slug}.html`)) fail(p.file, `${p.path} would sit beside ${at}/${p.slug}.html; choose another file name`);
  }
};

/** Up to three: the ones the post names, then those of its subject (LT-1027), then those sharing most tags, then the newest. */
const relatedFor = (post, posts) => {
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const picked = post.relatedSlugs.map((s) => bySlug.get(s)).filter(Boolean);
  const rest = posts
    .filter((p) => p !== post && !picked.includes(p))
    .map((p) => ({ p, own: p.subject === post.subject ? 1 : 0, shared: p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.own - a.own || b.shared - a.shared || b.p.date.localeCompare(a.p.date))
    .map(({ p }) => p);
  return [...picked, ...rest].slice(0, 3);
};

/** LT-698: a link to a folder at the site's root (`/<name>/`) other than these must be a landing page. */
const ROOT_FOLDERS = new Set(['blog', 'about', 'whatsapp-agent', 'en', 'ar', 'fr', 'es', 'ru']);

/**
 * A link to an article of any language's blog: `/blog/<slug>/` (Hebrew) or
 * `/en/blog/<slug>/`, `/ar/blog/<slug>/` (LT-715). [language, slug] or null.
 */
const BLOG_LINK = /^(?:https:\/\/lightor\.app)?\/(?:(en|ar)\/)?blog\/([^/#?]*)\/?(?:[#?].*)?$/;

/** `posts`: every language's published posts. A post's related ones are of its own language. */
const checkLinks = (posts, pages = []) => {
  const slugsOf = Object.fromEntries(BLOG_LANGS.map((L) => [L.code, new Set(posts.filter((p) => p.lang === L.code).map((p) => p.slug))]));
  const known = (lang, slug) => slugsOf[lang].has(slug) || drafts[lang].has(slug);
  const landing = new Set(pages.filter((p) => p.lang === 'he').map((p) => p.slug));
  // LT-766: the landing pages under a language's folder, as "en/<slug>".
  const landingIn = new Set(pages.filter((p) => p.lang !== 'he').map((p) => `${p.lang}/${p.slug}`));
  for (const p of posts) for (const s of p.relatedSlugs) if (!known(p.lang, s)) fail(p.file, `related "${s}" is not an article${p.lang === 'he' ? '' : ` of the ${p.lang} blog`}`);
  // A landing page shows its related posts as cards, so each must be out, in the page's language.
  for (const p of pages)
    for (const s of p.relatedSlugs) if (!slugsOf[p.lang].has(s)) fail(p.file, `related "${s}" is not a published article${p.lang === 'he' ? '' : ` of the ${p.lang} blog`}`);
  for (const p of [...posts, ...pages]) {
    for (const [, href] of p.html.matchAll(/href="([^"]+)"/g)) {
      const blog = href.match(BLOG_LINK);
      if (blog && blog[2] && !known(blog[1] || 'he', blog[2])) fail(p.file, `links to ${href}, which is not an article`);
      if (blog && blog[2] && !/\/blog\/[^/#?]+\/(?:[#?]|$)/.test(href)) fail(p.file, `link ${href} needs the trailing "/" (the article's URL)`);
      if (/^https?:\/\/(?:www\.)?lightor\.app\/?$/.test(href) === false && /^http:\/\//.test(href)) fail(p.file, `link ${href} is http, use https`);
      const root = href.match(/^(?:https:\/\/lightor\.app)?\/([a-z0-9-]+)(\/?)(?:[#?].*)?$/);
      if (root && root[2] && !ROOT_FOLDERS.has(root[1]) && !landing.has(root[1])) fail(p.file, `links to ${href}, which is not a landing page (blog/pages/)`);
      if (root && !root[2] && landing.has(root[1])) fail(p.file, `link ${href} needs the trailing "/" (the landing page's URL)`);
      // LT-766: /en/<name>/ (any folder but the ones above) must be an English landing page.
      const inLang = href.match(/^(?:https:\/\/lightor\.app)?\/(en|ar)\/([a-z0-9-]+)(\/?)(?:[#?].*)?$/);
      if (inLang && inLang[3] && !RESERVED_IN_LANG.has(inLang[2]) && !landingIn.has(`${inLang[1]}/${inLang[2]}`))
        fail(p.file, `links to ${href}, which is not a landing page (blog/${inLang[1]}/pages/)`);
      if (inLang && !inLang[3] && landingIn.has(`${inLang[1]}/${inLang[2]}`)) fail(p.file, `link ${href} needs the trailing "/" (the landing page's URL)`);
    }
  }
  const seen = new Map();
  // LT-715: the photos share blog/images, so a file name is one post's in all the languages.
  const bySlug = new Map();
  for (const p of posts) {
    if (bySlug.has(p.slug)) fail(p.file, `the file name "${p.slug}" is taken by ${bySlug.get(p.slug)}; the photos share blog/images, so choose another`);
    else bySlug.set(p.slug, p.file);
  }
  for (const p of [...posts, ...pages])
    for (const key of ['title', 'description']) {
      const k = `${key}:${p[key]}`;
      if (seen.has(k)) fail(p.file, `same ${key} as ${seen.get(k)}`);
      else seen.set(k, p.file);
    }
};

// LT-635 (LT-631): a post is text the blog task writes, so its HTML carries no
// script and its links and pictures no scheme but https (and mailto for a link).
// Marked passes raw HTML and any link through; a slip fails the build here
// instead of reaching lightor.app.
const UNSAFE_HTML = /<\s*(?:script|iframe|object|embed|style|form|input|button|link|meta|base|frame|frameset)\b|\son[a-z]+\s*=|\ssrcdoc\s*=/i;
const SCHEME = /^\s*([a-z][a-z0-9+.-]*):/i;
const checkSafeHtml = (posts) => {
  for (const p of posts) {
    const bad = p.html.match(UNSAFE_HTML);
    if (bad) fail(p.file, `a post holds no "${bad[0].trim()}"`);
    for (const [, href] of p.html.matchAll(/\shref="([^"]*)"/gi)) {
      const scheme = (href.match(SCHEME) || [])[1]?.toLowerCase();
      if (scheme && scheme !== 'https' && scheme !== 'mailto' && !(scheme === 'http' && /^http:\/\/(?:www\.)?lightor\.app\/?$/.test(href))) {
        fail(p.file, `link ${href}: only https, mailto, a path or an anchor`);
      }
    }
    for (const [, src] of p.html.matchAll(/\ssrc="([^"]*)"/gi)) {
      const scheme = (src.match(SCHEME) || [])[1]?.toLowerCase();
      if (scheme && scheme !== 'https') fail(p.file, `picture ${src}: only https or a path`);
    }
    // LT-898: a style may draw only a screenshot's own blur preview (a path the build made), nothing fetched from elsewhere.
    for (const [, style] of p.html.matchAll(/\sstyle="([^"]*)"/gi))
      for (const [, url] of style.matchAll(/url\(\s*([^)]*)\)/gi))
        if (!/^\/blog\/shots\/[a-z0-9-]+\/[a-z0-9-]+\.blur\.webp$/.test(url)) fail(p.file, `url(${url}) in a style: only a screenshot's blur preview`);
  }
};

/**
 * The sitemap's blog part: `blogs` is [language, its posts] for each language,
 * Hebrew first. A language's index names the other languages' indexes
 * (LT-715, the same hreflang as their pages).
 */
const sitemapEntries = (blogs, pages = [], twins = new Map()) => {
  const live = blogs.filter(([, posts]) => posts.length);
  if (!live.length && !pages.length) return '';
  const url = (loc, lastmod, priority, alternates = '') =>
    `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n${alternates}  </url>\n`;
  const alternates =
    live.length > 1 ? live.map(([O]) => `    <xhtml:link rel="alternate" hreflang="${O.inLanguage}" href="${ORIGIN}${O.base}" />\n`).join('') : '';
  const blog = ([L, posts]) => {
    const newest = posts.reduce((m, p) => ((p.updated || p.date) > m ? p.updated || p.date : m), '');
    return url(`${ORIGIN}${L.base}`, newest, '0.7', alternates) + posts.map((p) => url(`${ORIGIN}${p.path}`, p.updated || p.date, '0.6')).join('');
  };
  let out = `  <!-- LT-430: the blog, generated by scripts/blog/build.mjs -->\n`;
  const he = live.find(([L]) => L === HE);
  if (he) out += blog(he);
  // LT-698: the landing pages, dated by their front matter like the posts (so
  // scripts/blog/indexnow.mjs sends one on the day it is dated).
  // LT-766: a page with a twin names both, as its head does.
  const pageAlternates = (p) =>
    twins.has(p.path)
      ? landingAlternates(p, twins.get(p.path))
          .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}" />\n`)
          .join('')
      : '';
  const pageUrls = (list) => list.map((p) => url(`${ORIGIN}${p.path}`, p.updated || p.date, '0.8', pageAlternates(p))).join('');
  const hePages = pages.filter((p) => p.lang === 'he');
  if (hePages.length) out += `  <!-- LT-698: the landing pages (blog/pages) -->\n` + pageUrls(hePages);
  // LT-715: the other languages' blogs, dated the same way.
  for (const entry of live.filter(([L]) => L !== HE)) out += `  <!-- LT-715: the ${entry[0].code} blog (${entry[0].postsRel}) -->\n` + blog(entry);
  // LT-766: the other languages' landing pages.
  for (const L of BLOG_LANGS.filter((O) => O !== HE)) {
    const own = pages.filter((p) => p.lang === L.code);
    if (own.length) out += `  <!-- LT-766: the ${L.code} landing pages (${L.pagesRel}) -->\n` + pageUrls(own);
  }
  return out;
};

const write = (rel, content) => {
  const path = join(DIST, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  return path;
};

/**
 * Every article has a photo at blog/images/<slug>.jpg (landscape, at least
 * 1200x630). The build cuts it into two 16:9 webp sizes for the page, a small
 * 4:3 one for its row on the blog's page (LT-1027) and a 1200x630 jpg for
 * share previews, named by the photo's hash so a new photo is never served
 * from an old cache.
 */
const preparePhotos = async (posts) => {
  const jobs = [];
  for (const post of posts) {
    const src = join(IMAGES_DIR, `${post.slug}.jpg`);
    if (!existsSync(src)) {
      fail(post.file, `no photo at blog/images/${post.slug}.jpg (see blog/README.md)`);
      continue;
    }
    const buf = readFileSync(src);
    const { width = 0, height = 0 } = await sharp(buf).metadata();
    if (width < 1200 || height < 630) fail(`blog/images/${post.slug}.jpg`, `${width}x${height}; the photo must be at least 1200x630`);
    else if (width / height < 1.3) fail(`blog/images/${post.slug}.jpg`, `${width}x${height} is not landscape (at least 4:3)`);
    const base = `/blog/img/${post.slug}-${createHash('sha1').update(buf).digest('hex').slice(0, 8)}`;
    // LT-898: the blur preview, a file cut as the page's 16:9 sizes are (cover, centre), written by writePhotos.
    post.image = { src640: `${base}-640.webp`, src1200: `${base}-1200.webp`, width: 1200, height: 675, alt: post.imageAlt, blur: `${base}-blur.webp`, thumb: `${base}-thumb.webp` };
    post.og = { url: `${ORIGIN}${base}-og.jpg`, width: 1200, height: 630, alt: post.imageAlt };
    jobs.push(
      [buf, 640, 360, `${base}-640.webp`],
      [buf, 1200, 675, `${base}-1200.webp`],
      [buf, 264, 198, `${base}-thumb.webp`],
      [buf, 1200, 630, `${base}-og.jpg`],
      [buf, 1200, 675, `${base}-blur.webp`],
    );
  }
  return jobs;
};

/**
 * A post's clip (blog/videos/<name>.mp4, .webm and a poster .jpg), published
 * under the mp4's hash like the photos. The files are copied as they are: they
 * are encoded for the web before they are added (blog/README.md, "Clips").
 */
const prepareVideos = async (posts) => {
  const jobs = [];
  for (const post of posts) {
    if (!post.videoName) continue;
    const src = (ext) => join(VIDEOS_DIR, `${post.videoName}.${ext}`);
    if (!['mp4', 'webm', 'jpg'].every((ext) => existsSync(src(ext)))) continue;
    const poster = readFileSync(src('jpg'));
    const { width = 0, height = 0 } = await sharp(poster).metadata();
    if (width < 1200 || Math.abs(width / height - 16 / 9) > 0.02) fail(`blog/videos/${post.videoName}.jpg`, `${width}x${height}; a clip is 16:9, at least 1200 wide`);
    const base = `/blog/vid/${post.videoName}-${hash8(readFileSync(src('mp4')))}`;
    post.video = { mp4: `${base}.mp4`, webm: `${base}.webm`, poster: `${base}-poster.webp`, width: 1280, height: 720, alt: post.videoAlt };
    jobs.push([src('mp4'), `${base}.mp4`], [src('webm'), `${base}.webm`], [poster, `${base}-poster.webp`]);
  }
  return jobs;
};

const writeVideos = (jobs) =>
  Promise.all(
    jobs.map(([src, path]) => {
      const out = join(DIST, path);
      mkdirSync(dirname(out), { recursive: true });
      if (Buffer.isBuffer(src)) return sharp(src).resize(1280, 720, { fit: 'cover' }).webp({ quality: 82 }).toFile(out);
      copyFileSync(src, out);
      return null;
    }),
  );

const writePhotos = (jobs) =>
  Promise.all([
    ...jobs.map(async ([buf, w, h, path]) => {
      const out = join(DIST, path);
      mkdirSync(dirname(out), { recursive: true });
      // LT-898: the blur preview (scripts/blur.mjs), cut as the 16:9 sizes are.
      if (path.endsWith('-blur.webp')) return writeFileSync(out, await blurWebp(buf, { width: w, height: h }));
      const img = sharp(buf).resize(w, h, { fit: 'cover', position: path.endsWith('-og.jpg') ? 'attention' : 'centre' });
      return (path.endsWith('.jpg') ? img.jpeg({ quality: 82, mozjpeg: true }) : img.webp({ quality: path.endsWith('-thumb.webp') ? 72 : 78 })).toFile(out);
    }),
    // Screenshots keep every pixel of text sharp: a light resize, a high quality.
    ...shotJobs.map(([buf, w, h, path]) => {
      const out = join(DIST, path);
      mkdirSync(dirname(out), { recursive: true });
      return sharp(buf).resize(w, h).webp({ quality: 88 }).toFile(out);
    }),
    // LT-898: each screenshot's blur preview beside it.
    ...shotJobs.map(async ([buf, , , , blur]) => {
      const out = join(DIST, blur);
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, await blurWebp(buf));
    }),
  ]);

/** What the page's React code gets of a post (src/blog/types.ts): dates already written out in the post's language, and no small picture: that is a row's. */
const textsOf = ({ image: { thumb, ...image }, ...p }) => ({
  title: p.title,
  description: p.description,
  date: p.date,
  dateLabel: dateLabel(p.date, BLOG_LANG[p.lang] || HE),
  minutes: p.minutes,
  image,
});

/** A post on a landing page. */
const card = (p) => ({
  slug: p.slug,
  path: p.path,
  ...textsOf(p),
  kind: p.kind,
  ...(p.tags[0] ? { tag: p.tags[0] } : {}),
});

/** LT-1027: a post at another one's end. */
const row = (p) => ({ path: p.path, lines: titleLines(p.title), thumb: p.image.thumb });

/** LT-1027: a post on the blog's page, and what its order there is made from. */
const onIndex = (p) => ({ slug: p.slug, path: p.path, title: p.title, date: p.date, kind: p.kind, subject: p.subject, place: p.place, image: p.image });

/** LT-1027: every post has its one link on the page of its language, so none is lost in the arranging. */
const checkIndex = (html, posts, L) => {
  for (const post of posts) {
    const links = html.split(`href="${post.path}"`).length - 1;
    if (links !== 1) fail(post.file, `${L.base} has ${links} links to it, not one`);
  }
};

/** LT-698: what a landing page's React code gets: its own fields and its related posts as cards (LT-766: in its language). */
const landingData = (lp, posts, L = HE, twin = null) => {
  // LT-1022: a product page is all in its HTML; its buttons outside it open the wizard on the same entry, and the language switch its twin.
  if (lp.product) return { kind: 'product', ...langOf(L), ...(lp.entry ? { entry: lp.entry } : {}), ...(twin ? { pages: { [lp.lang]: lp.path, [twin.lang]: twin.path } } : {}) };
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  return {
    kind: 'landing',
    ...langOf(L),
    page: {
      slug: lp.slug,
      path: lp.path,
      title: lp.title,
      description: lp.description,
      eyebrow: lp.eyebrow,
      shots: lp.shots,
      ...(lp.entry ? { entry: lp.entry } : {}),
      ...(lp.ctaTitle ? { ctaTitle: lp.ctaTitle } : {}),
      ...(lp.ctaText ? { ctaText: lp.ctaText } : {}),
    },
    related: lp.relatedSlugs.map((s) => bySlug.get(s)).filter(Boolean).map(card),
  };
};

/** LT-715: a page in another language than Hebrew says so (`lang`); a Hebrew page's data is as it was. */
const langOf = (L) => (L === HE ? {} : { lang: L.code });

const articleData = (post, related, L = HE) => ({
  kind: 'article',
  ...langOf(L),
  post: {
    ...textsOf(post),
    subject: subjectOf(L.code, post.subject),
    ...(post.video ? { video: post.video } : {}),
    credit: post.imageCredit,
    ...(post.verified ? { verified: post.verified, verifiedLabel: dateLabel(post.verified, L) } : {}),
    ...(post.updated ? { updated: post.updated, updatedLabel: dateLabel(post.updated, L) } : {}),
    headings: post.headings.map((h) => ({ id: h.id, text: textOf(h.html) })),
    ...(post.ctaTitle ? { ctaTitle: post.ctaTitle } : {}),
    ...(post.ctaText ? { ctaText: post.ctaText } : {}),
  },
  related: related.map(row),
});

/** A shell vite built. It leaves dist (it is no page of its own); a second run uses the copy. */
const takeShell = (name) => {
  const built = join(DIST, `${name}.html`);
  const copy = join(SHELL_COPIES, `${name}-shell.html`);
  if (existsSync(built)) {
    mkdirSync(SHELL_COPIES, { recursive: true });
    copyFileSync(built, copy);
    rmSync(built);
  }
  if (!existsSync(copy)) {
    console.error(`✗ blog: the shell ${name}.html is missing - run \`npm run build\`.`);
    process.exit(1);
  }
  const shell = readFileSync(copy, 'utf8');
  for (const mark of [SHELL_HTML, ...MARKS]) if (!shell.includes(mark)) fail(`${name}.html`, `the built shell lost its ${mark}`);
  return shell;
};

const main = async () => {
  if (!existsSync(join(DIST, 'index.html'))) {
    console.error('✗ blog: dist/index.html is missing - run `npm run build` (vite, then the blog).');
    process.exit(1);
  }
  const blogShell = takeShell('blog');
  const productShell = takeShell('product');
  const entry = join(SSR, 'entry-server.js');
  if (!existsSync(entry)) {
    console.error('✗ blog: dist-ssr/entry-server.js is missing - run `npm run build`.');
    process.exit(1);
  }
  const { render, showcaseSites, productPage, blogIndex } = await import(pathToFileURL(entry).href);
  // LT-766: a language's showcase sites (the page's phones); an older entry knew Hebrew only.
  const showcaseOf = (L) => (typeof showcaseSites === 'function' ? showcaseSites(L.code) : []);

  // LT-715: each language's posts, Hebrew first; `posts` is all of them.
  const blogs = BLOG_LANGS.map((L) => [L, loadPosts(L)]);
  const posts = blogs.flatMap(([, list]) => list);
  const landing = BLOG_LANGS.flatMap((L) => loadPages(L, showcaseOf(L), productPage));
  const twins = checkTwins(landing);
  checkLinks(posts, landing);
  // LT-1022: a product page's HTML is the site's own code, not text someone wrote.
  checkSafeHtml([...posts, ...landing.filter((p) => !p.product)]);
  checkRoot(landing);
  const photoJobs = await preparePhotos(posts);
  const videoJobs = await prepareVideos(posts);
  // A link to an article that is not out yet keeps its words and loses the link.
  for (const p of [...posts, ...landing])
    p.html = p.html.replace(/<a href="\/(?:(en|ar)\/)?blog\/([a-z0-9-]+)\/[^"]*"[^>]*>([\s\S]*?)<\/a>/g, (m, lang, slug, text) => (drafts[lang || 'he'].has(slug) ? text : m));

  // LT-715: render() sets the page's language first, so it is awaited.
  const page = async (head, data, html, L = HE, shell = blogShell) => {
    const body = await render(data, html);
    return keepMail(
      shell
        .replace(SHELL_HTML, () => `<html lang="${L.code}" dir="${L.dir}">`)
        .replace(MARKS[0], () => head)
        .replace(MARKS[1], () => body)
        .replace(MARKS[2], () => `<script type="application/json" id="lt-blog-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`),
    );
  };

  /** Where a post is built: its address without the leading "/". */
  const relOf = (post) => `${post.path.slice(1)}index.html`;
  const withIndex = blogs.filter(([, list]) => list.length).map(([L]) => L);
  const pages = [];
  if (!errors.length) {
    for (const [L, list] of blogs) {
      for (const post of list) pages.push([relOf(post), await page(articleHead(post, L), articleData(post, relatedFor(post, list), L), post.html, L)]);
      if (!list.length) continue;
      const html = blogIndex(L.code, list.map(onIndex), todayIL());
      checkIndex(html, list, L);
      pages.push([`${L.base.slice(1)}index.html`, await page(indexHead(list, L, withIndex), { kind: 'index', ...langOf(L) }, html, L)]);
    }
    for (const lp of landing) {
      const L = BLOG_LANG[lp.lang];
      const own = blogs.find(([O]) => O === L)[1];
      pages.push([landingRel(lp), await page(landingHead(lp, L, twins.get(lp.path) || null), landingData(lp, own, L, twins.get(lp.path)), lp.html, L, lp.product ? productShell : blogShell)]);
    }
  }

  for (const [rel, html] of pages) {
    if (DASHES.test(html)) fail(rel, 'the built page contains an em-dash (LT-350)');
    if (!html.includes('id="main-content"') || !html.includes('<nav')) fail(rel, 'the rendered page has no navbar or main content');
  }
  for (const post of [...posts, ...landing]) {
    const rel = landing.includes(post) ? landingRel(post) : relOf(post);
    const built = pages.find(([r]) => r === rel)?.[1] || '';
    const firstWords = textOf(post.html).split(' ').slice(0, 8).join(' ');
    if (built && !textOf(built).includes(firstWords)) fail(post.file, 'the text is missing from its built page');
  }

  const sitemapPath = join(DIST, 'sitemap.xml');
  let sitemap = existsSync(sitemapPath) ? readFileSync(sitemapPath, 'utf8') : '';
  // A second run (`npm run blog`) replaces the blog's entries, never doubles them.
  sitemap = sitemap.replace(/ {2}<!-- LT-430:[\s\S]*?(?=<\/urlset>)/, '');
  if (!sitemap.includes('</urlset>')) fail('dist/sitemap.xml', 'missing or has no </urlset> (public/sitemap.xml is the base)');
  else sitemap = sitemap.replace('</urlset>', `${sitemapEntries(blogs, landing, twins)}</urlset>`);

  if (errors.length) {
    console.error(`✗ blog: ${errors.length} problem(s), nothing written:\n  - ${errors.join('\n  - ')}`);
    process.exit(1);
  }

  await writePhotos(photoJobs);
  await writeVideos(videoJobs);
  for (const [rel, html] of pages) write(rel, html);
  writeFileSync(sitemapPath, sitemap);
  for (const p of [...posts, ...landing]) if (!sitemap.includes(`<loc>${ORIGIN}${p.path}</loc>`)) fail('sitemap', `${p.path} is not in it`);
  if (errors.length) {
    console.error(`✗ blog: ${errors.join('; ')}`);
    process.exit(1);
  }
  console.log(
    `✓ blog: ${blogs.map(([L, list]) => `${L.code} ${list.length} article(s)${list.length ? ` + ${L.base}` : ''}`).join(', ')}; ${landing.length} landing page(s), sitemap updated`,
  );
  for (const p of landing) console.log(`   ${p.path}  ${p.words} words  ${p.date}  (${p.product ? 'product' : 'landing'} page)`);
  for (const p of posts) console.log(`   ${p.path}  ${p.words} words  ${p.date}`);
};

main().catch((error) => {
  console.error(`✗ blog: ${error?.stack || error}`);
  process.exit(1);
});
