import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en';
import he from './locales/he';
import ar from './locales/ar';
import fr from './locales/fr';
import es from './locales/es';
import ru from './locales/ru';
import { LANGS, DEFAULT_LANG, langFromPath, type Lang } from './languages';
import { keepPlus } from '../pricing/prices';

/** LT-960: every "Lightor+" of a right-to-left page is printed with its plus in place. Data for search engines takes the marks out again (plain). */
const texts = <T>(locale: T, lang: Lang): T =>
  JSON.parse(JSON.stringify(locale), (_key, value) => (typeof value === 'string' ? keepPlus(value, lang) : value));

// LT-349: the language is the address (/ is Hebrew, /en/, /ar/, /fr/, /es/, /ru/),
// never the browser's setting: the HTML at each address is already in its
// language (title, description, lang/dir), and a page that switched to the
// visitor's language after loading would show a crawler one language and a
// person another. The switcher in the navbar is a plain link to the other
// address.
i18n
  .use(initReactI18next)
  .init({
    resources: {
      he: { translation: texts(he, 'he') },
      en: { translation: en },
      ar: { translation: texts(ar, 'ar') },
      fr: { translation: fr },
      es: { translation: es },
      ru: { translation: ru }
    },
    lng: typeof window === 'undefined' ? DEFAULT_LANG : langFromPath(window.location.pathname),
    supportedLngs: [...LANGS],
    // LT-793: a key missing in Russian reads English, never Hebrew; the
    // other languages keep Hebrew as before.
    fallbackLng: { ru: ['en'], default: [DEFAULT_LANG] },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
