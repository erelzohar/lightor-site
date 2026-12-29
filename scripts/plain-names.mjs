/**
 * LT-1020: a plan's name inside a text is drawn in a span of its own, so that
 * no line ends inside it (src/components/whole.tsx). Whoever looks for a text
 * in a drawn page (prerender-home, prerender-pricing, prerender-pages and the
 * tests) reads it through here, where the text is in one piece again.
 */
export const plainNames = (html) => html.replace(/<span class="whitespace-nowrap">([^<]*)<\/span>/g, '$1');
