import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

// Добавь 'ru', если используешь русский
const Languages = ['en', 'ru']; 

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: true, // Включено: смотри в консоль браузера, там будет написано, если файл не найден
    supportedLngs: Languages, // Вместо whitelist

    backend: {
      // Убедись, что папка в public реально называется Locales (с большой L)
      loadPath: '/Locales/{{lng}}/translation.json',
    }, // <-- ТУТ БЫЛА ПРОПУЩЕНА ЗАПЯТАЯ

    interpolation: {
      escapeValue: false, 
    },
    
    // Добавь это, чтобы не было проблем с загрузкой в React
    react: {
      useSuspense: false
    }
  });

export default i18n;