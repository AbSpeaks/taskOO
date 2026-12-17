import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en } from './en';
import { mr } from './mr';
import { hi } from './hi';

export type AppLanguage = 'mr' | 'hi' | 'en';

const STORAGE_KEY = 'taskoo_lang';

export const hasSavedLanguageChoice = (): boolean => {
  if (typeof window === 'undefined') return true;
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'mr' || param === 'hi' || param === 'en') {
    return true;
  }
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'mr' || saved === 'hi' || saved === 'en';
};

const getInitialLanguage = (): AppLanguage => {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'mr' || param === 'hi' || param === 'en') {
      return param;
    }
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'mr' || saved === 'hi' || saved === 'en') {
      return saved;
    }
  }
  return 'mr';
};

const initialLang = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    mr: { translation: mr },
    hi: { translation: hi },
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
  const normalized: AppLanguage = lng === 'mr' ? 'mr' : lng === 'hi' ? 'hi' : 'en';
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, normalized);
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalized;
  }
});

export default i18n;
