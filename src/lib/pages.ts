// ─────────────────────────────────────────────────────────────────────────────
// Long-form content that does not belong in the home-page dictionary (i18n.ts):
// the Teaching section and the AI Coach case study. Every number and claim here
// is either stated by the author or published on aidevix.uz/keyslar/ai-coach and
// checkable in the linked source code — do not add figures without a source.
// ─────────────────────────────────────────────────────────────────────────────
import { SITE } from './data';
import { localeUrl, type Locale } from './i18n';

const TELEGRAM = 'https://t.me/SUNNATBEE';

// Telegram opens the chat with the message pre-filled on both mobile and desktop.
const askLink = (text: string) => `${TELEGRAM}?text=${encodeURIComponent(text)}`;

// ── /projects page ──────────────────────────────────────────────────────────
// Descriptions are condensed from the project texts in data.ts / i18n.ts.

export const PROJECTS_PATH = '/projects';

export const projectsPath = (locale: Locale) => (locale === 'en' ? PROJECTS_PATH : `/${locale}${PROJECTS_PATH}`);
export const projectsUrl = (locale: Locale) => `${localeUrl(locale)}${PROJECTS_PATH}`;

export const PROJECTS_PAGE: Record<Locale, { title: string; metaTitle: string; metaDescription: string; all: string }> = {
  en: {
    title: 'Projects by Sunnatbek Yusupov',
    metaTitle: 'Projects: Aidevix, AI Coach, CLI and mobile app',
    metaDescription:
      'Aidevix, an AI-first programming education platform in Uzbek, its Node.js/Express API, mobile app, open-source AI CLI launcher and LLM AI Coach.',
    all: 'All projects',
  },
  uz: {
    title: 'Sunnatbek Yusupov loyihalari',
    metaTitle: 'Loyihalar: Aidevix, AI Coach, CLI va mobil ilova',
    metaDescription:
      "Aidevix — o'zbek tilidagi AI-first dasturlash ta'limi platformasi, uning Node.js/Express API'si, mobil ilovasi, ochiq kodli CLI va AI Coach.",
    all: 'Barcha loyihalar',
  },
  ru: {
    title: 'Проекты Суннатбека Юсупова',
    metaTitle: 'Проекты: Aidevix, AI Coach, CLI и мобильное приложение',
    metaDescription:
      'Aidevix — AI-first платформа обучения программированию на узбекском: API на Node.js/Express, мобильное приложение, open-source CLI и AI Coach.',
    all: 'Все проекты',
  },
};

// ── Teaching section ────────────────────────────────────────────────────────

export type TeachingCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  // The two counts are independent (groups may overlap) — never sum them.
  stats: { value: string; label: string }[];
  audiences: { title: string; text: string; link?: { label: string; href: string } }[];
  // Author-confirmed details only: format and language are known, price is not yet.
  course: { title: string; text: string };
  masterclass: { title: string; text: string };
  courseCta: { label: string; href: string };
  masterclassCta: { label: string; href: string };
};

export const CASE_PATH = '/case-studies/ai-coach';

export const casePath = (locale: Locale) => (locale === 'en' ? CASE_PATH : `/${locale}${CASE_PATH}`);
export const caseUrl = (locale: Locale) => `${localeUrl(locale)}${CASE_PATH}`;

