/**
 * LT-1027: the blog's subjects, in each of its languages, and how its page is
 * arranged by them. Every post stands in exactly one (`subject:` in its front
 * matter, blog/README.md); the build (scripts/blog/build.mjs) refuses a post
 * without one.
 *
 * The order here is the order on the page. A subject shows once it has a post.
 *
 * - key: the front matter's `subject:`, and the part's address on the blog's
 *   page (/blog/#landing). Never change one that is live.
 * - name: its heading.
 * - all: the link to all of it, at the end of an article.
 * - tint: its colour (src/pages/pages.css). None: it stands on the page itself.
 * - icon: its sign (src/blog/SubjectIcon.tsx).
 *
 * Plain "-" only, never an em-dash (LT-350).
 */

/** The guides to Lightor itself (`kind: guide`), and they alone. */
export const GUIDES_SUBJECT = 'guides';

export const SUBJECTS = {
  he: [
    { key: 'site', name: 'בניית אתר', all: 'לכל הכתבות על בניית אתר', tint: 'lavender', icon: 'window' },
    { key: 'landing', name: 'דפי נחיתה', all: 'לכל הכתבות על דפי נחיתה', tint: 'peach', icon: 'pointer' },
    { key: 'bookings', name: 'תורים ולקוחות', all: 'לכל הכתבות על תורים ולקוחות', tint: 'mint', icon: 'calendar' },
    { key: 'marketing', name: 'שיווק וגוגל', all: 'לכל הכתבות על שיווק וגוגל', tint: 'blue', icon: 'megaphone' },
    { key: 'beauty', name: 'קוסמטיקה', all: 'לכל הכתבות על קוסמטיקה', tint: 'lilac', icon: 'sparkles' },
    { key: 'events', name: 'סדנאות ואירועים', all: 'לכל הכתבות על סדנאות ואירועים', tint: 'sand', icon: 'ticket' },
    { key: GUIDES_SUBJECT, name: 'מדריכים ל-Lightor', all: 'לכל המדריכים ל-Lightor', icon: 'lightor' },
  ],
  en: [
    { key: 'site', name: 'Building a website', all: 'All articles on building a website', tint: 'lavender', icon: 'window' },
    { key: 'choosing', name: 'Choosing a builder', all: 'All articles on choosing a builder', tint: 'blue', icon: 'checks' },
    { key: 'landing', name: 'Landing pages', all: 'All articles on landing pages', tint: 'peach', icon: 'pointer' },
    { key: 'bookings', name: 'Bookings and reminders', all: 'All articles on bookings and reminders', tint: 'mint', icon: 'calendar' },
    { key: GUIDES_SUBJECT, name: 'Lightor guides', all: 'All Lightor guides', icon: 'lightor' },
  ],
  ar: [
    { key: 'site', name: 'بناء موقع', all: 'كل المقالات عن بناء موقع', tint: 'lavender', icon: 'window' },
    { key: 'fields', name: 'مواقع حسب المجال', all: 'كل المقالات عن المواقع حسب المجال', tint: 'mint', icon: 'briefcase' },
    { key: 'beauty', name: 'صالونات', all: 'كل المقالات عن الصالونات', tint: 'lilac', icon: 'sparkles' },
    { key: 'marketing', name: 'التسويق وGoogle', all: 'كل المقالات عن التسويق وGoogle', tint: 'blue', icon: 'megaphone' },
    { key: GUIDES_SUBJECT, name: 'أدلة لايتور', all: 'كل أدلة لايتور', icon: 'lightor' },
  ],
};

/** A language's subject by its key. */
export const subjectOf = (lang, key) => SUBJECTS[lang].find((s) => s.key === key);

/** What came out in the last month is new: it rises to the top of its subject, and the newest two of a language say so. */
export const FRESH_DAYS = 30;
const isFresh = (post, today) => (Date.parse(today) - Date.parse(post.date)) / 86_400_000 <= FRESH_DAYS;
const newestFirst = (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug);

/**
 * The order inside a subject: the post that leads it (`place: 1`), what came
 * out in the last month, the posts with a place of their own (`place: 2` and
 * on), and the rest. So an article that is published by itself needs no place.
 */
export const inOrder = (posts, today) => {
  const rank = (p) => (p.place === 1 ? 0 : p.place ? 2 : isFresh(p, today) ? 1 : 3);
  return [...posts].sort((a, b) => rank(a) - rank(b) || (a.place ?? 0) - (b.place ?? 0) || newestFirst(a, b));
};

/** A language's posts by subject: each subject that has any, with its posts in their order. */
export const arrange = (posts, lang, today) =>
  SUBJECTS[lang]
    .map((subject) => ({ ...subject, posts: inOrder(posts.filter((p) => p.subject === subject.key), today) }))
    .filter((subject) => subject.posts.length > 0);

/** The slugs of the two newest articles, when they are of the last month. */
export const newestOf = (posts, today) =>
  posts
    .filter((p) => p.kind !== 'guide' && isFresh(p, today))
    .sort(newestFirst)
    .slice(0, 2)
    .map((p) => p.slug);

/**
 * How the subjects' cards stand on a computer, from how many rows each has
 * under its lead. 'wide' and 'turned' have a line to themselves, the lead on
 * one side and the rows on the other; 'big' and 'small' share one, and so do
 * two 'half's, when neither has much. (On a phone and on a tablet all the
 * cards are alike.)
 */
export const shapesOf = (rows) => {
  const alone = rows.length % 2 === 1 || rows.length > 4;
  const turned = alone && rows.length % 2 === 0;
  const shapes = alone ? ['wide'] : [];
  for (let i = shapes.length; i < rows.length - (turned ? 1 : 0); i += 2) {
    const [a, b] = [rows[i], rows[i + 1]];
    if (Math.max(a, b) < 5) shapes.push('half', 'half');
    else shapes.push(...(a > b || (a === b && shapes.at(-1) !== 'small') ? ['big', 'small'] : ['small', 'big']));
  }
  return turned ? [...shapes, 'turned'] : shapes;
};

/** How many rows a card shows on a computer before its drawer, by its shape. */
const SHOWN = { wide: 6, turned: 6, big: 6, small: 4, half: 4 };

/**
 * A card's rows in three groups: what always shows, what a phone keeps in its
 * drawer and a computer shows, and what both keep in a drawer. `drawer` is how
 * many a phone's drawer holds: none when only one row would be in it, for the
 * row takes no more room than the drawer's own line.
 */
export const splitRows = (rows, shape) => ({
  first: rows.slice(0, 3),
  more: rows.slice(3, SHOWN[shape]),
  rest: rows.slice(SHOWN[shape]),
  drawer: rows.length > 4 ? rows.length - 3 : 0,
});

/**
 * A title in two lines, as the blog's page and an article's end show it: what
 * it is about, and under it what is in it. "How to make a website with AI: a
 * step-by-step guide" is cut at the colon, and in Hebrew "מה זה דף נחיתה, ומתי
 * עסק קטן צריך אחד" at the comma. A title with neither stays whole.
 */
export const titleLines = (title) => {
  const colon = title.indexOf(': ');
  const at = colon > 0 ? colon : title.indexOf(', ו');
  if (at <= 0) return [title, ''];
  const inside = title.slice(at + 2);
  return [title.slice(0, at), inside[0].toUpperCase() + inside.slice(1)];
};
