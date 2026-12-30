import { createContext, useContext, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { BlogImage, LandingPage, PostRow } from './types';
import { WORDS, withEntry, type BlogWords } from './words';

/**
 * What the pages a browser takes over (BlogApp.tsx) share with the blog's own
 * page, which is drawn on the build machine alone (LT-1027, BlogIndex.tsx).
 */

/** The page's words (LT-715). */
export const Words = createContext<BlogWords>(WORDS.he);
export const useWords = () => useContext(Words);

/** "Forward" in the page's direction: left in Hebrew and Arabic, right in English. */
export const Forward = ({ className }: { className: string }) => {
  const Arrow = useWords().dir === 'rtl' ? ArrowLeft : ArrowRight;
  return <Arrow className={className} aria-hidden="true" />;
};

export const Picture = ({ image, sizes, eager, className }: { image: BlogImage; sizes: string; eager?: boolean; className?: string }) => (
  <img
    src={image.src1200}
    srcSet={`${image.src640} 640w, ${image.src1200} 1200w`}
    sizes={sizes}
    width={image.width}
    height={image.height}
    alt={image.alt}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    {...(eager ? { fetchpriority: 'high' } : {})}
    // LT-898: the photo's small blurred copy shows until it arrives (the head script in blog.html drops it).
    {...(image.blur
      ? { 'data-lt-blur': 'wait', style: { backgroundImage: `url(${image.blur})`, backgroundSize: 'cover', backgroundPosition: 'center' } }
      : {})}
    className={className}
  />
);

/** The closing call to action, in the home page's own style; on a landing page, on its entry (LT-766). */
export const Cta = ({ title, text, entry, className = '' }: { title?: string; text?: string; entry?: LandingPage['entry']; className?: string }) => {
  const w = useWords();
  return (
    <aside
      aria-labelledby="blog-cta-title"
      className={`relative ${className} grid items-center gap-6 overflow-hidden rounded-[2rem] bg-violet-600 px-6 py-10 text-white sm:px-10 md:grid-cols-[1fr_auto]`}
    >
      <div className="text-center md:text-start">
        <h2 id="blog-cta-title" className="text-balance text-2xl font-bold sm:text-3xl">
          {title || w.cta.title}
        </h2>
        <p className="mt-3 text-lg text-white/90">
          {text || w.cta.text}
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
          <a
            href={withEntry(w.registerUrl, entry)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-lg font-bold text-violet-700 shadow-lg transition hover:bg-violet-50 sm:w-auto"
          >
            {w.cta.button}
            <Forward className="h-5 w-5" />
          </a>
          <a
            href={w.sitesUrl}
            className="inline-flex w-full items-center justify-center rounded-full border border-white/50 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10 sm:w-auto"
          >
            {w.cta.sites}
          </a>
        </div>
      </div>
      <img
        src="/lighty-cheer.webp"
        alt=""
        width={800}
        height={800}
        loading="lazy"
        className="mx-auto w-36 drop-shadow-[0_18px_30px_rgba(40,0,80,0.35)] sm:w-48"
      />
    </aside>
  );
};

/** A Latin name with the Hebrew letters that stand against it: "ל-Lightor". */
const NAME = /([\u05d0-\u05ea]+-[A-Za-z]\S*)/;

/** LT-1027: a text in which such a name stays with its letters: Safari would end the line after the hyphen. */
export const kept = (text: string): ReactNode =>
  text.split(NAME).map((part, at) => (at % 2 ? <span key={at} className="whitespace-nowrap">{part}</span> : part));

/** LT-1027: a post's title in two lines: what it is about, and what is in it. */
export const Lines = ({ lines: [about, inside] }: { lines: [string, string] }) => (
  <span className="bl-words">
    <b>{kept(about)}</b>
    {inside && <> <span>{kept(inside)}</span></>}
  </span>
);

/** A post's picture, with "new" on its corner when the post is one of the two newest. */
export const Framed = ({ fresh, children }: { fresh?: boolean; children: ReactNode }) => {
  const w = useWords();
  return (
    <span className="bl-pic">
      {children}
      {fresh && <em>{w.index.fresh}</em>}
    </span>
  );
};

/** LT-1027: posts as rows, in a subject's card and at an article's end. */
export const Rows = ({ rows, className = 'bl-rows' }: { rows: (PostRow & { fresh?: boolean })[]; className?: string }) =>
  rows.length > 0 ? (
    <ul className={className}>
      {rows.map(({ path, lines, thumb, fresh }) => (
        <li key={path}>
          <a href={path}>
            <Framed fresh={fresh}>
              <img src={thumb} width={264} height={198} alt="" loading="lazy" decoding="async" />
            </Framed>{' '}
            <Lines lines={lines} />
          </a>
        </li>
      ))}
    </ul>
  ) : null;
