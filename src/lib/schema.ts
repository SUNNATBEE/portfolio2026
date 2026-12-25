import { answerDates, ANSWERS, answerUrl, EXPLAINERS, PROFILE_PAGES, type AnswerSlug } from './answers';
import { AIDEVIX, CEO_AI, PROJECTS, SAME_AS, SERVICES, SITE } from './data';
import { getDict, localeUrl, LOCALES, type Locale } from './i18n';
import { CASE, CASE_DATES, CASE_SOURCES, caseUrl, PROJECTS_PAGE, projectsUrl } from './pages';

// Canonical Person entity for Google. This site is the authoritative "home" for
// the Sunnatbek Yusupov entity — sameAs ties every profile (incl. aidevix.uz)
// together and worksFor links the person to the Aidevix organization. The
// entity itself is language-neutral, so it is identical on every locale page.
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE.url}/#person`,
  name: SITE.name,
  // Cyrillic spelling — Yandex and Cyrillic-script searches resolve to the same entity.
  alternateName: ['Суннатбек Юсупов', 'Sunnatbek Yusupov'],
  givenName: SITE.firstName,
  familyName: SITE.lastName,
  url: SITE.url,
  // Real portrait(s) of the person — the primary signal Google uses to attach a
  // face to the entity (Knowledge Panel / image results). The studio headshot is
  // listed first as the canonical image.
  image: [
    `${SITE.url}${SITE.avatar}`,
    `${SITE.url}/sunnatbek-yusupov-portrait-studio.jpg`,
    `${SITE.url}/sunnatbek-yusupov-teaching-mars-it-school.jpg`,
  ],
  jobTitle: [
    'Founder & CEO at Aidevix',
    'AI Integration & Automation Specialist',
    'AI Consultant',
    'Project Manager & AI Specialist at CEO AI',
    'Head of IT / Project Manager at Turkish Baby & Adamari',
    'Frontend Engineer',
  ],
  award: ['Best Teacher — MARS IT School (Q3 2024)'],
  description: `${SITE.name} — ${SITE.role} and ${SITE.subRole} based in ${SITE.location}.`,
  email: `mailto:${SITE.email}`,
  knowsAbout: [
    'Artificial Intelligence',
    'Prompt Engineering',
    'Large Language Models',
    'Frontend Development',
    'React',
    'Next.js',
    'TypeScript',
    'Software Engineering',
    'Programming Education',
    'AI Agents',
    'AI Integration',
    'Business Process Automation',
    'Generative AI',
    'Retrieval-Augmented Generation',
    'Corporate AI Training',
    'AI Consulting',
    'Project Management',
    'IT Project Management',
    'EdTech',
    'Startups',
  ],
  knowsLanguage: ['uz', 'ru', 'en'],
  nationality: { '@type': 'Country', name: 'Uzbekistan' },
  homeLocation: {
    '@type': 'Place',
    address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' },
  },
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Frontend Engineer & AI Integration Specialist',
    occupationLocation: { '@type': 'City', name: 'Tashkent' },
    skills: 'React, Next.js, TypeScript, Prompt Engineering, LLM integration, AI agents, business automation',
  },
  // Services offered — lets "who does AI integration / automation / agents /
  // training in Uzbekistan" resolve to this Person (and to Aidevix below).
  makesOffer: SERVICES.map((s) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: s.name,
      description: s.description,
      serviceType: s.name,
      url: s.href,
      provider: { '@id': `${SITE.url}/#person` },
      areaServed: { '@type': 'Country', name: 'Uzbekistan' },
      availableLanguage: ['uz', 'ru', 'en'],
    },
  })),
  worksFor: [
    {
      '@type': 'Organization',
      '@id': 'https://aidevix.uz/#organization',
      name: AIDEVIX.name,
      url: AIDEVIX.url,
    },
    {
      '@type': 'Organization',
      '@id': CEO_AI.id,
      name: CEO_AI.name,
      url: CEO_AI.url,
      description: CEO_AI.description,
      sameAs: CEO_AI.socials.map((s) => s.url),
    },
    {
      '@type': 'Organization',
      name: 'Turkish Baby & Adamari',
      description: 'Head of IT department / Project Manager',
    },
    {
      '@type': 'Organization',
      name: 'Alloplay',
      description: 'Video streaming platform — Team Lead / Senior Frontend Engineer',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'MARS IT School',
      description: 'IT school in Tashkent — Senior Frontend Mentor & Curriculum Lead',
    },
  ],
  alumniOf: { '@type': 'EducationalOrganization', name: "Najot Ta'lim" },
  // The downloadable CV, tied to the entity so search engines index it under the name.
  subjectOf: {
    '@type': 'CreativeWork',
    name: `${SITE.name} — CV / Resume`,
    url: `${SITE.url}${SITE.cv}`,
    encodingFormat: 'application/pdf',
  },
  sameAs: SAME_AS,
};

// Aidevix as its own entity, with founder pointing back at the Person — the
// founder/worksFor pair lets search engines and LLMs resolve "who founded
// Aidevix" to this site without relying on sameAs.
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  '@id': 'https://aidevix.uz/#organization',
  name: AIDEVIX.name,
  url: AIDEVIX.url,
  description: AIDEVIX.description,
  foundingDate: '2024-08',
  foundingLocation: { '@type': 'Place', name: 'Tashkent, Uzbekistan' },
  founder: { '@id': `${SITE.url}/#person` },
  knowsAbout: ['Artificial Intelligence', 'AI Integration', 'Business Process Automation', 'AI Agents', 'Programming Education'],
  areaServed: { '@type': 'Country', name: 'Uzbekistan' },
  makesOffer: SERVICES.map((s) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: s.name, url: s.href, provider: { '@id': 'https://aidevix.uz/#organization' } },
  })),
  sameAs: AIDEVIX.socials.map((s) => s.url).filter((u) => u !== AIDEVIX.url),
};

