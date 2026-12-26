import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import SiteShell from '../components/SiteShell';
import { SITES, shotBlurSrc, shotSrc, type ShowcaseSite } from '../components/showcaseSites';
import { BODY_ATTR, type ArticlePost, type BlogData, type BlogImage, type BlogLang, type BlogVideo, type LandingPage as Landing, type PostCard } from './types';
import { WORDS, withEntry, type BlogWords } from './words';

/**
 * LT-430: the blog, inside the same frame as the home page (navbar, footer,
 * dark mode, accessibility and language menus). Every page is rendered to
 * HTML when the site is built, so a search engine reads the whole article
 * without running a script; the browser then takes the page over.
 *
 * LT-715: the blog is written in Hebrew, English and Arabic, each language
 * its own posts; the words around them come from src/blog/words.ts, by the
 * page's language (`data.lang`, Hebrew when none). LT-698: the landing pages
 * at the site's root (/booking-system/, /free-website-builder/), built by the
 * same script; LT-766: in English too (/en/ai-website-builder/), and their
 * buttons open the wizard in the page's language on the page's entry
 * (`?for=shop`, `?for=booking`).
 */

/** The page's words (LT-715). */
const Words = createContext<BlogWords>(WORDS.he);
const useWords = () => useContext(Words);
/** "Forward" in the page's direction: left in Hebrew and Arabic, right in English. */
const Forward = ({ className }: { className: string }) => {
  const Arrow = useWords().dir === 'rtl' ? ArrowLeft : ArrowRight;
  return <Arrow className={className} aria-hidden="true" />;
};

/**
 * The home page's two soft glows (Hero.tsx): radial gradients, never blur
 * filters, never moving. Not clipped to the header, which is shorter than
 * they are: they fade out on their own (the page clips the sides).
 */
const Glows = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
    <div className="absolute -top-56 start-[30%] h-[38rem] w-[38rem] bg-[radial-gradient(closest-side,rgba(167,139,250,0.32),rgba(167,139,250,0.176)_55%,transparent)] dark:bg-[radial-gradient(closest-side,rgba(109,40,217,0.32),rgba(109,40,217,0.176)_55%,transparent)]" />
    <div className="absolute top-16 -end-48 h-[34rem] w-[34rem] bg-[radial-gradient(closest-side,rgba(221,214,254,0.45),rgba(221,214,254,0.248)_55%,transparent)] dark:bg-[radial-gradient(closest-side,rgba(91,33,182,0.26),rgba(91,33,182,0.143)_55%,transparent)]" />
  </div>
);

