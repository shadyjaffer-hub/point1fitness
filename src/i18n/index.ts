import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en/common.json';
import arJson from './ar/common.json';
import { DEFAULT_LANGUAGE, LANGUAGES, isLanguage, type Language } from './languages';

// Compile-time check: Arabic must have every key English has.
const ar: typeof en = arJson;

export const resources = {
  en: { common: en },
  ar: { common: ar },
} as const;

const STORAGE_KEY = 'p1f.language';

function storedLanguage(): Language | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isLanguage(value) ? value : null;
  } catch {
    return null; // storage unavailable (private mode, blocked cookies)
  }
}

function applyToDocument(language: string) {
  const root = document.documentElement;
  root.lang = language;
  root.dir = i18n.dir(language);
  document.title = i18n.t('app.name');
}

void i18n.use(initReactI18next).init({
  resources,
  lng: storedLanguage() ?? DEFAULT_LANGUAGE,
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: [...LANGUAGES],
  defaultNS: 'common',
  ns: ['common'],
  initAsync: false,
  interpolation: { escapeValue: false }, // React already escapes rendered text
});

applyToDocument(i18n.language);

i18n.on('languageChanged', (language) => {
  applyToDocument(language);
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // storage unavailable: the choice just won't persist across visits
  }
});

export default i18n;