export const TEACHING: Record<Locale, TeachingCopy> = {
  en: {
    eyebrow: 'teaching',
    title: 'AI courses and masterclasses I teach myself',
    intro:
      "I'm Sunnatbek Yusupov. I have taught programming to more than 400 children and artificial intelligence to 100 children. In my professional AI courses I teach the lessons myself and share what I have learned on my own projects.",
    stats: [
      { value: '400+', label: 'children taught programming' },
      { value: '100', label: 'children taught artificial intelligence' },
    ],
    audiences: [
      {
        title: 'For parents and children',
        text: 'I have taught programming and AI to children in class, so lessons start from what a child can build and show, not from theory.',
      },
      {
        title: 'For adults',
        text: 'Professional AI courses for adults. I teach every lesson personally and use examples from the products I build.',
      },
      {
        title: 'For business owners',
        text: 'I teach business owners how to apply AI in their own business, following a methodology I developed. A worked example of the kind of system we discuss: an assistant that answers from your own data.',
        link: { label: 'Case study: how the AI Coach was built', href: casePath('en') },
      },
    ],
    course: {
      title: 'Professional AI course',
      text: 'For adults, beginners and business owners. Offline, taught in Uzbek. I teach the lessons myself. The price will be announced soon.',
    },
    masterclass: {
      title: 'Masterclass: “AI secrets you didn’t know”',
      text: 'In preparation. The date and registration are not confirmed yet — message me and I will send the details once they are fixed.',
    },
    courseCta: { label: 'Ask about a course', href: askLink('Hello! I would like to ask about your AI course.') },
    masterclassCta: {
      label: 'Ask about the masterclass',
      href: askLink('Hello! I would like to know about the AI masterclass.'),
    },
  },
  uz: {
    eyebrow: "ta'lim",
    title: "O'zim o'tadigan AI kurslari va masterklasslar",
    intro:
      "Men Sunnatbek Yusupovman. 400 dan ortiq bolaga dasturlashni, 100 nafar bolaga esa sun'iy intellektni o'rgatganman. Professional AI kurslarimda darslarni o'zim o'taman va loyihalarimda orttirgan tajribamni ulashaman.",
    stats: [
      { value: '400+', label: "bolaga dasturlashni o'rgatganman" },
      { value: '100', label: "bolaga sun'iy intellektni o'rgatganman" },
    ],
    audiences: [
      {
        title: 'Ota-onalar va bolalar uchun',
        text: "Bolalarga dasturlash va sun'iy intellektni sinfda o'rgatganman, shuning uchun dars nazariyadan emas, bola o'zi yasab ko'rsata oladigan narsadan boshlanadi.",
      },
      {
        title: 'Katta yoshdagilar uchun',
        text: "Katta yoshdagilar uchun professional AI kurslari. Har bir darsni shaxsan o'zim o'taman va o'zim qurayotgan mahsulotlardan misol keltiraman.",
      },
      {
        title: 'Biznes egalari uchun',
        text: "Biznes egalari bilan AI'ni o'z biznesida qanday qo'llash mumkinligini men ishlab chiqqan metodika asosida o'rganamiz. Darsda muhokama qilinadigan tizimning amaliy namunasi — o'z ma'lumotlaringiz asosida javob beradigan yordamchi.",
        link: { label: 'Keys: AI Coach qanday qurilgan', href: casePath('uz') },
      },
    ],
    course: {
      title: 'Professional AI kursi',
      text: "Katta yoshdagilar, boshlovchilar va biznes egalari uchun. Oflayn, o'zbek tilida. Darslarni o'zim o'taman. Narxi tez kunda e'lon qilinadi.",
    },
    masterclass: {
      title: 'Masterklass: «AI haqida siz bilmagan sirlar»',
      text: "Tayyorlanmoqda. Sana va ro'yxatdan o'tish tartibi hali tasdiqlanmagan — yozing, aniq bo'lishi bilan ma'lumot yuboraman.",
    },
    courseCta: { label: "Kurs haqida so'rash", href: askLink("Assalomu alaykum! AI kursi haqida so'ramoqchi edim.") },
    masterclassCta: {
      label: "Masterklass haqida so'rash",
      href: askLink("Assalomu alaykum! AI masterklassi haqida ma'lumot olmoqchi edim."),
    },
  },
  ru: {
    eyebrow: 'обучение',
    title: 'Курсы и мастер-классы по ИИ, которые я веду сам',
    intro:
      'Я Суннатбек Юсупов. Я обучил программированию более 400 детей, а искусственному интеллекту — 100 детей. На своих профессиональных курсах по ИИ я сам веду занятия и делюсь опытом из собственных проектов.',
    stats: [
      { value: '400+', label: 'детей обучил программированию' },
      { value: '100', label: 'детей обучил искусственному интеллекту' },
    ],
    audiences: [
      {
        title: 'Родителям и детям',
        text: 'Я преподавал детям программирование и ИИ в классе, поэтому занятие начинается не с теории, а с того, что ребёнок может сделать и показать сам.',
      },
      {
        title: 'Взрослым',
        text: 'Профессиональные курсы по ИИ для взрослых. Каждое занятие я веду лично и разбираю примеры из продуктов, которые создаю сам.',
      },
      {
        title: 'Владельцам бизнеса',
        text: 'С владельцами бизнеса мы разбираем, как применять ИИ в их собственном деле, по методике, которую я разработал. Рабочий пример системы, о которой идёт речь, — ассистент, отвечающий по вашим данным.',
        link: { label: 'Кейс: как устроен AI Coach', href: casePath('ru') },
      },
    ],
    course: {
      title: 'Профессиональный курс по ИИ',
      text: 'Для взрослых, начинающих и владельцев бизнеса. Офлайн, на узбекском языке. Занятия веду сам. Стоимость будет объявлена в ближайшее время.',
    },
    masterclass: {
      title: 'Мастер-класс: «Секреты ИИ, о которых вы не знали»',
      text: 'Готовится. Дата и порядок регистрации пока не подтверждены — напишите, и я пришлю детали, как только они будут известны.',
    },
    courseCta: { label: 'Спросить о курсе', href: askLink('Здравствуйте! Хочу узнать о вашем курсе по ИИ.') },
    masterclassCta: {
      label: 'Спросить о мастер-классе',
      href: askLink('Здравствуйте! Хочу узнать о мастер-классе по ИИ.'),
    },
  },
};