// FAQPage per locale — the Q&A pairs are rendered verbatim in the page (Faq.tsx),
// which is what Google requires for the markup to be valid.
function faqPageSchema(locale: Locale) {
  const dict = getDict(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${localeUrl(locale)}#faq`,
    inLanguage: locale,
    about: { '@id': `${SITE.url}/#person` },
    mainEntity: dict.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: SITE.url,
  name: `${SITE.name} — Portfolio`,
  description: `${SITE.name} — ${SITE.role} and ${SITE.subRole} based in ${SITE.location}.`,
  inLanguage: [...LOCALES],
  publisher: { '@id': `${SITE.url}/#person` },
};

// Google's recommended markup for personal profile pages — one per locale URL,
// each declaring its own language but pointing at the same Person entity.
function profilePageSchema(locale: Locale) {
  const dict = getDict(locale);
  const url = localeUrl(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    // Fragment appended to the exact canonical (no trailing slash on /uz, /ru).
    '@id': `${url}#profilepage`,
    url,
    name: dict.meta.title,
    inLanguage: locale,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#person` },
    mainEntity: { '@id': `${SITE.url}/#person` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${SITE.url}${SITE.avatar}`,
      caption: `Portrait of ${SITE.name}`,
    },
    dateCreated: SITE.createdAt,
    dateModified: SITE.updatedAt,
  };
}

// Entities that are true on every page of the site.
export const siteSchemas = [personSchema, organizationSchema, websiteSchema];

// Home page only: the profile page itself and its visible FAQ.
export function homeSchemas(locale: Locale) {
  return [profilePageSchema(locale), faqPageSchema(locale)];
}

// AI Coach case study: an article authored by the Person, plus breadcrumbs.
export function caseStudySchemas(locale: Locale) {
  const copy = CASE[locale];
  const url = caseUrl(locale);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      '@id': `${url}#article`,
      headline: copy.title,
      description: copy.metaDescription,
      inLanguage: locale,
      url,
      mainEntityOfPage: url,
      datePublished: CASE_DATES.published,
      dateModified: CASE_DATES.modified,
      author: { '@id': `${SITE.url}/#person` },
      publisher: { '@id': `${SITE.url}/#person` },
      isPartOf: { '@id': `${SITE.url}/#website` },
      image: `${SITE.url}/opengraph-image`,
      about: { '@type': 'SoftwareApplication', name: 'Aidevix AI Coach', url: CASE_SOURCES.companyCase },
      citation: [CASE_SOURCES.companyCase, CASE_SOURCES.chatCode, CASE_SOURCES.reviewCode],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE.name, item: localeUrl(locale) },
        { '@type': 'ListItem', position: 2, name: copy.metaTitle, item: url },
      ],
    },
  ];
}

// /projects: the list of projects, all authored by the same Person, plus breadcrumbs.
export function projectsSchemas(locale: Locale) {
  const dict = getDict(locale);
  const copy = PROJECTS_PAGE[locale];
  const url = projectsUrl(locale);
  const person = { '@id': `${SITE.url}/#person` };

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#collection`,
      url,
      name: copy.title,
      description: copy.metaDescription,
      inLanguage: locale,
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: person,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: PROJECTS.map((p, i) => {
          const code = p.href.startsWith('https://github.com/');
          return {
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': code ? 'SoftwareSourceCode' : p.href === AIDEVIX.url ? 'WebSite' : 'CreativeWork',
              name: p.name,
              description: dict.projects.items[i].description,
              url: p.href,
              ...(code ? { codeRepository: p.href } : {}),
              keywords: p.tags.join(', '),
              author: person,
              creator: person,
            },
          };
        }),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE.name, item: localeUrl(locale) },
        { '@type': 'ListItem', position: 2, name: dict.projects.title, item: url },
      ],
    },
  ];
}

// Answer pages: the service or article the page is about, the page itself,
// breadcrumbs and the FAQ exactly as it is visible (AnswerPage.tsx renders the
// same strings). Pages about the person are a ProfilePage of #person.
export function answerSchemas(slug: AnswerSlug, locale: Locale) {
  const copy = ANSWERS[slug][locale];
  const url = answerUrl(slug, locale);
  const person = { '@id': `${SITE.url}/#person` };

  const dates = answerDates(slug);
  const profile = Boolean(PROFILE_PAGES[slug]);
  const main = EXPLAINERS[slug] ? `${url}#article` : `${url}#service`;

  const subject = profile
    ? []
    : [EXPLAINERS[slug] ? {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': main,
      headline: copy.h1,
      description: copy.metaDescription,
      inLanguage: locale,
      datePublished: dates.published,
      dateModified: dates.modified,
      author: person,
      publisher: person,
      mainEntityOfPage: { '@id': `${url}#webpage` },
    } : {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': main,
      name: copy.serviceName,
      serviceType: copy.serviceName,
      description: copy.metaDescription,
      url,
      provider: person,
      areaServed: [
        { '@type': 'City', name: 'Tashkent' },
        { '@type': 'Country', name: 'Uzbekistan' },
      ],
    }];

  return [
    ...subject,
    {
      '@context': 'https://schema.org',
      '@type': profile ? 'ProfilePage' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: copy.h1,
      description: copy.metaDescription,
      inLanguage: locale,
      datePublished: dates.published,
      dateModified: dates.modified,
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: person,
      mainEntity: profile ? person : { '@id': main },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE.name, item: localeUrl(locale) },
        { '@type': 'ListItem', position: 2, name: copy.h1, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: locale,
      mainEntity: copy.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];
}
