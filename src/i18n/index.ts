import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en } from './en';
import { mr } from './mr';

const STORAGE_KEY = 'taskoo_lang';

const getInitialLanguage = (): 'en' | 'mr' => {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'mr' || param === 'en') {
      return param;
    }
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'mr' || saved === 'en') {
      return saved;
    }
  }
  return 'en';
};

const initialLang = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    mr: { translation: mr },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLang;
}

i18n.on('languageChanged', (lng) => {
  const normalized = lng === 'mr' ? 'mr' : 'en';
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, normalized);
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalized;
  }
});

export default i18n;
