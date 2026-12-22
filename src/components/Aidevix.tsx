import { FiArrowUpRight } from 'react-icons/fi';
import { AIDEVIX } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Aidevix({ locale }: { locale: Locale }) {
  const dict = getDict(locale);

  return (
    <section id="aidevix" className="scroll-mt-24 py-24">
      <div className="wrap">
        <SectionHeading eyebrow={dict.aidevix.eyebrow} title="Aidevix" />

        <Reveal>
          <div className="card grid gap-8 p-7 backdrop-blur-md sm:p-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <span className="chip border-accent/40 text-accent">{dict.aidevix.badge}</span>
              <h3 className="mt-5 text-3xl font-bold leading-tight tracking-tight">{dict.aidevix.heading}</h3>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-muted">
                {dict.aidevix.description} {dict.aidevix.extra}
              </p>

              <p className="mt-5 border-l-2 border-accent pl-4 leading-relaxed text-ink">
                <span className="font-semibold text-accent">{dict.aidevix.missionLabel}</span> {dict.aidevix.mission}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {AIDEVIX.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2/70 px-4 py-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-ink"
                  >
                    {s.label} <FiArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
