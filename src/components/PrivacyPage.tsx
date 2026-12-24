import { SITE } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import { PRIVACY, PRIVACY_UPDATED, privacyPath } from '@/lib/privacy';
import Footer from './Footer';
import PageHeader from './PageHeader';

export default function PrivacyPage({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const copy = PRIVACY[locale];
  const home = locale === 'en' ? '/' : `/${locale}`;

  return (
    <>
      <PageHeader locale={locale} contact={dict.nav[dict.nav.length - 1].label} pathFor={privacyPath} />
      <main id="main" className="py-12 sm:py-16">
        <div className="wrap">
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href={home} className="hover:text-ink">
                    {SITE.name}
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {copy.label}
                </li>
              </ol>
            </nav>
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight [overflow-wrap:anywhere] sm:text-5xl">{copy.label}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink sm:text-xl">{copy.lead}</p>
            {copy.sections.map((s) => (
              <section key={s.h} className="mt-12">
                <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{s.h}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{s.p}</p>
              </section>
            ))}
            <p className="mt-12 text-sm text-faint">
              {copy.updated}: <time dateTime={PRIVACY_UPDATED}>{PRIVACY_UPDATED}</time>
            </p>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
