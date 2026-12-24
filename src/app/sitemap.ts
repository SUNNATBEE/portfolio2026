import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/data';
import { LOCALES } from '@/lib/i18n';
import { answerDates, ANSWER_SLUGS, answerUrl } from '@/lib/answers';
import { CASE_DATES, caseUrl, projectsUrl } from '@/lib/pages';
import { PRIVACY_UPDATED, privacyUrl } from '@/lib/privacy';

// hreflang alternates for every locale variant of the home page. URLs match the
// HTML hreflang set and each page's canonical (en/x-default are slash-free).
const languages = {
  en: SITE.url,
  uz: `${SITE.url}/uz`,
  ru: `${SITE.url}/ru`,
  'x-default': SITE.url,
};

// Real content-change date (SITE.updatedAt) — not build time — so lastmod only
// moves when the content actually changes, not on every deploy.
const lastModified = new Date(SITE.updatedAt);

const caseLanguages: Record<string, string> = { 'x-default': caseUrl('en') };
for (const l of LOCALES) caseLanguages[l] = caseUrl(l);

const projectLanguages: Record<string, string> = { 'x-default': projectsUrl('en') };
for (const l of LOCALES) projectLanguages[l] = projectsUrl(l);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${SITE.url}/uz`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages },
    },
    {
      url: `${SITE.url}/ru`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages },
    },
    ...LOCALES.map((l) => ({
      url: caseUrl(l),
      lastModified: new Date(CASE_DATES.modified),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: caseLanguages },
    })),
    ...LOCALES.map((l) => ({
      url: projectsUrl(l),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: projectLanguages },
    })),
    ...ANSWER_SLUGS.flatMap((slug) => {
      const answerLanguages: Record<string, string> = { 'x-default': answerUrl(slug, 'en') };
      for (const l of LOCALES) answerLanguages[l] = answerUrl(slug, l);
      return LOCALES.map((l) => ({
        url: answerUrl(slug, l),
        lastModified: new Date(answerDates(slug).modified),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
        alternates: { languages: answerLanguages },
      }));
    }),
    ...LOCALES.map((l) => ({
      url: privacyUrl(l),
      lastModified: new Date(PRIVACY_UPDATED),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
      alternates: { languages: { en: privacyUrl('en'), uz: privacyUrl('uz'), ru: privacyUrl('ru'), 'x-default': privacyUrl('en') } },
    })),
    // The CV PDF is indexable content — Google surfaces PDFs in name searches.
    {
      url: `${SITE.url}${SITE.cv}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];
}
