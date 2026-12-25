// Answer pages: one page per question a business owner or a learner types into a
// search engine or an AI assistant. Same rule as pages.ts: every claim about
// Sunnatbek must already be published on this site (data.ts, i18n.ts, pages.ts,
// the CV). No rankings, prices, deadlines or clients that are not published.

import { AIDEVIX, CEO_AI, SITE } from './data';
import { localeUrl, type Locale } from './i18n';
import { casePath, CASE_SOURCES, projectsPath } from './pages';

export const ANSWER_SLUGS = [
  'ai-integration-tashkent',
  'ai-agents-tashkent',
  'ai-training-tashkent',
  'how-to-choose-an-ai-specialist-in-tashkent',
  'what-is-an-ai-specialist',
  'what-is-a-project-manager',
  'ai-expert-uzbekistan',
  'it-project-manager-tashkent',
] as const;

export type AnswerSlug = (typeof ANSWER_SLUGS)[number];

// Real content dates (sitemap lastmod, WebPage schema).
export const ANSWER_DATES = { published: '2026-12-23', modified: '2026-12-23' };

// Explainers: articles about a profession, not a service (Article schema instead of Service).
export const EXPLAINERS: Partial<Record<AnswerSlug, { published: string; modified: string }>> = {
  'what-is-an-ai-specialist': { published: '2026-12-24', modified: '2026-12-24' },
  'what-is-a-project-manager': { published: '2026-12-24', modified: '2026-12-24' },
};

// Pages about the person himself (ProfilePage with #person as the main entity).
export const PROFILE_PAGES: Partial<Record<AnswerSlug, { published: string; modified: string }>> = {
  'ai-expert-uzbekistan': { published: '2026-12-25', modified: '2026-12-25' },
  'it-project-manager-tashkent': { published: '2026-12-25', modified: '2026-12-25' },
};

// Pages edited after they were published.
const REVISED: Partial<Record<AnswerSlug, { published: string; modified: string }>> = {
  'how-to-choose-an-ai-specialist-in-tashkent': { published: ANSWER_DATES.published, modified: '2026-12-25' },
};

export const answerDates = (slug: AnswerSlug) => PROFILE_PAGES[slug] ?? EXPLAINERS[slug] ?? REVISED[slug] ?? ANSWER_DATES;

export const answerPath = (slug: AnswerSlug, locale: Locale) => (locale === 'en' ? `/${slug}` : `/${locale}/${slug}`);
export const answerUrl = (slug: AnswerSlug, locale: Locale) => `${localeUrl(locale)}/${slug}`;

type Link = { label: string; href: string };

export type AnswerSection = {
  question: string;
  answer: string;
  list?: string[];
  ordered?: boolean;
  more?: string;
  // `more` introduces the list instead of closing the section.
  moreFirst?: boolean;
  links?: Link[];
};

export type Answer = {
  metaTitle: string;
  metaDescription: string;
  footerLabel: string;
  h1: string;
  // Used by the Service schema only.
  serviceName?: string;
  lead: string;
  cta: string;
  message: string;
  sections: AnswerSection[];
  projects?: { heading: string; items: { name: string; text: string; links: Link[] }[] };
  tools?: { heading: string; items: string[] };
  faq: { q: string; a: string }[];
};

export type AnswerUi = {
  faqHeading: string;
  relatedHeading: string;
  footerHeading: string;
  email: string;
  contactHeading: string;
  contactText: string;
  updated: string;
};

export const ANSWER_UI: Record<Locale, AnswerUi> = {
  en: {
    faqHeading: 'Short questions',
    relatedHeading: 'Related pages',
    footerHeading: 'Answers',
    email: 'Send an email',
    contactHeading: 'How to reach me',
    contactText: 'I answer in Uzbek, Russian and English. I work from Tashkent and also remotely.',
    updated: 'Updated',
  },
  uz: {
    faqHeading: 'Qisqa savollar',
    relatedHeading: 'Shu mavzudagi sahifalar',
    footerHeading: 'Javoblar',
    email: 'Email yozish',
    contactHeading: "Men bilan qanday bog'lanish mumkin",
    contactText: "O'zbek, rus va ingliz tillarida javob beraman. Toshkentdan turib va masofadan ishlayman.",
    updated: 'Yangilangan',
  },
  ru: {
    faqHeading: 'Короткие вопросы',
    relatedHeading: 'Страницы по теме',
    footerHeading: 'Ответы',
    email: 'Написать на почту',
    contactHeading: 'Как со мной связаться',
    contactText: 'Отвечаю на узбекском, русском и английском. Работаю из Ташкента и удалённо.',
    updated: 'Обновлено',
  },
};

const REPO = {
  backend: 'https://github.com/SUNNATBEE/aidevixBackend',
  cli: 'https://github.com/SUNNATBEE/sunnatbeeCLI',
  github: 'https://github.com/SUNNATBEE',
  linkedin: 'https://www.linkedin.com/in/sunnatbekyusupov/',
};

const TEAM_URL = `${AIDEVIX.url}/team`;

const TOP30 = {
  spot: 'https://www.spot.uz/ru/2025/09/02/ai-leaders/',
  zamin: 'https://zamin.uz/en/technology/159045-top-30-experts-who-gave-impetus-to-the-field-of-artificial-intelligence-in-uzbekistan.html',
};

