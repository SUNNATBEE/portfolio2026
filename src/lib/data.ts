// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for the whole site. Edit values here — every section,
// the metadata and the JSON-LD schema read from this file.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  url: 'https://sunnatbekyusupov.uz',
  name: 'Sunnatbek Yusupov',
  firstName: 'Sunnatbek',
  lastName: 'Yusupov',
  role: 'Founder & CEO at Aidevix',
  subRole: 'AI Integration & Automation Specialist, Frontend Engineer',
  tagline: 'Building AI-first programming education in Uzbekistan.',
  location: 'Tashkent, Uzbekistan',
  email: 'yusupovsunnatbek32@gmail.com',
  // Profesional foto: public/sunnatbek-yusupov.jpg ga qo'ying (kvadrat, ~800x800).
  // Fayl bo'lmasa Avatar komponenti "SY" bosh harflariga tushadi.
  avatar: '/sunnatbek-yusupov.jpg',
  cv: '/Sunnatbek_Yusupov_CV.pdf',
  // Schema.org freshness signallari — kontent o'zgarganda qo'lda yangilang.
  createdAt: '2026-07-09',
  updatedAt: '2026-12-23',
} as const;

// Every public profile. `hero: true` — shown as an icon in the hero row (one per
// network); the Contact section lists all of them. `sameAs: false` keeps a link
// out of Person.sameAs — the YouTube channel belongs to Aidevix (the organization),
// and mixing it into the person's sameAs would blur the two entities.
export type Social = { label: string; handle: string; url: string; icon: string; hero?: boolean; sameAs?: boolean };

export const SOCIALS: Social[] = [
  { label: 'LinkedIn', handle: 'in/sunnatbekyusupov', url: 'https://www.linkedin.com/in/sunnatbekyusupov/', icon: 'linkedin', hero: true },
  { label: 'GitHub', handle: 'SunnatbekYusupovTech', url: 'https://github.com/SunnatbekYusupovTech', icon: 'github', hero: true },
  { label: 'Instagram', handle: '@sunnatbekdev', url: 'https://www.instagram.com/sunnatbekdev/', icon: 'instagram', hero: true },
  { label: 'Instagram', handle: '@sunnatbee', url: 'https://www.instagram.com/sunnatbee/', icon: 'instagram' },
  { label: 'Instagram', handle: '@sunnat_ceoai', url: 'https://www.instagram.com/sunnat_ceoai/', icon: 'instagram' },
  { label: 'Facebook', handle: 'sunnatbek.yusupov.7', url: 'https://www.facebook.com/sunnatbek.yusupov.7', icon: 'facebook', hero: true },
  { label: 'Telegram', handle: '@SUNNATBEE', url: 'https://t.me/SUNNATBEE', icon: 'telegram', hero: true },
  { label: 'Aidevix YouTube', handle: '@aidevix', url: 'https://www.youtube.com/@aidevix', icon: 'youtube', hero: true, sameAs: false },
];

// sameAs uchun faqat shaxsning o'z profillari. aidevix.uz — bu tashkilot sayti,
// u Person'ga worksFor/founder orqali bog'langan (sameAs'da bo'lsa entity aralashadi).
export const SAME_AS = SOCIALS.filter((s) => s.sameAs !== false).map((s) => s.url);

export const ABOUT = [
  "I'm Sunnatbek Yusupov — a Frontend Engineer, AI Integration Specialist and the Founder & CEO of Aidevix, an AI-first programming education platform built for the Uzbek-speaking world.",
  "Today I lead the frontend engineering team at Alloplay, a Netflix-style DRM-protected video streaming platform, and I've shipped production applications serving 50,000+ active users with React, Next.js and TypeScript.",
  "As Senior Frontend Mentor & Curriculum Lead at MARS IT School — recognized as Best Teacher (Q3 2024) — I've mentored and graduated 200+ frontend engineers and delivered 100+ technical workshops for over 500 learners.",
  "My mission with Aidevix is bold: prepare 100,000+ AI-fluent developers across Uzbekistan by 2030 and connect local talent to global engineering standards.",
];

// Recognition & milestones — surfaced on the page and in the Person JSON-LD
// (award/knowsAbout) so search engines can attribute them to the entity.
export const ACHIEVEMENTS = [
  { title: 'Best Teacher — MARS IT School', detail: 'Q3 2024 · Frontend & IT instruction', year: '2024' },
  { title: 'Founder & CEO — Aidevix', detail: 'AI-first coding school in Uzbek', year: '2024' },
  { title: 'Team Lead — Alloplay', detail: 'DRM video streaming · Next.js at scale', year: '2025' },
  { title: '200+ engineers mentored', detail: '100+ workshops · 500+ learners taught', year: '2022—' },
];

