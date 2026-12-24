// The privacy page. True while the site has no forms, analytics or cookies: change it when one is added.
import { localeUrl, type Locale } from './i18n';

export const PRIVACY_PATH = '/privacy';
export const PRIVACY_UPDATED = '2026-12-24';

export const privacyPath = (locale: Locale) => (locale === 'en' ? PRIVACY_PATH : `/${locale}${PRIVACY_PATH}`);
export const privacyUrl = (locale: Locale) => `${localeUrl(locale)}${PRIVACY_PATH}`;

export type PrivacyCopy = {
  label: string;
  title: string;
  description: string;
  updated: string;
  lead: string;
  sections: { h: string; p: string }[];
};

export const PRIVACY: Record<Locale, PrivacyCopy> = {
  en: {
    label: 'Privacy policy',
    title: 'Privacy policy | Sunnatbek Yusupov',
    description: 'sunnatbekyusupov.uz has no forms, sign-up, advertising cookies or visit counters. What happens when you write by email or Telegram.',
    updated: 'Updated',
    lead: 'This website has no forms, sign-up, advertising cookies or visit counters. It does not collect your name, phone number or email.',
    sections: [
      {
        h: 'What the browser remembers',
        p: 'Only that you have already seen the opening animation. The record disappears when you close the tab. The website runs on Vercel: like any hosting, it technically processes the IP address to show you the page.',
      },
      {
        h: 'If you write to Sunnatbek',
        p: 'When you write by email or Telegram, he sees your message and contact and uses them to reply. To have the conversation deleted, write to him in the same place.',
      },
    ],
  },
  uz: {
    label: 'Maxfiylik siyosati',
    title: 'Maxfiylik siyosati | Sunnatbek Yusupov',
    description: "sunnatbekyusupov.uz saytida forma, ro'yxatdan o'tish, reklama cookie fayllari va tashrif hisoblagichlari yo'q. Yozishma haqida ma'lumot.",
    updated: 'Yangilangan',
    lead: "Bu saytda forma, ro'yxatdan o'tish, reklama cookie fayllari va tashrif hisoblagichlari yo'q. Sayt ismingiz, telefoningiz yoki pochtangizni yig'maydi.",
    sections: [
      {
        h: 'Brauzer nimani eslab qoladi',
        p: "Faqat boshlang'ich animatsiyani ko'rganingizni. Bu yozuv oyna yopilganda o'chadi. Sayt Vercel'da ishlaydi: har qanday hosting kabi, u sahifani ko'rsatish uchun IP manzilni texnik jihatdan qayta ishlaydi.",
      },
      {
        h: 'Sunnatbekka yozsangiz',
        p: "Pochta yoki Telegram orqali yozsangiz, u xabaringiz va kontaktingizni ko'radi va javob berish uchun foydalanadi. Yozishmani o'chirish uchun unga shu yerning o'zida yozing.",
      },
    ],
  },
  ru: {
    label: 'Политика конфиденциальности',
    title: 'Политика конфиденциальности | Суннатбек Юсупов',
    description: 'На sunnatbekyusupov.uz нет форм, регистрации, рекламных cookie и счётчиков посещений. Что происходит, когда вы пишете на почту.',
    updated: 'Обновлено',
    lead: 'На этом сайте нет форм, регистрации, рекламных cookie и счётчиков посещений. Сайт не собирает ваше имя, телефон или почту.',
    sections: [
      {
        h: 'Что запоминает браузер',
        p: 'Только то, что вы уже видели начальную анимацию. Эта запись исчезает, когда вы закрываете вкладку. Сайт работает на Vercel: как любой хостинг, он технически обрабатывает IP-адрес, чтобы показать страницу.',
      },
      {
        h: 'Если вы пишете Суннатбеку',
        p: 'Когда вы пишете на почту или в Telegram, он видит ваше сообщение и контакт и использует их для ответа. Чтобы удалить переписку, напишите ему туда же.',
      },
    ],
  },
};
