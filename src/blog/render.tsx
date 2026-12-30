import { renderToStaticMarkup } from 'react-dom/server';
import BlogIndex from './BlogIndex';
import type { BlogLang, IndexPost } from './types';

/** LT-1027: the blog's page in a language, as HTML, for scripts/blog/build.mjs. `today` is YYYY-MM-DD: what came out in the last month stands higher. */
export const blogIndex = (lang: BlogLang, posts: IndexPost[], today: string): string =>
  renderToStaticMarkup(<BlogIndex lang={lang} posts={posts} today={today} />);
