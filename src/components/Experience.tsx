import { FiArrowUpRight } from 'react-icons/fi';
import { EXPERIENCE } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import SectionHeading from './SectionHeading';

export default function Experience({ locale }: { locale: Locale }) {
  const dict = getDict(locale);

  return (
    <section id="experience" className="scroll-mt-24 py-24">
      <div className="wrap">
        <SectionHeading eyebrow={dict.experience.eyebrow} title={dict.experience.title} />

        <ol data-timeline className="timeline border-b border-line">
          {EXPERIENCE.map((job, i) => {
            const t = dict.experience.jobs[i];
            return (
              <li key={`${job.company}-${job.role}`} data-step className="step relative border-t border-line pl-7 sm:pl-10">
                <span aria-hidden="true" className="step-dot" />
                <div>
                  <div className="step-body grid gap-x-10 gap-y-3 py-8 lg:grid-cols-[1fr_1.5fr]">
                    <div>
                      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">{t.period}</p>
                      <h3 className="text-xl font-bold leading-snug text-ink">
                        {t.role}{' '}
                        <span className="text-muted">·</span>{' '}
                        {job.url ? (
                          <a
                            href={job.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-accent transition-colors hover:text-accent-2"
                          >
                            {job.company} <FiArrowUpRight size={15} aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="text-accent">{job.company}</span>
                        )}
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {t.points.map((point) => (
                        <li key={point} className="leading-relaxed text-muted">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
