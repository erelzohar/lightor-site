import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

/**
 * LT-748: Google Analytics on every page of the marketing site, and Global
 * Privacy Control honoured by Meta's pixel. Each script runs here in a small
 * stand-in for a browser page, as the built site would run it.
 */

const GA_ID = 'G-5MGESYWDYH';
const PIXEL_ID = '123456789012345';
const GA_SRC = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
const PIXEL_SRC = 'https://connect.facebook.net/en_US/fbevents.js';

/**
 * Run public/<file> in a page. `id` replaces its build-time placeholder (left
 * alone: a build with no id fills it with nothing). `ready()` finishes the
 * page's load and runs what waited for an idle moment.
 */
const runPage = (file, { id = '', framed = false, gpc = false, readyState = 'interactive' } = {}) => {
  const source = readFileSync(`public/${file}`, 'utf8').replace(/%VITE_[A-Z_]+%/, id);
  const added = [];
  const listeners = [];
  const later = [];
  const page = {
    document: {
      readyState,
      head: { appendChild: (el) => added.push(el) },
      createElement: (tag) => ({ tagName: tag.toUpperCase() }),
    },
    navigator: gpc ? { globalPrivacyControl: true } : {},
    addEventListener: (type, fn) => listeners.push([type, fn]),
    requestIdleCallback: (fn) => later.push(fn),
    setTimeout: (fn) => later.push(fn),
  };
  page.window = page;
  page.parent = framed ? {} : page;
  vm.runInContext(source, vm.createContext(page));
  const ready = () => {
    page.document.readyState = 'complete';
    for (const [type, fn] of listeners.splice(0)) if (type === 'load') fn();
    for (const fn of later.splice(0)) fn();
  };
  return { page, added: () => added.map((el) => el.src), ready };
};

/** What was queued for Google, as plain values of this realm (the page ran in its own). */
const queued = (page) => JSON.parse(JSON.stringify((page.dataLayer ?? []).map((args) => Array.from(args))));

test('Google Analytics loads nothing in a build with no measurement id', () => {
  for (const id of ['', '%VITE_GA_MEASUREMENT_ID%', 'UA-1234-1', '5MGESYWDYH']) {
    const { page, added, ready } = runPage('google-analytics.js', { id });
    ready();
    assert.deepEqual(added(), [], `id "${id}"`);
    assert.equal(page.gtag, undefined, `id "${id}"`);
    assert.equal(page.dataLayer, undefined, `id "${id}"`);
  }
});

test('Google Analytics loads nothing inside a frame', () => {
  const { page, added, ready } = runPage('google-analytics.js', { id: GA_ID, framed: true });
  ready();
  assert.deepEqual(added(), []);
  assert.equal(page.gtag, undefined);
});

test("Google Analytics waits for the page to finish loading, then fetches Google's script once", () => {
  const { page, added, ready } = runPage('google-analytics.js', { id: GA_ID });
  assert.deepEqual(added(), [], 'nothing fetched while the page is still loading');
  ready();
  assert.deepEqual(added(), [GA_SRC]);
  assert.deepEqual(queued(page).map((call) => call[0]), ['set', 'js', 'config']);
});

test('Google Analytics on a page that has already loaded still waits for an idle moment', () => {
  const { added, ready } = runPage('google-analytics.js', { id: GA_ID, readyState: 'complete' });
  assert.deepEqual(added(), []);
  ready();
  assert.deepEqual(added(), [GA_SRC]);
});

test('Google signals and ad personalisation are off, and no user id is sent', () => {
  const { page } = runPage('google-analytics.js', { id: GA_ID });
  const config = queued(page).find((call) => call[0] === 'config');
  assert.deepEqual(config, ['config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false }]);
  // LT-818: ad personalisation is set BEFORE 'js'. As a config field alone it
  // never reached a hit, and after 'js' it missed the first page view.
  assert.deepEqual(queued(page)[0], ['set', 'allow_ad_personalization_signals', false]);
  assert.equal(queued(page)[1][0], 'js');
  assert.ok(queued(page).every((call) => !JSON.stringify(call.slice(1)).includes('user_id')));
});

test('Global Privacy Control stops the Meta pixel but not Google Analytics', () => {
  const meta = runPage('meta-pixel.js', { id: PIXEL_ID, gpc: true });
  assert.deepEqual(meta.added(), []);
  assert.equal(meta.page.fbq, undefined);

  const ga = runPage('google-analytics.js', { id: GA_ID, gpc: true });
  ga.ready();
  assert.deepEqual(ga.added(), [GA_SRC]);
});

test('without Global Privacy Control the Meta pixel loads as before', () => {
  const { page, added } = runPage('meta-pixel.js', { id: PIXEL_ID });
  assert.deepEqual(added(), [PIXEL_SRC]);
  assert.equal(typeof page.fbq, 'function');
});

test('every page source loads Google Analytics: the home, the shells of the blog, pricing and the inner pages, and each page in public/', () => {
  const TAG = '<script src="/google-analytics.js" defer></script>';
  const pages = ['index.html', 'blog.html', 'product.html', 'pricing.html', 'page.html', ...readdirSync('public').filter((name) => name.endsWith('.html')).map((name) => `public/${name}`)];
  assert.ok(pages.includes('public/privacy.html') && pages.includes('public/terms.html'));
  for (const page of pages) {
    const html = readFileSync(page, 'utf8');
    assert.equal(html.split(TAG).length, 2, `${page} loads it exactly once`);
    assert.ok(html.indexOf(TAG) < html.indexOf('</head>'), `${page} loads it in <head>`);
  }
});
