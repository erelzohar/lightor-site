import type { CSSProperties, ReactNode } from 'react';
import GuideTiles, { GuideLinks, guideUrl } from '../pages/GuideTiles';
import PageTop from '../pages/PageTop';
import { GUIDES } from '../pages/guides';
import { Folded } from '../components/ui/fold';
import SubjectIcon from './SubjectIcon';
import { Cta, Framed, Lines, Picture, Rows, Words, kept, useWords } from './parts';
import { GUIDES_SUBJECT, arrange, newestOf, shapesOf, splitRows, titleLines, type Shape, type Subject } from './subjects.mjs';
import type { BlogLang, IndexPost } from './types';
import { WORDS } from './words';

/**
 * LT-1027: the blog's page: a tile for each subject, a card for each under
 * them, and the photo guides last. It runs on the build machine alone
 * (render.tsx) and is handed over as HTML, as a product page is: neither the
 * posts nor the code that draws them is sent again, and the drawers open
 * without a script. What stands where is decided in subjects.mjs, and the look
 * is subjects.css.
 */
type Part = Subject & { posts: IndexPost[] };

const LIGHTY = { src: '/pages/lighty-cheer.webp', width: 547, height: 570 };

const Board = ({ parts }: { parts: Part[] }) => {
  const w = useWords();
  return (
    <nav className="bl-board" aria-label={w.index.board} style={{ '--tiles': parts.length } as CSSProperties}>
      {parts.map(({ key, name, tint, icon, posts }) => (
        <a key={key} href={`#${key}`} className={`bl-tile ${tint ? `pg-${tint}` : 'is-guides'}`}>
          <SubjectIcon icon={icon} />
          <b>{kept(name)}</b> <small>{key === GUIDES_SUBJECT ? w.index.guides(posts.length) : w.index.articles(posts.length)}</small>
        </a>
      ))}
    </nav>
  );
};

const LOOKS: Record<Shape, string> = { wide: 'is-wide', turned: 'is-wide is-turned', big: 'is-big', small: 'is-small', half: 'is-half' };

/** How wide a lead's picture is on a computer. Where it grows taller than 16:9 its sides are cut, so what is needed is wider than what is seen. */
const WIDTHS: Record<Shape, string> = { wide: '45rem', turned: '45rem', big: '19rem', small: '18rem', half: '25rem' };

/** A subject's card: the post that leads it, with the big picture, and the others as rows. */
const SubjectCard = ({ part, shape, fresh, first, across }: { part: Part; shape: Shape; fresh: string[]; first: boolean; across: boolean }) => {
  const w = useWords();
  const [lead, ...others] = part.posts;
  const rows = splitRows(
    others.map(({ slug, path, title, image }) => ({ path, lines: titleLines(title), thumb: image.thumb, fresh: fresh.includes(slug) })),
    shape,
  );
  return (
    <section id={part.key} className={`bl-subject pg-${part.tint} ${LOOKS[shape]}`} aria-labelledby={`${part.key}-title`}>
      <h2 id={`${part.key}-title`} className="pg-title bl-name">
        {kept(part.name)}
      </h2>
      <a href={lead.path} className="bl-lead">
        <Framed fresh={fresh.includes(lead.slug)}>
          {/* The title is right under it: a screen reader needs no more. */}
          <Picture image={{ ...lead.image, alt: '' }} sizes={`(min-width: 60rem) ${WIDTHS[shape]}, ${across ? '' : '(min-width: 46rem) 42vw, '}88vw`} eager={first} />
        </Framed>{' '}
        <Lines lines={titleLines(lead.title)} />
      </a>
      {others.length > 0 && (
        <div className="bl-box">
          <Rows rows={rows.first} />
          {rows.drawer > 0 && (
            <details className="bl-more">
              <summary>{w.index.more(rows.drawer)}</summary>
            </details>
          )}
          {rows.more.length > 0 && (
            <Folded className="is-more">
              <Rows rows={rows.more} />
            </Folded>
          )}
          {rows.rest.length > 0 && (
            <>
              <details className="bl-more is-wide">
                <summary>{w.index.more(rows.rest.length)}</summary>
              </details>
              <Folded className="is-rest">
                <Rows rows={rows.rest} />
              </Folded>
            </>
          )}
        </div>
      )}
    </section>
  );
};

/** The photo guides, as cards of the help page's. A guide with no card there is a link in the line under them. */
const Guides = ({ part: { key, name, posts } }: { part: Part }) => {
  const w = useWords();
  const isOut = ({ slug }: { slug: string }) => posts.some(({ path }) => path === guideUrl(slug));
  const cards = GUIDES.cards.filter(isOut);
  const [first, later] = [cards.slice(0, 4), cards.slice(4)];
  // As the help page has them, and after them any guide that it does not have.
  const links: { name: ReactNode; href: string }[] = GUIDES.links.filter(isOut).map(({ name, slug }) => ({ name, href: guideUrl(slug) }));
  const there = [...cards, ...GUIDES.links].map(({ slug }) => guideUrl(slug));
  for (const { path, title } of posts) if (!there.includes(path)) links.push({ name: kept(titleLines(title)[0]), href: path });
  return (
    <section id={key} className="bl-guides" aria-labelledby={`${key}-title`}>
      <h2 id={`${key}-title`} className="pg-title">
        {kept(name)}
      </h2>
      <p>{w.index.guidesIntro}</p>
      {first.length > 0 && <GuideTiles cards={first} />}
      {first.length > 0 && posts.length > first.length && (
        <details className="bl-more">
          <summary>{w.index.moreGuides(posts.length - first.length)}</summary>
        </details>
      )}
      <Folded>
        <div>
          {later.length > 0 && <GuideTiles cards={later} className="pg-guides is-more" />}
          {/* The cards are of the Hebrew guides, and so are the words before the links. */}
          {links.length > 0 && <GuideLinks before={first.length > 0 ? GUIDES.more : undefined} links={links} />}
        </div>
      </Folded>
    </section>
  );
};

const BlogIndex = ({ lang, posts, today }: { lang: BlogLang; posts: IndexPost[]; today: string }) => {
  const words = WORDS[lang];
  const parts = arrange(posts, lang, today);
  const subjects = parts.filter(({ key }) => key !== GUIDES_SUBJECT);
  const guides = parts.find(({ key }) => key === GUIDES_SUBJECT);
  const shapes = shapesOf(subjects.map((part) => part.posts.length - 1));
  const fresh = newestOf(posts, today);
  return (
    <Words.Provider value={words}>
      <PageTop h1={words.index.title} lead={words.index.intro} picture={LIGHTY} />
      <div className="pg-wrap">
        <Board parts={parts} />
        {/* The id is an old address of the articles' part. */}
        <div className="bl-subjects" id="articles">
          {subjects.map((part, at) => (
            <SubjectCard key={part.key} part={part} shape={shapes[at]} fresh={fresh} first={at === 0} across={at === 0 && subjects.length % 2 === 1} />
          ))}
        </div>
        {guides && <Guides part={guides} />}
        <div className="bl-end">
          <Cta />
        </div>
      </div>
    </Words.Provider>
  );
};

export default BlogIndex;
