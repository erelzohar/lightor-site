import type { ReactNode } from 'react';
import type { GuideCard } from './guides';

/** A photo guide's address. The blog that has them is the Hebrew one. */
export const guideUrl = (slug: string): string => `/blog/${slug}/`;

/**
 * The photo guides as cards, each with a piece of the dashboard: on the help
 * page (LT-1012) and, since LT-1027, on the blog's.
 */
const GuideTiles = ({ cards, className = 'pg-guides' }: { cards: readonly GuideCard[]; className?: string }) => (
  <ul className={className}>
    {cards.map(({ name, slug, tint, width, height }) => (
      <li key={slug}>
        <a href={guideUrl(slug)} className={`pg-guide pg-${tint}`}>
          <b>{name}</b>
          <span>
            <img src={`/pages/${slug}.webp`} width={width} height={height} alt="" loading="lazy" decoding="async" />
          </span>
        </a>
      </li>
    ))}
  </ul>
);

/** The guides that have no card, in the line under the cards. */
export const GuideLinks = ({ before, links }: { before?: string; links: { name: ReactNode; href: string }[] }) => (
  <p className="pg-more">
    {before}
    {links.map(({ name, href }, at) => (
      <span key={href}>
        {at ? ', ' : ' '}
        <a href={href}>{name}</a>
      </span>
    ))}
  </p>
);

export default GuideTiles;
