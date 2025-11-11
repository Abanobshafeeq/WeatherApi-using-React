import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector) 
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          country: 'Egypt',
          date: 'Sunday, 20 Oct 2025',
          clearSky: 'Clear Sky',
          min: 'Min',
          max: 'Max',
          button: 'Arabic',
        },
      },
      ar: {
        translation: {
          country: 'مصر',
          date: 'الأحد، ٢٠ أكتوبر ٢٠٢٥',
          clearSky: 'سماء صافية',
          min: 'أدنى',
          max: 'أقصى',
          button: 'English',
        },
      },
    },
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

export default i18n;
