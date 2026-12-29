import { LANGS, X_DEFAULT_LANG, NATIVE_NAME, isRtl, pathFor, type Lang } from './languages';
import { aboutUrl, agentUrl, dashboardUrl, helpUrl, legalUrl, pricingUrl, registerUrl } from '../lib/crossLinks';
import { blogPath, otherBlogPath, sitesUrl } from '../lib/siteLinks';
import { profileUrls } from '../lib/socialProfiles.mjs';
import { DRAWN_IN, PRICES, priceText } from '../pricing/prices';
import { PAID_PLAN_IDS, type PaidPlanId } from '../pricing/types';

/**
 * LT-349: what each language's HTML carries before any script runs: the
 * title and description a search engine shows, the share card, and the links
 * between the versions. The title starts "Lightor | <the name as written in
 * that language>" (Erel), so a search for "לייטור" or "لايتور" finds it.
 * LT-800: at most 60 characters, so Google shows it whole (tests/seo-health).
 * Plain hyphens only: no em-dash anywhere users read (LT-350).
 */
export const ORIGIN = 'https://lightor.app';

export interface Seo {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogLocale: string;
  /** LT-732: the share picture in the language (public/og-image-<lang>.jpg). */
  image: string;
  imageAlt: string;
}

/**
 * LT-732: one share picture per language, the wizard's background behind the
 * language's headline and "your website in one conversation". New file names,
 * so WhatsApp and Facebook fetch them afresh; public/og-image.jpg stays for
 * the shares already made.
 */
const ogImage = (lang: Lang) => `${ORIGIN}/og-image-${lang}.jpg`;

export const SEO: Record<Lang, Seo> = {
  he: {
    title: 'Lightor | לייטור | אתר לכל עסק, אירוע או רעיון - עם AI',
    description:
      'לייטור בונה לך אתר מתוך שיחה עם Lighty: לעסק, לאירוע, דף נחיתה או אתר תדמית. האתר יכול לקבל תורים ופניות ולהציג מוצרים. מתחילים בחינם.',
    ogTitle: 'Lightor | לייטור - האתר שלך, תוך 60 שניות',
    ogDescription: 'Lighty בונה לך אתר משלך מתוך שיחה - לעסק, לאירוע, דף נחיתה או כל רעיון. מתחילים בחינם.',
    ogLocale: 'he_IL',
    image: ogImage('he'),
    imageAlt: 'Lighty, הדמות של לייטור, ליד הכותרת: האתר שלך, תוך 60 שניות',
  },
  en: {
    title: 'Lightor | An AI website for any business, event or idea',
    description:
      'Lightor builds your website from a conversation with Lighty: for a business, an event or a landing page. Take bookings and inquiries, show products. Start free.',
    ogTitle: 'Lightor - Your website, in 60 seconds',
    ogDescription: 'Lighty builds you a site of your own from a conversation - for a business, an event, a landing page or any idea. Start free.',
    ogLocale: 'en_US',
    image: ogImage('en'),
    imageAlt: 'Lighty, the Lightor character, next to the headline: your website, in 60 seconds',
  },
  ar: {
    title: 'Lightor | لايتور | موقع بالذكاء الاصطناعي لكل عمل وحدث وفكرة',
    description:
      'لايتور يبني لك موقعًا من محادثة مع Lighty: لعملك أو لحدث أو صفحة هبوط. يستقبل الحجوزات والاستفسارات ويعرض المنتجات. ابدأ مجانًا.',
    ogTitle: 'Lightor | لايتور - موقعك خلال 60 ثانية',
    ogDescription: 'Lighty يبني لك موقعك الخاص من محادثة - لعملك أو لحدث أو صفحة هبوط أو أي فكرة. ابدأ مجانًا.',
    ogLocale: 'ar_AR',
    image: ogImage('ar'),
    imageAlt: 'Lighty، شخصية لايتور، بجانب العنوان: موقعك خلال 60 ثانية',
  },
  fr: {
    title: "Lightor | Votre site avec l'IA : entreprise, événement, idée",
    description:
      "Lightor crée votre site à partir d'une conversation avec Lighty : entreprise, événement ou page d'atterrissage. Rendez-vous, demandes, produits. Gratuit.",
    ogTitle: 'Lightor - Votre site, en 60 secondes',
    ogDescription: "Lighty crée votre propre site à partir d'une conversation - pour une entreprise, un événement ou toute idée. Commencez gratuitement.",
    ogLocale: 'fr_FR',
    image: ogImage('fr'),
    imageAlt: 'Lighty, le personnage de Lightor, à côté du titre : votre site, en 60 secondes',
  },
  es: {
    title: 'Lightor | Sitio web con IA para todo negocio, evento o idea',
    description:
      'Lightor crea tu sitio a partir de una conversación con Lighty: para un negocio, un evento o una landing page. Reservas, consultas y productos. Empieza gratis.',
    ogTitle: 'Lightor - Tu sitio web, en 60 segundos',
    ogDescription: 'Lighty crea tu propio sitio a partir de una conversación - para un negocio, un evento, una landing page o cualquier idea. Empieza gratis.',
    ogLocale: 'es_ES',
    image: ogImage('es'),
    imageAlt: 'Lighty, el personaje de Lightor, junto al titular: tu sitio web, en 60 segundos',
  },
  // LT-793: the brand in Latin letters, and as it is written in Russian in the title.
  ru: {
    title: 'Lightor | Лайтор | Сайт с ИИ для бизнеса, события или идеи',
    description:
      'Lightor создаёт ваш сайт из разговора с Lighty: для бизнеса, мероприятия или лендинга. Онлайн-запись, заявки и товары. Начните бесплатно.',
    ogTitle: 'Lightor | Лайтор - ваш сайт за 60 секунд',
    ogDescription: 'Lighty создаст вам собственный сайт из разговора - для бизнеса, мероприятия, лендинга или любой идеи. Начните бесплатно.',
    ogLocale: 'ru_RU',
    image: ogImage('ru'),
    imageAlt: 'Lighty, персонаж Lightor, рядом с заголовком: ваш сайт за 60 секунд',
  },
};

