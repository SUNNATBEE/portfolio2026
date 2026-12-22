import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { PROJECTS, SITE } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import { casePath, PROJECTS_PAGE, projectsPath, TEACHING } from '@/lib/pages';
import { projectsSchemas } from '@/lib/schema';
import Footer from './Footer';
import JsonLd from './JsonLd';
import Motion from './Motion';
import PageHeader from './PageHeader';
import Reveal from './Reveal';

export default function ProjectsPage({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const copy = PROJECTS_PAGE[locale];
  const home = locale === 'en' ? '/' : `/${locale}`;
  const caseLabel = TEACHING[locale].audiences.find((a) => a.link)!.link!.label;
  const navLabel = (href: string) => dict.nav.find((n) => n.href === href)!.label;
  const split = copy.title.lastIndexOf(' ');

  return (
    <>
      <JsonLd schemas={projectsSchemas(locale)} />
      <PageHeader locale={locale} contact={navLabel('#contact')} pathFor={projectsPath} />

      <main id="main" className="bg-[radial-gradient(60rem_30rem_at_90%_0%,rgba(157,20,47,0.22),transparent_70%),radial-gradient(50rem_30rem_at_0%_20%,rgba(58,42,112,0.25),transparent_70%)] py-12 sm:py-16">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <a href={home} className="hover:text-ink">
                  {SITE.name}
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {dict.projects.title}
              </li>
            </ol>
          </nav>

          <h1 className="rise-in max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
            {copy.title.slice(0, split)} <span className="accent-word">{copy.title.slice(split + 1)}</span>
          </h1>

          <div className="mt-12 space-y-5">
            {PROJECTS.map((project, i) => {
              const t = dict.projects.items[i];
              const isCoach = project.href.endsWith('/ai-coach');
              return (
                <Reveal key={project.name}>
                <article data-clip data-tilt className="card tilt grid gap-5 p-7 sm:p-10 lg:grid-cols-[1fr_1.6fr]">
                  <div>
                    {t.meta && (
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent-2">{t.meta}</p>
                    )}
                    <h2 className="text-3xl font-bold tracking-tight text-ink">{project.name}</h2>
                  </div>
                  <div>
                    <p className="text-lg leading-relaxed text-muted">{t.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn btn-glass max-w-full text-[13px] [overflow-wrap:anywhere] sm:text-[15px]">
                        {project.href.replace('https://', '')} <FiArrowUpRight aria-hidden="true" className="shrink-0" />
                      </a>
                      {isCoach && (
                        <a href={casePath(locale)} className="btn btn-primary">
                          {caseLabel} <FiArrowRight aria-hidden="true" className="shrink-0" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
                </Reveal>
              );
            })}
          </div>

          <ul className="mt-12 flex flex-wrap gap-3">
            <li>
              <a href={`${home}#services`} className="btn btn-glass">
                {navLabel('#services')} <FiArrowRight aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={`${home}#contact`} className="btn btn-primary">
                {navLabel('#contact')} <FiArrowRight aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </main>

      <Footer locale={locale} />
      <Motion />
    </>
  );
}
