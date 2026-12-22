import { FiArrowUpRight } from 'react-icons/fi';
import { CEO_AI } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function CeoAi({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const links = [{ label: dict.ceoAi.visit, url: CEO_AI.localeUrls[locale] }, ...CEO_AI.socials];

  return (
    <section id="ceo-ai" className="scroll-mt-24 py-24">
      <div className="wrap">
        <SectionHeading index="06" eyebrow={dict.ceoAi.eyebrow} title={CEO_AI.name} />

        <Reveal>
          <div className="card card-hover relative overflow-hidden p-8 sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
            />
            <div className="relative">
              <span className="chip border-accent/30 text-accent">{dict.ceoAi.badge}</span>

              <h3 className="mt-5 font-display text-2xl font-bold sm:text-3xl">
                {dict.ceoAi.heading}
              </h3>

              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                {dict.ceoAi.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {links.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2/60 px-4 py-2 text-sm text-muted transition-colors hover:border-accent/40 hover:text-ink"
                  >
                    {s.label} <FiArrowUpRight size={14} />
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