/**
 * The crawlable summary in each language (the <noscript> block of
 * index.html): what a crawler that runs no script reads as the page, so it
 * must be in the page's language. Keep it in step with the hero and the
 * features copy.
 */
interface Summary {
  /** LT-800: drawn as an h2: the prerendered hero holds the page's one h1. */
  h1: string;
  intro: string;
  canTitle: string;
  // LT-565: and products, the fourth kind on the home page.
  can: [string, string, string, string];
  lightyTitle: string;
  lighty: [string, string, string, string];
  promo: string;
  links: {
    build: string;
    sites: string;
    blog: string;
    signIn: string;
    pricing: string;
    agent: string;
    support: string;
    about: string;
    privacy: string;
    terms: string;
    refund: string;
  };
}

export const SUMMARY: Record<Lang, Summary> = {
  he: {
    h1: 'לייטור - האתר שלכם תוך 60 שניות, עם Lighty',
    intro:
      'לייטור נותן לכל אחד אתר משלו - לעסק, לאירוע, לדף נחיתה או לכל רעיון. מספרים ל-Lighty, העוזר החכם, על מה האתר, ו-Lighty כותב את הטקסטים, בוחר עיצוב ומעלה את האתר לאוויר בכתובת lightor.app משלכם.',
    canTitle: 'מה האתר יכול לעשות',
    can: [
      'כל אתר: עמוד שמספר מי אתם ומה אתם מציעים, גלריה, המלצות ושאלות נפוצות, כפתורי וואטסאפ וטלפון, וכתובת משלכם בגוגל.',
      'קביעת תורים: לקוחות בוחרים שירות ושעה פנויה בעצמם, לפי השעות האמיתיות שלכם - כולל שיעורים וקבוצות - ומקבלים אישור ותזכורת ב-SMS או בוואטסאפ.',
      'קבלת פניות: טופס עם השאלות שלכם - להצעות מחיר, להרשמה או לחזרה טלפונית - כל פנייה במקום אחד עם סטטוס, והתראה מיידית.',
      'הצגת מוצרים: עמוד לכל מוצר עם תמונות, מחיר ותיאור. מעלים תמונה או כותבים כמה מילים, ו-Lighty כותב את המוצר, ופנייה על מוצר מגיעה עם המוצר שבחרו.',
    ],
    lightyTitle: 'Lighty, העוזר החכם',
    lighty: [
      'בונה את האתר מתוך שיחה.',
      'עורכים כל חלק באתר בלחיצה - לבד או עם Lighty.',
      'עונה על שאלות מתוך הנתונים שלכם: האתר, המוצרים, הפניות והתורים, ומציע לעשות את השינוי בשבילכם.',
      'עונה למבקרים באתר שלכם מתוך מה שכתוב בו: מוצרים ומחירים, שירותים, שעות ושאלות נפוצות.',
    ],
    promo:
      'כל אתר מקודם אורגנית: מנועי החיפוש מתעדכנים בכל שינוי, התוכן מסומן כך שמנועי חיפוש מבינים אותו, וכל אתר מקושר מ-lightor.app/sites. לייטור מתאים לעסקים, לאירועים, לדפי נחיתה ולכל רעיון. מתחילים בחינם, בלי התקנה, באנגלית, עברית, ערבית, צרפתית, ספרדית ורוסית.',
    links: {
      build: 'בונים אתר בחינם',
      sites: 'אתרים שנבנו עם לייטור',
      blog: 'בלוג',
      signIn: 'כניסה',
      pricing: 'מחירים',
      agent: 'סוכן וואטסאפ',
      support: 'עזרה ויצירת קשר',
      about: 'מי אנחנו',
      privacy: 'מדיניות פרטיות',
      terms: 'תנאי שימוש',
      refund: 'מדיניות החזרים',
    },
  },
  en: {
    h1: 'Lightor - your website in 60 seconds, built with Lighty',
    intro:
      'Lightor gives anyone a website of their own - for a business, an event, a landing page or any idea. You tell Lighty, its AI assistant, what the site is about, and Lighty writes the copy, picks a design and publishes the site at your own lightor.app address.',
    canTitle: 'What a site can do',
    can: [
      'Every site: a page about who you are and what you offer, a gallery, reviews and FAQ, WhatsApp and phone buttons, and your own address on Google.',
      'Take bookings: customers choose a service and a free slot themselves, from your real hours - classes and groups included - and get a confirmation and a reminder by text message or WhatsApp.',
      'Get inquiries: a form with your own questions - for quotes, sign-ups or call-backs - every inquiry in one place with its status, and an instant alert.',
      'Show products: a page for every product with pictures, a price and a description. Upload a picture or write a few words and Lighty writes the product, and an inquiry about a product comes with the product chosen.',
    ],
    lightyTitle: 'Lighty, the AI assistant',
    lighty: [
      'Builds your site from a conversation.',
      'Edit any part of your site with a click - by hand or with Lighty.',
      'Answers questions from your own data: your site, products, inquiries and bookings, and offers to make the change for you.',
      'Answers the visitors on your site from what it says: products and prices, services, hours and FAQs.',
    ],
    promo:
      'Every site is promoted organically: search engines are updated on every change, the content is marked up so search engines understand it, and each site is linked from lightor.app/en/sites. Lightor works for businesses, events, landing pages and any idea. It is free to start, needs no installation, and is available in English, Hebrew, Arabic, French, Spanish and Russian.',
    links: {
      build: 'Build your site free',
      sites: 'Sites built with Lightor',
      blog: 'Blog',
      signIn: 'Sign in',
      pricing: 'Pricing',
      agent: 'WhatsApp agent',
      support: 'Help and contact',
      about: 'About us',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      refund: 'Refund Policy',
    },
  },
  ar: {
    h1: 'لايتور - موقعك خلال 60 ثانية، مع Lighty',
    intro:
      'لايتور يمنح أي شخص موقعًا خاصًا به - لعمل أو حدث أو صفحة هبوط أو أي فكرة. تخبر Lighty، المساعد الذكي، عن موضوع موقعك، فيكتب Lighty النصوص ويختار التصميم وينشر الموقع على عنوانك الخاص في lightor.app.',
    canTitle: 'ماذا يستطيع الموقع أن يفعل',
    can: [
      'كل موقع: صفحة تعرّف بك وبما تقدّمه، ومعرض صور، وآراء وأسئلة شائعة، وأزرار واتساب وهاتف، وعنوانك الخاص على Google.',
      'استقبال الحجوزات: يختار العملاء الخدمة والموعد المتاح بأنفسهم، حسب ساعات عملك الحقيقية - بما في ذلك الدروس والمجموعات - ويتلقون تأكيدًا وتذكيرًا برسالة نصية أو عبر واتساب.',
      'استقبال الاستفسارات: نموذج بأسئلتك الخاصة - لعروض الأسعار أو التسجيل أو طلب اتصال - كل استفسار في مكان واحد مع حالته، وتنبيه فوري.',
      'عرض المنتجات: صفحة لكل منتج مع صور وسعر ووصف. ارفع صورة أو اكتب بضع كلمات وLighty يكتب المنتج، والاستفسار عن منتج يصل مع المنتج الذي اختاره.',
    ],
    lightyTitle: 'Lighty، المساعد الذكي',
    lighty: [
      'يبني موقعك من محادثة.',
      'عدّل أي جزء من موقعك بنقرة - بنفسك أو مع Lighty.',
      'يجيب عن الأسئلة من بياناتك: موقعك ومنتجاتك واستفساراتك وحجوزاتك، ويعرض أن يُجري التغيير بنفسه.',
      'يجيب زوار موقعك مما هو مكتوب فيه: المنتجات والأسعار والخدمات والساعات والأسئلة الشائعة.',
    ],
    promo:
      'كل موقع يحظى بترويج طبيعي: تُحدَّث محركات البحث مع كل تغيير، ويُوسَم المحتوى بحيث تفهمه محركات البحث، وكل موقع مرتبط من lightor.app/ar/sites. لايتور يناسب الأعمال والأحداث وصفحات الهبوط وأي فكرة. البدء مجاني، بلا تثبيت، ومتوفر بالإنجليزية والعبرية والعربية والفرنسية والإسبانية والروسية.',
    links: {
      build: 'أنشئ موقعك مجانًا',
      sites: 'مواقع بُنيت مع لايتور',
      blog: 'المدونة',
      signIn: 'تسجيل الدخول',
      pricing: 'الأسعار',
      agent: 'وكيل واتساب',
      support: 'المساعدة والتواصل',
      about: 'من نحن',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
      refund: 'سياسة الاسترداد',
    },
  },
  fr: {
    h1: 'Lightor - votre site en 60 secondes, créé avec Lighty',
    intro:
      "Lightor offre à chacun son propre site - pour une entreprise, un événement, une page d'atterrissage ou toute idée. Vous dites à Lighty, son assistant IA, de quoi parle le site, et Lighty rédige les textes, choisit un design et publie le site à votre propre adresse lightor.app.",
    canTitle: 'Ce que peut faire un site',
    can: [
      'Chaque site : une page qui dit qui vous êtes et ce que vous proposez, une galerie, des avis et une FAQ, des boutons WhatsApp et téléphone, et votre propre adresse sur Google.',
      'Prendre des rendez-vous : les clients choisissent eux-mêmes un service et un créneau libre, selon vos vrais horaires - cours et groupes compris - et reçoivent une confirmation et un rappel par SMS ou WhatsApp.',
      'Recevoir des demandes : un formulaire avec vos propres questions - pour des devis, des inscriptions ou des rappels - chaque demande au même endroit avec son statut, et une alerte immédiate.',
      'Présenter des produits : une page par produit, avec photos, prix et description. Ajoutez une photo ou quelques mots et Lighty rédige le produit, et une demande sur un produit arrive avec le produit choisi.',
    ],
    lightyTitle: "Lighty, l'assistant IA",
    lighty: [
      "Crée votre site à partir d'une conversation.",
      "Modifiez n'importe quelle partie de votre site en un clic - vous-même ou avec Lighty.",
      'Répond aux questions à partir de vos propres données : votre site, vos produits, vos demandes et vos rendez-vous, et propose de faire le changement pour vous.',
      "Répond aux visiteurs de votre site à partir de ce qu'il contient : produits et prix, services, horaires et questions fréquentes.",
    ],
    promo:
      "Chaque site est promu de façon organique : les moteurs de recherche sont informés de chaque modification, le contenu est balisé pour que les moteurs le comprennent, et chaque site est lié depuis lightor.app/fr/sites. Lightor convient aux entreprises, aux événements, aux pages d'atterrissage et à toute idée. Le démarrage est gratuit, sans installation, en anglais, hébreu, arabe, français, espagnol et russe.",
    links: {
      build: 'Créez votre site gratuitement',
      sites: 'Sites créés avec Lightor',
      blog: 'Blog',
      signIn: 'Connexion',
      pricing: 'Tarifs',
      agent: 'Agent WhatsApp',
      support: 'Aide et contact',
      about: 'Qui sommes-nous',
      privacy: 'Politique de confidentialité',
      terms: "Conditions d'utilisation",
      refund: 'Politique de remboursement',
    },
  },
  es: {
    h1: 'Lightor - tu sitio web en 60 segundos, creado con Lighty',
    intro:
      'Lightor le da a cualquiera un sitio web propio - para un negocio, un evento, una landing page o cualquier idea. Le cuentas a Lighty, su asistente de IA, de qué trata el sitio, y Lighty escribe los textos, elige un diseño y publica el sitio en tu propia dirección de lightor.app.',
    canTitle: 'Lo que puede hacer un sitio',
    can: [
      'Cada sitio: una página sobre quién eres y qué ofreces, una galería, reseñas y preguntas frecuentes, botones de WhatsApp y teléfono, y tu propia dirección en Google.',
      'Recibir reservas: los clientes eligen ellos mismos un servicio y un horario libre, según tu horario real - clases y grupos incluidos - y reciben una confirmación y un recordatorio por SMS o WhatsApp.',
      'Recibir consultas: un formulario con tus propias preguntas - para presupuestos, inscripciones o llamadas - cada consulta en un solo lugar con su estado, y un aviso al instante.',
      'Mostrar productos: una página para cada producto con fotos, precio y descripción. Sube una foto o escribe unas palabras y Lighty redacta el producto, y una consulta sobre un producto llega con el producto elegido.',
    ],
    lightyTitle: 'Lighty, el asistente de IA',
    lighty: [
      'Crea tu sitio a partir de una conversación.',
      'Edita cualquier parte de tu sitio con un clic - tú mismo o con Lighty.',
      'Responde preguntas con tus propios datos: tu sitio, productos, consultas y reservas, y se ofrece a hacer el cambio por ti.',
      'Responde a los visitantes de tu sitio con lo que dice: productos y precios, servicios, horario y preguntas frecuentes.',
    ],
    promo:
      'Cada sitio se promociona de forma orgánica: los buscadores se actualizan con cada cambio, el contenido está marcado para que los buscadores lo entiendan, y cada sitio está enlazado desde lightor.app/es/sites. Lightor sirve para negocios, eventos, landing pages y cualquier idea. Empezar es gratis, sin instalación, en inglés, hebreo, árabe, francés, español y ruso.',
    links: {
      build: 'Crea tu sitio gratis',
      sites: 'Sitios creados con Lightor',
      blog: 'Blog',
      signIn: 'Iniciar sesión',
      pricing: 'Precios',
      agent: 'Agente de WhatsApp',
      support: 'Ayuda y contacto',
      about: 'Quiénes somos',
      privacy: 'Política de privacidad',
      terms: 'Términos del servicio',
      refund: 'Política de reembolso',
    },
  },
  ru: {
    h1: 'Lightor - ваш сайт за 60 секунд, вместе с Lighty',
    intro:
      'Lightor даёт каждому собственный сайт - для бизнеса, мероприятия, лендинга или любой идеи. Вы рассказываете Lighty, ИИ-помощнику, о чём сайт, а Lighty пишет тексты, подбирает дизайн и публикует сайт по вашему собственному адресу на lightor.app.',
    canTitle: 'Что умеет сайт',
    can: [
      'Любой сайт: страница о том, кто вы и что предлагаете, галерея, отзывы и частые вопросы, кнопки WhatsApp и звонка и собственный адрес в Google.',
      'Онлайн-запись: клиенты сами выбирают услугу и свободное время по вашему реальному графику - включая занятия и группы - и получают подтверждение и напоминание по SMS или в WhatsApp.',
      'Заявки: форма с вашими вопросами - для расчёта стоимости, регистраций или обратных звонков - все заявки в одном месте со статусом и мгновенное уведомление.',
      'Товары: страница для каждого товара с фото, ценой и описанием. Загрузите фото или напишите пару слов, и Lighty создаст товар, а заявка по товару придёт вместе с выбранным товаром.',
    ],
    lightyTitle: 'Lighty, ИИ-помощник',
    lighty: [
      'Создаёт сайт из разговора.',
      'Любую часть сайта можно изменить в один клик - самостоятельно или с Lighty.',
      'Отвечает на вопросы по вашим данным: сайт, товары, заявки и записи, и предлагает сделать изменение за вас.',
      'Отвечает посетителям вашего сайта по тому, что на нём написано: товары и цены, услуги, часы работы и частые вопросы.',
    ],
    promo:
      'Каждый сайт продвигается органически: поисковые системы узнают о каждом изменении, содержание размечено так, чтобы поисковики его понимали, и на каждый сайт ведёт ссылка с lightor.app/ru/sites. Lightor подходит для бизнеса, мероприятий, лендингов и любой идеи. Начать можно бесплатно, без установки, на английском, иврите, арабском, французском, испанском и русском.',
    links: {
      build: 'Создать сайт бесплатно',
      sites: 'Сайты, созданные на Lightor',
      blog: 'Блог (на английском)',
      signIn: 'Войти',
      pricing: 'Цены',
      agent: 'WhatsApp-агент',
      support: 'Помощь и контакты',
      about: 'О нас',
      privacy: 'Политика конфиденциальности',
      terms: 'Условия использования',
      refund: 'Политика возврата',
    },
  },
};

