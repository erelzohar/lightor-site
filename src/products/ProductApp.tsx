import { useEffect, useRef } from 'react';
import { BODY_ATTR } from '../blog/types';
import SiteShell from '../components/SiteShell';
import { pathFor } from '../i18n/languages';
import { followStrips } from './strips';
import type { ProductLang } from './frames';

/** What stands beside a product page as JSON: which wizard its buttons open, its language when it is not Hebrew, as the blog's pages have it (src/blog/types.ts), and where the same page stands in both when it has a twin. */
export interface ProductData {
  kind: 'product';
  lang?: Exclude<ProductLang, 'he'>;
  entry?: 'shop' | 'booking';
  pages?: Record<ProductLang, string>;
}

/**
 * LT-1022: a product page, inside the same frame as every page of the site.
 * All of its content is the HTML drawn on the build machine (ProductBody), so
 * neither the words nor the code that draws them is sent again.
 */
const ProductApp = ({ data, html }: { data: ProductData; html: string }) => {
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => (page.current ? followStrips(page.current) : undefined), []);
  return (
    <SiteShell home={pathFor(data.lang ?? 'he')} entry={data.entry} pages={data.pages} openingStart top="violet">
      <div ref={page} className="pg pd" {...{ [BODY_ATTR]: '' }} dangerouslySetInnerHTML={{ __html: html }} />
    </SiteShell>
  );
};

export default ProductApp;