export const ANSWERS: Record<AnswerSlug, Record<Locale, Answer>> = {
  'ai-integration-tashkent': {
    en: {
      metaTitle: 'AI integration in Tashkent | Sunnatbek Yusupov',
      metaDescription:
        'AI integration and automation in Tashkent: ChatGPT, Claude and Gemini inside your CRM, website or Telegram bot. From a pilot to production rollout.',
      footerLabel: 'AI integration in Tashkent',
      h1: 'AI integration and automation in Tashkent',
      serviceName: 'AI integration and business process automation',
      lead: 'I am Sunnatbek Yusupov, an AI integration and automation specialist in Tashkent and the founder of Aidevix. I connect ChatGPT, Claude and Gemini to products, CRMs, websites and Telegram bots, and automate sales, support, document and reporting work. Write to me on Telegram at @SUNNATBEE.',
      cta: 'Discuss an integration',
      message: 'Hello! I want to discuss an AI integration for my business.',
      sections: [
        {
          question: 'What can AI be connected to?',
          answer: 'To the systems you already run. The model sits behind your product, CRM, website or Telegram bot, and people keep working where they work today.',
          moreFirst: true,
          more: 'These are the kinds of routine work I automate with LLM workflows:',
          list: ['Sales', 'Customer support', 'Document processing', 'Reporting'],
        },
        {
          question: 'How does an integration project go?',
          answer: 'It moves from strategy to a pilot, and from the pilot to a production rollout.',
          ordered: true,
          list: [
            'Strategy: we pick the process where AI is worth connecting.',
            'Pilot: the integration is tried on that one process.',
            'Production: what held up in the pilot is rolled out to daily work.',
          ],
        },
        {
          question: 'What do I need from your side?',
          answer: 'Three things.',
          list: [
            'A source of truth the system can query: your catalogue, database or documents.',
            'A decision on who is allowed to use it.',
            'A ceiling for the model budget.',
          ],
        },
        {
          question: 'Can it work on top of 1C, Billz or Excel?',
          answer: 'That is the setup at CEO AI, where I am Project Manager and AI Specialist. The company’s agents connect on top of 1C, Billz, CRM and Excel and send reports and alerts to Telegram. A manager approves payments, orders and hiring.',
          links: [{ label: 'CEO AI website', href: CEO_AI.localeUrls.en }],
        },
      ],
      projects: {
        heading: 'An integration you can check',
        items: [
          {
            name: 'Aidevix AI Coach',
            text: 'An LLM assistant built into aidevix.uz. It calls Claude Haiku 4.5 first and falls back to GPT-4o and Llama 3.3 70B only on 429 or 5xx errors, with per-user limits so the bill stays bounded. My notes say what it does not do yet.',
            links: [
              { label: 'How it was built', href: casePath('en') },
              { label: 'Source code of the chat route', href: CASE_SOURCES.chatCode },
            ],
          },
          {
            name: 'Aidevix backend',
            text: 'The Node.js and Express API behind the platform: authentication, rate limiting, catalog. I built this part together with the Aidevix team.',
            links: [{ label: 'Repository on GitHub', href: REPO.backend }],
          },
        ],
      },
      tools: { heading: 'Tools I work with', items: ['ChatGPT', 'Claude', 'Gemini', 'LLM APIs', 'Function calling', 'RAG', 'JSON mode', 'Next.js', 'TypeScript'] },
      faq: [
        { q: 'Do you only work with companies in Tashkent?', a: 'No. I am based in Tashkent and work across Uzbekistan and remotely.' },
        { q: 'How much does an integration cost?', a: 'I have not published a price list. Send me the process you want to automate and the systems it touches, and we will talk about your case.' },
        { q: 'What happens if the AI provider is down?', a: 'It has to be designed for. In the AI Coach a second and third provider take over, and if none is available the user gets a rule-based reply instead of an error.' },
        { q: 'Can AI be added to our Telegram bot?', a: 'Yes. Telegram bots are one of the places I integrate models into, along with products, CRMs and websites.' },
      ],
    },
    uz: {
      metaTitle: 'Toshkentda AI integratsiya | Sunnatbek Yusupov',
      metaDescription:
        "Toshkentda AI integratsiya va avtomatlashtirish: ChatGPT, Claude va Gemini sizning CRM, sayt yoki Telegram botingizda. Pilotdan to ishga tushirishgacha.",
      footerLabel: 'Toshkentda AI integratsiya',
      h1: 'Toshkentda AI integratsiya va avtomatlashtirish',
      serviceName: 'AI integratsiya va biznes jarayonlarini avtomatlashtirish',
      lead: "Men Sunnatbek Yusupovman, Toshkentdagi AI integratsiya va avtomatlashtirish mutaxassisi, Aidevix asoschisiman. ChatGPT, Claude va Gemini modellarini mahsulot, CRM, sayt va Telegram botlarga ulayman, savdo, mijozlarga xizmat, hujjat va hisobot ishlarini avtomatlashtiraman: strategiya va pilotdan ishchi tizimgacha. O'zbekiston bo'ylab va masofadan ishlayman. Telegramda yozing: @SUNNATBEE.",
      cta: 'Integratsiyani muhokama qilish',
      message: "Assalomu alaykum! Biznesim uchun AI integratsiyani muhokama qilmoqchiman.",
      sections: [
        {
          question: "AI'ni nimaga ulash mumkin?",
          answer: "Sizda allaqachon ishlayotgan tizimlarga. Model mahsulot, CRM, sayt yoki Telegram bot ortida ishlaydi, xodimlar esa odatdagi joyida ishlayveradi.",
          moreFirst: true,
          more: 'LLM asosidagi jarayonlar bilan quyidagi kundalik ishlarni avtomatlashtiraman:',
          list: ['Savdo', 'Mijozlarga xizmat', 'Hujjatlarni qayta ishlash', 'Hisobotlar'],
        },
        {
          question: 'Integratsiya loyihasi qanday boradi?',
          answer: 'Strategiyadan pilotga, pilotdan esa ishchi tizimga o‘tiladi.',
          ordered: true,
          list: [
            "Strategiya: AI ulashga arziydigan jarayonni tanlaymiz.",
            "Pilot: integratsiya shu bitta jarayonda sinab ko'riladi.",
            "Ishga tushirish: pilotda o'zini oqlagan yechim kundalik ishga o'tkaziladi.",
          ],
        },
        {
          question: 'Sizdan nima kerak bo‘ladi?',
          answer: 'Uch narsa.',
          list: [
            "Tizim so'rov yubora oladigan ishonchli manba: katalog, ma'lumotlar bazasi yoki hujjatlar.",
            'Kim foydalanishi mumkinligi bo‘yicha qaror.',
            'Model xarajati uchun yuqori chegara.',
          ],
        },
        {
          question: '1C, Billz yoki Excel ustida ishlay oladimi?',
          answer: "Men loyiha menejeri va AI mutaxassisi bo'lgan CEO AI'da aynan shunday ishlanadi. Kompaniya agentlari 1C, Billz, CRM va Excel ustiga ulanadi, hisobot va signallarni Telegram'ga yuboradi. To'lov, buyurtma va ishga olishni rahbar tasdiqlaydi.",
          links: [{ label: 'CEO AI sayti', href: CEO_AI.localeUrls.uz }],
        },
      ],
      projects: {
        heading: "Tekshirib ko'rish mumkin bo'lgan integratsiya",
        items: [
          {
            name: 'Aidevix AI Coach',
            text: "aidevix.uz ichidagi LLM yordamchi. Avval Claude Haiku 4.5'ga murojaat qiladi, faqat 429 yoki 5xx xatolarida GPT-4o va Llama 3.3 70B'ga o'tadi. Har bir foydalanuvchiga limit qo'yilgan, shuning uchun xarajat chegaradan chiqmaydi. Hali nima qila olmasligini o'z qaydlarimda yozganman.",
            links: [
              { label: 'Qanday qurilgani', href: casePath('uz') },
              { label: 'Chat qismining kodi', href: CASE_SOURCES.chatCode },
            ],
          },
          {
            name: 'Aidevix backend',
            text: "Platforma ortidagi Node.js va Express API: autentifikatsiya, so'rov limiti, katalog. Bu qismni Aidevix jamoasi bilan birga qurganman.",
            links: [{ label: 'GitHub repozitoriyasi', href: REPO.backend }],
          },
        ],
      },
      tools: { heading: 'Ishlatadigan vositalarim', items: ['ChatGPT', 'Claude', 'Gemini', 'LLM API', 'Function calling', 'RAG', 'JSON mode', 'Next.js', 'TypeScript'] },
      faq: [
        { q: 'Faqat Toshkentdagi kompaniyalar bilan ishlaysizmi?', a: "Yo'q. Toshkentda joylashganman, butun O'zbekiston bo'ylab va masofadan ham ishlayman." },
        { q: 'Integratsiya qancha turadi?', a: "Narxlar ro'yxatini e'lon qilmaganman. Avtomatlashtirmoqchi bo'lgan jarayoningiz va u tegadigan tizimlarni yozib yuboring, sizning holatingizni gaplashamiz." },
        { q: "AI provayderi ishlamay qolsa nima bo'ladi?", a: "Buni oldindan loyihalash kerak. AI Coach'da ikkinchi va uchinchi provayder ishni davom ettiradi, birortasi ham ishlamasa, foydalanuvchi xato o'rniga qoidalar asosidagi javob oladi." },
        { q: "Telegram botimizga AI qo'shsa bo'ladimi?", a: "Ha. Modellarni mahsulot, CRM va saytlar qatorida Telegram botlarga ham ulayman." },
      ],
    },
    ru: {
      metaTitle: 'Внедрение ИИ в Ташкенте | Суннатбек Юсупов',
      metaDescription:
        'Внедрение ИИ и автоматизация в Ташкенте: ChatGPT, Claude и Gemini в вашей CRM, на сайте или в Telegram-боте. От пилота до запуска в рабочем режиме.',
      footerLabel: 'Внедрение ИИ в Ташкенте',
      h1: 'Внедрение ИИ и автоматизация бизнеса в Ташкенте',
      serviceName: 'AI-интеграция и автоматизация бизнес-процессов',
      lead: 'Я Суннатбек Юсупов (Sunnatbek Yusupov), специалист по AI-интеграции и автоматизации в Ташкенте, основатель Aidevix. Подключаю ChatGPT, Claude и Gemini к продуктам, CRM, сайтам и Telegram-ботам, автоматизирую продажи, поддержку, работу с документами и отчёты: от стратегии и пилота до рабочего запуска. Напишите мне в Telegram: @SUNNATBEE.',
      cta: 'Обсудить внедрение',
      message: 'Здравствуйте! Хочу обсудить внедрение ИИ в моём бизнесе.',
      sections: [
        {
          question: 'К чему можно подключить ИИ?',
          answer: 'К системам, которые у вас уже работают. Модель стоит за продуктом, CRM, сайтом или Telegram-ботом, а сотрудники остаются в привычном интерфейсе.',
          moreFirst: true,
          more: 'С помощью LLM-сценариев я автоматизирую такую рутину:',
          list: ['Продажи', 'Поддержка клиентов', 'Обработка документов', 'Отчётность'],
        },
        {
          question: 'Как проходит проект внедрения?',
          answer: 'Сначала стратегия, затем пилот, после него запуск в рабочем режиме.',
          ordered: true,
          list: [
            'Стратегия: выбираем процесс, в котором подключать ИИ имеет смысл.',
            'Пилот: проверяем интеграцию на этом одном процессе.',
            'Запуск: то, что выдержало пилот, переносим в ежедневную работу.',
          ],
        },
        {
          question: 'Что понадобится от вас?',
          answer: 'Три вещи.',
          list: [
            'Источник достоверных данных, к которому может обращаться система: каталог, база или документы.',
            'Решение, кому разрешено этим пользоваться.',
            'Потолок расходов на модели.',
          ],
        },
        {
          question: 'Будет ли это работать поверх 1С, Billz или Excel?',
          answer: 'Так устроена работа в CEO AI, где я руководитель проектов и ИИ-специалист. Агенты компании подключаются поверх 1C, Billz, CRM и Excel и присылают отчёты и сигналы в Telegram. Оплату, заказ и найм подтверждает руководитель.',
          links: [{ label: 'Сайт CEO AI', href: CEO_AI.localeUrls.ru }],
        },
      ],
      projects: {
        heading: 'Интеграция, которую можно проверить',
        items: [
          {
            name: 'Aidevix AI Coach',
            text: 'LLM-ассистент внутри aidevix.uz. Сначала вызывает Claude Haiku 4.5, а на GPT-4o и Llama 3.3 70B переходит только при ошибках 429 и 5xx. На каждого пользователя стоят лимиты, поэтому расходы ограничены. В своих заметках я написал и о том, чего он пока не умеет.',
            links: [
              { label: 'Как он устроен', href: casePath('ru') },
              { label: 'Исходный код чата', href: CASE_SOURCES.chatCode },
            ],
          },
          {
            name: 'Бэкенд Aidevix',
            text: 'API платформы на Node.js и Express: аутентификация, ограничение запросов, каталог. Эту часть я делал вместе с командой Aidevix.',
            links: [{ label: 'Репозиторий на GitHub', href: REPO.backend }],
          },
        ],
      },
      tools: { heading: 'С чем я работаю', items: ['ChatGPT', 'Claude', 'Gemini', 'LLM API', 'Function calling', 'RAG', 'JSON mode', 'Next.js', 'TypeScript'] },
      faq: [
        { q: 'Вы работаете только с компаниями из Ташкента?', a: 'Нет. Я нахожусь в Ташкенте и работаю по всему Узбекистану, а также удалённо.' },
        { q: 'Сколько стоит внедрение?', a: 'Прайс-листа я не публиковал. Напишите, какой процесс хотите автоматизировать и какие системы он затрагивает, и мы обсудим ваш случай.' },
        { q: 'Что будет, если провайдер ИИ недоступен?', a: 'Это нужно закладывать заранее. В AI Coach работу подхватывают второй и третий провайдер, а если недоступны все, пользователь получает ответ по правилам вместо ошибки.' },
        { q: 'Можно добавить ИИ в наш Telegram-бот?', a: 'Да. Telegram-боты входят в число того, к чему я подключаю модели, наряду с продуктами, CRM и сайтами.' },
      ],
    },
  },

  'ai-agents-tashkent': {
    en: {
      metaTitle: 'AI agents in Tashkent | Sunnatbek Yusupov',
      metaDescription:
        'AI agents for business in Tashkent: tool calling, search over your company data and multi-step workflows in Uzbek, Russian and English. See the code.',
      footerLabel: 'AI agents in Tashkent',
      h1: 'AI agents for business in Tashkent',
      serviceName: 'Building AI agents',
      lead: 'I am Sunnatbek Yusupov, founder of Aidevix and an AI specialist in Tashkent. I design and ship AI agents that call tools, search your company data with RAG and run multi-step workflows, in Uzbek, Russian and English. Message me on Telegram, @SUNNATBEE, or send an email.',
      cta: 'Describe the agent you need',
      message: 'Hello! I want to discuss an AI agent for my company.',
      sections: [
        {
          question: 'What is an AI agent?',
          answer: 'A program built on a language model that can call tools, look things up in your data and carry a task through several steps. A plain chat window only answers with text.',
        },
        {
          question: 'What tasks can an agent take on?',
          answer: 'These are the ones I build for companies in Uzbekistan:',
          list: [
            'Sales and support agents.',
            'Document processing.',
            'Assistants that answer from your company data (RAG).',
            'Multi-step workflows where the model calls your tools.',
          ],
        },
        {
          question: 'Which departments use agents?',
          answer: 'At CEO AI, where I am Project Manager and AI Specialist, agents work in sales, finance, HR, warehouse and other departments and report to Telegram. Payments, orders and hiring always wait for a manager’s approval.',
          links: [{ label: 'CEO AI website', href: CEO_AI.localeUrls.en }],
        },
        {
          question: 'How do you keep an agent from making things up?',
          answer: 'By limiting what the model is allowed to say and do. These are rules from the AI Coach, which I designed:',
          list: [
            'The model never sees the catalog, so it is told not to invent prices or courses.',
            'Course and video cards are attached by the server from a real search.',
            'Chat history sent by the browser is treated as untrusted input.',
            'Requests are limited per IP and per user.',
          ],
          more: 'Free-text answers can still be wrong. The rules lower the risk and do not remove it.',
        },
      ],
      projects: {
        heading: 'Work you can open',
        items: [
          {
            name: 'Aidevix AI Coach',
            text: 'A mentor chat in Uzbek and an AI code review for 18 languages, running for registered students on aidevix.uz. It is an assistant with search and fixed limits, the base an agent is built on.',
            links: [
              { label: 'Decisions and limits', href: casePath('en') },
              { label: 'Code review controller', href: CASE_SOURCES.reviewCode },
            ],
          },
          {
            name: 'Aidevix CLI',
            text: 'An open-source launcher for 47 AI coding CLIs, useful if you want to see how I work with coding agents.',
            links: [{ label: 'Repository on GitHub', href: REPO.cli }],
          },
        ],
      },
      tools: { heading: 'Models and techniques', items: ['GPT', 'Claude', 'Gemini', 'Function calling', 'RAG', 'Vector databases (Pinecone, Chroma)', 'ReAct', 'Few-shot prompting'] },
      faq: [
        { q: 'How is an agent different from a chatbot?', a: 'A chatbot replies with text. An agent can also call tools and take a task through several steps.' },
        { q: 'Which languages can the agent speak?', a: 'I build agents for Uzbek, Russian and English. The quality of Uzbek answers depends on the model chosen.' },
        { q: 'What data does an agent need?', a: 'A source it can trust and query, such as your catalog, database or documents. Without one it has nothing reliable to answer from.' },
        { q: 'Will the agent decide things on its own?', a: 'That is your choice and it should be written down before launch. At CEO AI a manager approves payments, orders and hiring.' },
      ],
    },
    uz: {
      metaTitle: 'Toshkentda AI agentlar | Sunnatbek Yusupov',
      metaDescription:
        "Toshkentda biznes uchun AI agentlar: tool calling, kompaniya ma'lumotlari bo'yicha qidiruv va ko'p bosqichli jarayonlar. O'zbek, rus, ingliz tillarida.",
      footerLabel: 'Toshkentda AI agentlar',
      h1: 'Toshkentda biznes uchun AI agentlar',
      serviceName: 'AI agentlar yaratish',
      lead: "Men Sunnatbek Yusupovman, Aidevix asoschisi va Toshkentdagi AI mutaxassisiman. Vositalarni chaqiradigan, kompaniya ma'lumotlaringizdan RAG orqali qidiradigan va ko'p bosqichli ishlarni bajaradigan AI agentlar quraman: o'zbek, rus va ingliz tillarida. O'zbekiston bo'ylab va masofadan ishlayman. Telegramda @SUNNATBEE ga yozing yoki email yuboring.",
      cta: 'Qanday agent kerakligini yozish',
      message: "Assalomu alaykum! Kompaniyam uchun AI agentni muhokama qilmoqchiman.",
      sections: [
        {
          question: 'AI agent nima?',
          answer: "Til modeli asosida qurilgan dastur. U vositalarni chaqira oladi, ma'lumotlaringizdan kerakli narsani topadi va vazifani bir necha bosqichda oxirigacha olib boradi. Oddiy chat esa faqat matn bilan javob beradi.",
        },
        {
          question: 'Agentga qanday vazifalarni topshirsa bo‘ladi?',
          answer: "O'zbekistondagi kompaniyalar uchun quyidagilarni quraman:",
          list: [
            "Savdo va qo'llab-quvvatlash agentlari.",
            'Hujjatlarni qayta ishlash.',
            "Kompaniya ma'lumotlaridan javob beradigan yordamchilar (RAG).",
            "Model sizning vositalaringizni chaqiradigan ko'p bosqichli jarayonlar.",
          ],
        },
        {
          question: "Agentlar qaysi bo'limlarda ishlaydi?",
          answer: "Men loyiha menejeri va AI mutaxassisi bo'lgan CEO AI'da agentlar sotuv, moliya, HR, ombor va boshqa bo'limlarda ishlaydi va Telegram'ga hisobot beradi. To'lov, buyurtma va ishga olish doim rahbar tasdig'ini kutadi.",
          links: [{ label: 'CEO AI sayti', href: CEO_AI.localeUrls.uz }],
        },
        {
          question: "Agent yo'q narsani o'ylab topmasligi uchun nima qilinadi?",
          answer: "Model nima deyishi va nima qilishi cheklanadi. Quyidagilar men loyihalagan AI Coach qoidalari:",
          list: [
            "Model katalogni ko'rmaydi, shuning uchun unga narx va kurs o'ylab topmaslik buyurilgan.",
            "Kurs va video kartochkalarini server haqiqiy qidiruv natijasidan qo'shadi.",
            'Brauzer yuborgan chat tarixi ishonchsiz ma’lumot sifatida tekshiriladi.',
            "So'rovlar har bir IP va foydalanuvchi bo'yicha cheklangan.",
          ],
          more: "Erkin matnli javob baribir xato bo'lishi mumkin. Qoidalar xavfni kamaytiradi, butunlay yo'qotmaydi.",
        },
      ],
      projects: {
        heading: "Ochib ko'rish mumkin bo'lgan ishlar",
        items: [
          {
            name: 'Aidevix AI Coach',
            text: "O'zbek tilidagi mentor chat va 18 tilda AI kod tekshiruvi. aidevix.uz'da ro'yxatdan o'tgan o'quvchilar uchun ishlab turibdi. Bu qidiruvi va qat'iy limitlari bor yordamchi: agent shunday poydevor ustiga quriladi.",
            links: [
              { label: 'Qarorlar va cheklovlar', href: casePath('uz') },
              { label: 'Kod tekshiruvi kodi', href: CASE_SOURCES.reviewCode },
            ],
          },
          {
            name: 'Aidevix CLI',
            text: "47 ta AI kodlash CLI'sini ishga tushiradigan ochiq kodli dastur. Kod yozuvchi agentlar bilan qanday ishlashimni shu yerda ko'rish mumkin.",
            links: [{ label: 'GitHub repozitoriyasi', href: REPO.cli }],
          },
        ],
      },
      tools: { heading: 'Modellar va usullar', items: ['GPT', 'Claude', 'Gemini', 'Function calling', 'RAG', 'Vektor bazalari (Pinecone, Chroma)', 'ReAct', 'Few-shot prompting'] },
      faq: [
        { q: 'Agent chatbotdan nimasi bilan farq qiladi?', a: 'Chatbot matn bilan javob beradi. Agent bundan tashqari vositalarni chaqiradi va vazifani bir necha bosqichda bajaradi.' },
        { q: 'Agent qaysi tillarda gaplasha oladi?', a: "O'zbek, rus va ingliz tillari uchun agent quraman. O'zbekcha javoblar sifati tanlangan modelga bog'liq." },
        { q: 'Agentga qanday ma’lumot kerak?', a: "Ishonsa bo'ladigan va so'rov yuborsa bo'ladigan manba: katalog, ma'lumotlar bazasi yoki hujjatlar. Busiz unda ishonchli javob oladigan joy bo'lmaydi." },
        { q: "Agent o'zi qaror qabul qiladimi?", a: "Buni siz belgilaysiz va ishga tushirishdan oldin yozib qo'yish kerak. CEO AI'da to'lov, buyurtma va ishga olishni rahbar tasdiqlaydi." },
      ],
    },
    ru: {
      metaTitle: 'ИИ-агенты в Ташкенте | Суннатбек Юсупов',
      metaDescription:
        'ИИ-агенты для бизнеса в Ташкенте: вызов инструментов, поиск по данным компании и многошаговые сценарии на узбекском, русском и английском языках.',
      footerLabel: 'ИИ-агенты в Ташкенте',
      h1: 'ИИ-агенты для бизнеса в Ташкенте',
      serviceName: 'Разработка AI-агентов',
      lead: 'Я Суннатбек Юсупов (Sunnatbek Yusupov), основатель Aidevix и ИИ-специалист в Ташкенте. Проектирую и запускаю ИИ-агентов, которые вызывают инструменты, ищут по данным вашей компании через RAG и выполняют задачи в несколько шагов: на узбекском, русском и английском. Напишите в Telegram @SUNNATBEE или на почту.',
      cta: 'Описать нужного агента',
      message: 'Здравствуйте! Хочу обсудить ИИ-агента для моей компании.',
      sections: [
        {
          question: 'Что такое ИИ-агент?',
          answer: 'Программа на основе языковой модели, которая умеет вызывать инструменты, находить нужное в ваших данных и доводить задачу до конца за несколько шагов. Обычный чат отвечает только текстом.',
        },
        {
          question: 'Какие задачи можно отдать агенту?',
          answer: 'Для компаний в Узбекистане я делаю такие решения:',
          list: [
            'Агенты продаж и поддержки.',
            'Обработка документов.',
            'Ассистенты, отвечающие по данным компании (RAG).',
            'Многошаговые сценарии, в которых модель вызывает ваши инструменты.',
          ],
        },
        {
          question: 'В каких отделах работают агенты?',
          answer: 'В CEO AI, где я руководитель проектов и ИИ-специалист, агенты работают в продажах, финансах, кадрах, на складе и в других отделах и пишут отчёты в Telegram. Оплата, заказ и найм всегда ждут подтверждения руководителя.',
          links: [{ label: 'Сайт CEO AI', href: CEO_AI.localeUrls.ru }],
        },
        {
          question: 'Как сделать, чтобы агент не выдумывал?',
          answer: 'Ограничить то, что модели разрешено говорить и делать. Вот правила из AI Coach, который я проектировал:',
          list: [
            'Модель не видит каталог, и ей прямо запрещено придумывать цены и курсы.',
            'Карточки курсов и видео добавляет сервер по результатам настоящего поиска.',
            'История чата из браузера считается недоверенными данными.',
            'Число запросов ограничено по IP и по пользователю.',
          ],
          more: 'Свободный текстовый ответ всё равно может быть ошибочным. Правила снижают риск, но не убирают его.',
        },
      ],
      projects: {
        heading: 'Что можно открыть и посмотреть',
        items: [
          {
            name: 'Aidevix AI Coach',
            text: 'Чат-наставник на узбекском и AI-разбор кода на 18 языках, работает на aidevix.uz для зарегистрированных учеников. Это ассистент с поиском и жёсткими лимитами: на такой основе строится агент.',
            links: [
              { label: 'Решения и ограничения', href: casePath('ru') },
              { label: 'Код AI-разбора', href: CASE_SOURCES.reviewCode },
            ],
          },
          {
            name: 'Aidevix CLI',
            text: 'Open-source лаунчер для 47 AI-инструментов кодинга в терминале. По нему видно, как я работаю с агентами для программирования.',
            links: [{ label: 'Репозиторий на GitHub', href: REPO.cli }],
          },
        ],
      },
      tools: { heading: 'Модели и приёмы', items: ['GPT', 'Claude', 'Gemini', 'Function calling', 'RAG', 'Векторные базы (Pinecone, Chroma)', 'ReAct', 'Few-shot промпты'] },
      faq: [
        { q: 'Чем агент отличается от чат-бота?', a: 'Чат-бот отвечает текстом. Агент, кроме этого, вызывает инструменты и проходит задачу в несколько шагов.' },
        { q: 'На каких языках говорит агент?', a: 'Я делаю агентов на узбекском, русском и английском. Качество ответов на узбекском зависит от выбранной модели.' },
        { q: 'Какие данные нужны агенту?', a: 'Источник, которому можно доверять и к которому можно обращаться: каталог, база или документы. Без него агенту неоткуда брать надёжные ответы.' },
        { q: 'Будет ли агент решать что-то сам?', a: 'Это определяете вы, и это стоит записать до запуска. В CEO AI оплату, заказ и найм подтверждает руководитель.' },
      ],
    },
  },

  'ai-training-tashkent': {
    en: {
      metaTitle: 'AI courses in Tashkent | Sunnatbek Yusupov',
      metaDescription:
        'AI courses and training in Tashkent: an offline course in Uzbek for adults, beginners and business owners, and corporate workshops for company teams.',
      footerLabel: 'AI courses in Tashkent',
      h1: 'AI courses and training in Tashkent',
      serviceName: 'AI courses and corporate AI training',
      lead: 'I am Sunnatbek Yusupov from Tashkent, founder of Aidevix. I teach professional AI courses myself for adults, beginners and business owners, offline and in Uzbek, and run corporate workshops for teams. I have taught programming to over 400 children and AI to 100. Telegram: @SUNNATBEE.',
      cta: 'Ask about a course',
      message: 'Hello! I would like to ask about your AI course.',
      sections: [
        {
          question: 'Is there an AI course for adults?',
          answer: 'Yes: a professional AI course for adults, beginners and business owners. It is offline, taught in Uzbek, and I teach the lessons myself. The price will be announced soon.',
        },
        {
          question: 'What do business owners learn?',
          answer: 'How to apply AI in their own business, following a methodology I developed. One worked example we discuss is an assistant that answers from your own data.',
          links: [{ label: 'The example: how the AI Coach was built', href: casePath('en') }],
        },
        {
          question: 'What does corporate training cover?',
          answer: 'Workshops for company teams on working AI-first:',
          list: ['Prompt engineering.', 'Workflows with Claude Code and Cursor.', 'AI-first development for teams and individual specialists.'],
          links: [{ label: 'Corporate training at Aidevix (in Uzbek)', href: 'https://aidevix.uz/xizmatlar/korporativ-ai-trening' }],
        },
        {
          question: 'Do you teach children?',
          answer: 'I have taught programming to more than 400 children and artificial intelligence to 100 children in class. These are two separate counts and the groups may overlap. Lessons start from what a child can build and show. Dates for a new children’s group are not published here, so ask me.',
        },
        {
          question: 'What is your teaching experience?',
          answer: 'I am Senior Frontend Mentor and Curriculum Lead at MARS IT School, where I was named Best Teacher in Q3 2024. I have mentored 200+ frontend engineers and led 100+ workshops for 500+ learners.',
        },
        {
          question: 'Is there a masterclass?',
          answer: '“AI secrets you didn’t know” is in preparation. The date and registration are not confirmed yet.',
        },
      ],
      projects: {
        heading: 'Where you can see the teaching',
        items: [
          {
            name: 'Aidevix',
            text: 'The AI-first programming education platform in Uzbek that I founded in August 2024. Courses are online: Frontend, Backend, AI and Agents, Python, Mobile, UI/UX.',
            links: [{ label: 'aidevix.uz', href: AIDEVIX.url }],
          },
          {
            name: 'All projects',
            text: 'The products I take examples from in class.',
            links: [{ label: 'Projects', href: projectsPath('en') }],
          },
        ],
      },
      tools: { heading: 'What we work with', items: ['Prompt engineering', 'Claude Code', 'Cursor', 'GitHub Copilot', 'LLM APIs', 'AI agents'] },
      faq: [
        { q: 'What language is the course in?', a: 'The offline AI course is taught in Uzbek. Corporate work can be discussed in Uzbek, Russian or English.' },
        { q: 'How much does the course cost?', a: 'The price has not been announced yet. It will be announced soon.' },
        { q: 'Do I need to know programming?', a: 'The course is open to beginners and to business owners, not only to developers.' },
        { q: 'Can I study online?', a: 'The course I teach in person is offline. The Aidevix platform has online courses in Uzbek.' },
      ],
    },
    uz: {
      metaTitle: 'Toshkentda AI kurslari | Sunnatbek Yusupov',
      metaDescription:
        "Toshkentda AI kurslari: kattalar, boshlovchilar va biznes egalari uchun o'zbek tilida oflayn kurs hamda kompaniya jamoalari uchun korporativ treninglar.",
      footerLabel: 'Toshkentda AI kurslari',
      h1: 'Toshkentda AI kurslari va treninglar',
      serviceName: 'AI kurslari va korporativ AI treninglar',
      lead: "Men Toshkentdan Sunnatbek Yusupovman, Aidevix asoschisiman. Kattalar, boshlovchilar va biznes egalari uchun professional AI kurslarini o'zim o'taman: oflayn va o'zbek tilida. Jamoalar uchun korporativ treninglar ham qilaman. 400 dan ortiq bolaga dasturlash, 100 bolaga AI o'rgatganman. Aidevix platformasida onlayn kurslar ham bor. Telegram: @SUNNATBEE.",
      cta: "Kurs haqida so'rash",
      message: "Assalomu alaykum! AI kursi haqida so'ramoqchi edim.",
      sections: [
        {
          question: 'Kattalar uchun AI kursi bormi?',
          answer: "Ha: kattalar, boshlovchilar va biznes egalari uchun professional AI kursi. U oflayn, o'zbek tilida, darslarni o'zim o'taman. Narxi tez kunda e'lon qilinadi.",
        },
        {
          question: 'Biznes egalari nimani o‘rganadi?',
          answer: "AI'ni o'z biznesida qanday qo'llashni, men ishlab chiqqan metodika asosida. Darsda ko'riladigan misollardan biri: o'z ma'lumotlaringiz asosida javob beradigan yordamchi.",
          links: [{ label: 'Misol: AI Coach qanday qurilgan', href: casePath('uz') }],
        },
        {
          question: 'Korporativ treningda nima o‘rgatiladi?',
          answer: 'Kompaniya jamoalari uchun AI-first ishlash bo‘yicha amaliy seminarlar:',
          list: ['Prompt engineering.', 'Claude Code va Cursor bilan ishlash.', 'Jamoalar va alohida mutaxassislar uchun AI-first dasturlash.'],
          links: [{ label: "Aidevix'da korporativ trening", href: 'https://aidevix.uz/xizmatlar/korporativ-ai-trening' }],
        },
        {
          question: 'Bolalarga dars berasizmi?',
          answer: "Sinfda 400 dan ortiq bolaga dasturlash va 100 bolaga sun'iy intellekt o'rgatganman. Bu ikkita alohida hisob, guruhlar kesishishi mumkin. Dars bola o'zi yasab ko'rsata oladigan narsadan boshlanadi. Yangi bolalar guruhi sanalari bu yerda e'lon qilinmagan, so'rab yozing.",
        },
        {
          question: "O'qituvchilik tajribangiz qanday?",
          answer: "MARS IT School'da Senior Frontend mentor va o'quv dasturi rahbariman, 2024-yil III chorakda «Eng yaxshi o'qituvchi» deb topilganman. 200+ frontend muhandisni tayyorlaganman, 500+ o'quvchi uchun 100+ seminar o'tkazganman.",
        },
        {
          question: 'Masterklass bormi?',
          answer: '«AI haqida siz bilmagan sirlar» masterklassi tayyorlanmoqda. Sana va ro‘yxatdan o‘tish tartibi hali tasdiqlanmagan.',
        },
      ],
      projects: {
        heading: "Ta'limni qayerda ko'rish mumkin",
        items: [
          {
            name: 'Aidevix',
            text: "2024-yil avgustda o'zim asos solgan o'zbek tilidagi AI-first dasturlash platformasi. Onlayn kurslar: Frontend, Backend, AI va agentlar, Python, Mobile, UI/UX.",
            links: [{ label: 'aidevix.uz', href: AIDEVIX.url }],
          },
          {
            name: 'Barcha loyihalar',
            text: 'Darsda misol qilib keltiradigan mahsulotlarim.',
            links: [{ label: 'Loyihalar', href: projectsPath('uz') }],
          },
        ],
      },
      tools: { heading: 'Nimalar bilan ishlaymiz', items: ['Prompt engineering', 'Claude Code', 'Cursor', 'GitHub Copilot', 'LLM API', 'AI agentlar'] },
      faq: [
        { q: 'Kurs qaysi tilda?', a: "Oflayn AI kursi o'zbek tilida o'tiladi. Korporativ ishlarni o'zbek, rus yoki ingliz tilida kelishsa bo'ladi." },
        { q: 'Kurs narxi qancha?', a: "Narx hali e'lon qilinmagan, tez kunda e'lon qilinadi." },
        { q: 'Dasturlashni bilishim shartmi?', a: 'Kurs faqat dasturchilar uchun emas: boshlovchilar va biznes egalari ham qatnashadi.' },
        { q: "Onlayn o'qisam bo'ladimi?", a: "O'zim o'tadigan kurs oflayn. Aidevix platformasida o'zbek tilida onlayn kurslar bor." },
      ],
    },
    ru: {
      metaTitle: 'Курсы по ИИ в Ташкенте | Суннатбек Юсупов',
      metaDescription:
        'Курсы и обучение ИИ в Ташкенте: офлайн-курс на узбекском для взрослых, начинающих и владельцев бизнеса и корпоративные воркшопы для команд компаний.',
      footerLabel: 'Курсы по ИИ в Ташкенте',
      h1: 'Курсы и обучение ИИ в Ташкенте',
      serviceName: 'Курсы по ИИ и корпоративное обучение',
      lead: 'Я Суннатбек Юсупов (Sunnatbek Yusupov) из Ташкента, основатель Aidevix. Сам веду профессиональные курсы по ИИ для взрослых, начинающих и владельцев бизнеса: офлайн и на узбекском. Для команд провожу корпоративные воркшопы. Обучил программированию более 400 детей и ИИ — 100 детей. Telegram: @SUNNATBEE.',
      cta: 'Спросить о курсе',
      message: 'Здравствуйте! Хочу узнать о вашем курсе по ИИ.',
      sections: [
        {
          question: 'Есть ли курс по ИИ для взрослых?',
          answer: 'Да: профессиональный курс для взрослых, начинающих и владельцев бизнеса. Он проходит офлайн, на узбекском языке, занятия веду сам. Стоимость объявим в ближайшее время.',
        },
        {
          question: 'Чему учатся владельцы бизнеса?',
          answer: 'Применять ИИ в своём деле по методике, которую я разработал. Один из разбираемых примеров — ассистент, отвечающий по вашим данным.',
          links: [{ label: 'Пример: как устроен AI Coach', href: casePath('ru') }],
        },
        {
          question: 'Что входит в корпоративное обучение?',
          answer: 'Воркшопы для команд компаний о работе в подходе AI-first:',
          list: ['Prompt engineering.', 'Рабочие процессы с Claude Code и Cursor.', 'AI-first разработка для команд и отдельных специалистов.'],
          links: [{ label: 'Корпоративный тренинг Aidevix (на узбекском)', href: 'https://aidevix.uz/xizmatlar/korporativ-ai-trening' }],
        },
        {
          question: 'Вы учите детей?',
          answer: 'Я обучил в классе программированию более 400 детей, а искусственному интеллекту — 100. Это два отдельных счёта, группы могут пересекаться. Занятие начинается с того, что ребёнок может сделать и показать сам. Даты новой детской группы здесь не опубликованы, напишите мне.',
        },
        {
          question: 'Какой у вас опыт преподавания?',
          answer: 'Я старший frontend-ментор и руководитель учебной программы в MARS IT School, в III квартале 2024 года признан лучшим преподавателем. Подготовил более 200 frontend-инженеров и провёл более 100 воркшопов для 500+ учеников.',
        },
        {
          question: 'Будет ли мастер-класс?',
          answer: 'Мастер-класс «Секреты ИИ, о которых вы не знали» готовится. Дата и порядок регистрации пока не подтверждены.',
        },
      ],
      projects: {
        heading: 'Где увидеть обучение',
        items: [
          {
            name: 'Aidevix',
            text: 'AI-first платформа обучения программированию на узбекском, которую я основал в августе 2024 года. Онлайн-курсы: Frontend, Backend, AI и агенты, Python, Mobile, UI/UX.',
            links: [{ label: 'aidevix.uz', href: AIDEVIX.url }],
          },
          {
            name: 'Все проекты',
            text: 'Продукты, из которых я беру примеры на занятиях.',
            links: [{ label: 'Проекты', href: projectsPath('ru') }],
          },
        ],
      },
      tools: { heading: 'С чем работаем', items: ['Prompt engineering', 'Claude Code', 'Cursor', 'GitHub Copilot', 'LLM API', 'ИИ-агенты'] },
      faq: [
        { q: 'На каком языке идёт курс?', a: 'Офлайн-курс по ИИ идёт на узбекском. О корпоративной работе можно договориться на узбекском, русском или английском.' },
        { q: 'Сколько стоит курс?', a: 'Стоимость пока не объявлена, это произойдёт в ближайшее время.' },
        { q: 'Нужно ли уметь программировать?', a: 'Курс открыт не только разработчикам, но и начинающим и владельцам бизнеса.' },
        { q: 'Можно учиться онлайн?', a: 'Курс, который я веду лично, проходит офлайн. На платформе Aidevix есть онлайн-курсы на узбекском.' },
      ],
    },
  },

  'how-to-choose-an-ai-specialist-in-tashkent': {
    en: {
      metaTitle: 'How to choose an AI specialist in Tashkent',
      metaDescription:
        'A checklist for business owners in Tashkent choosing an AI specialist: working products, code, access ownership, support and how to compare offers.',
      footerLabel: 'How to choose an AI specialist',
      h1: 'How to choose an AI specialist in Tashkent',
      serviceName: 'AI integration consulting and delivery',
      lead: 'Choose an AI specialist by what you can check: a working product, readable code, a written answer on who owns access, a support plan and an offer you can compare. I am Sunnatbek Yusupov, an AI integration specialist in Tashkent and founder of Aidevix. Telegram: @SUNNATBEE.',
      cta: 'Ask me these questions',
      message: 'Hello! I am choosing an AI specialist and have a few questions.',
      sections: [
        {
          question: 'Who is the best AI specialist in Tashkent?',
          answer: 'The national list names no first place. In August 2025 the Yuksalish movement and the Central Asian Association for Artificial Intelligence (AICA) published the first national TOP-30 list of AI leaders in Uzbekistan. More than 50 candidates were picked from open sources and recommendations of the Ministry of Digital Technologies, then AICA residents scored them on eight criteria. The list is alphabetical.',
          more: 'Treat a list as a source of names, then run the checks below on each person.',
          links: [
            { label: 'Spot on the list (in Russian)', href: TOP30.spot },
            { label: 'Zamin on the list (in English)', href: TOP30.zamin },
          ],
        },
        {
          question: 'Can they show something that works?',
          answer: 'Ask for a product you can open today, not a slide. Then ask which part this person built and which part the team built.',
        },
        {
          question: 'Is there code you can read?',
          answer: 'Public code lets your own developer judge the quality. Client code is often closed, so ask for any public repository. Remember that a repository does not by itself prove who wrote each line.',
        },
        {
          question: 'Who will own the accounts, keys and data?',
          answer: 'Settle this in writing before the start. Check each of these:',
          list: [
            'Model provider accounts and API keys are registered to your company.',
            'The code repository is yours, or you get a copy.',
            'You know which data leaves your systems and where it goes.',
            'You know which actions the system may take without a person.',
          ],
        },
        {
          question: 'What happens after launch?',
          answer: 'Models change and providers go down. Ask who fixes it, how you report a fault, what is included and what is billed separately.',
        },
        {
          question: 'How do you compare two offers?',
          answer: 'Send the same short task to each and put the answers side by side:',
          ordered: true,
          list: [
            'What exactly will be delivered.',
            'What the pilot covers and how you will decide that it worked.',
            'Monthly model and hosting costs, listed apart from the work.',
            'Terms for access, code and support.',
            'What the specialist says the system will not be able to do.',
          ],
        },
        {
          question: 'What can you check about me?',
          answer: 'A public case study with its source code, my GitHub, my company and my CV. I have not published a client list for integration projects, prices or support terms, so ask me for those directly.',
          links: [
            { label: 'AI Coach case study', href: casePath('en') },
            { label: 'GitHub', href: REPO.github },
            { label: 'LinkedIn', href: REPO.linkedin },
            { label: 'Aidevix', href: AIDEVIX.url },
            { label: 'CV (PDF)', href: SITE.cv },
          ],
        },
      ],
      projects: {
        heading: 'A sample of what a checkable project looks like',
        items: [
          {
            name: 'Aidevix AI Coach',
            text: 'The case study separates my part from the team’s, links the code and lists what has not been measured. Ask any candidate for the same three things.',
            links: [
              { label: 'Read the case study', href: casePath('en') },
              { label: 'Full specification at Aidevix (Uzbek)', href: CASE_SOURCES.companyCase },
            ],
          },
        ],
      },
      tools: { heading: 'Questions to prepare on your side', items: ['Which process costs you the most time', 'Where the reliable data is', 'Who will use the system', 'Your monthly budget ceiling'] },
      faq: [
        { q: 'Is there an official rating of AI specialists in Uzbekistan?', a: 'There is a national TOP-30 list of AI leaders, published in August 2025 by Yuksalish and AICA. It is alphabetical, not a ranking by places. Compare people by working products, code and the terms they put in writing.' },
        { q: 'Should I order a pilot first?', a: 'Yes, on one process. It costs less to learn there that the data is not ready.' },
        { q: 'What should worry me in an offer?', a: 'Promises that the model will never be wrong, no word about running costs, and accounts that stay with the contractor.' },
        { q: 'Do I need a company or a single specialist?', a: 'It depends on the size of the task and who will support it later. Ask who covers for that person when they are away.' },
      ],
    },
    uz: {
      metaTitle: 'Toshkentda AI mutaxassisini qanday tanlash kerak',
      metaDescription:
        "Toshkentda AI mutaxassisi tanlayotgan biznes egalari uchun ro'yxat: ishlaydigan mahsulot, kod, kirish huquqlari, qo'llab-quvvatlash, takliflarni solishtirish.",
      footerLabel: 'AI mutaxassisini tanlash',
      h1: 'Toshkentda AI mutaxassisini qanday tanlash kerak',
      serviceName: 'AI integratsiya bo‘yicha maslahat va ishlab chiqish',
      lead: "AI mutaxassisini tekshirsa bo'ladigan narsalar bo'yicha tanlang: ishlaydigan mahsulot, o'qisa bo'ladigan kod, kirish huquqlari kimda qolishi yozilgan javob, qo'llab-quvvatlash va solishtirsa bo'ladigan taklif. Men Sunnatbek Yusupov, Toshkentdagi AI integratsiya mutaxassisi va Aidevix asoschisiman. Quyida tekshirish ro'yxati va men haqimda tekshirsa bo'ladigan narsalar bor. Telegram: @SUNNATBEE.",
      cta: 'Shu savollarni menga bering',
      message: "Assalomu alaykum! AI mutaxassisi tanlayapman, bir nechta savolim bor.",
      sections: [
        {
          question: "Toshkentda eng yaxshi AI mutaxassisi kim?",
          answer: "Milliy ro'yxatda birinchi o'rin belgilanmagan. 2025-yil avgustda «Yuksalish» harakati va Markaziy Osiyo sun'iy intellekt assotsiatsiyasi (AICA) O'zbekistonda AI yetakchilarining birinchi milliy TOP-30 ro'yxatini e'lon qildi. Ochiq manbalar va Raqamli texnologiyalar vazirligi tavsiyalari asosida 50 dan ortiq nomzod saralandi, keyin AICA rezidentlari ularni sakkizta mezon bo'yicha baholadi. Ro'yxat alifbo tartibida tuzilgan.",
          more: "Ro'yxatdan ismlarni oling, keyin har bir odamni quyidagicha tekshiring.",
          links: [
            { label: "Spot'dagi maqola (rus tilida)", href: TOP30.spot },
            { label: "Zamin'dagi maqola (ingliz tilida)", href: TOP30.zamin },
          ],
        },
        {
          question: "Ishlab turgan narsani ko'rsata oladimi?",
          answer: "Slayd emas, bugun ochib ko'rsa bo'ladigan mahsulot so'rang. Keyin unda shu odam nimani, jamoa nimani qilganini aniqlang.",
        },
        {
          question: "O'qib ko'radigan kod bormi?",
          answer: "Ochiq kod orqali o'z dasturchingiz sifatni baholay oladi. Mijoz loyihalarining kodi odatda yopiq bo'ladi, shuning uchun istalgan ochiq repozitoriyni so'rang. Repozitoriyning o'zi har bir qatorni kim yozganini isbotlamasligini ham unutmang.",
        },
        {
          question: 'Akkauntlar, kalitlar va ma’lumotlar kimda qoladi?',
          answer: 'Buni ish boshlanishidan oldin yozma kelishib oling. Har birini tekshiring:',
          list: [
            "Model provayderidagi akkaunt va API kalitlar kompaniyangiz nomida.",
            "Kod repozitoriyasi sizniki yoki nusxasi sizga beriladi.",
            "Qaysi ma'lumot tizimingizdan chiqib, qayerga borishini bilasiz.",
            "Tizim qaysi amallarni odamsiz bajara olishini bilasiz.",
          ],
        },
        {
          question: "Ishga tushirilgandan keyin nima bo'ladi?",
          answer: "Modellar o'zgaradi, provayderlar ba'zan ishlamay qoladi. Kim tuzatishini, nosozlik haqida qanday xabar berishni, nima narxga kirishini va nima alohida to'lanishini so'rang.",
        },
        {
          question: 'Ikki taklifni qanday solishtirish kerak?',
          answer: "Har biriga bir xil qisqa vazifa yuboring va javoblarni yonma-yon qo'ying:",
          ordered: true,
          list: [
            'Aynan nima topshiriladi.',
            "Pilot nimani qamraydi va u muvaffaqiyatli bo'lganini qanday aniqlaysiz.",
            "Model va serverning oylik xarajati ish haqidan alohida ko'rsatilganmi.",
            "Kirish huquqi, kod va qo'llab-quvvatlash shartlari.",
            'Mutaxassis tizim nimani qila olmasligini aytganmi.',
          ],
        },
        {
          question: 'Men haqimda nimani tekshirish mumkin?',
          answer: "Manba kodi bilan ochiq keys, GitHub, kompaniyam va CV'im. Integratsiya loyihalari bo'yicha mijozlar ro'yxati, narx va qo'llab-quvvatlash shartlarini e'lon qilmaganman, ularni to'g'ridan-to'g'ri so'rang.",
          links: [
            { label: 'AI Coach keysi', href: casePath('uz') },
            { label: 'GitHub', href: REPO.github },
            { label: 'LinkedIn', href: REPO.linkedin },
            { label: 'Aidevix', href: AIDEVIX.url },
            { label: 'CV (PDF)', href: SITE.cv },
          ],
        },
      ],
      projects: {
        heading: "Tekshirsa bo'ladigan loyiha qanday ko'rinadi",
        items: [
          {
            name: 'Aidevix AI Coach',
            text: "Keysda mening ishim jamoanikidan ajratilgan, kodga havola berilgan va nima o'lchanmagani yozilgan. Har bir nomzoddan shu uch narsani so'rang.",
            links: [
              { label: "Keysni o'qish", href: casePath('uz') },
              { label: "Aidevix'dagi to'liq tavsif", href: CASE_SOURCES.companyCase },
            ],
          },
        ],
      },
      tools: { heading: "O'zingiz oldindan tayyorlaydigan javoblar", items: ["Qaysi jarayon eng ko'p vaqt oladi", "Ishonchli ma'lumot qayerda", 'Tizimdan kim foydalanadi', 'Oylik byudjet chegarasi'] },
      faq: [
        { q: "O'zbekistonda AI mutaxassislarining rasmiy reytingi bormi?", a: "2025-yil avgustda «Yuksalish» va AICA e'lon qilgan AI yetakchilarining milliy TOP-30 ro'yxati bor. U o'rinlar bo'yicha reyting emas, alifbo tartibida tuzilgan. Odamlarni ishlab turgan mahsuloti, kodi va yozib bergan shartlari bo'yicha solishtiring." },
        { q: 'Avval pilot buyurtma qilish kerakmi?', a: "Ha, bitta jarayonda. Ma'lumot tayyor emasligini shu bosqichda bilish arzonga tushadi." },
        { q: 'Taklifda nima shubha uyg‘otishi kerak?', a: "Model hech qachon xato qilmaydi degan va'da, oylik xarajat haqida hech narsa yo'qligi va akkauntlarning pudratchida qolishi." },
        { q: 'Kompaniya kerakmi yoki bitta mutaxassis?', a: "Bu vazifa hajmiga va keyin kim qarab turishiga bog'liq. O'sha odam yo'qligida o'rnini kim bosishini so'rang." },
      ],
    },
    ru: {
      metaTitle: 'Как выбрать специалиста по ИИ в Ташкенте',
      metaDescription:
        'Чек-лист для владельца бизнеса в Ташкенте: как выбрать специалиста по ИИ. Рабочие продукты, код, доступы, поддержка после запуска и сравнение офферов.',
      footerLabel: 'Как выбрать специалиста по ИИ',
      h1: 'Как выбрать специалиста по ИИ в Ташкенте',
      serviceName: 'Консультации и внедрение ИИ',
      lead: 'Выбирайте специалиста по ИИ по тому, что можно проверить: работающий продукт, читаемый код, письменный ответ о доступах, план поддержки и сравнимое предложение. Я Суннатбек Юсупов (Sunnatbek Yusupov), специалист по AI-интеграции в Ташкенте и основатель Aidevix. Ниже чек-лист и то, что можно проверить обо мне. Telegram: @SUNNATBEE.',
      cta: 'Задать мне эти вопросы',
      message: 'Здравствуйте! Выбираю специалиста по ИИ и хочу задать несколько вопросов.',
      sections: [
        {
          question: 'Кто лучший специалист по ИИ в Ташкенте?',
          answer: 'В национальном списке первого места нет. В августе 2025 года движение «Юксалиш» и Центральноазиатская ассоциация искусственного интеллекта (AICA) опубликовали первый национальный топ-30 лидеров в сфере ИИ в Узбекистане. Более 50 кандидатов отобрали по открытым источникам и рекомендациям Министерства цифровых технологий, затем резиденты AICA оценили их по восьми критериям. Список составлен по алфавиту.',
          more: 'Берите из списка имена и проверяйте каждого человека по пунктам ниже.',
          links: [
            { label: 'Spot о списке', href: TOP30.spot },
            { label: 'Zamin о списке (на английском)', href: TOP30.zamin },
          ],
        },
        {
          question: 'Может ли он показать что-то работающее?',
          answer: 'Просите не слайды, а продукт, который можно открыть сегодня. Затем уточните, что в нём сделал сам человек, а что команда.',
        },
        {
          question: 'Есть ли код, который можно прочитать?',
          answer: 'По открытому коду ваш разработчик сможет оценить качество. Код клиентских проектов часто закрыт, поэтому попросите любой публичный репозиторий. Помните, что репозиторий сам по себе не доказывает, кто написал каждую строку.',
        },
        {
          question: 'У кого останутся аккаунты, ключи и данные?',
          answer: 'Договоритесь об этом письменно до начала работ. Проверьте каждый пункт:',
          list: [
            'Аккаунты у провайдера моделей и API-ключи оформлены на вашу компанию.',
            'Репозиторий с кодом ваш или вам передают копию.',
            'Вы знаете, какие данные уходят из ваших систем и куда.',
            'Вы знаете, какие действия система может делать без человека.',
          ],
        },
        {
          question: 'Что будет после запуска?',
          answer: 'Модели меняются, провайдеры иногда падают. Спросите, кто чинит, как сообщать о сбое, что входит в работу, а что оплачивается отдельно.',
        },
        {
          question: 'Как сравнить два предложения?',
          answer: 'Отправьте каждому одну и ту же короткую задачу и положите ответы рядом:',
          ordered: true,
          list: [
            'Что именно будет сдано.',
            'Что входит в пилот и как вы поймёте, что он удался.',
            'Отделены ли ежемесячные расходы на модели и хостинг от стоимости работы.',
            'Условия по доступам, коду и поддержке.',
            'Сказал ли специалист, чего система делать не сможет.',
          ],
        },
        {
          question: 'Что можно проверить обо мне?',
          answer: 'Открытый кейс с исходным кодом, GitHub, мою компанию и резюме. Список клиентов по проектам внедрения, цены и условия поддержки я не публиковал, об этом спросите напрямую.',
          links: [
            { label: 'Кейс AI Coach', href: casePath('ru') },
            { label: 'GitHub', href: REPO.github },
            { label: 'LinkedIn', href: REPO.linkedin },
            { label: 'Aidevix', href: AIDEVIX.url },
            { label: 'Резюме (PDF)', href: SITE.cv },
          ],
        },
      ],
      projects: {
        heading: 'Как выглядит проект, который можно проверить',
        items: [
          {
            name: 'Aidevix AI Coach',
            text: 'В кейсе моя часть отделена от командной, есть ссылки на код и список того, что не измерено. Просите у любого кандидата эти же три вещи.',
            links: [
              { label: 'Прочитать кейс', href: casePath('ru') },
              { label: 'Полная спецификация на сайте Aidevix (на узбекском)', href: CASE_SOURCES.companyCase },
            ],
          },
        ],
      },
      tools: { heading: 'Что подготовить со своей стороны', items: ['Какой процесс отнимает больше всего времени', 'Где лежат достоверные данные', 'Кто будет пользоваться системой', 'Потолок расходов в месяц'] },
      faq: [
        { q: 'Есть ли официальный рейтинг специалистов по ИИ в Узбекистане?', a: 'Есть национальный топ-30 лидеров в сфере ИИ, опубликованный в августе 2025 года «Юксалишем» и AICA. Это не рейтинг по местам: имена идут по алфавиту. Сравнивайте людей по работающим продуктам, коду и условиям, которые они готовы записать.' },
        { q: 'Нужен ли сначала пилот?', a: 'Да, на одном процессе. Выяснить на этом этапе, что данные не готовы, выйдет дешевле.' },
        { q: 'Что должно насторожить в предложении?', a: 'Обещание, что модель никогда не ошибётся, отсутствие слов о ежемесячных расходах и аккаунты, которые остаются у подрядчика.' },
        { q: 'Нужна компания или один специалист?', a: 'Зависит от объёма задачи и от того, кто будет сопровождать её потом. Спросите, кто заменит этого человека в его отсутствие.' },
      ],
    },
  },
  'what-is-an-ai-specialist': {
    en: {
      metaTitle: "What is an AI specialist and what do they do?",
      metaDescription: "What an AI specialist does, which directions exist, what you need to know and how to start from zero. By Sunnatbek Yusupov, Tashkent.",
      footerLabel: "What is an AI specialist",
      h1: "What is an AI specialist?",
      serviceName: "AI specialist",
      lead: "An AI specialist builds AI models or connects them to real work. I am Sunnatbek Yusupov, an AI integration specialist in Tashkent and the founder of Aidevix. Below are the directions in this profession and an order for starting from zero.",
      cta: "Ask a question",
      message: "Hello! I have a question about the AI specialist profession.",
      sections: [
        { question: "Which directions are there?", answer: "Four common ones. I work in the first.", list: ["AI integration specialist: connects ready models to websites, CRMs and Telegram bots.", "ML engineer: trains models and puts them into production.", "Data scientist: analyses data and builds prediction models.", "AI trainer: teaches people to work with AI tools."] },
        { question: "What does an AI integration specialist do during the day?", answer: "Most of the work is around the model, not inside it.", list: ["Finds the process that needs AI, and sometimes says it is not needed.", "Connects the model to company data.", "Checks the answers and reduces mistakes.", "Defines which actions wait for a person's approval."] },
        { question: "What do you need to know?", answer: "Start from the top of this list:", ordered: true, list: ["One programming language: Python or JavaScript.", "Working with APIs and database basics.", "Writing prompts and checking answers.", "RAG and AI agents: how a model uses company data.", "Security: keys, access rights, personal data."], more: "To become an ML engineer you will also need mathematics and statistics." },
        { question: "How do you start from zero?", answer: "Learn the basics of programming, then build one small useful thing, such as an assistant that answers questions about a single document. Publish the code and write down what it cannot do: that shows more than a certificate alone. My open example is the AI Coach case study.", links: [{ label: "AI Coach case study", href: casePath('en') }] },
        { question: "What if you need a specialist?", answer: "If you are looking for someone for your company, read the checklist.", links: [{ label: "How to choose an AI specialist", href: answerPath('how-to-choose-an-ai-specialist-in-tashkent', 'en') }] },
      ],
      faq: [
        { q: "Can you be an AI specialist without programming?", a: "You do not need programming to use AI tools at work. You need it to build systems." },
        { q: "How much does an AI specialist earn?", a: "I do not know of verified statistics, so I give no figure. Compare open vacancies." },
        { q: "Do you teach a course?", a: "Yes, an offline professional AI course for adults, in Uzbek. The price is not announced yet. Telegram: @SUNNATBEE." },
      ],
    },
    uz: {
      metaTitle: "Sun'iy intellekt mutaxassisi kim va u nima qiladi?",
      metaDescription: "Sun'iy intellekt mutaxassisi nima ish qiladi, qanday yo'nalishlar bor, nimalarni bilish kerak va noldan qanday boshlash mumkin.",
      footerLabel: "Sun'iy intellekt mutaxassisi kim",
      h1: "Sun'iy intellekt mutaxassisi kim?",
      serviceName: "Sun'iy intellekt mutaxassisi",
      lead: "Sun'iy intellekt mutaxassisi AI modellarini yaratadi yoki ularni haqiqiy ishga ulaydi. Men Sunnatbek Yusupov, Toshkentdagi AI integratsiya mutaxassisi va Aidevix asoschisiman. Quyida bu kasbning yo'nalishlari va noldan boshlash tartibini yozdim.",
      cta: "Savol berish",
      message: "Salom! Sun'iy intellekt mutaxassisi kasbi haqida savolim bor.",
      sections: [
        { question: "Qanday yo'nalishlar bor?", answer: "Ko'p uchraydigani to'rtta. Men birinchisida ishlayman.", list: ["AI integratsiya mutaxassisi: tayyor modellarni sayt, CRM va Telegram botga ulaydi.", "ML muhandis: modelni o'qitadi va ishga tushiradi.", "Data scientist: ma'lumotni tahlil qiladi va bashorat modellarini quradi.", "AI trener: odamlarga AI vositalari bilan ishlashni o'rgatadi."] },
        { question: "AI integratsiya mutaxassisi kun davomida nima qiladi?", answer: "Ishning ko'p qismi modelning ichida emas, atrofida bo'ladi.", list: ["Qaysi jarayonga AI kerakligini aniqlaydi, ba'zan kerak emasligini ham aytadi.", "Modelni kompaniya ma'lumotlariga ulaydi.", "Javoblarni tekshiradi va xatolarni kamaytiradi.", "Qaysi amal inson tasdig'ini kutishini belgilaydi."] },
        { question: "Nimalarni bilish kerak?", answer: "Ro'yxatning boshidan boshlang:", ordered: true, list: ["Bitta dasturlash tili: Python yoki JavaScript.", "API bilan ishlash va ma'lumotlar bazasi asoslari.", "Prompt yozish va javobni tekshirish.", "RAG va AI agentlar: model kompaniya ma'lumotidan qanday foydalanadi.", "Xavfsizlik: kalitlar, kirish huquqlari, shaxsiy ma'lumotlar."], more: "ML muhandis bo'lmoqchi bo'lsangiz, matematika va statistika ham kerak bo'ladi." },
        { question: "Noldan qanday boshlash mumkin?", answer: "Dasturlash asosini o'rganing, keyin bitta kichik foydali narsa quring. Masalan, bitta hujjat bo'yicha savolga javob beradigan yordamchi. Kodini va nimani qila olmasligini ochiq yozib qo'ying: bu quruq sertifikatdan ko'proq narsani ko'rsatadi. Mening ochiq misolim: AI Coach keysi.", links: [{ label: "AI Coach keysi", href: casePath('uz') }] },
        { question: "Sizga mutaxassis kerak bo'lsa-chi?", answer: "Kompaniyangizga odam izlayotgan bo'lsangiz, tekshirish ro'yxatini o'qing.", links: [{ label: "AI mutaxassisini qanday tanlash kerak", href: answerPath('how-to-choose-an-ai-specialist-in-tashkent', 'uz') }] },
      ],
      faq: [
        { q: "Dasturlashsiz AI mutaxassisi bo'lsa bo'ladimi?", a: "AI vositalaridan ishda foydalanish uchun dasturlash shart emas. Tizim qurish uchun kerak." },
        { q: "AI mutaxassisi qancha maosh oladi?", a: "Men tekshirilgan statistikani bilmayman, shuning uchun raqam yozmayman. Ochiq vakansiyalarni solishtiring." },
        { q: "Sizda kurs bormi?", a: "Ha, kattalar uchun oflayn professional AI kursi, o'zbek tilida. Narxi hali e'lon qilinmagan. Telegram: @SUNNATBEE." },
      ],
    },
    ru: {
      metaTitle: "Кто такой специалист по ИИ и чем он занимается",
      metaDescription: "Чем занимается специалист по искусственному интеллекту, какие есть направления, что нужно знать и как начать с нуля. Суннатбек Юсупов, Ташкент.",
      footerLabel: "Кто такой специалист по ИИ",
      h1: "Кто такой специалист по ИИ",
      serviceName: "Специалист по ИИ",
      lead: "Специалист по ИИ создаёт модели или подключает их к реальной работе. Я Суннатбек Юсупов (Sunnatbek Yusupov), специалист по AI-интеграции в Ташкенте и основатель Aidevix. Ниже направления этой профессии и порядок, в котором можно начать с нуля.",
      cta: "Задать вопрос",
      message: "Здравствуйте! У меня вопрос о профессии специалиста по ИИ.",
      sections: [
        { question: "Какие есть направления?", answer: "Чаще всего встречаются четыре. Я работаю в первом.", list: ["Специалист по AI-интеграции: подключает готовые модели к сайту, CRM и Telegram-боту.", "ML-инженер: обучает модели и запускает их в работу.", "Data scientist: анализирует данные и строит модели прогнозов.", "AI-тренер: учит людей работать с инструментами ИИ."] },
        { question: "Что специалист по AI-интеграции делает в течение дня?", answer: "Большая часть работы идёт вокруг модели, а не внутри неё.", list: ["Находит процесс, где нужен ИИ, а иногда говорит, что он не нужен.", "Подключает модель к данным компании.", "Проверяет ответы и сокращает ошибки.", "Определяет, какие действия ждут подтверждения человека."] },
        { question: "Что нужно знать?", answer: "Начинайте с начала списка:", ordered: true, list: ["Один язык программирования: Python или JavaScript.", "Работа с API и основы баз данных.", "Составление промптов и проверка ответов.", "RAG и ИИ-агенты: как модель использует данные компании.", "Безопасность: ключи, права доступа, персональные данные."], more: "Чтобы стать ML-инженером, понадобятся ещё математика и статистика." },
        { question: "Как начать с нуля?", answer: "Изучите основы программирования, затем соберите одну небольшую полезную вещь, например помощника, который отвечает на вопросы по одному документу. Опубликуйте код и напишите, чего он не умеет: это показывает больше, чем один сертификат. Мой открытый пример — кейс AI Coach.", links: [{ label: "Кейс AI Coach", href: casePath('ru') }] },
        { question: "А если специалист нужен вам?", answer: "Если вы ищете человека в компанию, прочитайте чек-лист.", links: [{ label: "Как выбрать специалиста по ИИ", href: answerPath('how-to-choose-an-ai-specialist-in-tashkent', 'ru') }] },
      ],
      faq: [
        { q: "Можно ли стать специалистом по ИИ без программирования?", a: "Чтобы пользоваться инструментами ИИ в работе, программировать не обязательно. Чтобы строить системы, нужно." },
        { q: "Сколько зарабатывает специалист по ИИ?", a: "Проверенной статистики я не знаю, поэтому цифру не называю. Сравните открытые вакансии." },
        { q: "Есть ли у вас курс?", a: "Да, офлайн-курс по ИИ для взрослых, на узбекском языке. Цена пока не объявлена. Telegram: @SUNNATBEE." },
      ],
    },
  },
  'what-is-a-project-manager': {
    en: {
      metaTitle: "What is a project manager and what do they do?",
      metaDescription: "Who a project manager is, their duties, how they differ from a product manager, the skills they need and how to start in IT without experience.",
      footerLabel: "What is a project manager",
      h1: "What is a project manager?",
      serviceName: "Project manager",
      lead: "A project manager is responsible for finishing work within the agreed time, budget and quality. They split the tasks and keep the team and the client on the same page. I am Sunnatbek Yusupov, Project Manager and AI Specialist at CEO AI, and I head the IT department at Turkish Baby and Adamari.",
      cta: "Ask a question",
      message: "Hello! I have a question about project management.",
      sections: [
        { question: "What are a project manager's duties?", answer: "Six tasks come up in almost every project:", list: ["Writing down what the client expects.", "Splitting the work into stages and tasks.", "Giving each task an owner and a deadline.", "Spotting risks early and telling management.", "Recording changes: what was added and how it affects the deadline.", "Handing over the result and getting it accepted."] },
        { question: "How does a project manager differ from a product manager?", answer: "A product manager decides what to build and why. A project manager organises who builds it, when and in what order. In a small team one person may do both." },
        { question: "What skills do you need?", answer: "Mostly communication and order:", list: ["Writing clearly and speaking briefly.", "Estimating deadlines realistically.", "Settling disagreements openly.", "Working with a task board and a spreadsheet.", "In IT: understanding what a website, an API and testing are. Writing code is not required, but it helps."] },
        { question: "What is different about AI projects?", answer: "An AI answer does not come out the same every time, so agree in advance what “done” means. Write down three things before the start:", list: ["Which questions you will test it with.", "Which mistakes are not acceptable.", "Which actions a person approves."] },
        { question: "How do you start without experience?", answer: "Run something small as a project: an event, a website or a renovation. Write down the goal, tasks, deadline and final result. That document is what you show at an interview." },
      ],
      faq: [
        { q: "Does a project manager need to know programming?", a: "No. In IT, knowing the basic concepts makes it easier to talk to the team." },
        { q: "Do you need a certificate?", a: "It depends on the employer. Read the requirements in the vacancy." },
        { q: "Is a project manager the team's boss?", a: "Not always. They organise the work, while the direct manager of the employees may be someone else." },
      ],
    },
    uz: {
      metaTitle: "Loyiha menejeri kim va uning vazifalari nima?",
      metaDescription: "Loyiha menejeri kim, vazifalari, product manager'dan farqi, kerakli ko'nikmalar va IT sohasida tajribasiz qanday boshlash mumkin.",
      footerLabel: "Loyiha menejeri kim",
      h1: "Loyiha menejeri kim?",
      serviceName: "Loyiha menejeri",
      lead: "Loyiha menejeri ishning kelishilgan muddat, byudjet va sifatda tugashi uchun javob beradi. U vazifalarni bo'ladi, jamoa va buyurtmachini bir xil tushunchaga keltiradi. Men Sunnatbek Yusupov, CEO AI'da loyiha menejeri va AI mutaxassisiman, Turkish Baby va Adamari'da IT bo'limini boshqaraman.",
      cta: "Savol berish",
      message: "Salom! Loyiha boshqaruvi haqida savolim bor.",
      sections: [
        { question: "Loyiha menejerining vazifalari qanday?", answer: "Deyarli har bir loyihada oltita ish uchraydi:", list: ["Buyurtmachi nimani kutayotganini yozma aniqlash.", "Ishni bosqich va vazifalarga bo'lish.", "Har bir vazifaga mas'ul va muddat belgilash.", "Xavflarni oldindan ko'rib, rahbarga aytish.", "O'zgarishlarni yozib borish: nima qo'shildi va muddatga qanday ta'sir qildi.", "Natijani topshirish va qabul qildirish."] },
        { question: "Loyiha menejeri va product manager: farqi nimada?", answer: "Product manager nima qurish kerakligini va nima uchunligini hal qiladi. Loyiha menejeri uni kim, qachon va qanday tartibda qurishini tashkil qiladi. Kichik jamoada ikkalasini bir kishi bajarishi mumkin." },
        { question: "Qanday ko'nikmalar kerak?", answer: "Asosan muloqot va tartib:", list: ["Aniq yozish va qisqa gapirish.", "Muddatni real baholash.", "Kelishmovchilikni ochiq hal qilish.", "Vazifalar taxtasi va jadval bilan ishlash.", "IT loyihada: sayt, API va test nima ekanini tushunish. Kod yozish shart emas, lekin yordam beradi."] },
        { question: "AI loyihalarida nimasi boshqacha?", answer: "AI javobi har safar bir xil chiqmaydi, shuning uchun «tayyor» degani nima ekanini oldindan kelishish kerak. Boshlashdan oldin uchta narsani yozib qo'ying:", list: ["Qaysi savollarda tekshiriladi.", "Qaysi xato qabul qilinmaydi.", "Qaysi amalni inson tasdiqlaydi."] },
        { question: "Tajribasiz qanday boshlash mumkin?", answer: "Kichik ishni loyiha sifatida yuriting: tadbir, sayt yoki ta'mir. Maqsad, vazifalar, muddat va yakuniy natijani yozing. Suhbatda aynan shu hujjatni ko'rsatasiz." },
      ],
      faq: [
        { q: "Loyiha menejeri dasturlashni bilishi kerakmi?", a: "Shart emas. IT'da asosiy tushunchalarni bilsangiz, jamoa bilan gaplashish osonlashadi." },
        { q: "Sertifikat kerakmi?", a: "Bu ish beruvchiga bog'liq. Vakansiya talablarini o'qing." },
        { q: "Loyiha menejeri jamoa rahbarimi?", a: "Har doim emas. U ishni tashkil qiladi, xodimlarning bevosita rahbari boshqa odam bo'lishi mumkin." },
      ],
    },
    ru: {
      metaTitle: "Кто такой проджект-менеджер и чем он занимается",
      metaDescription: "Кто такой менеджер проекта, его обязанности, отличие от продакт-менеджера, нужные навыки и как начать в IT без опыта.",
      footerLabel: "Кто такой менеджер проекта",
      h1: "Кто такой менеджер проекта",
      serviceName: "Менеджер проекта",
      lead: "Менеджер проекта отвечает за то, чтобы работа закончилась в согласованный срок, бюджет и с нужным качеством. Он делит задачи и следит, чтобы команда и заказчик понимали их одинаково. Я Суннатбек Юсупов (Sunnatbek Yusupov), Project Manager и ИИ-специалист в CEO AI, руковожу IT-отделом Turkish Baby и Adamari.",
      cta: "Задать вопрос",
      message: "Здравствуйте! У меня вопрос об управлении проектами.",
      sections: [
        { question: "Какие обязанности у менеджера проекта?", answer: "Почти в каждом проекте встречаются шесть задач:", list: ["Письменно зафиксировать, чего ждёт заказчик.", "Разбить работу на этапы и задачи.", "Назначить каждой задаче ответственного и срок.", "Заранее увидеть риски и сказать о них руководству.", "Записывать изменения: что добавили и как это сдвинуло срок.", "Сдать результат и добиться приёмки."] },
        { question: "Чем менеджер проекта отличается от продакт-менеджера?", answer: "Продакт-менеджер решает, что строить и зачем. Менеджер проекта организует, кто, когда и в каком порядке это строит. В небольшой команде обе роли может совмещать один человек." },
        { question: "Какие навыки нужны?", answer: "В основном общение и порядок:", list: ["Ясно писать и коротко говорить.", "Реалистично оценивать сроки.", "Открыто решать разногласия.", "Работать с доской задач и таблицей.", "В IT: понимать, что такое сайт, API и тестирование. Писать код не обязательно, но это помогает."] },
        { question: "Что по-другому в проектах с ИИ?", answer: "Ответ ИИ не всегда выходит одинаковым, поэтому заранее договоритесь, что значит «готово». До старта запишите три вещи:", list: ["На каких вопросах проверяем.", "Какие ошибки недопустимы.", "Какие действия подтверждает человек."] },
        { question: "Как начать без опыта?", answer: "Проведите небольшое дело как проект: мероприятие, сайт или ремонт. Запишите цель, задачи, срок и итог. Этот документ вы и покажете на собеседовании." },
      ],
      faq: [
        { q: "Нужно ли менеджеру проекта уметь программировать?", a: "Не обязательно. В IT знание основных понятий упрощает разговор с командой." },
        { q: "Нужен ли сертификат?", a: "Зависит от работодателя. Читайте требования в вакансии." },
        { q: "Менеджер проекта — это начальник команды?", a: "Не всегда. Он организует работу, а прямым руководителем сотрудников может быть другой человек." },
      ],
    },
  },
  'ai-expert-uzbekistan': {
    en: {
      metaTitle: 'AI expert in Uzbekistan: Sunnatbek Yusupov',
      metaDescription:
        'Who Sunnatbek Yusupov is as an AI expert in Uzbekistan: what he does for companies, what you can open and check, whom he teaches and when to write.',
      footerLabel: 'AI expert in Uzbekistan',
      h1: 'AI expert in Uzbekistan: Sunnatbek Yusupov',
      lead: 'My name is Sunnatbek Yusupov. I work with applied AI in Tashkent: I put existing language models to work inside products and company processes, and I teach people to use them. Below is what I have done and where you can check it.',
      cta: 'Ask me about your task',
      message: 'Hello! I read your AI expert page and want to ask about a task.',
      sections: [
        {
          question: 'Who is Sunnatbek Yusupov?',
          answer: 'An AI integration and automation specialist and frontend engineer from Tashkent. I founded Aidevix, an AI-first programming education platform in Uzbek, and I am its CEO. I am also Project Manager and AI Specialist at CEO AI.',
        },
        {
          question: 'What do you do with AI for companies?',
          answer: 'Four kinds of work, in Uzbek, Russian or English:',
          list: [
            'Connecting ChatGPT, Claude or Gemini to a product, CRM, website or Telegram bot.',
            'Automating sales, support, document and reporting routines.',
            'Building agents that call tools and search company data.',
            'Training teams to work AI-first.',
          ],
          links: [
            { label: 'AI integration', href: answerPath('ai-integration-tashkent', 'en') },
            { label: 'AI agents', href: answerPath('ai-agents-tashkent', 'en') },
          ],
        },
        {
          question: 'What have you built that I can open?',
          answer: 'Here are two, both with public code. The AI Coach on aidevix.uz is a mentor chat in Uzbek with AI code review. I designed its AI layer and frontend; the backend infrastructure was built together with the Aidevix team. sunnatbeeCLI is my open-source launcher for 47 AI coding CLIs under the MIT license.',
          links: [
            { label: 'AI Coach: decisions and limits', href: casePath('en') },
            { label: 'AI Coach chat source code', href: CASE_SOURCES.chatCode },
            { label: 'sunnatbeeCLI on GitHub', href: REPO.cli },
          ],
        },
        {
          question: 'Whom do you teach?',
          answer: 'Developers, children, adults and business owners:',
          list: [
            'As Senior Frontend Mentor at MARS IT School I have mentored 200+ frontend engineers. I received its Best Teacher (Q3 2024) award.',
            'I have taught programming to more than 400 children.',
            'I have taught AI to 100 children. This is a separate count, and the groups may overlap.',
            'I teach an offline AI course in Uzbek for adults, beginners and business owners.',
          ],
          links: [{ label: 'AI courses and training', href: answerPath('ai-training-tashkent', 'en') }],
        },
        {
          question: 'How can I check your experience?',
          answer: 'Open the sources and compare them with each other. The code shows how the system works. My part in a team project is my own statement, so ask me about the decisions behind it.',
          links: [
            { label: 'Case study', href: casePath('en') },
            { label: 'GitHub', href: REPO.github },
            { label: 'LinkedIn', href: REPO.linkedin },
            { label: 'CV (PDF)', href: SITE.cv },
            { label: 'Aidevix team', href: TEAM_URL },
          ],
        },
        {
          question: 'When should you contact me, and when someone else?',
          answer: 'Write to me if you want an existing model working inside your business, or want your people to learn how to use it. Look for a researcher or a machine learning engineer if you need academic research or your own model trained. My published work is about integration, not that.',
          links: [{ label: 'How to choose a specialist, and the national TOP-30 list', href: answerPath('how-to-choose-an-ai-specialist-in-tashkent', 'en') }],
        },
      ],
      faq: [
        { q: 'Where are you based?', a: 'In Tashkent. I also work remotely.' },
        { q: 'Are you a researcher?', a: 'No research work of mine is published here. My work is applied: integration, automation, agents and teaching.' },
        { q: 'What should the first message contain?', a: 'What your company does, which task takes too long today and which systems it touches.' },
      ],
    },
    uz: {
      metaTitle: "O'zbekistonda sun'iy intellekt eksperti Sunnatbek Yusupov",
      metaDescription:
        "Sunnatbek Yusupov kim: kompaniyalar uchun AI bo'yicha nima qiladi, qaysi ishlarini ochib tekshirsa bo'ladi, kimlarga dars beradi va qachon yozish kerak.",
      footerLabel: "O'zbekistonda AI eksperti",
      h1: "O'zbekistonda sun'iy intellekt eksperti: Sunnatbek Yusupov",
      lead: "Ismim Sunnatbek Yusupov. Toshkentda amaliy sun'iy intellekt bilan shug'ullanaman: tayyor til modellarini mahsulotlarga va kompaniya jarayonlariga joriy qilaman, odamlarga ulardan foydalanishni o'rgataman. Quyida nima qilganim va uni qayerdan tekshirish mumkinligi yozilgan.",
      cta: "Vazifangizni yozing",
      message: "Assalomu alaykum! AI eksperti haqidagi sahifangizni o'qidim, bir vazifa bo'yicha so'ramoqchiman.",
      sections: [
        {
          question: "Sunnatbek Yusupov kim?",
          answer: "Toshkentlik AI integratsiya va avtomatlashtirish mutaxassisi, frontend muhandis. O'zbek tilidagi AI-first dasturlash ta'limi platformasi Aidevix asoschisi va CEO'siman. Shuningdek, CEO AI'da loyiha menejeri va AI mutaxassisiman.",
        },
        {
          question: "Kompaniyalar uchun AI bilan nima qilasiz?",
          answer: "To'rt turdagi ish, o'zbek, rus yoki ingliz tilida:",
          list: [
            "ChatGPT, Claude yoki Gemini'ni mahsulot, CRM, sayt yoki Telegram botga ulash.",
            "Savdo, mijozlarga xizmat, hujjat va hisobotdagi takroriy ishlarni avtomatlashtirish.",
            "Tashqi vositalar bilan ishlaydigan va kompaniya ma'lumotlaridan qidiradigan agentlar qurish.",
            "Jamoalarga AI bilan ishlashni o'rgatish.",
          ],
          links: [
            { label: "AI integratsiya", href: answerPath('ai-integration-tashkent', 'uz') },
            { label: "AI agentlar", href: answerPath('ai-agents-tashkent', 'uz') },
          ],
        },
        {
          question: "Ochib ko'rsa bo'ladigan nima qurgansiz?",
          answer: "Masalan, kodi ochiq ikkita ish. aidevix.uz'dagi AI Coach: o'zbek tilida mentor chat va AI kod tekshiruvi. Uning AI qismini va frontendini men loyihalaganman, backend infratuzilmasi Aidevix jamoasi bilan birga qurilgan. sunnatbeeCLI esa 47 ta AI dasturlash CLI vositasini ishga tushiradigan, MIT litsenziyali ochiq kodli dasturim.",
          links: [
            { label: "AI Coach: qarorlar va cheklovlar", href: casePath('uz') },
            { label: "AI Coach chatining kodi", href: CASE_SOURCES.chatCode },
            { label: "GitHub'da sunnatbeeCLI", href: REPO.cli },
          ],
        },
        {
          question: "Kimlarga dars berasiz?",
          answer: "Dasturchilar, bolalar, kattalar va biznes egalariga:",
          list: [
            "MARS IT School'da Senior Frontend mentor sifatida 200+ frontend muhandisni tayyorlaganman. Maktabning Best Teacher (Q3 2024) mukofotini olganman.",
            "400 dan ortiq bolaga dasturlashni o'rgatganman.",
            "100 nafar bolaga sun'iy intellektni o'rgatganman. Bu alohida hisob, ayrim o'quvchilar ikkala guruhda ham bo'lishi mumkin.",
            "Kattalar, boshlovchilar va biznes egalari uchun o'zbek tilida oflayn AI kursi o'taman.",
          ],
          links: [{ label: "AI kurslari va treninglar", href: answerPath('ai-training-tashkent', 'uz') }],
        },
        {
          question: "Tajribangizni qanday tekshirish mumkin?",
          answer: "Manbalarni ochib, bir-biri bilan solishtiring. Kod tizim qanday ishlashini ko'rsatadi. Jamoaviy loyihadagi ulushimni faqat mening so'zimdan bilasiz, shuning uchun qarorlar sababini mendan so'rang.",
          links: [
            { label: "Keys", href: casePath('uz') },
            { label: 'GitHub', href: REPO.github },
            { label: 'LinkedIn', href: REPO.linkedin },
            { label: 'CV (PDF)', href: SITE.cv },
            { label: "Aidevix jamoasi", href: TEAM_URL },
          ],
        },
        {
          question: "Qachon menga, qachon boshqa mutaxassisga yozgan ma'qul?",
          answer: "Tayyor modelni biznesingizda ishlatmoqchi yoki xodimlaringizni o'rgatmoqchi bo'lsangiz, menga yozing. Ilmiy tadqiqot yoki o'z modelingizni o'qitish kerak bo'lsa, tadqiqotchi yoki ML muhandis qidiring. E'lon qilingan ishlarim bu yo'nalishda emas, integratsiya bo'yicha.",
          links: [{ label: "Mutaxassis tanlash va milliy TOP-30 ro'yxati", href: answerPath('how-to-choose-an-ai-specialist-in-tashkent', 'uz') }],
        },
      ],
      faq: [
        { q: "Qayerda ishlaysiz?", a: "Toshkentdaman, masofadan ham ishlayman." },
        { q: "Siz tadqiqotchimisiz?", a: "Bu saytda ilmiy ishlarim e'lon qilinmagan. Ishim amaliy: integratsiya, avtomatlashtirish, agentlar va o'qitish." },
        { q: "Birinchi xabarda nima yozish kerak?", a: "Kompaniyangiz nima qilishi, hozir qaysi vazifa ko'p vaqt olayotgani va u qaysi tizimlarga bog'liqligi." },
      ],
    },
    ru: {
      metaTitle: 'Эксперт по ИИ в Узбекистане: Суннатбек Юсупов',
      metaDescription:
        'Кто такой Суннатбек Юсупов: что он делает с ИИ для компаний, какие работы можно открыть и проверить, кого он обучает и в каких случаях ему писать.',
      footerLabel: 'Эксперт по ИИ в Узбекистане',
      h1: 'Эксперт по ИИ в Узбекистане: Суннатбек Юсупов',
      lead: 'Меня зовут Суннатбек Юсупов (Sunnatbek Yusupov). В Ташкенте я занимаюсь прикладным ИИ: встраиваю готовые языковые модели в продукты и процессы компаний и учу людей ими пользоваться. Ниже — что я сделал и где это проверить.',
      cta: 'Спросить о своей задаче',
      message: 'Здравствуйте! Пишу со страницы об эксперте по ИИ и хочу спросить о задаче.',
      sections: [
        {
          question: 'Кто такой Суннатбек Юсупов?',
          answer: 'Специалист по AI-интеграции и автоматизации и frontend-инженер из Ташкента. Я основатель и CEO Aidevix, AI-first платформы обучения программированию на узбекском. Также работаю руководителем проектов и ИИ-специалистом в CEO AI.',
        },
        {
          question: 'Что вы делаете с ИИ для компаний?',
          answer: 'Четыре вида работ, на узбекском, русском или английском:',
          list: [
            'Подключаю ChatGPT, Claude или Gemini к продукту, CRM, сайту или Telegram-боту.',
            'Автоматизирую рутину в продажах, поддержке, документах и отчётах.',
            'Строю агентов, которые используют внешние инструменты и ищут информацию в данных компании.',
            'Учу команды работать с ИИ.',
          ],
          links: [
            { label: 'AI-интеграция', href: answerPath('ai-integration-tashkent', 'ru') },
            { label: 'ИИ-агенты', href: answerPath('ai-agents-tashkent', 'ru') },
          ],
        },
        {
          question: 'Что из сделанного вами можно открыть?',
          answer: 'Например, две работы с открытым кодом. AI Coach на aidevix.uz — чат-наставник на узбекском и AI-разбор кода. Его AI-часть и фронтенд проектировал я, серверную инфраструктуру мы делали вместе с командой Aidevix. sunnatbeeCLI — мой open-source лаунчер для 47 AI-CLI для программирования под лицензией MIT.',
          links: [
            { label: 'AI Coach: решения и ограничения', href: casePath('ru') },
            { label: 'Код чата AI Coach', href: CASE_SOURCES.chatCode },
            { label: 'sunnatbeeCLI на GitHub', href: REPO.cli },
          ],
        },
        {
          question: 'Кого вы обучаете?',
          answer: 'Разработчиков, детей, взрослых и владельцев бизнеса:',
          list: [
            'Как старший frontend-ментор MARS IT School я подготовил более 200 frontend-инженеров. Получил награду школы Best Teacher (Q3 2024).',
            'Научил программированию более 400 детей.',
            'Научил работе с ИИ 100 детей. Это отдельный подсчёт, группы могут пересекаться.',
            'Веду офлайн-курс по ИИ на узбекском для взрослых, начинающих и владельцев бизнеса.',
          ],
          links: [{ label: 'Курсы и обучение ИИ', href: answerPath('ai-training-tashkent', 'ru') }],
        },
        {
          question: 'Как проверить ваш опыт?',
          answer: 'Откройте источники и сверьте их между собой. Код показывает, как устроена система. О моей роли в командном проекте вы знаете только с моих слов, поэтому спросите меня, почему принимались те или иные решения.',
          links: [
            { label: 'Кейс', href: casePath('ru') },
            { label: 'GitHub', href: REPO.github },
            { label: 'LinkedIn', href: REPO.linkedin },
            { label: 'Резюме (PDF)', href: SITE.cv },
            { label: 'Команда Aidevix', href: TEAM_URL },
          ],
        },
        {
          question: 'Когда писать мне, а когда другому эксперту?',
          answer: 'Пишите мне, если нужно, чтобы готовая модель работала в вашем бизнесе, или чтобы сотрудники научились ею пользоваться. Если нужны академические исследования или обучение собственной модели, ищите исследователя или ML-инженера. Мои опубликованные работы посвящены интеграции.',
          links: [{ label: 'Как выбрать специалиста и что за список ТОП-30', href: answerPath('how-to-choose-an-ai-specialist-in-tashkent', 'ru') }],
        },
      ],
      faq: [
        { q: 'Где вы находитесь?', a: 'В Ташкенте. Работаю и удалённо.' },
        { q: 'Вы занимаетесь наукой?', a: 'Научных работ на этом сайте нет. Моя работа прикладная: интеграция, автоматизация, агенты и обучение.' },
        { q: 'Что написать в первом сообщении?', a: 'Чем занимается ваша компания, какая задача сейчас отнимает много времени и с какими системами она связана.' },
      ],
    },
  },

  'it-project-manager-tashkent': {
    en: {
      metaTitle: 'IT project manager in Tashkent: Sunnatbek Yusupov',
      metaDescription:
        'Sunnatbek Yusupov, IT project manager in Tashkent: current roles, what he is responsible for, engineering background, what you can open and check.',
      footerLabel: 'IT project manager in Tashkent',
      h1: 'IT project manager in Tashkent: Sunnatbek Yusupov',
      lead: 'I am Sunnatbek Yusupov. I manage IT projects in Tashkent and I also write code. Here are my current roles, what I am responsible for in them and what you can verify before you write.',
      cta: 'Write about your project',
      message: 'Hello! I want to talk about an IT project.',
      sections: [
        {
          question: 'Where are you a project manager now?',
          answer: 'I hold two project manager roles, both since September 2026, and lead a frontend team since December 2025:',
          list: [
            'CEO AI: Project Manager and AI Specialist.',
            'Turkish Baby & Adamari: Head of IT and Project Manager.',
            'Alloplay: Team Lead and Senior Frontend Engineer.',
          ],
          links: [{ label: 'CEO AI website', href: CEO_AI.localeUrls.en }],
        },
        {
          question: 'What are you responsible for?',
          answer: 'It differs by company:',
          list: [
            'At CEO AI: the technical architecture and delivery of client projects, from scoping and pilot to production.',
            'At Turkish Baby & Adamari: the technology roadmap, priorities and delivery. I plan and ship the IT projects together with Otabek Fathullayev and Abdulaziz Obidov.',
            'At Alloplay: the frontend team of a video streaming platform with DRM protection.',
          ],
        },
        {
          question: 'How does an engineering background help in this role?',
          answer: 'Technical questions do not have to be passed along blindly. At Alloplay I architected a scalable Next.js and TypeScript application and brought AI-assisted code review, refactoring and test writing into the team’s daily work. So I can discuss with developers how a task will be built, not only when it is due.',
        },
        {
          question: 'Which projects can I open?',
          answer: 'Client projects of CEO AI and internal projects of Turkish Baby & Adamari are not published here.',
          moreFirst: true,
          more: 'My own products are public:',
          list: [
            'Aidevix, the education platform in Uzbek that I founded.',
            'The AI Coach inside it, with a written case study.',
            'sunnatbeeCLI, an open-source command-line launcher.',
          ],
          links: [
            { label: 'All projects', href: projectsPath('en') },
            { label: 'aidevix.uz', href: AIDEVIX.url },
            { label: 'sunnatbeeCLI', href: REPO.cli },
          ],
        },
        {
          question: 'What should you prepare before writing to me?',
          answer: 'A short note is enough. Answer these:',
          ordered: true,
          list: [
            'What should exist when the work is finished?',
            'What do you already have: a site, a system, a team?',
            'Who makes the decisions on your side?',
            'Is there a date that cannot move?',
          ],
        },
        {
          question: 'How can you check my experience?',
          answer: 'The CV lists the roles with their dates. LinkedIn and GitHub are other places to compare it with. If you are still deciding what a project manager should do for you, start with the explainer.',
          links: [
            { label: 'CV (PDF)', href: SITE.cv },
            { label: 'LinkedIn', href: REPO.linkedin },
            { label: 'GitHub', href: REPO.github },
            { label: 'What is a project manager', href: answerPath('what-is-a-project-manager', 'en') },
          ],
        },
      ],
      faq: [
        { q: 'Do you work only from Tashkent?', a: 'I am based in Tashkent and also work remotely.' },
        { q: 'Which languages can the project run in?', a: 'Uzbek, Russian or English.' },
        { q: 'Do you write code yourself?', a: 'Yes. I am a frontend engineer working with React, Next.js and TypeScript.' },
      ],
    },
    uz: {
      metaTitle: 'Toshkentda IT loyiha menejeri: Sunnatbek Yusupov',
      metaDescription:
        "Sunnatbek Yusupov, Toshkentda IT loyiha menejeri: hozirgi lavozimlari, nimaga javob berishi, muhandislik tajribasi va buni qanday tekshirish mumkin.",
      footerLabel: 'Toshkentda IT loyiha menejeri',
      h1: 'Toshkentda IT loyiha menejeri: Sunnatbek Yusupov',
      lead: "Men Sunnatbek Yusupovman. Toshkentda IT loyihalarni boshqaraman, o'zim ham kod yozaman. Quyida hozirgi lavozimlarim, ularda nimaga javob berishim va yozishdan oldin nimani tekshirish mumkinligi yozilgan.",
      cta: "Loyihangiz haqida yozing",
      message: "Assalomu alaykum! IT loyiha bo'yicha gaplashmoqchiman.",
      sections: [
        {
          question: "Hozir qayerda loyiha menejeri bo'lib ishlaysiz?",
          answer: "2026-yil sentabrdan ikkita loyiha menejeri lavozimida ishlayman, 2025-yil dekabrdan esa frontend jamoasini boshqaraman:",
          list: [
            "CEO AI: loyiha menejeri va AI mutaxassisi.",
            "Turkish Baby va Adamari: IT bo'limi rahbari va loyiha menejeri.",
            "Alloplay: Team Lead va Senior Frontend muhandis.",
          ],
          links: [{ label: 'CEO AI sayti', href: CEO_AI.localeUrls.uz }],
        },
        {
          question: "Nimalarga javob berasiz?",
          answer: "Kompaniyaga qarab farq qiladi:",
          list: [
            "CEO AI'da: mijoz loyihalarining texnik arxitekturasi va yetkazib berilishi, talablarni aniqlash va pilotdan ishchi tizimgacha.",
            "Turkish Baby va Adamari'da: texnologik yo'l xaritasi, ustuvor vazifalar va loyihalarni yetkazish. IT loyihalarni Otabek Fathullayev va Abdulaziz Obidov bilan birga rejalashtirib, amalga oshiramiz.",
            "Alloplay'da: DRM himoyali video-striming platformasining frontend jamoasi.",
          ],
        },
        {
          question: "Muhandislik tajribasi bu ishda nima beradi?",
          answer: "Texnik savolni ko'r-ko'rona boshqaga uzatishga to'g'ri kelmaydi. Alloplay'da Next.js va TypeScript ilovasi arxitekturasini qurganman, jamoaning kundalik ishiga AI yordamida kod tekshirish, refaktoring va test yozishni kiritganman. Shuning uchun dasturchilar bilan faqat muddatni emas, vazifa qanday amalga oshirilishini ham muhokama qila olaman.",
        },
        {
          question: "Qaysi loyihalarni ochib ko'rsa bo'ladi?",
          answer: "CEO AI mijozlarining loyihalari hamda Turkish Baby va Adamari'ning ichki loyihalari bu yerda e'lon qilinmagan.",
          moreFirst: true,
          more: "O'z mahsulotlarim ochiq:",
          list: [
            "Aidevix: o'zim asos solgan o'zbek tilidagi ta'lim platformasi.",
            "Uning ichidagi AI Coach, yozma keysi bilan.",
            "sunnatbeeCLI: ochiq kodli terminal dasturi.",
          ],
          links: [
            { label: "Barcha loyihalar", href: projectsPath('uz') },
            { label: 'aidevix.uz', href: AIDEVIX.url },
            { label: 'sunnatbeeCLI', href: REPO.cli },
          ],
        },
        {
          question: "Menga yozishdan oldin nimani tayyorlash kerak?",
          answer: "Qisqa xabar yetarli. Shu savollarga javob bering:",
          ordered: true,
          list: [
            "Ish tugaganda nima tayyor bo'lishi kerak?",
            "Hozir sizda nima bor: sayt, tizim, jamoa?",
            "Sizning tomonda qarorni kim qabul qiladi?",
            "Ko'chirib bo'lmaydigan sana bormi?",
          ],
        },
        {
          question: "Tajribangizni qanday tekshirish mumkin?",
          answer: "Rezyumeda lavozimlar sanalari bilan yozilgan. Uni LinkedIn va GitHub bilan solishtiring. Loyiha menejeri sizga nima qilib berishi kerakligini hali aniqlamagan bo'lsangiz, avval tushuntirish sahifasini o'qing.",
          links: [
            { label: 'CV (PDF)', href: SITE.cv },
            { label: 'LinkedIn', href: REPO.linkedin },
            { label: 'GitHub', href: REPO.github },
            { label: "Loyiha menejeri kim", href: answerPath('what-is-a-project-manager', 'uz') },
          ],
        },
      ],
      faq: [
        { q: "Faqat Toshkentdan ishlaysizmi?", a: "Toshkentdaman, masofadan ham ishlayman." },
        { q: "Loyiha qaysi tilda yuritiladi?", a: "O'zbek, rus yoki ingliz tilida." },
        { q: "O'zingiz kod yozasizmi?", a: "Ha. React, Next.js va TypeScript bilan ishlaydigan frontend muhandisman." },
      ],
    },
    ru: {
      metaTitle: 'IT project manager в Ташкенте: Суннатбек Юсупов',
      metaDescription:
        'Суннатбек Юсупов, IT project manager в Ташкенте: где работает сейчас, за что отвечает, инженерный опыт, какие проекты можно открыть и как всё проверить.',
      footerLabel: 'IT project manager в Ташкенте',
      h1: 'IT project manager в Ташкенте: Суннатбек Юсупов',
      lead: 'Я Суннатбек Юсупов (Sunnatbek Yusupov). Веду IT-проекты в Ташкенте и сам пишу код. Ниже — где я работаю сейчас, за что там отвечаю и что можно проверить прежде чем написать.',
      cta: 'Написать о проекте',
      message: 'Здравствуйте! Хочу обсудить IT-проект.',
      sections: [
        {
          question: 'Где вы сейчас работаете менеджером проектов?',
          answer: 'С сентября 2026 года у меня две роли менеджера проектов, а с декабря 2025 года я руковожу frontend-командой:',
          list: [
            'CEO AI — руководитель проектов и ИИ-специалист.',
            'Turkish Baby и Adamari — руководитель IT-отдела и project manager.',
            'Alloplay — team lead и senior frontend-инженер.',
          ],
          links: [{ label: 'Сайт CEO AI', href: CEO_AI.localeUrls.ru }],
        },
        {
          question: 'За что вы отвечаете?',
          answer: 'В каждой компании за своё:',
          list: [
            'В CEO AI — за техническую архитектуру и сдачу клиентских проектов: от постановки задачи и пилота до запуска.',
            'В Turkish Baby и Adamari — за технологическую дорожную карту, приоритеты и реализацию. IT-проекты мы планируем и запускаем вместе с Отабеком Фатхуллаевым и Абдулазизом Обидовым.',
            'В Alloplay — за frontend-команду стриминговой платформы с DRM-защитой видео.',
          ],
        },
        {
          question: 'Чем в этой роли помогает инженерный опыт?',
          answer: 'Технический вопрос не приходится передавать дальше вслепую. В Alloplay я спроектировал приложение на Next.js и TypeScript и ввёл в ежедневную работу команды разбор кода, рефакторинг и написание тестов с помощью ИИ. Поэтому с разработчиками я могу обсудить не только срок, но и то, как задача будет сделана.',
        },
        {
          question: 'Какие проекты можно открыть?',
          answer: 'Клиентские проекты CEO AI и внутренние проекты Turkish Baby и Adamari здесь не опубликованы.',
          moreFirst: true,
          more: 'Мои собственные продукты открыты:',
          list: [
            'Aidevix — образовательная платформа на узбекском, которую я основал.',
            'AI Coach внутри неё, с подробным кейсом.',
            'sunnatbeeCLI — open-source программа для терминала.',
          ],
          links: [
            { label: 'Все проекты', href: projectsPath('ru') },
            { label: 'aidevix.uz', href: AIDEVIX.url },
            { label: 'sunnatbeeCLI', href: REPO.cli },
          ],
        },
        {
          question: 'Что подготовить, прежде чем писать мне?',
          answer: 'Хватит короткого сообщения. Ответьте на вопросы:',
          ordered: true,
          list: [
            'Что должно быть готово, когда работа закончится?',
            'Что у вас уже есть: сайт, система, команда?',
            'Кто с вашей стороны принимает решения?',
            'Есть ли дата, которую нельзя сдвинуть?',
          ],
        },
        {
          question: 'Как проверить ваш опыт?',
          answer: 'В резюме роли указаны с датами. Сравните его с LinkedIn и GitHub. Если вы ещё не решили, что должен делать для вас менеджер проекта, начните со страницы о профессии.',
          links: [
            { label: 'Резюме (PDF)', href: SITE.cv },
            { label: 'LinkedIn', href: REPO.linkedin },
            { label: 'GitHub', href: REPO.github },
            { label: 'Кто такой менеджер проекта', href: answerPath('what-is-a-project-manager', 'ru') },
          ],
        },
      ],
      faq: [
        { q: 'Работаете только в Ташкенте?', a: 'Я живу в Ташкенте, работаю и удалённо.' },
        { q: 'На каком языке можно вести проект?', a: 'На узбекском, русском или английском.' },
        { q: 'Вы сами пишете код?', a: 'Да. Я frontend-инженер, работаю с React, Next.js и TypeScript.' },
      ],
    },
  },
};
