import { ANSWERS, answerUrl, type AnswerSlug } from './answers';
import type { Metadata } from 'next';
import { SITE } from './data';
import { getDict, localeUrl, LOCALES, type Locale } from './i18n';
import { CASE, CASE_DATES, caseUrl, PROJECTS_PAGE, projectsUrl } from './pages';
import { PRIVACY, privacyUrl } from './privacy';

// hreflang map rendered on every page — all variants point at each other and
// x-default falls back to the English root. URLs are byte-identical to each
// page's canonical (no trailing slash) so the canonical always appears in its
// own hreflang set.
const LANGUAGES = {
  en: SITE.url,
  uz: `${SITE.url}/uz`,
  ru: `${SITE.url}/ru`,
  'x-default': SITE.url,
};

const KEYWORDS = [
  'Sunnatbek Yusupov',
  'Sunnatbek Yusupov Aidevix',
  'Aidevix founder',
  'Aidevix CEO',
  'Frontend Engineer Uzbekistan',
  'AI Integration Specialist',
  'Prompt Engineering expert Uzbekistan',
  'React developer Tashkent',
  'Next.js developer',
  'Frontend Team Lead',
  'MARS IT School Best Teacher',
  'Sunnatbek Yusupov CV',
  'Sunnatbek Yusupov portfolio',
  'Суннатбек Юсупов',
  'Суннатбек Юсупов Aidevix',
  'Sunnatbek Yusupov dasturchi',
  'Sunnatbek Yusupov Oʻzbekiston',
  // Topical (service) queries — EN / UZ / RU.
  'AI integration Uzbekistan',
  'AI automation Uzbekistan',
  'AI agents Uzbekistan',
  'AI consultant Tashkent',
  'AI training Uzbekistan',
  "O'zbekistonda sun'iy intellekt joriy qilish",
  "AI integratsiya O'zbekiston",
  'biznesni AI bilan avtomatlashtirish',
  "AI agent yaratish O'zbekiston",
  "sun'iy intellekt kurslari O'zbekiston",
  'внедрение ИИ Узбекистан',
  'AI-интеграция Узбекистан',
  'автоматизация бизнеса AI Ташкент',
  'AI-агенты Узбекистан',
  'обучение AI Узбекистан',
];

// Explicit share image. app/opengraph-image.tsx only auto-injects on the root
// segment — the /uz and /ru layouts override `openGraph`, which dropped
// og:image/twitter:image there. Declaring it here covers every locale.
const SHARE_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: `${SITE.name} — ${SITE.role}`,
};

export function buildMetadata(locale: Locale): Metadata {
  const dict = getDict(locale);
  const url = localeUrl(locale);
  // Alt text follows the page language (it was English on /uz and /ru).
  const shareImage = { ...SHARE_IMAGE, alt: dict.meta.title };
  const others =(['en_US', 'uz_UZ', 'ru_RU'] as const).filter((l) => l !== dict.meta.ogLocale);

  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: dict.meta.title,
      template: `%s | ${SITE.name}`,
    },
    description: dict.meta.description,
    applicationName: `${SITE.name} — Portfolio`,
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    publisher: SITE.name,
    keywords: KEYWORDS,
    alternates: {
      canonical: url,
      languages: LANGUAGES,
    },
    openGraph: {
      type: 'profile',
      images: [shareImage],
      url,
      siteName: SITE.name,
      title: dict.meta.title,
      description: dict.meta.description,
      firstName: SITE.firstName,
      lastName: SITE.lastName,
      locale: dict.meta.ogLocale,
      alternateLocale: [...others],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
      images: [shareImage],
    },
    verification: {
      google: 'vug4DeupYoJ3V1zIEKH59ltdfWWyKMqSwCktgXp2kB0',
      yandex: '8b301af7a14e4521',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: [
        // .ico fallback for legacy crawlers and Yandex SERP favicons.
        { url: '/favicon.ico', sizes: '32x32' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
      ],
    },
  };
}

// Metadata for the AI Coach case study. Starts from the locale defaults (icons,
// robots, verification) and overrides everything page-specific: title,
// description, canonical, hreflang set and Open Graph (type "article").
export function buildCaseMetadata(locale: Locale): Metadata {
  const base = buildMetadata(locale);
  const copy = CASE[locale];
  const url = caseUrl(locale);
  const languages: Record<string, string> = { 'x-default': caseUrl('en') };
  for (const l of LOCALES) languages[l] = caseUrl(l);
  const image = { ...SHARE_IMAGE, alt: copy.metaTitle };

  return {
    ...base,
    title: copy.metaTitle,
    description: copy.metaDescription,
    keywords: undefined,
    alternates: { canonical: url, languages },
    openGraph: {
      type: 'article',
      url,
      siteName: SITE.name,
      title: copy.metaTitle,
      description: copy.metaDescription,
      locale: getDict(locale).meta.ogLocale,
      publishedTime: CASE_DATES.published,
      modifiedTime: CASE_DATES.modified,
      authors: [SITE.url],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [image],
    },
  };
}

// Metadata for the answer pages. The title is absolute: each one is written to
// stay under 60 characters, so the layout's name suffix is not appended.
export function buildAnswerMetadata(slug: AnswerSlug, locale: Locale): Metadata {
  const base = buildMetadata(locale);
  const copy = ANSWERS[slug][locale];
  const url = answerUrl(slug, locale);
  const languages: Record<string, string> = { 'x-default': answerUrl(slug, 'en') };
  for (const l of LOCALES) languages[l] = answerUrl(slug, l);
  const image = { ...SHARE_IMAGE, alt: copy.metaTitle };

  return {
    ...base,
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    keywords: undefined,
    alternates: { canonical: url, languages },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE.name,
      title: copy.metaTitle,
      description: copy.metaDescription,
      locale: getDict(locale).meta.ogLocale,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [image],
    },
  };
}

// Metadata for /projects — same approach as the case study.
export function buildProjectsMetadata(locale: Locale): Metadata {
  const base = buildMetadata(locale);
  const copy = PROJECTS_PAGE[locale];
  const url = projectsUrl(locale);
  const languages: Record<string, string> = { 'x-default': projectsUrl('en') };
  for (const l of LOCALES) languages[l] = projectsUrl(l);
  const image = { ...SHARE_IMAGE, alt: copy.metaTitle };

  return {
    ...base,
    title: copy.metaTitle,
    description: copy.metaDescription,
    keywords: undefined,
    alternates: { canonical: url, languages },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE.name,
      title: copy.metaTitle,
      description: copy.metaDescription,
      locale: getDict(locale).meta.ogLocale,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [image],
    },
  };
}

// Metadata for /privacy.
export function buildPrivacyMetadata(locale: Locale): Metadata {
  const base = buildMetadata(locale);
  const copy = PRIVACY[locale];
  const url = privacyUrl(locale);
  const languages: Record<string, string> = { 'x-default': privacyUrl('en') };
  for (const l of LOCALES) languages[l] = privacyUrl(l);
  const image = { ...SHARE_IMAGE, alt: copy.title };

  return {
    ...base,
    title: { absolute: copy.title },
    description: copy.description,
    keywords: undefined,
    alternates: { canonical: url, languages },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE.name,
      title: copy.title,
      description: copy.description,
      locale: getDict(locale).meta.ogLocale,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
      images: [image],
    },
  };
}
