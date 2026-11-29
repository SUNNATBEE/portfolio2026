import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import type { Locale } from '@/lib/i18n';
import { TEACHING } from '@/lib/pages';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

// Teaching section — who teaches, whom, and how to ask. Only author-confirmed
// facts live here (lib/pages.ts): no prices, dates or formats until confirmed.
export default function Education({ locale }: { locale: Locale }) {
  const t = TEACHING[locale];

  return (
    <section id="teaching" className="scroll-mt-24 py-24">
      <div className="wrap">
        <SectionHeading index="03" eyebrow={t.eyebrow} title={t.title} />

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <p className="text-lg leading-relaxed text-muted">{t.intro}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-3">
              {t.stats.map((s) => (
                <div key={s.label} className="card flex flex-col-reverse p-5">
                  <dt className="mt-1 text-sm leading-snug text-muted">{s.label}</dt>
                  <dd className="font-display text-2xl font-bold text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.audiences.map((a) => (
            <Reveal key={a.title}>
              <article className="card flex h-full flex-col p-6">
                <h3 className="font-display text-lg font-bold text-ink">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{a.text}</p>
                {a.link && (
                  <a
                    href={a.link.href}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent hover:underline"
                  >
                    {a.link.label} <FiArrowRight size={14} aria-hidden="true" />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {/* Two offers, each with its own enquiry button. */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Reveal>
            <article className="card flex h-full flex-col gap-4 p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-ink">{t.course.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t.course.text}</p>
              </div>
              <a
                href={t.courseCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 self-start rounded-lg bg-accent-strong px-5 py-3 font-medium text-white transition-transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30"
              >
                {t.courseCta.label} <FiArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          </Reveal>
          <Reveal>
            <article className="card flex h-full flex-col gap-4 p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-ink">{t.masterclass.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t.masterclass.text}</p>
              </div>
              <a
                href={t.masterclassCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 self-start rounded-lg border border-line bg-surface-2/60 px-5 py-3 font-medium text-ink transition-colors hover:border-accent/40"
              >
                {t.masterclassCta.label} <FiArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
