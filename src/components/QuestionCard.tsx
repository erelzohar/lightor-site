import { ChevronDown } from 'lucide-react';
import { whole } from './whole';

export interface QuestionLink {
  href: string;
  label: string;
  /** A store's page: it opens beside the site. */
  store?: boolean;
}

/**
 * LT-618: one question and its answer, closed until asked for. The answer is
 * in the page's HTML even while closed (<details>), for a reader that runs no
 * script. LT-944: its own file, for the home (Faq) and the pricing page.
 * LT-1012: `open`: it stands open from the start (the first one on the help
 * page).
 */
const QuestionCard = ({ q, a, links, open }: { q: string; a: readonly string[]; links?: readonly QuestionLink[]; open?: boolean }) => (
  <details open={open} className="group rounded-2xl border border-gray-200 bg-white transition-colors open:border-violet-200 dark:border-gray-800 dark:bg-gray-900 dark:open:border-violet-900">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 [&::-webkit-details-marker]:hidden">
      <h3 className="text-lg font-semibold text-gray-950 dark:text-white">
        <span>{whole(q)}</span>
      </h3>
      <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-violet-600 transition-transform duration-200 group-open:rotate-180 dark:text-violet-400" />
    </summary>
    <div className="px-5 pb-5 text-gray-700 dark:text-gray-300">
      {a.map((paragraph, at) => (
        <p key={at} className={at ? 'mt-3 leading-relaxed' : 'leading-relaxed'}>
          {whole(paragraph)}
        </p>
      ))}
      {links?.length ? (
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {links.map(({ href, label, store }) => (
            <a
              key={href}
              href={href}
              className="font-semibold text-violet-700 underline-offset-4 hover:underline dark:text-violet-300"
              {...(store ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {label}
            </a>
          ))}
        </p>
      ) : null}
    </div>
  </details>
);

export default QuestionCard;
