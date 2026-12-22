import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { PROJECTS } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import { PROJECTS_PAGE, projectsPath } from '@/lib/pages';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Projects({ locale }: { locale: Locale }) {
  const dict = getDict(locale);

  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <SectionHeading eyebrow={dict.projects.eyebrow} title={dict.projects.title} className="" />
          <Reveal>
            <a href={projectsPath(locale)} className="btn btn-glass">
              {PROJECTS_PAGE[locale].all} <FiArrowRight size={15} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {PROJECTS.map((project, i) => {
            const t = dict.projects.items[i];
            return (
              <Reveal key={project.name} delay={i * 0.04} className={project.featured ? 'md:col-span-2' : ''}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-clip
                  data-tilt
                  className="card card-hover tilt group flex h-full flex-col p-7 sm:p-9"
                >
                  {t.meta && (
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent-2">{t.meta}</p>
                  )}

                  <div className="mb-4 flex items-start justify-between gap-4">
                    <h3 className={`font-bold tracking-tight text-ink ${project.featured ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>
                      {project.name}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-accent transition-colors group-hover:bg-accent group-hover:text-bg"
                    >
                      <FiArrowUpRight size={20} />
                    </span>
                  </div>

                  <p className={`mb-6 flex-1 leading-relaxed text-muted ${project.featured ? 'max-w-3xl text-lg' : ''}`}>
                    {t.description}
                  </p>

                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
