import { SKILLS } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Skills({ locale }: { locale: Locale }) {
  const dict = getDict(locale);

  return (
    <section id="skills" className="scroll-mt-24 py-24">
      <div className="wrap">
        <SectionHeading eyebrow={dict.skills.eyebrow} title={dict.skills.title} />

        <div className="border-b border-line">
          {SKILLS.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.04}>
              <div className="grid gap-4 border-t border-line py-6 md:grid-cols-[1fr_2.5fr] md:items-center">
                <h3 className="text-xl font-bold text-ink">{dict.skills.groupTitles[i]}</h3>
                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-line bg-surface/80 px-4 py-2 text-sm text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* The same skills drifting by; the list above is the readable copy. */}
      <div className="marquee mt-14" role="group" aria-label={dict.skills.title} tabIndex={0}>
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-row" aria-hidden="true">
              {SKILLS.flatMap((g) => g.items).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
