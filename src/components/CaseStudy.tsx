import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import type { Locale } from '@/lib/i18n';
import { CASE, CASE_DATES, casePath } from '@/lib/pages';
import { caseStudySchemas } from '@/lib/schema';
import Footer from './Footer';
import JsonLd from './JsonLd';
import PageHeader from './PageHeader';

const homeHref = (locale: Locale) => (locale === 'en' ? '/' : `/${locale}`);

const isExternal = (href: string) => href.startsWith('http');

// Stand-alone article page. It has its own slim header: the home Navbar links to
// in-page anchors (#about …) that do not exist here.
export default function CaseStudy({ locale }: { locale: Locale }) {
  const c = CASE[locale];

  return (
    <>
      <JsonLd schemas={caseStudySchemas(locale)} />

      <PageHeader locale={locale} contact={c.contact} pathFor={casePath} />

      <main id="main" className="bg-[radial-gradient(60rem_30rem_at_90%_0%,rgba(157,20,47,0.22),transparent_70%),radial-gradient(50rem_30rem_at_0%_20%,rgba(58,42,112,0.25),transparent_70%)] py-16">
        <article className="wrap max-w-3xl">
          <a
            href={homeHref(locale)}
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
          >
            <FiArrowLeft size={13} aria-hidden="true" /> {c.back}
          </a>

          <div className="mb-4 mt-8">
            <p className="eyebrow">{c.eyebrow}</p>
          </div>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
            {c.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{c.lead}</p>
          <p className="mt-5 text-sm text-faint">
            {c.byline} · {c.dateLabel}: <time dateTime={CASE_DATES.published}>{CASE_DATES.published}</time>
          </p>

          {c.sections.map((s) => (
            <section key={s.heading} className="mt-12">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{s.heading}</h2>
              {s.paragraphs?.map((p, i) => (
                <p key={i} className="mt-4 leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              {s.list &&
                (s.list.ordered ? (
                  <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-muted marker:text-accent">
                    {s.list.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ol>
                ) : (
                  <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-accent">
                    {s.list.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                ))}
            </section>
          ))}

          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{c.sourcesHeading}</h2>
            <ul className="mt-4 space-y-3">
              {c.sources.map((src) => (
                <li key={src.href}>
                  <a
                    href={src.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1.5 text-accent [overflow-wrap:anywhere] underline-offset-4 hover:underline"
                  >
                    {src.label} <FiArrowUpRight size={14} aria-hidden="true" className="mt-1 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="card mt-12 p-7">
            <h2 className="font-display text-xl font-bold text-ink">{c.ctaHeading}</h2>
            <p className="mt-2 leading-relaxed text-muted">{c.ctaText}</p>
            <a
              href={c.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-5"
            >
              {c.cta.label} <FiArrowUpRight size={15} aria-hidden="true" />
            </a>
          </section>

          <nav className="mt-12" aria-label={c.related.heading}>
            <h2 className="font-display text-lg font-bold text-ink">{c.related.heading}</h2>
            <ul className="mt-3 space-y-2">
              {c.related.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    {...(isExternal(l.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="text-accent underline-offset-4 hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>

      <Footer locale={locale} />
    </>
  );
}
