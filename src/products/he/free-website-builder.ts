import { FREE_60 } from './shared';
import type { ProductWords } from '../types';

/** Building a site with AI, /free-website-builder/. Its facts: blog/FACTS.md, "Building the site". */
const freeWebsiteBuilder: ProductWords = {
  top: {
    h1: 'בניית אתר ‹בחינם עם AI›',
    sub: 'בעברית, תוך דקה',
    lead: 'מספרים ל-Lighty על העסק או על הרעיון במילים פשוטות. הוא כותב, מעצב ומציג אתר בכתובת משלכם.',
    sites: 'לאתרים שנבנו ב-Lightor',
    first: ['site-bar', 'site-top'],
    second: 'wizard-top',
    said: { title: 'כתבו ל-Lighty', text: 'אני רוני, מדריכת פילאטיס. אני רוצה שאנשים יוכלו לקבוע שיעור באתר.' },
  },
  parts: [
    {
      kind: 'steps',
      title: 'ככה זה עובד',
      steps: [
        { tint: 'lavender', title: 'מספרים', text: 'על העסק, האירוע או הרעיון, או לוחצים על נקודת התחלה', shot: 'wizard-words' },
        { tint: 'mint', title: 'Lighty בונה', text: 'כותב את הטקסטים ובוחר עיצוב', shot: ['wizard-building', 'wizard-wait'] },
        { tint: 'peach', title: 'האתר מוכן', text: 'בערך תוך דקה. משהו לא מדויק? כותבים מה לשנות', shot: 'site-ready' },
        { tint: 'blue', title: 'רוצים עיצוב אחר?', text: 'הכפתור "עיצוב מחדש" מציג את אותו אתר אחרת', shot: 'wizard-redesign' },
        { tint: 'sand', title: 'נרשמים בחינם', text: 'עם גוגל או פייסבוק, או עם מייל וקוד. לא צריך טלפון', shot: 'wizard-signup' },
        { tint: 'lilac', title: 'עורכים ומפרסמים', text: 'לוחצים על כל טקסט, תמונה או חלק, ומשנים', shot: 'editor-sections' },
      ],
    },
    {
      kind: 'cards',
      title: 'אילו אתרים אפשר לבנות',
      cards: [
        [
          {
            tint: 'mint',
            title: 'אתר שמקבל תורים',
            text: 'Lighty יוצר גם את השירותים ואת המקומות בשיעורים.',
            shot: '/showcase/noga-nails.webp',
            go: { text: 'מערכת התורים', to: '/booking-system/' },
          },
          {
            tint: 'peach',
            title: 'אתר שאוסף פניות',
            text: 'להצעות מחיר או להרשמה, עם השאלות שלכם.',
            shot: '/showcase/or-rach.webp',
            go: { text: 'מערכת הלידים', to: '/leads-system/' },
          },
          {
            tint: 'sand',
            title: 'חנות',
            text: 'עמוד לכל מוצר, ועד 5 מוצרים לדוגמה שמחליפים בשלכם.',
            shot: 'shop-grid',
            go: { text: 'חנות אינטרנטית', to: '/online-store/' },
          },
        ],
        {
          tint: 'lavender',
          look: 'wide',
          title: 'כמעט כל דבר אחר',
          text: 'אתר לעסק, אתר תדמית, דף נחיתה, אירוע, סדנה, קורס או פרויקט אישי.',
          shot: '/showcase/neshima-yoga.webp',
          beside: '/showcase/balonim-vesimcha.webp',
          points: [
            '**הכול ניתן לשינוי.** חלקים, סדר, צבעים, גופנים וכפתורים, ואפילו כל העיצוב בלחיצה.',
            '**שש שפות.** עברית, אנגלית, ערבית, צרפתית, ספרדית ורוסית.',
            '**תפריט נגישות והצהרת נגישות** בכל אתר.',
            '**כתובת משלכם,** לפי שם העסק: noga-nails.lightor.app. משנים אותה בהגדרות.',
          ],
          go: { text: 'לאתרים שנבנו ב-Lightor', to: 'sites' },
        },
      ],
    },
    {
      kind: 'plans',
      title: 'מה כולל המסלול החינמי, ומה מוסיפים האחרים',
      rows: [
        { name: 'תורים בחודש', plans: ['15', '200', '500', '800'] },
        { name: 'פניות בחודש', plans: ['15', '200', 'בלי הגבלה', 'בלי הגבלה'] },
        { name: 'סוגי שירותים', plans: ['3', 'בלי הגבלה', 'בלי הגבלה', 'בלי הגבלה'] },
        { name: 'מוצרים', plans: ['5', '15', '100', '1,000'] },
        { name: 'תמונות AI בחודש', plans: ['5', '10', '40', '100'] },
        { name: 'בנייה מחדש בחודש', plans: ['3', '20', '20', '20'] },
        { name: 'דומיין משלכם', plans: [false, true, true, true] },
        { name: 'בלי התג "נבנה עם Lightor"', plans: [false, true, true, true] },
        { name: 'Lighty עונה למבקרים', plans: [false, true, true, true] },
        { name: 'בלוג באתר', plans: [false, false, true, true] },
      ],
      notes: [
        FREE_60,
        { text: '**רוצים לקבל תשלומים?** מקדמה, מחיר מלא או מוצרים, עם תוספת ב-{il.payMonth} לחודש בכל מסלול ועוד {il.paySetup} הקמה.', go: { text: 'אתר עם סליקה', to: '/website-with-payments/' } },
      ],
      drawer: {
        title: 'ומה עם אישורים ותזכורות?',
        points: [
          'אישור ללקוח על כל תור, ב-SMS או בוואטסאפ, בכל מסלול.',
          'תזכורת בבוקר התור מ-Lightor+, וגם כשעה לפני ב-Pro וב-Max.',
          'כשמגיעים למכסה במסלול החינמי, האתר מציג כפתורי חיוג ווואטסאפ עד החודש הבא.',
        ],
      },
    },
    {
      kind: 'start',
      found: {
        title: 'כדי שימצאו את האתר',
        text: 'Lightor מכינה כל אתר לחיפוש בגוגל ובמנועי חיפוש של AI, גם במסלול החינמי.',
        points: [
          '**נתונים מובנים** עם פרטי העסק, השירותים והמוצרים.',
          '**מפת אתר** לכל אתר.',
          '**הודעה על שינויים** לבינג ולמנועי חיפוש נוספים, לא לגוגל.',
          '**פתוח לסורקים** של מנועי חיפוש מבוססי AI.',
          '**קישור לאתר** מהעמוד של האתרים שנבנו ב-Lightor.',
        ],
      },
      how: {
        title: 'איך מתחילים',
        lead: 'מספרים, ו-Lighty בונה',
        lighty: 'cast',
        steps: [
          { title: 'כותבים כמה משפטים', text: 'שם, מה אתם עושים ואיפה.' },
          { title: 'האתר מוכן בערך בדקה', text: 'עם טקסטים, עיצוב ותמונות.' },
          { title: 'נרשמים בחינם ומפרסמים', text: 'בלי ידע טכני ובלי התקנה.' },
        ],
      },
    },
  ],
  faq: {
    title: 'שאלות על בניית אתר',
    items: [
      { q: 'יש בונה אתרים בחינם בעברית?', a: 'כן. Lightor בונה אתרים עם AI בעברית, עם מסלול חינמי שלא מוגבל בזמן: כותבים ל-Lighty על העסק או על הרעיון, והאתר מוכן בערך תוך דקה.' },
      { q: 'האם אתר בחינם מופיע בגוגל?', a: 'הוא יכול להופיע. גם אתר במסלול החינמי פתוח לגוגל ולמנועי חיפוש של AI, עם מפת אתר ונתונים מובנים.' },
      { q: 'אפשר לקבל דומיין לאתר בחינם?', a: 'במסלול החינמי מקבלים כתובת שמסתיימת ב-lightor.app. דומיין משלכם מחברים במסלולים בתשלום, וגם ב-60 הימים בחינם. קונים אותו אצל רשם דומיינים, לא דרך Lightor.' },
      { q: 'כמה זמן לוקח לבנות אתר?', a: 'אתר ראשון מוכן בערך תוך דקה. אחר כך משנים טקסטים, תמונות ועיצוב בקצב שלכם.' },
      { q: 'מה ההבדל בין בניית אתר באמצעות AI לבין תבנית?', a: 'בתבנית בוחרים עיצוב וממלאים לבד את כל הטקסטים. כאן Lighty כותב ומעצב לפי מה שסיפרתם, ואתם רק מתקנים.' },
    ],
  },
  more: [
    { tint: 'lavender', title: 'דף נחיתה', text: 'הצעה אחת, כפתור אחד', to: '/landing-page/' },
    { tint: 'mint', title: 'מערכת תורים', text: 'קביעת תורים אונליין', to: '/booking-system/' },
    { tint: 'peach', title: 'חנות אונליין', text: 'מוצרים, סל והזמנות', to: '/online-store/' },
    { tint: 'blue', title: 'סוכן וואטסאפ', text: 'עונה ללקוחות שלכם', to: 'agent' },
  ],
  reads: [
    { text: 'איך בונים אתר בלייטור, צעד אחר צעד', post: 'guide-build-a-site-with-lighty' },
    { text: 'איך לבנות אתר אינטרנט: 7 שלבים', post: 'how-to-build-a-website' },
    { text: 'מה זה דף נחיתה, ומתי צריך אחד', post: 'what-is-landing-page' },
  ],
};

export default freeWebsiteBuilder;