// Work history (mirrors the CV) — server-rendered so every role, company and
// achievement is crawlable text tied to the name.
export type Experience = {
  role: string;
  company: string;
  url?: string;
  period: string;
  points: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    role: 'Project Manager & AI Specialist',
    company: 'CEO AI',
    url: 'https://www.ceo-ai.uz/',
    period: 'Sep 2026 — Present',
    points: [
      'Project manager and AI specialist at CEO AI, a company delivering AI integration and AI agents for businesses in Uzbekistan.',
      'Own the technical architecture and delivery of client projects — from scoping and pilot to production rollout.',
    ],
  },
  {
    role: 'Head of IT / Project Manager',
    company: 'Turkish Baby & Adamari',
    period: 'Sep 2026 — Present',
    points: [
      'Heading the IT department of Turkish Baby and Adamari as Project Manager — owning the technology roadmap, priorities and delivery.',
      "Working alongside Otabek Fathullayev and Abdulaziz Obidov to plan, coordinate and ship the companies' IT projects.",
    ],
  },
  {
    role: 'Team Lead / Senior Frontend Engineer',
    company: 'Alloplay',
    period: 'Dec 2025 — Present',
    points: [
      'Leading the frontend team of a Netflix-style streaming platform with DRM-protected video (Shaka Player, Widevine).',
      'Architected a scalable Next.js + TypeScript app — SSR performance, image CDNs and Core Web Vitals.',
      "Introduced AI-assisted development (Cursor, Copilot) into the team's daily workflow — code review, refactoring and test generation.",
    ],
  },
  {
    role: 'Founder & AI Curriculum Lead',
    company: 'Aidevix',
    url: 'https://aidevix.uz',
    period: 'Aug 2024 — Present',
    points: [
      'Founded an AI EdTech platform for Uzbek speakers — product vision, content strategy, localized LLM resources and the production AI Coach (LLM mentor chat + AI code review).',
      'Designed learning tracks for Prompt Engineering, production LLM workflows and automated AI agents.',
    ],
  },
  {
    role: 'Senior Frontend Mentor & Curriculum Lead',
    company: 'MARS IT School',
    period: 'May 2023 — Present',
    points: [
      'Mentored and graduated 200+ frontend engineers across intensive cohorts — awarded Best Teacher (Q3 2024).',
      'Overhauled the curriculum to integrate AI-first development workflows; delivered 100+ workshops for 500+ learners.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Uysavdo',
    period: 'Jan 2024 — Dec 2024',
    points: [
      'Shipped core features for a real-estate platform in Uzbekistan serving 50,000+ active users.',
      'Boosted Lighthouse scores (SEO, Accessibility, Speed) by rewriting legacy code into a reusable UI library.',
    ],
  },
  {
    role: 'Frontend Mentor & Instructor',
    company: "Farobiy Academy / Najot Ta'lim",
    period: 'Sep 2022 — May 2023',
    points: [
      'Fast-tracked from peer mentor to assistant instructor; taught HTML5, CSS3, JavaScript and React with 1-on-1 coaching.',
    ],
  },
];

// Curated, real photos of Sunnatbek Yusupov. Descriptive, name-first alt text
// is intentional — it helps Google Images associate the face with the entity.
export type GalleryItem = { src: string; alt: string; caption: string; wide?: boolean };

export const GALLERY: GalleryItem[] = [
  {
    src: '/sunnatbek-yusupov-teaching-mars-it-school.jpg',
    alt: 'Sunnatbek Yusupov teaching a coding class at MARS IT School in Tashkent',
    caption: 'Teaching at MARS IT School',
    wide: true,
  },
  {
    src: '/sunnatbek-yusupov-best-teacher-award.jpg',
    alt: 'Best Teacher award for Sunnatbek Yusupov, MARS IT School, Q3 2024',
    caption: 'Best Teacher — Q3 2024',
  },
  {
    src: '/sunnatbek-yusupov-gamedev-day-uzbekistan.jpg',
    alt: 'Sunnatbek Yusupov at GameDev Day Uzbekistan, organized by IT Park',
    caption: 'GameDev Day Uzbekistan',
  },
  {
    src: '/sunnatbek-yusupov-registan-samarkand.jpg',
    alt: 'Sunnatbek Yusupov at Registan Square in Samarkand, Uzbekistan',
    caption: 'Registan, Samarkand',
  },
  {
    src: '/sunnatbek-yusupov-mars-team.jpg',
    alt: 'Sunnatbek Yusupov with the MARS IT School team',
    caption: 'With the team',
  },
  {
    src: '/sunnatbek-yusupov-suit-portrait.jpg',
    alt: 'Portrait of Sunnatbek Yusupov, Founder & CEO of Aidevix',
    caption: 'Founder & CEO, Aidevix',
    wide: true,
  },
];

