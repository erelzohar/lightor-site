import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Accessibility, Check, CreditCard, ImagePlus, LayoutDashboard, PenLine, Smartphone, TrendingUp, Users } from 'lucide-react';
import { CardTitle, FeatureCard, addressScene, chatScene, languagesScene, visitorScene } from './ui/feature';
import { Fold, Folded, HeadFold } from './ui/fold';

/** What a feature comes with: an add-on, in the page's language, or a plan, by its name. */
type Tag = 'addon' | 'Lightor+' | 'Pro';

// Three columns from lg: [agent agent address] [languages visitors visitors],
// the wide cards zigzag. On two columns each wide card has a row, and the
// other two share one. LT-1002: the site, bookings, inquiries and the store
// are told whole in #kinds (SiteKinds) and not again here.
const WIDE = 'col-span-full [@container_(min-width:64rem)]:col-span-2';
const CARDS = [
  { id: 'agent', scene: chatScene, wide: true, className: WIDE, ground: 'bg-[#d9f3e6] dark:bg-[#123b2b]', tag: 'addon' },
  { id: 'address', scene: addressScene, lead: true },
  { id: 'languages', scene: languagesScene },
  { id: 'visitors', scene: visitorScene, wide: true, className: WIDE, tag: 'Lightor+' },
] as const;

// LT-789: payments on the site (a deposit or the full price at booking, and
// products) come first and wide. LT-1002: a card per customer and the blog
// join, so the rows read [payments payments dashboard] [customers blog blog]
// [pictures access mobile] at lg; on two columns the last would stand alone
// and takes the row.
const EXTRAS = [
  { id: 'payments', Icon: CreditCard, className: '[@container_(min-width:40rem)]:col-span-2', tag: 'addon' },
  { id: 'dashboard', Icon: LayoutDashboard },
  { id: 'customers', Icon: Users },
  { id: 'blog', Icon: PenLine, className: '[@container_(min-width:40rem)]:col-span-2', tag: 'Pro' },
  { id: 'pictures', Icon: ImagePlus },
  { id: 'access', Icon: Accessibility },
  { id: 'mobile', Icon: Smartphone, className: '[@container_(min-width:40rem)]:col-span-2 [@container_(min-width:64rem)]:col-span-1' },
] as const;

/**
 * LT-260: what an account gets. LT-526: the main features are cards with a
 * small scene from the product (ui/feature.tsx); the rest follow in a row.
 * LT-306: the last row is the organic promotion every site gets (the edge's
 * structured data and sitemaps, IndexNow on every save, a link from /sites).
 *
 * The columns follow the section's own width (@container): 40, 48 and 64rem
 * are Tailwind's sm, md and lg, and with the accessibility menu's enlarged
 * text they come later, as they do when the browser zooms. LT-1011: under
 * 48rem, on a phone, the small cards are drawers (ui/fold.tsx).
 */
const Features = () => {
  const { t } = useTranslation();
  const seoPoints = t('features.seo.points', { returnObjects: true }) as string[];
  const tagText = (tag: Tag) => (tag === 'addon' ? t('features.addon') : <bdi dir="ltr">{tag}</bdi>);

  return (
    <section id="features" className="lt-folds bg-gray-50 py-14 lg:py-24 dark:bg-gray-950" aria-labelledby="features-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-bold tracking-wide text-violet-600 dark:text-violet-400">{t('features.eyebrow')}</p>
          <h2 id="features-title" className="text-balance mt-3 text-3xl font-bold text-gray-950 sm:text-4xl dark:text-white">
            {t('features.title')}
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-4 lg:gap-5 [@container_(min-width:48rem)]:grid-cols-2 [@container_(min-width:64rem)]:grid-cols-3">
          {CARDS.map(({ id, ...card }, i) => (
            <FeatureCard
              key={id}
              {...card}
              title={t(`features.items.${id}.title`)}
              text={t(`features.items.${id}.text`)}
              tag={'tag' in card && tagText(card.tag)}
              delay={(i % 2) * 150}
            />
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:mt-5 lg:gap-5 [@container_(min-width:40rem)]:grid-cols-2 [@container_(min-width:64rem)]:grid-cols-3">
          {EXTRAS.map(({ id, Icon, ...extra }, i) => (
            <motion.article
              key={id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`lt-fold-card relative flex flex-wrap items-start gap-4 rounded-3xl border border-gray-200 bg-white p-5 [@container_(min-width:48rem)]:block [@container_(min-width:48rem)]:p-6 dark:border-gray-800 dark:bg-black ${'className' in extra ? extra.className : ''}`}
            >
              <span className="inline-flex shrink-0 rounded-2xl bg-violet-50 p-3 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300" aria-hidden="true">
                <Icon className="h-6 w-6" />
              </span>
              {/* Beside the icon, or under it where words this large would be squeezed. */}
              <div className="min-w-0 grow basis-40 [@container_(min-width:48rem)]:mt-4">
                <div className="lt-fold-title">
                  <CardTitle id={`feature-${id}`} tag={'tag' in extra && tagText(extra.tag)} className="text-lg text-gray-950 dark:text-white">
                    {t(`features.items.${id}.title`)}
                  </CardTitle>
                </div>
                <Folded>
                  <p className="mt-1 text-gray-600 [@container_(min-width:48rem)]:mt-2 dark:text-gray-400">{t(`features.items.${id}.text`)}</p>
                </Folded>
              </div>
              <HeadFold titleId={`feature-${id}`} className="text-violet-600 dark:text-violet-400" />
            </motion.article>
          ))}
        </div>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="lt-fold-card mt-4 rounded-3xl border border-violet-200 bg-violet-50 p-7 lg:mt-5 lg:p-9 dark:border-violet-900/60 dark:bg-violet-950/40"
        >
          {/* LT-354: search and AI answers, with Lighty riding the growth arrow. */}
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_14rem] lg:gap-10">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide text-violet-700 dark:text-violet-300">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                {t('features.seo.eyebrow')}
              </p>
              <h3 className="text-balance mt-3 text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl dark:text-white">{t('features.seo.title')}</h3>
              <p className="text-balance mt-3 text-gray-700 dark:text-gray-300">{t('features.seo.text')}</p>
            </div>
            <div className="min-w-0">
              <Fold of={t('features.seo.title')} className="text-violet-800 [&>summary]:bg-white/80 dark:text-violet-200 dark:[&>summary]:bg-black/40">
                {t('kinds.details')}
              </Fold>
              <Folded>
                <ul className="mt-3 grid gap-3 [@container_(min-width:48rem)]:mt-0">
                  {seoPoints.map((p) => (
                    <li key={p} className="flex items-start gap-3 rounded-2xl bg-white/80 px-4 py-3 font-medium text-gray-800 dark:bg-black/40 dark:text-gray-200">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Folded>
            </div>
            <img
              src="/lighty-growth.webp"
              alt={t('features.seo.imageAlt')}
              width={640}
              height={640}
              loading="lazy"
              className="order-first mx-auto h-44 w-44 object-contain sm:h-52 sm:w-52 lg:order-none lg:h-56 lg:w-56"
            />
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default Features;
