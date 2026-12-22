import { STATS } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function About({ locale }: { locale: Locale }) {
  const dict = getDict(locale);

  return (
    <section id="about" className="scroll-mt-24 py-24">
      <div className="wrap">
        <SectionHeading eyebrow={dict.about.eyebrow} title={dict.about.title} />

        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-2">
          {dict.about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={(i % 2) * 0.06}>
              <p className={i === 0 ? 'text-xl leading-relaxed text-ink' : 'text-lg leading-relaxed text-muted'}>{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <dl className="card mt-12 grid grid-cols-2 gap-y-6 p-6 sm:p-8 lg:grid-cols-4">
            {STATS.map((s, i) => (
              // dt must precede dd inside a <dl> group; col-reverse keeps the value on top visually.
              <div key={s.label} className="flex flex-col-reverse justify-end border-l border-line pl-4 sm:pl-6">
                <dt className="mt-1 text-sm leading-snug text-muted">{dict.statLabels[i]}</dt>
                <dd className="text-4xl font-bold tabular-nums tracking-tight text-accent sm:text-5xl">
                  <span data-count className="inline-block">{s.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