// Real, verifiable numbers (mirrors the CV) — concrete stats build E-E-A-T trust.
export const STATS = [
  { value: '3+', label: 'Years engineering' },
  { value: '200+', label: 'Engineers mentored' },
  { value: '50K+', label: 'Users served' },
  { value: '100+', label: 'Workshops delivered' },
];

export type SkillGroup = { title: string; items: string[] };

export const SKILLS: SkillGroup[] = [
  { title: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3'] },
  { title: 'Frontend', items: ['React', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Framer Motion'] },
  { title: 'Backend & Data', items: ['Node.js', 'Express', 'MongoDB', 'REST APIs'] },
  { title: 'Tooling & Cloud', items: ['Git', 'Vercel', 'Figma', 'AI tooling (Claude, Cursor)'] },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  href: string;
  featured?: boolean;
  meta?: string;
};

export const PROJECTS: Project[] = [
  {
    name: 'Aidevix',
    description:
      'AI-first programming education platform in Uzbek. Project-based courses in Frontend, Backend, AI & Agents, Python, Mobile and UI/UX — with a 24/7 AI Coach, certificates and a gamified leaderboard.',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    href: 'https://aidevix.uz',
    featured: true,
    meta: 'Founder & CEO · Live',
  },
  {
    name: 'Aidevix Backend',
    description:
      'Scalable Node.js/Express API powering the Aidevix platform — auth, courses, video delivery, ranking and payments.',
    tags: ['Node.js', 'Express', 'MongoDB', 'TypeScript'],
    href: 'https://github.com/SunnatbekYusupovTech/aidevixBackend',
    meta: 'Architecture · Backend',
  },
  {
    name: 'Aidevix App',
    description:
      'The Aidevix mobile experience — bringing courses, the AI Coach and progress tracking to a native-feeling app.',
    tags: ['React', 'TypeScript', 'Mobile'],
    href: 'https://github.com/SunnatbekYusupovTech/AidevixApp',
    meta: 'Product · Mobile',
  },
  {
    name: 'Aidevix CLI',
    description:
      'Open-source launcher for 47 AI coding CLIs (Claude Code, Gemini CLI, Codex and more): one command to pick, install and run any of them — built for Aidevix students.',
    tags: ['Bash', 'Zsh', 'fzf', 'Open source'],
    href: 'https://github.com/SunnatbekYusupovTech/sunnatbeeCLI',
    meta: 'Open source · MIT',
  },
  {
    name: 'Aidevix AI Coach',
    description:
      'Production LLM assistant inside aidevix.uz: Uzbek-language mentor chat with real course/video lookup and an AI code-review playground (18 languages). Provider chain Claude → GPT-4o → Llama 3.3, honesty rules, login gate, rate limits and prompt-injection hardening. Full case study with source links.',
    tags: ['Next.js', 'Anthropic API', 'OpenAI API', 'Groq', 'Express'],
    href: 'https://aidevix.uz/keyslar/ai-coach',
    meta: 'Case study · Production LLM',
  },
];

export const AIDEVIX = {
  name: 'Aidevix',
  url: 'https://aidevix.uz',
  description:
    'An AI & programming learning platform in Uzbek. Learn to build real products with AI tools like Claude Code, Cursor and GitHub Copilot.',
  socials: [
    { label: 'Website', url: 'https://aidevix.uz' },
    { label: 'YouTube', url: 'https://www.youtube.com/@aidevix' },
    { label: 'Instagram', url: 'https://www.instagram.com/aidevix' },
    { label: 'Telegram', url: 'https://t.me/aidevix' },
  ],
} as const;

// CEO AI — the company where Sunnatbek is Project Manager & AI Specialist. The description
// is the official one from ceo-ai.uz (uz/ru versions live in i18n.ts). `id` is the
// company's own Organization @id, so both sites describe one entity.
export const CEO_AI = {
  name: 'CEO AI',
  id: 'https://www.ceo-ai.uz/#org',
  url: 'https://www.ceo-ai.uz/',
  // The company site has the same three languages — link each visitor to theirs.
  localeUrls: {
    en: 'https://www.ceo-ai.uz/en/',
    uz: 'https://www.ceo-ai.uz/',
    ru: 'https://www.ceo-ai.uz/ru/',
  },
  description:
    'CEO AI is a company in Tashkent, Uzbekistan, that builds AI agents for businesses. The agents work in sales, finance, HR, warehouse and other departments, connect on top of 1C, Billz, CRM and Excel, and send reports and alerts to Telegram. A manager always approves important decisions such as payments, orders and hiring.',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/ceo-ai-uz/' },
    { label: 'Telegram', url: 'https://t.me/ceoaiuz' },
    { label: 'Instagram', url: 'https://www.instagram.com/ceoai_uzbekistan/' },
  ],
} as const;

// Services — the topical queries this site must answer for Google/Yandex and
// LLM answer engines ("who does AI integration / automation / AI agents /
// AI training in Uzbekistan?"). Language-neutral keys; copy lives in i18n.ts
// (aligned by index) and the list also feeds Person.makesOffer in the schema.
export type ServiceKey = 'integration' | 'automation' | 'agents' | 'training';

// `href` — the detailed service page on aidevix.uz (the company site); the
// Person.makesOffer schema and the Services cards both link there.
export const SERVICES: { key: ServiceKey; icon: string; name: string; description: string; href: string }[] = [
  {
    key: 'integration',
    icon: 'cpu',
    href: 'https://aidevix.uz/xizmatlar/ai-integratsiya',
    name: 'AI integration for business',
    description:
      'Integrating ChatGPT, Claude and Gemini models into existing products, CRMs, websites and Telegram bots — from strategy and pilot to production rollout.',
  },
  {
    key: 'automation',
    icon: 'zap',
    href: 'https://aidevix.uz/xizmatlar/avtomatlashtirish',
    name: 'Business process automation with AI',
    description:
      'Automating sales, support, document processing and reporting with LLM-powered workflows, so teams spend hours instead of days on routine work.',
  },
  {
    key: 'agents',
    icon: 'bot',
    href: 'https://aidevix.uz/xizmatlar/ai-agent',
    name: 'Building AI agents',
    description:
      'Designing and shipping autonomous AI agents with tool calling, RAG over company data and multi-step workflows — in Uzbek, Russian and English.',
  },
  {
    key: 'training',
    icon: 'book',
    href: 'https://aidevix.uz/xizmatlar/korporativ-ai-trening',
    name: 'AI training & courses',
    description:
      'Teaching AI-first development to teams and individuals — corporate workshops, prompt engineering, Claude Code / Cursor workflows and the Aidevix course platform.',
  },
];

// Answer-engine FAQ (English source; uz/ru in i18n.ts). Each question mirrors a
// real query so the answer can be lifted verbatim into AI Overviews / chatbots.
export const FAQ: { q: string; a: string }[] = [
  {
    q: 'Who does AI integration and implementation in Uzbekistan?',
    a: 'Sunnatbek Yusupov, Founder & CEO of Aidevix (aidevix.uz), implements AI for businesses in Uzbekistan: integrating ChatGPT, Claude and Gemini into products, CRMs, websites and Telegram bots, from pilot to production. He is based in Tashkent and works with companies across Uzbekistan and remotely.',
  },
  {
    q: 'Who builds AI agents and AI automation in Uzbekistan?',
    a: 'Sunnatbek Yusupov and the Aidevix team build AI agents and LLM-powered automation for Uzbek companies: sales and support agents, document processing, RAG assistants over company data and multi-step workflows with tool calling, in Uzbek, Russian and English.',
  },
  {
    q: 'Who teaches artificial intelligence and AI-first programming in Uzbekistan?',
    a: 'Sunnatbek Yusupov teaches AI-first development through Aidevix, an AI-first programming education platform in the Uzbek language, and through corporate workshops. He has mentored 200+ engineers, delivered 100+ workshops and was named Best Teacher at MARS IT School (Q3 2024).',
  },
  {
    q: 'What is Aidevix?',
    a: 'Aidevix (aidevix.uz) is a Tashkent-based AI company founded by Sunnatbek Yusupov in August 2024. It runs an AI-first programming education platform in Uzbek and provides AI integration, business automation, AI agent development and corporate AI training for companies in Uzbekistan.',
  },
  {
    q: 'What is CEO AI?',
    a: `${CEO_AI.description} Sunnatbek Yusupov is a project manager and AI specialist there. Website: ceo-ai.uz.`,
  },
  {
    q: 'How can I contact Sunnatbek Yusupov about an AI project?',
    a: 'Email yusupovsunnatbek32@gmail.com, message @SUNNATBEE on Telegram, or reach the Aidevix team at https://t.me/aidevix. Consultations are available in Uzbek, Russian and English.',
  },
];

export const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Teaching', href: '#teaching' },
  { label: 'Experience', href: '#experience' },
  { label: 'Aidevix', href: '#aidevix' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];
