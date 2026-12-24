import { useTranslation } from 'react-i18next';
import QuestionCard from './QuestionCard';
import { useLocalPrices } from '../hooks/useLocalPrices';
import { faqItems } from '../lib/faqItems';
import { priceWords } from '../lib/localPrices';
import { GOOGLE_PLAY_URL, appStoreUrl, pricingUrl } from '../lib/crossLinks';
import type { Lang } from '../i18n/languages';

/**
 * LT-618: where an answer can point, on a page in `lang`. Public pages and
 * store listings, nothing secret. LT-745: the App Store page of the language.
 */
export const FAQ_LINKS: Record<'pricing' | 'play' | 'appStore' | 'mail', (lang: Lang) => string> = {
  pricing: (lang) => pricingUrl(lang),
  play: () => GOOGLE_PLAY_URL,
  appStore: appStoreUrl,
  mail: () => 'mailto:support@lightor.app',
};

export type FaqLink = keyof typeof FAQ_LINKS;

export interface FaqItem {
  q: string;
  a: string;
  links?: FaqLink[];
}

/**
 * LT-618: the questions people ask about Lightor, each answered in its first
 * sentence, so a reader (or an answer engine) that takes one paragraph gets the
 * whole answer. Every fact is from blog/FACTS.md. The answers are in the page's
 * HTML even while closed (QuestionCard), and scripts/prerender-home.mjs writes
 * the same words as FAQPage data.
 */
const Faq = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Lang;
  // LT-695: drawn with the shekel prices; a visitor whose country has its own
  // gets them once the API answered (null until then, and for everyone else).
  const local = useLocalPrices();
  const items = faqItems(t, local && priceWords(local, lang));

  return (
    <section id="faq" className="bg-gray-50 py-20 sm:py-28 dark:bg-gray-950" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-bold tracking-wide text-violet-600 dark:text-violet-400">{t('faq.eyebrow')}</p>
          <h2 id="faq-title" className="text-balance mt-3 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl dark:text-white">
            {t('faq.title')}
          </h2>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{t('faq.subtitle')}</p>
        </div>

        <div className="mt-12 space-y-3">
          {items.map((item) => (
            <QuestionCard
              key={item.q}
              q={item.q}
              a={[item.a]}
              links={item.links?.map((key) => ({ href: FAQ_LINKS[key](lang), label: t(`faq.links.${key}`), store: key === 'play' || key === 'appStore' }))}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