/** LT-944: the paid plans as the home's data names them, and what each includes. `extra`: the price of a booking past those. */
const PLAN_OFFERS: Record<PaidPlanId, { name: string; includes: (extra: string) => string }> = {
  plus: { name: 'Lightor+', includes: () => 'with up to 200 appointments a month' },
  pro: { name: 'Lightor Pro', includes: (extra) => `with 500 appointments a month included; extra appointments ${extra} each, only if switched on` },
  max: { name: 'Lightor Max', includes: (extra) => `with 800 appointments a month included; extra appointments ${extra} each, only if switched on` },
};

/**
 * LT-944: what the home's data says Lightor costs: the very prices its answer
 * and its language's pricing page are drawn with (shekels, or US dollars in
 * English, French and Spanish), each with the address of that pricing page.
 */
const offersOf = (lang: Lang): object[] => {
  const { plans, extra } = PRICES[DRAWN_IN[lang]];
  const priceCurrency = plans.plus.month.currency;
  const written = (amount: number) => priceText({ amount, currency: priceCurrency }, 'en');
  return [
    { '@type': 'Offer', price: '0', priceCurrency, description: 'Free to start, with 60 days of Lightor+ for every new account that confirms a phone number' },
    ...PAID_PLAN_IDS.map((id) => {
      const { name, includes } = PLAN_OFFERS[id];
      const { month, year } = plans[id];
      const price = String(month.amount / 100);
      return {
        '@type': 'Offer',
        name,
        price,
        priceCurrency,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price,
          priceCurrency,
          referenceQuantity: { '@type': 'QuantitativeValue', value: '1', unitCode: 'MON' },
        },
        url: pricingUrl(lang, ORIGIN),
        description: `${name} subscription: ${written(month.amount)} a month, or ${written(year.amount)} a year, ${includes(written(extra))}`,
      };
    }),
  ];
};

