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
] as const;

export type AnswerSlug = (typeof ANSWER_SLUGS)[number];

// Real content dates (sitemap lastmod, WebPage schema).
export const ANSWER_DATES = { published: '2026-12-23', modified: '2026-12-23' };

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
  serviceName: string;
  lead: string;
  cta: string;
  message: string;
  sections: AnswerSection[];
  projects: { heading: string; items: { name: string; text: string; links: Link[] }[] };
  tools: { heading: string; items: string[] };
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
          answer: 'I know of no official ranking. Catalogues and “top” lists order people by their own rules, and a place in one does not show whether someone can do your task. Treat a list as a source of names, then run the checks below on each.',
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
        { q: 'Is there an official rating of AI specialists in Uzbekistan?', a: 'I know of none. Compare people by working products, code and the terms they put in writing.' },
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
          answer: "Men bunday rasmiy reyting borligini bilmayman. Kataloglar va «top» ro'yxatlar odamlarni o'z qoidasi bo'yicha joylashtiradi, ulardagi o'rin mutaxassis sizning vazifangizni bajara olishini ko'rsatmaydi. Ro'yxatdan ismlarni oling, keyin har birini quyidagicha tekshiring.",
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
        { q: "O'zbekistonda AI mutaxassislarining rasmiy reytingi bormi?", a: "Men bunday reytingni bilmayman. Odamlarni ishlab turgan mahsuloti, kodi va yozib bergan shartlari bo'yicha solishtiring." },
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
          answer: 'Официального рейтинга, насколько мне известно, нет. Каталоги и «топы» расставляют людей по своим правилам, и место в таком списке не показывает, справится ли человек с вашей задачей. Берите оттуда имена и проверяйте каждого по пунктам ниже.',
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
        { q: 'Есть ли официальный рейтинг специалистов по ИИ в Узбекистане?', a: 'Мне такой неизвестен. Сравнивайте людей по работающим продуктам, коду и условиям, которые они готовы записать.' },
        { q: 'Нужен ли сначала пилот?', a: 'Да, на одном процессе. Выяснить на этом этапе, что данные не готовы, выйдет дешевле.' },
        { q: 'Что должно насторожить в предложении?', a: 'Обещание, что модель никогда не ошибётся, отсутствие слов о ежемесячных расходах и аккаунты, которые остаются у подрядчика.' },
        { q: 'Нужна компания или один специалист?', a: 'Зависит от объёма задачи и от того, кто будет сопровождать её потом. Спросите, кто заменит этого человека в его отсутствие.' },
      ],
    },
  },
};
