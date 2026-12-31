import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { isRtl, type Lang } from '../i18n/languages';
import { SceneBox, calendarScene, leadsScene, productsScene, siteScene } from './ui/feature';
import { Fold, Folded } from './ui/fold';

/** Each card's scene, and the ground behind it. The site's has none: its card's own violet shows. */
const CARDS = [
  { id: 'site', scene: siteScene, ground: '' },
  { id: 'booking', scene: calendarScene, ground: 'bg-[#e4ddff] dark:bg-[#2f2260]' },
  { id: 'leads', scene: leadsScene, ground: 'bg-[#ffe9d6] dark:bg-[#4a2b14]' },
  { id: 'products', scene: productsScene, ground: 'bg-[#d9f3e6] dark:bg-[#123b2b]' },
] as const;

type CardId = (typeof CARDS)[number]['id'];

/**
 * LT-698: a card's pages about itself, linked under it as `kinds.<id>.more`
 * (one text, or a list in the same order as the addresses here). The pages
 * are written per language, so only a language that has the text shows them:
 * read without the Hebrew fallback. LT-715: the leads card's page. LT-766:
 * the landing page and the online store in Hebrew, and the English pages.
 */
const MORE: Partial<Record<Lang, Partial<Record<CardId, readonly string[]>>>> = {
  he: {
    site: ['/free-website-builder/', '/landing-page/'],
    booking: ['/booking-system/'],
    leads: ['/leads-system/'],
    products: ['/online-store/'],
  },
  en: {
    site: ['/en/ai-website-builder/', '/en/small-business-website/', '/en/landing-page-builder/'],
    booking: ['/en/booking-system/'],
    products: ['/en/free-online-store/'],
  },
};

/** A card's links in a language: each address with its text, only where both exist. */
const moreLinks = (lang: string, id: CardId, text: unknown): { href: string; label: string }[] => {
  const hrefs = MORE[lang as Lang]?.[id] ?? [];
  const labels = (Array.isArray(text) ? text : typeof text === 'string' ? [text] : []).filter((l): l is string => typeof l === 'string' && !!l);
  return hrefs.slice(0, labels.length).map((href, i) => ({ href, label: labels[i] }));
};

/**
 * LT-260, LT-276: a site for anything - a business, a brochure site, a
 * landing page, an event. What every site has comes first; then the two
 * things it can take (LT-199's conversion, 'book' | 'lead', which the
 * register reads from the conversation and only the AI switches, LT-556).
 * LT-565: and products (LT-536), which any site can add: what every site has
 * spans the row, and the three choices sit side by side under it.
 * LT-1002: each of the four is told here once and whole, a moving scene from
 * the product (ui/feature.tsx) with every line of it; #features has the rest.
 * LT-1011: on a phone the lines are in the card's drawer (ui/fold.tsx).
 *
 * The columns follow the section's own width (@container): 48 and 64rem are
 * Tailwind's md and lg, and with the accessibility menu's enlarged text they
 * come later, as they do when the browser zooms. A card follows its own width
 * the same way: one that has a whole row stands its scene beside its words.
 */
const SiteKinds = () => {
  const { t, i18n } = useTranslation();
  const uses = t('kinds.uses', { returnObjects: true }) as string[];
  const Arrow = isRtl(i18n.language) ? ArrowLeft : ArrowRight;

  return (
    <section id="kinds" className="lt-folds bg-white py-14 lg:py-24 dark:bg-black" aria-labelledby="kinds-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-bold tracking-wide text-violet-600 dark:text-violet-400">{t('kinds.eyebrow')}</p>
          <h2 id="kinds-title" className="text-balance mt-3 text-3xl font-bold text-gray-950 sm:text-4xl dark:text-white">
            {t('kinds.title')}
          </h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {uses.map((u) => (
              <li
                key={u}
                className="rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-semibold text-violet-800 dark:border-violet-800/60 dark:bg-violet-900/30 dark:text-violet-200"
              >
                {u}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-12 grid gap-6 [@container_(min-width:48rem)]:grid-cols-2 [@container_(min-width:64rem)]:grid-cols-3">
          {CARDS.map(({ id, scene, ground }, i) => {
            const lead = i === 0;
            // On two columns the last choice would stand alone: it takes the row.
            const last = i === CARDS.length - 1;
            const points = t(`kinds.${id}.points`, { returnObjects: true }) as string[];
            const more = moreLinks(i18n.language, id, i18n.getResource(i18n.language, 'translation', `kinds.${id}.more`));
            return (
              <motion.article
                key={id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`lt-fold-card overflow-hidden rounded-3xl [container-type:inline-size] ${
                  lead
                    ? 'col-span-full bg-violet-700 text-white shadow-xl shadow-violet-900/20'
                    : `border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950 ${last ? '[@container_(min-width:48rem)]:col-span-2 [@container_(min-width:64rem)]:col-span-1' : ''}`
                }`}
              >
                <div className="[@container_(min-width:44rem)]:grid [@container_(min-width:44rem)]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
                  <SceneBox
                    scene={scene}
                    delay={Math.max(0, i - 1) * 150}
                    className={`[@container_(min-width:44rem)]:order-last [@container_(min-width:44rem)]:h-auto ${ground}`}
                  />
                  <div className="p-6 pb-7 [@container_(min-width:58rem)]:p-10">
                    <h3 className={`text-2xl font-bold ${lead ? '' : 'text-gray-950 dark:text-white'}`}>{t(`kinds.${id}.title`)}</h3>
                    <p className={`mt-1 ${lead ? 'text-violet-100' : 'text-gray-600 dark:text-gray-400'}`}>{t(`kinds.${id}.lead`)}</p>
                    <Fold of={t(`kinds.${id}.title`)} className={`mt-4 ${lead ? 'text-white [&>summary]:bg-white/15' : 'text-violet-800 [&>summary]:bg-violet-100/80 dark:text-violet-200 dark:[&>summary]:bg-violet-900/40'}`}>
                      {t('kinds.details')}
                    </Fold>
                    <Folded>
                      <div>
                        <ul className="mt-6 grid gap-3 [@container_(min-width:58rem)]:grid-cols-2">
                          {points.map((p) => (
                            <li key={p} className={`flex items-start gap-3 ${lead ? '' : 'text-gray-800 dark:text-gray-200'}`}>
                              <Check className={`mt-0.5 h-5 w-5 shrink-0 ${lead ? 'text-violet-200' : 'text-violet-600 dark:text-violet-400'}`} aria-hidden="true" />
                              {p}
                            </li>
                          ))}
                        </ul>
                        {more.length > 0 && (
                          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                            {more.map(({ href, label }) => (
                              <li key={href}>
                                <a
                                  href={href}
                                  className={`inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline ${
                                    lead ? 'text-white' : 'text-violet-700 dark:text-violet-300'
                                  }`}
                                >
                                  {label}
                                  <Arrow className="h-4 w-4" aria-hidden="true" />
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </Folded>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-gray-600 dark:text-gray-400">{t('kinds.both')}</p>
      </div>
    </section>
  );
};

export default SiteKinds;
