import type { BlogLang } from './types';

/** LT-766: the wizard opened on an entry (`?for=shop`, `?for=booking`, lightor-register LT-736), after the page's `?lang=`. */
export const withEntry = (registerUrl: string, entry?: 'shop' | 'booking'): string => (entry ? `${registerUrl}&for=${entry}` : registerUrl);

/**
 * LT-715: the blog's own words, in each of its languages. The posts are
 * written in their language (blog/posts, blog/en/posts, blog/ar/posts); these
 * are the words around them: the index, the byline, the closing box and the
 * buttons. A page's <head> says its words in scripts/blog/languages.mjs.
 *
 * Hebrew is word for word what the blog said before LT-715. Plain "-" only,
 * never an em-dash (LT-350).
 */
export interface BlogWords {
  dir: 'rtl' | 'ltr';
  /** The language's home page, before its section anchors ("/#how"). */
  home: string;
  /** The language's blog. */
  blog: string;
  /** LT-710: the wizard opens in the page's language. */
  registerUrl: string;
  /** The sites built with Lightor, in the language where there is a page for it. */
  sitesUrl: string;
  crumbs: { label: string; home: string; blog: string };
  /** "6 דקות קריאה": the number and the words around it, as separate pieces. */
  minutes: (n: number) => (string | number)[];
  byline: string;
  /** Before an update's date, after the publish date. */
  updated: string;
  /** A guide's line: before and after the day its steps were checked. */
  verified: [string, string];
  /** Before the photographer's name. */
  photoBy: string;
  toc: string;
  related: string;
  guideChip: string;
  video: { play: string; pause: string; replay: string; caption: string };
  cta: { title: string; text: string; button: string; sites: string };
  /** LT-698, LT-766: a landing page's own words around its text. */
  landing: { button: string; sites: string; phones: string; phoneAlt: (name: string) => string; related: string };
  /** LT-1027: the blog's page, by subjects (BlogIndex.tsx). Their names are in subjects.mjs. */
  index: {
    title: string;
    intro: string;
    /** The tiles at the top, for a screen reader. */
    board: string;
    /** What a subject has, on its tile: articles, or guides. */
    articles: (n: number) => string;
    guides: (n: number) => string;
    /** What a drawer keeps, on its line. */
    more: (n: number) => string;
    moreGuides: (n: number) => string;
    guidesIntro: string;
    /** On the pictures of the two newest articles. */
    fresh: string;
  };
}

