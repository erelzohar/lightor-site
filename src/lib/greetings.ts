import { LANGS, type Lang } from '../i18n/languages';

/**
 * LT-794: the languages card's greetings in turn (src/components/ui/feature.tsx):
 * English first, then the others in the site's order, and the page's own
 * language last, where the card rests (on /en/ English opens and closes it).
 * Every language is in it, LT-793's Russian too.
 */
export const greetingOrder = (own: Lang): Lang[] => ['en', ...LANGS.filter((lang) => lang !== 'en' && lang !== own), own];

const GREETING_BEAT = 600;
/** A beat between each two greetings, so the card walks the whole order: one array per language, kept (the story restarts on a new one). */
const GREETING_BEATS = new Map<Lang, readonly number[]>(LANGS.map((own) => [own, greetingOrder(own).slice(1).map(() => GREETING_BEAT)]));
export const greetingBeats = (own: Lang): readonly number[] =>
  GREETING_BEATS.get(own) ?? greetingOrder(own).slice(1).map(() => GREETING_BEAT);