/** The brand as written in the scripts we speak, for structured data. */
export const BRAND_ALTERNATE_NAMES = ['לייטור', 'لايتور', 'Лайтор'];

/** Text inside an HTML tag or attribute. */
export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * The hreflang links every version carries: itself, the rest, and x-default.
 * LT-921: x-default is English (/en/), the main market's language; Hebrew
 * stays the root (/) under hreflang="he".
 */
export const hreflangLinks = (): string =>
  [
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${ORIGIN}${pathFor(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${ORIGIN}${pathFor(X_DEFAULT_LANG)}" />`,
  ].join('\n    ');

/**
 * The <noscript> block in `lang`, with links to the page in every other
 * language. `blogLangs`: the languages whose blog the build links (LT-715,
 * vite.config.ts); the others link the Hebrew blog (LT-793: Russian the English one).
 */
export const summaryHtml = (lang: Lang, blogLangs: readonly string[] = ['he']): string => {
  const sum = SUMMARY[lang];
  const li = (items: readonly string[]) => items.map((item) => `<li>${esc(item)}</li>`).join('\n          ');
  const links: [string, string][] = [
    // LT-710: the wizard and the dashboard in the page's language, and
    // since LT-1012 the documents too.
    [registerUrl(lang), sum.links.build],
    [sitesUrl(lang), sum.links.sites],
    [`${ORIGIN}${blogPath(lang, blogLangs) ?? otherBlogPath(lang, blogLangs)}`, sum.links.blog],
    [dashboardUrl(lang), sum.links.signIn],
    [pricingUrl(lang, ORIGIN), sum.links.pricing],
    [agentUrl(lang, ORIGIN), sum.links.agent],
    [helpUrl(lang, ORIGIN), sum.links.support],
    [aboutUrl(lang, ORIGIN), sum.links.about],
    [legalUrl('privacy', lang, ORIGIN), sum.links.privacy],
    [legalUrl('terms', lang, ORIGIN), sum.links.terms],
    [legalUrl('refund', lang, ORIGIN), sum.links.refund],
  ];
  const others = LANGS.filter((l) => l !== lang).map(
    (l) => `<a href="${ORIGIN}${pathFor(l)}" hreflang="${l}" lang="${l}">${esc(NATIVE_NAME[l])}</a>`,
  );
  return `<noscript>
      <main>
        <h2>${esc(sum.h1)}</h2>
        <p>${esc(sum.intro)}</p>
        <h2>${esc(sum.canTitle)}</h2>
        <ul>
          ${li(sum.can)}
        </ul>
        <h2>${esc(sum.lightyTitle)}</h2>
        <ul>
          ${li(sum.lighty)}
        </ul>
        <p>${esc(sum.promo)}</p>
        <p>
          ${links.map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join(' &middot;\n          ')}
        </p>
        <p>
          ${others.join(' &middot;\n          ')}
        </p>
      </main>
    </noscript>`;
};

/**
 * The built page in `lang`: the <html> lang/dir, the title, the description,
 * the canonical URL, the share card, the hreflang links, the crawlable
 * summary, the social profiles (LT-773), the contact page's address (LT-1012)
 * and the prices in the data (LT-944): everything a crawler reads before
 * scripts. `html` is the Hebrew build (index.html).
 */
export const localizeHtml = (html: string, lang: Lang, blogLangs: readonly string[] = ['he']): string => {
  const seo = SEO[lang];
  const url = `${ORIGIN}${pathFor(lang)}`;
  const set = (re: RegExp, value: string) => {
    if (!re.test(html)) throw new Error(`LT-349: ${re} not found in index.html`);
    // A function, so a "$" in the value (a price in dollars) is only a "$".
    html = html.replace(re, () => value);
  };
  set(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${lang}" dir="${isRtl(lang) ? 'rtl' : 'ltr'}">`);
  set(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`);
  set(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(seo.description)}" />`);
  set(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />\n    ${hreflangLinks()}`);
  set(/<meta property="og:locale" content="[^"]*" \/>/, [
    `<meta property="og:locale" content="${seo.ogLocale}" />`,
    ...LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${SEO[l].ogLocale}" />`),
  ].join('\n    '));
  set(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  set(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(seo.ogTitle)}" />`);
  set(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(seo.ogDescription)}" />`);
  set(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${seo.image}" />`);
  set(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${esc(seo.imageAlt)}" />`);
  set(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(seo.ogTitle)}" />`);
  set(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(seo.ogDescription)}" />`);
  set(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${seo.image}" />`);
  set(/<noscript>[\s\S]*?<\/noscript>/, summaryHtml(lang, blogLangs));
  // LT-773: the Organization's social profiles, Hebrew or English by the page's language.
  set(/"sameAs": \[\n/, `"sameAs": [\n${profileUrls(lang).map((href) => `          ${JSON.stringify(href)},\n`).join('')}`);
  // LT-1012: the Organization's contact page, in the page's language.
  set(/"url": "https:\/\/lightor\.app\/support\.html"/, `"url": ${JSON.stringify(helpUrl(lang, ORIGIN))}`);
  // LT-944: what the plans cost, and the same currency on the free phone apps.
  set(/"offers": \[\]/, `"offers": [\n${offersOf(lang).map((offer) => `          ${JSON.stringify(offer)}`).join(',\n')}\n        ]`);
  set(/"price": "0", "priceCurrency": "ILS"/g, `"price": "0", "priceCurrency": "${PRICES[DRAWN_IN[lang]].plans.plus.month.currency}"`);
  return html;
};
