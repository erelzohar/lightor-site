import type { ReactNode } from 'react';
import { whole } from '../components/whole';
import type { ProductLang } from './frames';
import { beside, hrefOf } from './places';
import type { Place } from './types';

/** **bold**, [words](place), ‹words on one line›, or the address of a site of ours. */
const MARK = /\*\*(?<bold>.+?)\*\*|‹(?<line>.+?)›|\[(?<words>[^\]]+)\]\((?<place>[^)\s]+)\)|(?<address>[a-z0-9-]+\.lightor\.app(?:\/[\w/]+)?)/u;

/** A text of a product page with its marks drawn (types.ts). */
export const rich = (text: string, lang: ProductLang): ReactNode => {
  const found = MARK.exec(text);
  if (!found) return whole(text);
  const { bold, line, words, place, address } = found.groups!;
  const drawn = bold ? (
    <b>{rich(bold, lang)}</b>
  ) : line ? (
    <span className="whitespace-nowrap">{rich(line, lang)}</span>
  ) : words ? (
    <a href={hrefOf(place as Place, lang)} {...beside(place as Place)}>
      {words}
    </a>
  ) : (
    <bdi dir="ltr" className="pd-address">
      {address}
    </bdi>
  );
  const before = text.slice(0, found.index);
  const after = text.slice(found.index + found[0].length);
  return (
    <>
      {before && whole(before)}
      {drawn}
      {after && rich(after, lang)}
    </>
  );
};

/** The same text as words alone, for the data search engines read. */
export const bare = (text: string): string => text.replace(/\*\*|[‹›]/g, '').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1');