const Picture = ({ image, sizes, eager, className }: { image: BlogImage; sizes: string; eager?: boolean; className: string }) => (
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

const COVER = 'aspect-[16/9] w-full rounded-3xl bg-gray-100 object-cover shadow-[0_24px_60px_rgba(76,29,149,0.16)] dark:bg-gray-900';

/**
 * A guide's clip in place of its cover: silent, played once when it comes into
 * view, then it rests on its last frame (no endless motion, LT-433). Anyone who
 * asked for less motion sees that last frame and plays it themselves.
 */
const CoverVideo = ({ video, caption }: { video: BlogVideo; caption: string }) => {
  const w = useWords();
  const ref = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<'paused' | 'playing' | 'ended'>('paused');
  useEffect(() => {
    const clip = ref.current;
    if (!clip) return;
    // React leaves `muted` out of the built HTML, and browsers only start a muted clip on their own.
    clip.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        seen.disconnect();
        clip.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    seen.observe(clip);
    return () => seen.disconnect();
  }, []);
  const toggle = () => {
    const clip = ref.current;
    if (!clip) return;
    if (state === 'playing') return clip.pause();
    if (state === 'ended') clip.currentTime = 0;
    clip.play().catch(() => {});
  };
  const label = state === 'playing' ? w.video.pause : state === 'ended' ? w.video.replay : w.video.play;
  const Icon = state === 'playing' ? Pause : state === 'ended' ? RotateCcw : Play;
  return (
    <>
      <video
        ref={ref}
        muted
        playsInline
        preload="metadata"
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-label={video.alt}
        onPlay={() => setState('playing')}
        onPause={(e) => setState(e.currentTarget.ended ? 'ended' : 'paused')}
        onEnded={() => setState('ended')}
        className={COVER}
      >
        <source src={video.webm} type="video/webm" />
        <source src={video.mp4} type="video/mp4" />
      </video>
      {/* Under the clip, not on it: nothing of the screen is covered. */}
      <figcaption className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
        <button
          type="button"
          onClick={toggle}
          className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white px-3 py-1.5 font-semibold text-violet-700 transition-colors hover:bg-violet-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:border-violet-500/40 dark:bg-gray-950 dark:text-violet-300 dark:hover:bg-violet-500/10"
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {label}
        </button>
        {caption}
      </figcaption>
    </>
  );
};

const Chip = ({ children, guide }: { children: string; guide?: boolean }) => (
  <span
    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
      guide
        ? 'bg-violet-600 text-white'
        : 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300'
    }`}
  >
    {children}
  </span>
);

/** A guide's chip says so; an article's is its first tag. */
const CardChip = ({ post }: { post: PostCard }) => {
  const w = useWords();
  return post.kind === 'guide' ? <Chip guide>{w.guideChip}</Chip> : post.tag ? <Chip>{post.tag}</Chip> : null;
};

const Crumbs = ({ inArticle }: { inArticle?: boolean }) => {
  const w = useWords();
  return (
  <nav aria-label={w.crumbs.label} className="text-sm text-gray-600 dark:text-gray-400">
    <a href={w.home} className="hover:text-violet-700 hover:underline dark:hover:text-violet-300">{w.crumbs.home}</a>
    <span aria-hidden="true" className="mx-2">/</span>
    {inArticle ? (
      <a href={w.blog} className="hover:text-violet-700 hover:underline dark:hover:text-violet-300">{w.crumbs.blog}</a>
    ) : (
      <span aria-current="page">{w.crumbs.blog}</span>
    )}
  </nav>
  );
};

const Meta = ({ post }: { post: PostCard }) => {
  const w = useWords();
  return (
    <p className="text-sm text-gray-600 dark:text-gray-400">
      <time dateTime={post.date}>{post.dateLabel}</time> · {w.minutes(post.minutes)}
    </p>
  );
};

/**
 * A card with the article's photo on top. `wide` spans the row with the photo
 * beside the text; `large` is one of the two cards at the top of the page.
 */
const Card = ({ post, layout, headingLevel: H = 'h3' }: { post: PostCard; layout?: 'wide' | 'large'; headingLevel?: 'h2' | 'h3' }) => {
  const featured = layout === 'wide';
  const big = layout === 'wide' || layout === 'large';
  return (
  <li className={featured ? 'sm:col-span-2 lg:col-span-3' : undefined}>
    <a
      href={post.path}
      className={`flex h-full overflow-hidden rounded-3xl border border-gray-200 bg-white transition-[border-color,box-shadow] duration-200 hover:border-violet-300 hover:shadow-[0_12px_40px_rgba(76,29,149,0.12)] dark:border-gray-800 dark:bg-black dark:hover:border-violet-500/50 ${
        featured ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      <div className={`bg-gray-100 dark:bg-gray-900 ${featured ? 'md:w-[55%] md:shrink-0' : ''}`}>
        <Picture
          image={post.image}
          sizes={featured ? '(min-width: 768px) 55vw, 100vw' : layout === 'large' ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
          eager={big}
          className={`aspect-[16/9] w-full object-cover ${featured ? 'md:aspect-auto md:h-full md:min-h-[20rem]' : ''}`}
        />
      </div>
      <div className={`flex flex-1 flex-col gap-3 p-6 ${featured ? 'md:justify-center md:p-10' : ''}`}>
        <div><CardChip post={post} /></div>
        <H className={`text-balance font-bold leading-snug text-gray-950 dark:text-white ${big ? 'text-2xl sm:text-3xl' : 'text-lg'}`}>
          {post.title}
        </H>
        <p className={`flex-1 text-gray-600 dark:text-gray-400 ${big ? 'text-lg' : ''}`}>{post.description}</p>
        <Meta post={post} />
      </div>
    </a>
  </li>
  );
};

/** The closing call to action, in the home page's own style; on a landing page, on its entry (LT-766). */
const Cta = ({ title, text, entry }: { title?: string; text?: string; entry?: Landing['entry'] }) => {
  const w = useWords();
  return (
  <aside
    aria-labelledby="blog-cta-title"
    className="relative mt-14 grid items-center gap-6 overflow-hidden rounded-[2rem] bg-violet-600 px-6 py-10 text-white sm:px-10 md:grid-cols-[1fr_auto]"
  >
    <div className="text-center md:text-start">
      <h2 id="blog-cta-title" className="text-balance text-2xl font-bold tracking-tight sm:text-3xl">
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

/** Cards for other posts under a page: an article's "more in the blog", a landing page's reading list. */
const Related = ({ posts, title, className = 'pb-20 pt-12' }: { posts: PostCard[]; title: string; className?: string }) =>
  posts.length > 0 ? (
    <section aria-labelledby="related-title" className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      <h2 id="related-title" className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl dark:text-white">{title}</h2>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => <Card key={p.slug} post={p} />)}
      </ul>
    </section>
  ) : null;

const Article = ({ post, related, html }: { post: ArticlePost; related: PostCard[]; html: string }) => {
  const w = useWords();
  return (
  <>
    <article>
      <header className="relative isolate pt-28 sm:pt-36">
        <Glows />
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Crumbs inArticle />
          {(post.kind === 'guide' || post.tags.length > 0) && (
            <div className="mt-5 flex flex-wrap gap-2">
              {post.kind === 'guide' && <Chip guide>{w.guideChip}</Chip>}
              {post.tags.map((t) => <Chip key={t}>{t}</Chip>)}
            </div>
          )}
          <h1 className="text-balance mt-4 text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl sm:leading-tight dark:text-white">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-gray-600 sm:text-xl dark:text-gray-400">{post.description}</p>
          {/* LT-619: who wrote it and when. The dates arrive written out by the build, so the browser prints the same text.
              A revision on the day it came out is not news to the reader; the structured data still carries it. */}
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            <span className="font-semibold text-gray-800 dark:text-gray-200">{w.byline}</span>
            {' · '}
            <time dateTime={post.date}>{post.dateLabel}</time>
            {post.updated && post.updated !== post.date && (
              <>
                {w.updated}
                <time dateTime={post.updated}>{post.updatedLabel}</time>
              </>
            )}
            {` · ${w.minutes(post.minutes).join('')}`}
          </p>
          {post.verified && (
            <p className="mt-2 text-sm font-medium text-violet-700 dark:text-violet-300">
              {w.verified[0]}<time dateTime={post.verified}>{post.verifiedLabel}</time>{w.verified[1]}
            </p>
          )}
        </div>
        <figure className="mx-auto mt-8 max-w-5xl px-4 sm:mt-10 sm:px-6">
          {post.video ? (
            <CoverVideo video={post.video} caption={w.video.caption} />
          ) : (
            <>
              <Picture image={post.image} sizes="(min-width: 1024px) 1024px, 100vw" eager className={COVER} />
              <figcaption className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                {w.photoBy}<bdi>{post.credit}</bdi>
              </figcaption>
            </>
          )}
        </figure>
      </header>
      <div className="mx-auto max-w-3xl px-4 pb-6 sm:px-6">
        {post.headings.length >= 4 && (
          <nav aria-labelledby="toc-title" className="mt-10 rounded-3xl border border-gray-200 bg-gray-50 p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-950">
            <h2 id="toc-title" className="font-bold text-gray-950 dark:text-white">{w.toc}</h2>
            <ol className="mt-2 list-decimal space-y-1 ps-5 text-gray-700 marker:text-violet-600 dark:text-gray-300">
              {post.headings.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="hover:text-violet-700 hover:underline dark:hover:text-violet-300">{h.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="blog-prose mt-10" {...{ [BODY_ATTR]: '' }} dangerouslySetInnerHTML={{ __html: html }} />
        <Cta title={post.ctaTitle} text={post.ctaText} />
      </div>
    </article>
    <Related posts={related} title={w.related} />
  </>
  );
};

/**
 * LT-698: a landing page's phones, the screenshots of
 * src/components/showcaseSites.ts in a plain dark frame. Each opens its site.
 * LT-766: the sites of the page's language.
 */
const Phones = ({ shots, lang }: { shots: string[]; lang: BlogLang }) => {
  const w = useWords();
  const sites = shots.map((sub) => SITES[lang].find((s) => s.sub === sub)).filter((s): s is ShowcaseSite => !!s);
  return (
    <ul aria-label={w.landing.phones} className="mx-auto mt-12 flex max-w-3xl items-start justify-center gap-3 px-4 sm:mt-16 sm:gap-8 sm:px-6">
      {sites.map((site, i) => (
        <li key={site.sub} className={`w-1/3 max-w-[11rem] ${sites.length === 3 && i !== 1 ? 'mt-6 sm:mt-10' : ''}`}>
          <a href={`https://${site.sub}.lightor.app`} className="group block text-center">
            <span className="block rounded-[1.25rem] bg-gray-900 p-1 shadow-xl shadow-violet-900/25 sm:rounded-[1.6rem] sm:p-[5px] dark:bg-gray-800">
              <img
                src={shotSrc(site.sub)}
                width={520}
                height={1125}
                alt={w.landing.phoneAlt(site.name)}
                decoding="async"
                data-lt-blur="wait"
                style={{ backgroundImage: `url(${shotBlurSrc(site.sub)})`, backgroundSize: 'cover' }}
                className="block h-auto w-full rounded-[1rem] bg-white sm:rounded-[1.3rem]"
              />
            </span>
            <span className="mt-3 block text-sm font-semibold text-gray-800 group-hover:text-violet-700 group-hover:underline dark:text-gray-200 dark:group-hover:text-violet-300">
              {site.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
};

/**
 * LT-698: a landing page at the site's root: one subject (a booking system,
 * a free site built with AI), answered first, with the phones of real sites,
 * the posts to read next and the blog's closing box. LT-766: in the page's
 * language, every button to the wizard on the page's entry.
 */
const LandingPage = ({ page, related, html, lang }: { page: Landing; related: PostCard[]; html: string; lang: BlogLang }) => {
  const w = useWords();
  return (
  <>
    <article>
      <header className="relative isolate pt-28 sm:pt-36">
        <Glows />
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-sm font-bold tracking-wide text-violet-600 dark:text-violet-400">{page.eyebrow}</p>
          <h1 className="text-balance mt-4 text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl sm:leading-tight dark:text-white">
            {page.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600 sm:text-xl dark:text-gray-400">{page.description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              id="opening-start"
              href={withEntry(w.registerUrl, page.entry)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-violet-600 px-7 py-3.5 text-lg font-bold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-700 hover:shadow-xl sm:w-auto"
            >
              {w.landing.button}
              <Forward className="h-5 w-5" />
            </a>
            <a
              href={w.sitesUrl}
              className="inline-flex w-full items-center justify-center rounded-full border border-gray-300 bg-white/70 px-7 py-3.5 text-lg font-semibold text-gray-800 transition hover:border-gray-400 hover:bg-white sm:w-auto dark:border-gray-700 dark:bg-white/5 dark:text-gray-100 dark:hover:bg-white/10"
            >
              {w.landing.sites}
            </a>
          </div>
        </div>
        <Phones shots={page.shots} lang={lang} />
      </header>
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="blog-prose mt-14 sm:mt-16" {...{ [BODY_ATTR]: '' }} dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </article>
    <Related posts={related} title={w.landing.related} className="pt-12" />
    <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
      <Cta title={page.ctaTitle} text={page.ctaText} entry={page.entry} />
    </div>
  </>
  );
};

/**
 * The top of the blog's page: up to two pinned posts (`featured: true`), or
 * else the newest guide and the newest article, so one niche article never
 * stands there alone.
 */
const topOf = (posts: PostCard[]): PostCard[] => {
  const pinned = posts.filter((p) => p.featured).slice(0, 2);
  if (pinned.length) return pinned;
  return [posts.find((p) => p.kind === 'guide'), posts.find((p) => p.kind !== 'guide')].filter((p): p is PostCard => !!p);
};

const Index = ({ posts }: { posts: PostCard[] }) => {
  const w = useWords();
  const top = topOf(posts);
  const rest = posts.filter((p) => !top.includes(p));
  const guides = rest.filter((p) => p.kind === 'guide');
  const articles = rest.filter((p) => p.kind !== 'guide');
  const guideCount = posts.filter((p) => p.kind === 'guide').length;
  const articleCount = posts.length - guideCount;
  const jump = 'inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-4 py-2 font-semibold text-gray-800 transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-gray-800 dark:bg-black/40 dark:text-gray-200 dark:hover:text-violet-300';
  return (
    <>
      <section className="relative isolate pt-28 sm:pt-36" aria-labelledby="blog-title">
        <Glows />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div>
            <Crumbs />
            <h1 id="blog-title" className="text-balance mt-6 text-4xl font-bold tracking-tight text-gray-950 sm:text-6xl dark:text-white">
              <span className="text-violet-600 dark:text-violet-400">{w.index.title}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-gray-600 sm:text-xl dark:text-gray-400">
              {w.index.intro}
            </p>
            {/* LT-715: the jumps only where both parts have posts (an English or Arabic blog may have no guides). */}
            {guideCount > 0 && articleCount > 0 && (
              <nav aria-label={w.index.jump} className="mt-6 flex flex-wrap gap-3">
                <a href="#guides" className={jump}>{`${w.index.guides} `}<span className="text-violet-600 dark:text-violet-400">{guideCount}</span></a>
                <a href="#articles" className={jump}>{`${w.index.articles} `}<span className="text-violet-600 dark:text-violet-400">{articleCount}</span></a>
              </nav>
            )}
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <section aria-label={w.index.featured}>
          <ul className={`grid gap-5 ${top.length > 1 ? 'lg:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
            {top.map((p) => <Card key={p.slug} post={p} layout={top.length > 1 ? 'large' : 'wide'} headingLevel="h2" />)}
          </ul>
        </section>
        {guides.length > 0 && (
          <section id="guides" aria-labelledby="guides-title" className="mt-14">
            <h2 id="guides-title" className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl dark:text-white">{w.index.guides}</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">{w.index.guidesIntro}</p>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((p) => <Card key={p.slug} post={p} />)}
            </ul>
          </section>
        )}
        {articles.length > 0 && (
          <section id="articles" aria-labelledby="articles-title" className="mt-14">
            <h2 id="articles-title" className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl dark:text-white">{w.index.articles}</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((p) => <Card key={p.slug} post={p} />)}
            </ul>
          </section>
        )}
        <Cta />
      </div>
    </>
  );
};

const BlogApp = ({ data, html }: { data: BlogData; html: string }) => {
  const words = WORDS[data.lang ?? 'he'];
  return (
    <Words.Provider value={words}>
      {/* A landing page is not part of the blog: the navbar marks no page as current. */}
      <SiteShell home={words.home} current={data.kind === 'landing' ? undefined : 'blog'} entry={data.kind === 'landing' ? data.page.entry : undefined} openingStart={data.kind === 'landing'}>
        {data.kind === 'article' ? (
          <Article post={data.post} related={data.related} html={html} />
        ) : data.kind === 'landing' ? (
          <LandingPage page={data.page} related={data.related} html={html} lang={data.lang ?? 'he'} />
        ) : (
          <Index posts={data.posts} />
        )}
      </SiteShell>
    </Words.Provider>
  );
};

export default BlogApp;
