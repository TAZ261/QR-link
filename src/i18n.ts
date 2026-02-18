import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "hero.title1": "Your World.",
      "hero.title2": "Intelligently Connected.",
      "hero.subtitle": "NexLink AI transforms static identification into dynamic, context-aware digital bridges.",
      "hero.cta1": "Start Free Trial",
      "hero.cta2": "View Protocol Docs",
      "features.title": "Beyond the Standard.",
      "features.subtitle": "NexLink AI isn't just a tool; it's an intelligent ecosystem designed for high-performance connectivity.",
      "features.routing": "Adaptive Asset Routing",
      "features.routing.desc": "QR codes that evolve. Automatically redirect users based on time of day, geolocation, or device language.",
      "login.title": "Sign In",
      "login.email": "Email Address",
      "login.password": "Password",
      "login.button": "Sign In",
      "register.link": "Need an account? Sign up",
      "dashboard.title": "My Assets",
      "dashboard.create": "Create New Asset",
      "qr.generate": "Generate QR",
      "nfc.programming": "Program NFC",
      "nfc.instructions": "Hold your device near the NFC tag to write the data.",
      "nfc.simulation": "Simulating NFC Write...",
      "nfc.success": "Written successfully!",
      "footer.rights": "All rights reserved.",
      "nav.features": "Features",
      "nav.solutions": "Solutions",
      "nav.pricing": "Pricing",
      "nav.about": "About",
      "nav.signin": "Sign In",
      "nav.getaccess": "Get Early Access"
    }
  },
  uk: {
    translation: {
      "hero.title1": "Твій Світ.",
      "hero.title2": "Розумно Об'єднаний.",
      "hero.subtitle": "NexLink AI перетворює статичну ідентифікацію на динамічні, контекстно-залежні цифрові мости.",
      "hero.cta1": "Спробувати Безкоштовно",
      "hero.cta2": "Документація Протоколу",
      "features.title": "За Межами Стандартів.",
      "features.subtitle": "NexLink AI — це не просто інструмент; це екосистема інтелектуальної ідентифікації.",
      "features.routing": "Адаптивна Маршрутизація",
      "features.routing.desc": "QR-коди, що еволюціонують. Автоматичне перенаправлення за часом, локацією чи мовою.",
      "login.title": "Вхід",
      "login.email": "Електронна пошта",
      "login.password": "Пароль",
      "login.button": "Увійти",
      "register.link": "Немає акаунту? Реєстрація",
      "dashboard.title": "Мої Активи",
      "dashboard.create": "Створити Новий Актив",
      "qr.generate": "Згенерувати QR",
      "nfc.programming": "Програмувати NFC",
      "nfc.instructions": "Піднесіть пристрій до NFC мітки для запису даних.",
      "nfc.simulation": "Імітація запису NFC...",
      "nfc.success": "Успішно записано!",
      "footer.rights": "Всі права захищено.",
      "nav.features": "Функції",
      "nav.solutions": "Рішення",
      "nav.pricing": "Ціни",
      "nav.about": "Про нас",
      "nav.signin": "Вхід",
      "nav.getaccess": "Отримати Доступ"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
