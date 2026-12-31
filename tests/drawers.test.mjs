import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

/**
 * LT-1036 (Erel: the drawers open and close too sharply): how they move, all of
 * them alike (src/index.css, "how a drawer opens and closes"). The dist/ check
 * runs after `npm run build`.
 */
const withoutNotes = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');
const index = withoutNotes(readFileSync('src/index.css', 'utf8'));
const every = readdirSync('src', { recursive: true }).filter((name) => name.endsWith('.css')).map((name) => withoutNotes(readFileSync(`src/${name}`, 'utf8'))).join('\n');

test('a drawer moves for as long as one line says, and not at all for whoever asked for less motion', () => {
  const [, seconds] = index.match(/:root \{ --drawer: ([\d.]+)s;/);
  assert.ok(Number(seconds) >= 0.2 && Number(seconds) <= 0.5, `${seconds}s: light, and not slow`);
  assert.ok(index.includes('@media (prefers-reduced-motion: reduce) { :root { --drawer: 0s; } }'));
  // After the line above, and stronger than it.
  assert.ok(index.indexOf('html.a11y-still { --drawer: 0s; }') > index.indexOf(':root { --drawer: 0.'), '"stop animations" of the accessibility menu');
  // The rules for `*` do not reach ::details-content, so its times, and all the others', are that one line's.
  for (const part of ['details::details-content', '.lt-folded', 'summary', 'summary::after']) {
    const [, look] = index.match(new RegExp(`\\n${part.replace('.', '\\.')} \\{([^}]*)\\}`));
    const times = look.match(/transition: ([^;]*);/)[1].replace(/var\(--drawer-way\)/g, '').match(/var\(--drawer\)|[\d.]+m?s\b/g);
    assert.ok(times.includes('var(--drawer)'), part);
    assert.deepEqual(times.filter((time) => time !== 'var(--drawer)' && time !== '0s'), [], part);
  }
});

test('what stands beside its handle is closed in one way everywhere: no height, not seen, and no Tab comes into it', () => {
  const closed = [...every.matchAll(/:not\(\[?[^{}]*open\]\)[^{}]*\.(?:lt-folded|is-rest) \{([^}]*)\}/g)].map(([, look]) => look.trim());
  assert.equal(closed.length, 5, "the cards of the home and of the prices, the lists of the blog on a phone and on a computer, its guides, and the phone's main menu");
  assert.equal(new Set(closed).size, 1, closed.join('\n'));
  for (const part of ['grid-template-rows: minmax(0, 0fr)', 'overflow: clip', 'visibility: hidden']) assert.ok(closed[0].includes(part), part);
  // Safari stops drawing what is `content-visibility: hidden` at once, and the words would be gone before the drawer has closed.
  assert.doesNotMatch(closed[0], /content-visibility/);
});

test('in Safari the words stay until their drawer has closed', () => {
  // `font: -apple-system-body` is Safari's alone. The mark on the drawer turns when the time is over, and not before.
  const [, safari] = index.match(/@supports \(font: -apple-system-body\) \{([\s\S]*?)\n\}/);
  assert.match(safari, /:root details \{ --shut: 1; transition: [^;]*--shut 0s var\(--drawer\) allow-discrete; \}/);
  assert.match(safari, /:root details\[open\] \{ --shut: 0; transition-delay: 0s; \}/);
  assert.match(safari, /@container style\(--shut: 0\) \{ details::details-content \{ content-visibility: visible; \} \}/);
  assert.ok(index.indexOf(safari) > index.indexOf('details[open]::details-content {'));
});

/** The names of the elements right inside the one that begins at `at`. */
const inside = (html, at) => {
  const names = [];
  let depth = 0;
  for (const [, closing, name, empty] of html.slice(at).matchAll(/<(\/?)([a-z][a-z0-9-]*)\b[^>]*?(\/?)>/gi)) {
    if (closing) {
      depth -= 1;
      if (depth === 0) break;
      continue;
    }
    if (depth === 1) names.push(name);
    if (!empty && !/^(?:br|col|hr|img|input|link|meta|source|wbr)$/.test(name)) depth += 1;
  }
  return names;
};

test('a drawer keeps one element, for its height is what moves: a second one would stand under a closed handle', { skip: !existsSync('dist/index.html') && 'no dist/: run `npm run build` first' }, () => {
  let drawers = 0;
  for (const name of readdirSync('dist', { recursive: true }).filter((name) => name.endsWith('.html'))) {
    const html = readFileSync(`dist/${name}`, 'utf8').replace(/<(script|style)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->/g, '');
    for (const { index: at } of html.matchAll(/<details\b/g)) {
      const [first, ...rest] = inside(html, at);
      assert.equal(first, 'summary', name);
      assert.ok(rest.length <= 1, `${name}: ${rest.join(', ')} in one drawer`);
      drawers += 1;
    }
    for (const { index: at } of html.matchAll(/<div class="lt-folded\b/g)) assert.equal(inside(html, at).length, 1, `${name}: ${html.slice(at, at + 90)}`);
  }
  assert.ok(drawers > 200, `${drawers} drawers`);
});
