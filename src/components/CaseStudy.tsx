import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi';
import { LOCALES, type Locale } from '@/lib/i18n';
import { CASE, CASE_DATES, casePath } from '@/lib/pages';
import { caseStudySchemas } from '@/lib/schema';
import Footer from './Footer';
import JsonLd from './JsonLd';

const homeHref = (locale: Locale) => (locale === 'en' ? '/' : `/${locale}`);

const isExternal = (href: string) => href.startsWith('http');

// Stand-alone article page. It has its own slim header: the home Navbar links to
// in-page anchors (#about …) that do not exist here.
export default function CaseStudy({ locale }: { locale: Locale }) {
  const c = CASE[locale];

  return (
    <>
      <JsonLd schemas={caseStudySchemas(locale)} />

      <header className="border-b border-line">
        <nav className="wrap flex h-16 items-center justify-between gap-4" aria-label="Primary">
          <a href={homeHref(locale)} className="font-mono text-sm font-bold tracking-tight text-ink">
            <span className="text-accent">~/</span>sunnatbek
          </a>
          <div className="flex items-center gap-5">
            <a href={`${homeHref(locale)}#contact`} className="font-mono text-[13px] text-muted hover:text-ink">
              {c.contact}
            </a>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase">
              {LOCALES.map((l, i) => (
                <span key={l} className="inline-flex items-center gap-2">
                  {i > 0 && <span className="text-line">/</span>}
                  {l === locale ? (
                    <span aria-current="true" className="text-accent">
                      {l}
                    </span>
                  ) : (
                    <a href={casePath(l)} hrefLang={l} className="text-muted transition-colors hover:text-ink">
                      {l}
                    </a>
                  )}
                </span>
              ))}
            </span>
          </div>
        </nav>
      </header>

      <main id="main" className="py-16">
        <article className="wrap max-w-3xl">
          <a
            href={homeHref(locale)}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-ink"
          >
            <FiArrowLeft size={13} aria-hidden="true" /> {c.back}
          </a>

          <p className="eyebrow mb-3 mt-8">{c.eyebrow}</p>
          <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            {c.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{c.lead}</p>
          <p className="mt-5 font-mono text-xs text-muted">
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
                    className="inline-flex items-start gap-1.5 break-words text-accent underline-offset-4 hover:underline"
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
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent-strong px-5 py-3 font-medium text-white transition-transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30"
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
