/**
 * LT-1012: the photo guides on the help page. The guides (blog/posts) are
 * written in Hebrew only, so the list is read while the site is built
 * (page.ts) and travels with the Hebrew page alone.
 */
export interface Guide {
  name: string;
  /** The post in blog/posts; a card's picture has the same name, in public/pages. */
  slug: string;
}

export interface GuideCard extends Guide {
  /** The colour behind the picture (pages.css). */
  tint: 'lilac' | 'mint' | 'peach' | 'blue' | 'sand';
  /** The picture's size. */
  width: number;
  height: number;
}

export interface GuidesText {
  title: string;
  cards: GuideCard[];
  /** Before the links under the cards. */
  more: string;
  links: Guide[];
}

export const GUIDES: GuidesText = {
  title: 'מדריכים מצולמים',
  cards: [
    { name: 'היומן', slug: 'guide-calendar', tint: 'lilac', width: 760, height: 452 },
    { name: 'קביעת תורים', slug: 'guide-booking-setup', tint: 'mint', width: 760, height: 568 },
    { name: 'פניות מהאתר', slug: 'guide-leads', tint: 'peach', width: 760, height: 485 },
    { name: 'עריכת האתר', slug: 'guide-site-editor', tint: 'blue', width: 708, height: 620 },
    { name: 'לדבר עם Lighty', slug: 'guide-lighty-chat', tint: 'lilac', width: 760, height: 605 },
    { name: 'הלקוחות', slug: 'guide-customers', tint: 'sand', width: 760, height: 612 },
    { name: 'ההתראות שלכם', slug: 'guide-owner-alerts', tint: 'blue', width: 760, height: 727 },
    { name: 'חיבור דומיין', slug: 'guide-connect-domain', tint: 'mint', width: 700, height: 300 },
  ],
  more: 'עוד מדריכים:',
  links: [
    { name: 'בניית אתר עם Lighty', slug: 'guide-build-a-site-with-lighty' },
    { name: 'ההגדרות', slug: 'guide-site-settings' },
    { name: 'הבלוג באתר', slug: 'guide-blog-with-lighty' },
  ],
};
