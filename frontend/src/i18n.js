import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTran from './locales/en/translation.json';
import hiTran from './locales/hi/translation.json';
import mrTran from './locales/mr/translation.json';
import bnTran from './locales/bn/translation.json';
import guTran from './locales/gu/translation.json';
import taTran from './locales/ta/translation.json';
import teTran from './locales/te/translation.json';
import knTran from './locales/kn/translation.json';

const resources = {
  en: { translation: enTran },
  hi: { translation: hiTran },
  mr: { translation: mrTran },
  bn: { translation: bnTran },
  gu: { translation: guTran },
  ta: { translation: taTran },
  te: { translation: teTran },
  kn: { translation: knTran }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