// ── AI Coach case study ─────────────────────────────────────────────────────

export const CASE_DATES = { published: '2026-11-29', modified: '2026-11-29' } as const;

export const CASE_SOURCES = {
  companyCase: 'https://aidevix.uz/keyslar/ai-coach',
  playground: 'https://aidevix.uz/playground',
  chatCode:
    'https://github.com/SunnatbekYusupovTech/aidevixBackend/blob/main/frontend/src/app/api/coach/route.ts',
  reviewCode:
    'https://github.com/SunnatbekYusupovTech/aidevixBackend/blob/main/backend/controllers/playgroundController.js',
} as const;

export type CaseSection = {
  heading: string;
  paragraphs?: string[];
  // `ordered` renders a numbered list (used for the request flow).
  list?: { ordered?: boolean; items: string[] };
};

export type CaseCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  byline: string;
  dateLabel: string;
  sections: CaseSection[];
  sourcesHeading: string;
  sources: { label: string; href: string }[];
  ctaHeading: string;
  ctaText: string;
  cta: { label: string; href: string };
  back: string;
  contact: string;
  related: { heading: string; links: { label: string; href: string }[] };
};

export const CASE: Record<Locale, CaseCopy> = {
  en: {
    metaTitle: 'How I built the Aidevix AI Coach — decisions, limits, open code',
    metaDescription:
      'Sunnatbek Yusupov on building the Aidevix AI Coach: request flow, provider fallback, hallucination and cost controls, limits. Source code linked.',
    eyebrow: 'case study',
    title: 'How I built the Aidevix AI Coach: the decisions, the limits and what is still unmeasured',
    lead: 'The AI Coach is the LLM assistant inside aidevix.uz: a mentor chat in Uzbek and an AI code review. This page is my own account of why it is built the way it is. The company case study has the full specification; here I explain the choices and where the system stops.',
    byline: `${SITE.name} — architecture of the AI layer, prompts and frontend`,
    dateLabel: 'Published',
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          'A student learning to code in Uzbek usually asks a question when no mentor is online — in the evening or at the weekend. A general chatbot fails here in two ways: it does not know the platform (which course, which video), and it confidently invents what it does not know — prices, course names, durations.',
          'The second need was code review: someone has to look at the code written under a lesson and say which line is wrong. Sending every snippet to a mentor does not scale.',
        ],
      },
      {
        heading: 'My part and the team’s part',
        paragraphs: [
          'I designed the AI layer: its architecture, the system prompts and honesty rules, the provider chain and fallback logic, the limit and sanitisation rules, and the frontend chat widget and Playground UI.',
          'The backend infrastructure — authentication, the Express rate limiter and the catalog API — was built together with the Aidevix team. The code is public, but code alone does not prove who wrote which part; that split is my statement, not something a reader can verify from the repository.',
        ],
      },
      {
        heading: 'How a chat request flows',
        list: {
          ordered: true,
          items: [
            'The route handler checks the session with the backend. If that check fails, no paid model is called.',
            'Limits are applied: 20 requests per minute per IP, 10 per minute and 100 per day per user, 2,000 characters per message.',
            'The message is classified by intent: video search, course search, topic, or general.',
            'The LLM answer and the backend catalog search run in parallel.',
            'Course and video cards found by the search are attached to the answer by the server — not written by the model.',
          ],
        },
      },
      {
        heading: 'Four decisions and why I made them',
        list: {
          items: [
            'The model never sees the catalog. Prices, discounts and course names are exactly what a chatbot invents, so the system prompt states that it has no catalog and must not make one up. Catalog facts reach the student only through the real search.',
            'Fallback only on 429 and 5xx. The chain is Claude Haiku 4.5 → GPT-4o → Llama 3.3 70B. If a provider answered but the answer is unusable, there is no second paid call — otherwise one bad request would be billed twice.',
            'Fail closed on authentication. An error while checking the session is treated as “not signed in”, because the alternative is anonymous traffic spending the model budget.',
            'Chat history is untrusted input. Only user and assistant roles are accepted, in alternating order, with a length cap, and only the last two assistant replies are kept. This makes it harder to steer the prompt through a forged history.',
          ],
        },
      },
      {
        heading: 'Errors, fallback and code review limits',
        paragraphs: [
          'If no provider is available, the student gets a deterministic rule-based reply instead of an error. Chat answers are capped at 800 tokens with a 15-second timeout.',
          'Code review runs on Llama 3.3 70B in JSON mode: 18 languages, up to 8,000 characters of code, 15 reviews per 15 minutes per user, 1,500 tokens and a 25-second timeout. It returns a 0–100 score, issues with line numbers and severity, and a rewritten version.',
        ],
      },
      {
        heading: 'Where it stops',
        list: {
          items: [
            'It does not replace a mentor: architecture questions and grading still need a person.',
            'Answers are not streamed — the student waits for the full reply.',
            'Chat rate-limit counters live in memory per server instance; a global quota in Redis is planned, not done.',
            'The Playground analyses code statically and does not run it. The quality of Uzbek answers depends on the model.',
            'Free-text answers can still be wrong. The rules reduce the risk of invented prices; they do not remove it.',
          ],
        },
      },
      {
        heading: 'What has been checked and what has not',
        paragraphs: [
          'Checked: the provider chain, prompt rules, limits and sanitisation can be read in the public source code linked below. The assistant was reviewed against an internal LLM-security checklist: catalog hallucination, cost control, injection through history, key leakage. It runs in production for registered students.',
          'Not measured or not published: number of requests, student satisfaction, effect on learning results, and cost per answer. I do not quote numbers for these because none have been published.',
        ],
      },
      {
        heading: 'What carries over to a business assistant',
        paragraphs: [
          'The same structure — an LLM, a search over your own data, hard limits and honesty rules — fits customer support, an internal knowledge base or a sales assistant. What it needs from the business: a source of truth the search can query, a decision on who may use it, and a budget ceiling.',
        ],
      },
    ],
    sourcesHeading: 'Sources you can check',
    sources: [
      { label: 'Company case study with the full specification (aidevix.uz, Uzbek)', href: CASE_SOURCES.companyCase },
      { label: 'Live: AI Code Playground (sign-in required)', href: CASE_SOURCES.playground },
      { label: 'Source code: chat assistant — frontend/src/app/api/coach/route.ts', href: CASE_SOURCES.chatCode },
      { label: 'Source code: code review — backend/controllers/playgroundController.js', href: CASE_SOURCES.reviewCode },
    ],
    ctaHeading: 'Need an assistant like this for your business?',
    ctaText: 'Tell me what data it should answer from and who will use it — I will reply on Telegram.',
    cta: { label: 'Discuss a project on Telegram', href: askLink('Hello! I read the AI Coach case study and want to discuss a similar assistant.') },
    back: 'Back to profile',
    contact: 'Contact',
    related: {
      heading: 'Related',
      links: [
        { label: 'AI services I offer', href: '/#services' },
        { label: 'AI courses and masterclasses', href: '/#teaching' },
        { label: 'AI integration service (aidevix.uz)', href: 'https://aidevix.uz/xizmatlar/ai-integratsiya' },
        { label: 'Building AI agents (aidevix.uz)', href: 'https://aidevix.uz/xizmatlar/ai-agent' },
      ],
    },
  },
  uz: {
    metaTitle: 'Aidevix AI Coach’ni qanday qurdim — qarorlar, cheklovlar, ochiq kod',
    metaDescription:
      "Sunnatbek Yusupov Aidevix AI Coach'ni qanday qurgani haqida: so'rov oqimi, provayder zaxirasi, gallyutsinatsiya va xarajat nazorati, cheklovlar. Kod ochiq.",
    eyebrow: 'keys',
    title: "Aidevix AI Coach'ni qanday qurdim: qarorlar, cheklovlar va hali o'lchanmagan narsalar",
    lead: "AI Coach — aidevix.uz ichidagi LLM yordamchi: o'zbek tilidagi mentor chat va AI kod tahlili. Bu sahifada u nega aynan shunday qurilganini o'z nomimdan tushuntiraman. To'liq texnik tavsif kompaniya keysida; bu yerda — tanlovlar va tizim qayerda to'xtashi.",
    byline: `${SITE.name} — AI qatlami arxitekturasi, promptlar va frontend`,
    dateLabel: "E'lon qilingan",
    sections: [
      {
        heading: 'Muammo',
        paragraphs: [
          "O'zbek tilida dasturlash o'rganayotgan o'quvchi savolni ko'pincha mentor band paytda — kechqurun yoki dam olish kuni beradi. Umumiy chatbot bu yerda ikki jihatdan yaramaydi: platformani bilmaydi (qaysi kurs, qaysi video) va bilmagan narsasini — narx, kurs nomi, muddatni — ishonch bilan to'qib chiqaradi.",
          "Ikkinchi ehtiyoj — kod tahlili: dars ostida yozilgan kodni kimdir ko'rib, qaysi qator noto'g'ri ekanini aytishi kerak. Har bir parchani mentorga yuborish real emas.",
        ],
      },
      {
        heading: 'Mening hissam va jamoa hissasi',
        paragraphs: [
          "Men AI qatlamini loyihaladim: arxitektura, system promptlar va halollik qoidalari, provayder zanjiri va zaxira mantig'i, limit va sanitizatsiya qoidalari, shuningdek frontenddagi chat vidjeti va Playground interfeysi.",
          "Backend infratuzilmasi — autentifikatsiya, Express limiter va katalog API — Aidevix jamoasi bilan birga qurilgan. Kod ochiq, lekin kimning qaysi qismni yozganini kodning o'zi isbotlamaydi; bu taqsimot mening bayonotim, uni repozitoriydan tekshirib bo'lmaydi.",
        ],
      },
      {
        heading: "Chat so'rovi qanday o'tadi",
        list: {
          ordered: true,
          items: [
            'Route handler sessiyani backend orqali tekshiradi. Tekshiruv xato bersa, pullik model chaqirilmaydi.',
            "Limitlar qo'llanadi: IP bo'yicha daqiqasiga 20 so'rov, foydalanuvchi bo'yicha daqiqasiga 10 va sutkasiga 100, xabar 2 000 belgigacha.",
            "Xabar niyat bo'yicha tasniflanadi: video qidiruv, kurs qidiruv, mavzu yoki umumiy savol.",
            'LLM javobi va backenddagi katalog qidiruvi parallel ishlaydi.',
            "Qidiruv topgan kurs va video kartalarini javobga server qo'shadi — ularni model yozmaydi.",
          ],
        },
      },
      {
        heading: "To'rt qaror va ularning sababi",
        list: {
          items: [
            "Model katalogni ko'rmaydi. Narx, chegirma va kurs nomlari — chatbot aynan to'qib chiqaradigan narsalar, shuning uchun system promptda unga katalog berilmagani va o'ylab topmasligi aniq yozilgan. Katalog ma'lumoti o'quvchiga faqat haqiqiy qidiruv orqali yetadi.",
            "Zaxiraga faqat 429 va 5xx xatolarda o'tiladi. Zanjir: Claude Haiku 4.5 → GPT-4o → Llama 3.3 70B. Provayder javob bergan-u, javob yaroqsiz bo'lsa, ikkinchi pullik chaqiruv qilinmaydi — aks holda bitta yomon so'rov uchun ikki marta to'lanadi.",
            "Autentifikatsiyada yopiq holatda xato beriladi. Sessiyani tekshirishdagi xato «kirmagan» deb qabul qilinadi, chunki boshqa yo'l — anonim trafik model byudjetini sarflashi.",
            "Suhbat tarixi ishonchsiz kirish deb qaraladi. Faqat user va assistant rollari, navbatma-navbat tartibda, uzunlik cheklovi bilan qabul qilinadi va faqat oxirgi ikki assistant javobi saqlanadi. Bu soxta tarix orqali promptni boshqarishni qiyinlashtiradi.",
          ],
        },
      },
      {
        heading: 'Xatolar, zaxira javob va kod tahlili limitlari',
        paragraphs: [
          "Hech bir provayder ishlamasa, o'quvchi xato o'rniga qoidaga asoslangan deterministik javob oladi. Chat javobi 800 tokengacha, kutish vaqti 15 soniya.",
          "Kod tahlili Llama 3.3 70B'da JSON rejimida ishlaydi: 18 ta til, 8 000 belgigacha kod, foydalanuvchiga 15 daqiqada 15 ta tahlil, 1 500 token va 25 soniya. Natija — 0–100 ball, qator raqami va jiddiylik darajasi bilan muammolar hamda qayta yozilgan kod.",
        ],
      },
      {
        heading: "Qayerda to'xtaydi",
        list: {
          items: [
            "Mentor o'rnini bosmaydi: arxitektura savollari va baholash hali ham odamni talab qiladi.",
            "Javob oqim (streaming) shaklida emas — o'quvchi to'liq javobni kutadi.",
            "Chat limit hisoblagichlari har bir server nusxasida xotirada alohida turadi; Redis'dagi umumiy kvota rejalashtirilgan, hali qilinmagan.",
            "Playground kodni bajarmaydi, faqat statik tahlil qiladi. O'zbekcha javob sifati modelga bog'liq.",
            "Erkin matndagi javob baribir xato bo'lishi mumkin. Qoidalar narx to'qish xavfini kamaytiradi, lekin yo'q qilmaydi.",
          ],
        },
      },
      {
        heading: 'Nima tekshirilgan va nima tekshirilmagan',
        paragraphs: [
          "Tekshirilgan: provayder zanjiri, prompt qoidalari, limitlar va sanitizatsiyani quyidagi ochiq manba kodidan o'qish mumkin. Yordamchi ichki LLM-xavfsizlik ro'yxati bo'yicha ko'rib chiqilgan: katalog gallyutsinatsiyasi, xarajat nazorati, tarix orqali injection, kalit sizishi. U ro'yxatdan o'tgan o'quvchilar uchun productionda ishlaydi.",
          "O'lchanmagan yoki e'lon qilinmagan: so'rovlar soni, o'quvchilar qoniqishi, o'qish natijasiga ta'siri va bitta javob narxi. Bular bo'yicha raqam keltirmayman, chunki hech biri e'lon qilinmagan.",
        ],
      },
      {
        heading: "Biznes yordamchisiga nima ko'chadi",
        paragraphs: [
          "Xuddi shu tuzilma — LLM, o'z ma'lumotlaringiz bo'yicha qidiruv, qat'iy limitlar va halollik qoidalari — mijozlar xizmati, ichki bilimlar bazasi yoki savdo yordamchisiga mos keladi. Biznesdan kerak bo'ladigani: qidiruv murojaat qiladigan ishonchli ma'lumot manbai, kim foydalanishi haqidagi qaror va byudjet chegarasi.",
        ],
      },
    ],
    sourcesHeading: 'Tekshirish uchun manbalar',
    sources: [
      { label: "To'liq texnik tavsifli kompaniya keysi (aidevix.uz)", href: CASE_SOURCES.companyCase },
      { label: 'Jonli: AI Code Playground (kirish talab qilinadi)', href: CASE_SOURCES.playground },
      { label: 'Manba kodi: chat yordamchi — frontend/src/app/api/coach/route.ts', href: CASE_SOURCES.chatCode },
      { label: 'Manba kodi: kod tahlili — backend/controllers/playgroundController.js', href: CASE_SOURCES.reviewCode },
    ],
    ctaHeading: "Biznesingizga shunga o'xshash yordamchi kerakmi?",
    ctaText: "U qaysi ma'lumot asosida javob berishi va kim foydalanishini yozing — Telegramda javob beraman.",
    cta: { label: 'Telegramda loyihani muhokama qilish', href: askLink("Assalomu alaykum! AI Coach keysini o'qidim, shunga o'xshash yordamchi haqida gaplashmoqchi edim.") },
    back: 'Profilga qaytish',
    contact: 'Aloqa',
    related: {
      heading: 'Aloqador sahifalar',
      links: [
        { label: 'Men taklif qiladigan AI xizmatlari', href: '/uz#services' },
        { label: 'AI kurslari va masterklasslar', href: '/uz#teaching' },
        { label: 'AI integratsiya xizmati (aidevix.uz)', href: 'https://aidevix.uz/xizmatlar/ai-integratsiya' },
        { label: 'AI agentlar yaratish (aidevix.uz)', href: 'https://aidevix.uz/xizmatlar/ai-agent' },
      ],
    },
  },
  ru: {
    metaTitle: 'Как я построил Aidevix AI Coach — решения, ограничения, открытый код',
    metaDescription:
      'Суннатбек Юсупов о том, как устроен Aidevix AI Coach: путь запроса, резервные провайдеры, контроль галлюцинаций и расходов, ограничения. Код открыт.',
    eyebrow: 'кейс',
    title: 'Как я построил Aidevix AI Coach: решения, ограничения и то, что пока не измерено',
    lead: 'AI Coach — LLM-ассистент внутри aidevix.uz: чат-наставник на узбекском языке и AI-разбор кода. На этой странице я от своего имени объясняю, почему он устроен именно так. Полная спецификация — в кейсе компании; здесь — решения и границы системы.',
    byline: `${SITE.name} — архитектура AI-слоя, промпты и фронтенд`,
    dateLabel: 'Опубликовано',
    sections: [
      {
        heading: 'Проблема',
        paragraphs: [
          'Ученик, который изучает программирование на узбекском, обычно задаёт вопрос, когда наставника нет в сети — вечером или в выходной. Обычный чат-бот здесь не подходит по двум причинам: он не знает платформу (какой курс, какое видео) и уверенно выдумывает то, чего не знает, — цены, названия курсов, сроки.',
          'Вторая потребность — разбор кода: кто-то должен посмотреть код, написанный под уроком, и сказать, в какой строке ошибка. Отправлять каждый фрагмент наставнику нереально.',
        ],
      },
      {
        heading: 'Моя часть и часть команды',
        paragraphs: [
          'Я спроектировал AI-слой: архитектуру, системные промпты и правила честности, цепочку провайдеров и резервную логику, правила лимитов и санитизации, а также чат-виджет и интерфейс Playground на фронтенде.',
          'Бэкенд-инфраструктура — аутентификация, Express-лимитер и API каталога — сделана вместе с командой Aidevix. Код открыт, но сам по себе он не доказывает, кто какую часть написал; это разделение — моё утверждение, проверить его по репозиторию нельзя.',
        ],
      },
      {
        heading: 'Как проходит запрос в чат',
        list: {
          ordered: true,
          items: [
            'Обработчик маршрута проверяет сессию через бэкенд. Если проверка завершилась ошибкой, платная модель не вызывается.',
            'Применяются лимиты: 20 запросов в минуту на IP, 10 в минуту и 100 в сутки на пользователя, до 2 000 символов в сообщении.',
            'Сообщение классифицируется по намерению: поиск видео, поиск курса, тема или общий вопрос.',
            'Ответ LLM и поиск по каталогу на бэкенде выполняются параллельно.',
            'Карточки курсов и видео, найденные поиском, добавляет к ответу сервер — их пишет не модель.',
          ],
        },
      },
      {
        heading: 'Четыре решения и их причины',
        list: {
          items: [
            'Модель не видит каталог. Цены, скидки и названия курсов — именно то, что чат-бот выдумывает, поэтому в системном промпте прямо сказано, что каталога у неё нет и придумывать его нельзя. Данные каталога попадают к ученику только через настоящий поиск.',
            'Переход на резерв только при 429 и 5xx. Цепочка: Claude Haiku 4.5 → GPT-4o → Llama 3.3 70B. Если провайдер ответил, но ответ непригоден, второго платного вызова нет — иначе один плохой запрос оплачивался бы дважды.',
            'При ошибке аутентификации доступ закрыт. Ошибка проверки сессии считается состоянием «не вошёл», потому что иначе анонимный трафик расходовал бы бюджет модели.',
            'История чата — недоверенный ввод. Принимаются только роли user и assistant, строго по очереди, с ограничением длины, и сохраняются только два последних ответа ассистента. Так сложнее управлять промптом через поддельную историю.',
          ],
        },
      },
      {
        heading: 'Ошибки, резервный ответ и лимиты разбора кода',
        paragraphs: [
          'Если ни один провайдер недоступен, ученик получает детерминированный ответ по правилам вместо ошибки. Ответ в чате ограничен 800 токенами, тайм-аут — 15 секунд.',
          'Разбор кода работает на Llama 3.3 70B в режиме JSON: 18 языков, до 8 000 символов кода, 15 разборов за 15 минут на пользователя, 1 500 токенов и 25 секунд. Результат — оценка 0–100, проблемы с номерами строк и уровнем серьёзности и переписанный код.',
        ],
      },
      {
        heading: 'Где система останавливается',
        list: {
          items: [
            'Она не заменяет наставника: вопросы архитектуры и оценивание по-прежнему требуют человека.',
            'Ответ не передаётся потоком — ученик ждёт полный текст.',
            'Счётчики лимитов чата хранятся в памяти каждого экземпляра сервера; общая квота в Redis запланирована, но не сделана.',
            'Playground анализирует код статически и не запускает его. Качество ответов на узбекском зависит от модели.',
            'Ответ в свободном тексте всё равно может быть ошибочным. Правила снижают риск выдуманных цен, но не устраняют его.',
          ],
        },
      },
      {
        heading: 'Что проверено и что нет',
        paragraphs: [
          'Проверено: цепочку провайдеров, правила промптов, лимиты и санитизацию можно прочитать в открытом исходном коде по ссылкам ниже. Ассистент прошёл внутренний чек-лист LLM-безопасности: галлюцинации каталога, контроль расходов, инъекция через историю, утечка ключей. Он работает в production для зарегистрированных учеников.',
          'Не измерено или не опубликовано: число запросов, удовлетворённость учеников, влияние на результаты обучения и стоимость одного ответа. Цифр по ним я не привожу, потому что ни одна не опубликована.',
        ],
      },
      {
        heading: 'Что переносится на бизнес-ассистента',
        paragraphs: [
          'Та же структура — LLM, поиск по вашим данным, жёсткие лимиты и правила честности — подходит для поддержки клиентов, внутренней базы знаний или ассистента продаж. Что нужно от бизнеса: источник достоверных данных, к которому обращается поиск, решение о том, кто может пользоваться, и потолок бюджета.',
        ],
      },
    ],
    sourcesHeading: 'Источники для проверки',
    sources: [
      { label: 'Кейс компании с полной спецификацией (aidevix.uz, на узбекском)', href: CASE_SOURCES.companyCase },
      { label: 'Вживую: AI Code Playground (нужен вход)', href: CASE_SOURCES.playground },
      { label: 'Исходный код: чат-ассистент — frontend/src/app/api/coach/route.ts', href: CASE_SOURCES.chatCode },
      { label: 'Исходный код: разбор кода — backend/controllers/playgroundController.js', href: CASE_SOURCES.reviewCode },
    ],
    ctaHeading: 'Нужен похожий ассистент для вашего бизнеса?',
    ctaText: 'Напишите, по каким данным он должен отвечать и кто будет им пользоваться, — отвечу в Telegram.',
    cta: { label: 'Обсудить проект в Telegram', href: askLink('Здравствуйте! Прочитал кейс AI Coach и хочу обсудить похожего ассистента.') },
    back: 'Назад к профилю',
    contact: 'Контакты',
    related: {
      heading: 'Связанные страницы',
      links: [
        { label: 'AI-услуги, которые я предлагаю', href: '/ru#services' },
        { label: 'Курсы и мастер-классы по ИИ', href: '/ru#teaching' },
        { label: 'Услуга AI-интеграции (aidevix.uz)', href: 'https://aidevix.uz/xizmatlar/ai-integratsiya' },
        { label: 'Разработка AI-агентов (aidevix.uz)', href: 'https://aidevix.uz/xizmatlar/ai-agent' },
      ],
    },
  },
};
