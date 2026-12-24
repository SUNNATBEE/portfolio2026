import { FiArrowRight, FiArrowUpRight, FiMail, FiSend } from 'react-icons/fi';
import { SITE, SOCIALS } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import { answerDates, ANSWER_SLUGS, ANSWER_UI, ANSWERS, answerPath, type AnswerSlug } from '@/lib/answers';
import { answerSchemas } from '@/lib/schema';
import Footer from './Footer';
import JsonLd from './JsonLd';
import Motion from './Motion';
import PageHeader from './PageHeader';
import Reveal from './Reveal';

const external = (href: string) => (href.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export default function AnswerPage({ slug, locale }: { slug: AnswerSlug; locale: Locale }) {
  const dict = getDict(locale);
  const ui = ANSWER_UI[locale];
  const copy = ANSWERS[slug][locale];
  const { modified } = answerDates(slug);
  const home = locale === 'en' ? '/' : `/${locale}`;
  const contact = dict.nav[dict.nav.length - 1].label;
  const split = copy.h1.lastIndexOf(' ');
  const telegram = SOCIALS.find((s) => s.url.startsWith('https://t.me/'))!.url;
  const ask = `${telegram}?text=${encodeURIComponent(copy.message)}`;
  const heading = 'text-2xl font-bold tracking-tight text-ink sm:text-3xl';

  const buttons = (
    <div className="flex flex-wrap gap-3">
      <a href={ask} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
        <FiSend aria-hidden="true" className="shrink-0" /> {copy.cta}
      </a>
      <a href={`mailto:${SITE.email}`} className="btn btn-glass">
        <FiMail aria-hidden="true" className="shrink-0" /> {ui.email}
      </a>
    </div>
  );

  return (
    <>
      <JsonLd schemas={answerSchemas(slug, locale)} />
      <PageHeader locale={locale} contact={contact} pathFor={(l) => answerPath(slug, l)} />

      <main id="main" className="bg-[radial-gradient(60rem_30rem_at_90%_0%,rgba(157,20,47,0.22),transparent_70%),radial-gradient(50rem_30rem_at_0%_20%,rgba(58,42,112,0.25),transparent_70%)] py-12 sm:py-16">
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
                  {copy.footerLabel}
                </li>
              </ol>
            </nav>

            <h1 className="rise-in text-4xl font-bold leading-[1.1] tracking-tight [overflow-wrap:anywhere] sm:text-5xl">
              {copy.h1.slice(0, split)} <span className="accent-word">{copy.h1.slice(split + 1)}</span>
            </h1>
            <p data-lead className="mt-6 text-lg leading-relaxed text-ink sm:text-xl">
              {copy.lead}
            </p>
            <div className="mt-8">{buttons}</div>

            <div className="mt-14 space-y-12">
              {copy.sections.map((section) => {
                const List = section.ordered ? 'ol' : 'ul';
                const more = section.more && <p className="mt-4 leading-relaxed text-muted">{section.more}</p>;
                return (
                  <section key={section.question}>
                    <h2 className={heading}>{section.question}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted">{section.answer}</p>
                    {section.moreFirst && more}
                    {section.list && (
                      <List className={`mt-4 space-y-2 pl-5 leading-relaxed text-muted marker:text-accent ${section.ordered ? 'list-decimal' : 'list-disc'}`}>
                        {section.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </List>
                    )}
                    {!section.moreFirst && more}
                    {section.links && (
                      <ul className="mt-5 flex flex-wrap gap-3">
                        {section.links.map((link) => (
                          <li key={link.href} className="max-w-full">
                            <a href={link.href} {...external(link.href)} className="btn btn-glass text-sm">
                              {link.label} <FiArrowUpRight aria-hidden="true" className="shrink-0" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                );
              })}

              {copy.projects && (
              <section>
                <h2 className={heading}>{copy.projects.heading}</h2>
                <div className="mt-6 space-y-4">
                  {copy.projects.items.map((project) => (
                    <Reveal key={project.name}>
                      <article className="card p-6 sm:p-8">
                        <h3 className="text-xl font-bold tracking-tight text-ink">{project.name}</h3>
                        <p className="mt-3 leading-relaxed text-muted">{project.text}</p>
                        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                          {project.links.map((link) => (
                            <li key={link.href}>
                              <a href={link.href} {...external(link.href)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
                                {link.label} <FiArrowRight aria-hidden="true" className="shrink-0" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </section>
              )}

              {copy.tools && (
              <section>
                <h2 className={heading}>{copy.tools.heading}</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {copy.tools.items.map((tool) => (
                    <li key={tool} className="chip">
                      {tool}
                    </li>
                  ))}
                </ul>
              </section>
              )}

              <section id="faq">
                <h2 className={heading}>{ui.faqHeading}</h2>
                <div className="mt-6 space-y-3">
                  {copy.faq.map((item) => (
                    <details key={item.q} className="card group p-5 sm:px-6">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold">
                        <span data-faq-q>{item.q}</span>
                        <span aria-hidden="true" className="text-2xl leading-none text-accent transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p data-faq-a className="mt-4 leading-relaxed text-muted">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="card p-6 sm:p-8">
                <h2 className={heading}>{ui.contactHeading}</h2>
                <p className="mt-3 leading-relaxed text-muted">{ui.contactText}</p>
                <div className="mt-6">{buttons}</div>
              </section>

              <nav aria-label={ui.relatedHeading}>
                <h2 className={heading}>{ui.relatedHeading}</h2>
                <ul className="mt-5 space-y-3">
                  {ANSWER_SLUGS.filter((s) => s !== slug).map((s) => (
                    <li key={s}>
                      <a href={answerPath(s, locale)} className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
                        {ANSWERS[s][locale].h1} <FiArrowRight aria-hidden="true" className="shrink-0" />
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href={home} className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
                      {SITE.name} <FiArrowRight aria-hidden="true" className="shrink-0" />
                    </a>
                  </li>
                </ul>
              </nav>

              <p className="text-sm text-faint">
                {ui.updated}: <time dateTime={modified}>{modified}</time>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer locale={locale} />
      <Motion />
    </>
  );
}
