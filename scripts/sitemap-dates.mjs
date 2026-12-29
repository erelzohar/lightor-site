/**
 * LT-618: every page of dist/sitemap.xml gets the date its own files last
 * changed in git, so the dates Google and Bing read are true (Google uses
 * lastmod only when it is "consistently and verifiably accurate"; one stale
 * date and the whole file's dates are discounted). Runs inside `npm run
 * build`, after `vite build` copied public/sitemap.xml into dist/ and before
 * the blog adds its own pages (their dates come from each post's front
 * matter).
 *
 * A page whose files git cannot date (no history in the checkout) keeps the
 * date written in public/sitemap.xml; the deploy workflow checks out the
 * whole history (fetch-depth: 0) so that never happens there.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = join(ROOT, 'dist', 'sitemap.xml');
const ORIGIN = 'https://lightor.app';

/** LT-944: the pricing page's own files. Not its prices: the home writes them too, so a new price dates both. */
const PRICING_ONLY = ['PricingApp.tsx', 'data.ts', 'entry-client.tsx', 'entry-server.ts', 'page.ts', 'pricing.css', 'text'].map((file) => `:(exclude)src/pricing/${file}`);
/** LT-1012: the inner pages' own files, and what they share with the pricing page alone. */
const PAGES_ONLY = [':(exclude)src/pages', ':(exclude)src/i18n/pageHead.ts'];
/** What each page is made of. The home pages are the site's code and texts, the blog's, the product pages' (LT-1022), the pricing page's and the inner pages' own code apart. */
const HOME = ['index.html', 'src', ':(exclude)src/blog', ':(exclude)src/products', ...PRICING_ONLY, ...PAGES_ONLY, 'vite.config.ts', 'scripts/prerender-home.mjs'];
/** LT-944: the pricing page, in every language. */
const PRICING = ['pricing.html', 'src/pricing', 'src/i18n/pageHead.ts', 'scripts/prerender-pricing.mjs'];
/** LT-1020: the WhatsApp agent's page: its component, styles and pictures, the violet panel it shares with the home, its price, and its words (in one file with the other pages'). */
const AGENT_ONLY = ['src/pages/AgentPage.tsx', 'src/pages/agent.css', 'public/pages/agent-*'];
const AGENT = [...AGENT_ONLY, 'src/components/HowPanel.tsx', 'src/components/how-panel.css', 'src/pricing/prices.ts', 'src/pages/text'];
/** LT-1012: the help and about pages, in every language. The documents, the 404 and the agent's page are drawn by files of their own beside theirs. */
const NOT_THEIRS = ['src/pages/DocumentPage.tsx', 'src/pages/documents.ts', 'src/pages/MissingPage.tsx', 'src/pages/missing.ts', ...AGENT_ONLY].map((file) => `:(exclude)${file}`);
const PAGES = ['page.html', 'src/pages', 'src/i18n/pageHead.ts', 'public/pages', 'scripts/prerender-pages.mjs', ...NOT_THEIRS];
/** LT-1012: a document is its words, in one file for Hebrew and English: a change of its frame is no news of it. */
const documents = (...names) => Object.fromEntries(names.flatMap((name) => [`/${name}.html`, `/en/${name}/`].map((path) => [path, [`public/${name}.html`]])));
const SOURCES = {
  '/': HOME,
  '/en/': HOME,
  '/ar/': HOME,
  '/fr/': HOME,
  '/es/': HOME,
  '/ru/': HOME,
  '/pricing.html': PRICING,
  '/en/pricing/': PRICING,
  '/ar/pricing/': PRICING,
  '/fr/pricing/': PRICING,
  '/es/pricing/': PRICING,
  '/ru/pricing/': PRICING,
  '/support.html': PAGES,
  '/en/support/': PAGES,
  '/ar/support/': PAGES,
  '/fr/support/': PAGES,
  '/es/support/': PAGES,
  '/ru/support/': PAGES,
  '/about/': PAGES,
  '/en/about/': PAGES,
  '/ar/about/': PAGES,
  '/fr/about/': PAGES,
  '/es/about/': PAGES,
  '/ru/about/': PAGES,
  '/whatsapp-agent/': AGENT,
  '/en/whatsapp-agent/': AGENT,
  '/ar/whatsapp-agent/': AGENT,
  '/fr/whatsapp-agent/': AGENT,
  '/es/whatsapp-agent/': AGENT,
  '/ru/whatsapp-agent/': AGENT,
  ...documents('privacy', 'terms', 'refund', 'accessibility'),
};

const fail = (message) => {
  console.error(`✗ sitemap dates: ${message}`);
  process.exit(1);
};

/** The day of the last commit that touched these paths, or null (no git, no history). */
const lastChange = (paths) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
};

let xml;
try {
  xml = readFileSync(FILE, 'utf8');
} catch {
  fail('dist/sitemap.xml is missing - run `npm run build` (vite first).');
}

const report = [];
for (const [path, paths] of Object.entries(SOURCES)) {
  const loc = `<loc>${ORIGIN}${path}</loc>`;
  if (!xml.includes(loc)) fail(`${ORIGIN}${path} is not in public/sitemap.xml`);
  const date = lastChange(paths);
  if (!date) {
    report.push(`  ${path.padEnd(20)} kept (git has no date for it)`);
    continue;
  }
  const entry = new RegExp(`(${loc.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}\\s*)(<lastmod>[^<]*</lastmod>\\s*)?`);
  xml = xml.replace(entry, (_, head) => `${head}<lastmod>${date}</lastmod>\n    `);
  report.push(`  ${path.padEnd(20)} ${date}`);
}
writeFileSync(FILE, xml.replace(/\n {4}\n/g, '\n'));
console.log(`✓ sitemap dates from git:\n${report.join('\n')}`);