/** Arabic counts with the noun's dual and plural: one, two, 3-10, 11 and up. */
const arCount = (n: number, one: string, two: string, few: string, many: string): string =>
  n === 1 ? one : n === 2 ? two : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? few : many}`;

export const WORDS: Record<BlogLang, BlogWords> = {
  he: {
    dir: 'rtl',
    home: '/',
    blog: '/blog/',
    registerUrl: 'https://register.lightor.app/?lang=he',
    sitesUrl: '/sites',
    crumbs: { label: 'פירורי לחם', home: 'לייטור', blog: 'בלוג' },
    minutes: (n) => [n, ' דקות קריאה'],
    byline: 'צוות לייטור',
    updated: ' · עודכן ב-',
    verified: ['כל שלב במדריך נבדק במערכת עצמה ב-', '.'],
    photoBy: 'צילום: ',
    toc: 'בכתבה',
    related: 'להמשך קריאה',
    guideChip: 'מדריך ללייטור',
    video: { play: 'הפעלת הסרטון', pause: 'עצירת הסרטון', replay: 'הפעלה מההתחלה', caption: 'סרטון קצר, בלי קול, מהמסכים של Lightor' },
    cta: {
      title: 'האתר שלכם, תוך 60 שניות',
      text: 'מספרים ל-Lighty על העסק במילים פשוטות, והוא בונה את האתר - עם קביעת תורים או טופס לידים, תזכורות ללקוחות וכתובת משלכם. ללא אשראי וללא התחייבות.',
      button: 'לבניית האתר שלי - בחינם',
      sites: 'לראות אתרים שנבנו',
    },
    landing: {
      button: 'לבניית האתר שלי - בחינם',
      sites: 'לראות אתרים שנבנו',
      phones: 'אתרים שנבנו עם לייטור',
      phoneAlt: (name) => `האתר של ${name} בטלפון`,
      related: 'כתבות שכדאי לקרוא',
    },
    index: {
      title: 'הבלוג של Lightor',
      intro: 'מדריכים קצרים ומעשיים. על מה תרצו לקרוא?',
      board: 'נושאים',
      articles: (n) => (n === 1 ? 'כתבה אחת' : `${n} כתבות`),
      guides: (n) => (n === 1 ? 'מדריך אחד' : `${n} מדריכים`),
      more: (n) => (n === 1 ? 'עוד כתבה אחת' : `עוד ${n} כתבות`),
      moreGuides: (n) => (n === 1 ? 'עוד מדריך אחד' : `עוד ${n} מדריכים`),
      guidesIntro: 'צעד אחר צעד, עם צילומי מסך מהמערכת עצמה.',
      fresh: 'חדש',
    },
  },
  en: {
    dir: 'ltr',
    home: '/en/',
    blog: '/en/blog/',
    registerUrl: 'https://register.lightor.app/?lang=en',
    sitesUrl: '/en/sites',
    crumbs: { label: 'Breadcrumb', home: 'Lightor', blog: 'Blog' },
    minutes: (n) => [n, ' min read'],
    byline: 'Lightor team',
    updated: ' · Updated ',
    verified: ['Every step in this guide was checked in Lightor itself on ', '.'],
    photoBy: 'Photo: ',
    toc: 'In this article',
    related: 'Keep reading',
    guideChip: 'Lightor guide',
    video: { play: 'Play the video', pause: 'Pause the video', replay: 'Play from the start', caption: "A short silent clip of Lightor's screens" },
    cta: {
      title: 'Your website, in 60 seconds',
      text: 'Tell Lighty about your business in plain words, and he builds the site - with online booking or an inquiry form and an address of your own. No credit card, no commitment.',
      button: 'Build my site - free',
      sites: 'See sites we built',
    },
    landing: {
      button: 'Build my site - free',
      sites: 'See sites we built',
      phones: 'Sites built with Lightor',
      phoneAlt: (name) => `${name}'s site on a phone`,
      related: 'Worth reading next',
    },
    index: {
      title: 'The Lightor blog',
      intro: 'Short, practical guides. What would you like to read about?',
      board: 'Topics',
      articles: (n) => (n === 1 ? '1 article' : `${n} articles`),
      guides: (n) => (n === 1 ? '1 guide' : `${n} guides`),
      more: (n) => (n === 1 ? '1 more article' : `${n} more articles`),
      moreGuides: (n) => (n === 1 ? '1 more guide' : `${n} more guides`),
      guidesIntro: 'Step by step, with screenshots from Lightor itself.',
      fresh: 'New',
    },
  },
  ar: {
    dir: 'rtl',
    home: '/ar/',
    blog: '/ar/blog/',
    registerUrl: 'https://register.lightor.app/?lang=ar',
    sitesUrl: '/ar/sites',
    crumbs: { label: 'مسار التنقل', home: 'لايتور', blog: 'المدونة' },
    minutes: (n) => [`مدة القراءة: ${arCount(n, 'دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة')}`],
    byline: 'فريق لايتور',
    updated: ' · حُدّث في ',
    verified: ['جُرّبت كل خطوة في هذا الدليل في لايتور نفسه في ', '.'],
    photoBy: 'تصوير: ',
    toc: 'في هذا المقال',
    related: 'تابعوا القراءة',
    guideChip: 'دليل لايتور',
    video: { play: 'تشغيل الفيديو', pause: 'إيقاف الفيديو', replay: 'التشغيل من البداية', caption: 'فيديو قصير بلا صوت من شاشات Lightor' },
    cta: {
      title: 'موقعكم خلال 60 ثانية',
      text: 'أخبروا Lighty عن عملكم بكلمات بسيطة، وهو يبني الموقع - مع حجز المواعيد أو نموذج للاستفسارات، وعنوان خاص بكم. بدون بطاقة ائتمان وبدون التزام.',
      button: 'ابنوا موقعكم مجانًا',
      sites: 'شاهدوا مواقع بنيناها',
    },
    landing: {
      button: 'ابنوا موقعكم مجانًا',
      sites: 'شاهدوا مواقع بنيناها',
      phones: 'مواقع بُنيت مع لايتور',
      phoneAlt: (name) => `موقع ${name} على الهاتف`,
      related: 'مقالات تستحق القراءة',
    },
    index: {
      title: 'مدونة لايتور',
      intro: 'أدلة قصيرة وعملية. ماذا تودون أن تقرؤوا؟',
      board: 'المواضيع',
      articles: (n) => arCount(n, 'مقال واحد', 'مقالان', 'مقالات', 'مقالًا'),
      guides: (n) => arCount(n, 'دليل واحد', 'دليلان', 'أدلة', 'دليلًا'),
      more: (n) => arCount(n, 'مقال آخر', 'مقالان آخران', 'مقالات أخرى', 'مقالًا آخر'),
      moreGuides: (n) => arCount(n, 'دليل آخر', 'دليلان آخران', 'أدلة أخرى', 'دليلًا آخر'),
      guidesIntro: 'خطوة بخطوة، مع صور شاشة من لايتور نفسه.',
      fresh: 'جديد',
    },
  },
};
