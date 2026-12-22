import type { ComponentType } from 'react';
import { FiCpu, FiZap, FiBookOpen, FiArrowUpRight, FiExternalLink } from 'react-icons/fi';
import { RiRobot2Line } from 'react-icons/ri';
import { SERVICES, SITE } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import { TEACHING } from '@/lib/pages';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const ICONS: Record<string, ComponentType<{ size?: number; 'aria-hidden'?: 'true' }>> = {
  cpu: FiCpu,
  zap: FiZap,
  bot: RiRobot2Line,
  book: FiBookOpen,
};

// Services section — server-rendered so every service name/description is
// crawlable text tied to the name. Copy is per-locale (i18n.ts), aligned by
// index with SERVICES (key/icon) in data.ts; the same list feeds Person.makesOffer.
export default function Services({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  // Same label/href as the Teaching section's case link — one source of truth.
  const caseLink = TEACHING[locale].audiences.find((a) => a.link)!.link!;

  return (
    <section id="services" className="scroll-mt-24 py-24">
      <div className="wrap">
        <SectionHeading eyebrow={dict.services.eyebrow} title={dict.services.title} className="mb-6" />

        <Reveal>
          <p className="mb-10 max-w-3xl text-lg leading-relaxed text-muted">{dict.services.intro}</p>
        </Reveal>

        {/* Desktop: the cards stick and stack over each other. Phones: a plain list. */}
        <div className="grid gap-5 lg:block">
          {SERVICES.map((service, i) => {
            const copy = dict.services.items[i];
            const Icon = ICONS[service.icon] ?? FiCpu;
            return (
              <div
                key={service.key}
                data-stack
                className="lg:motion-safe:sticky lg:[&:not(:last-child)]:mb-[18vh]"
                style={{ top: `${6 + i * 1.75}rem` }}
              >
                <Reveal>
                  <article className="stack-card card flex flex-col gap-6 bg-surface p-7 sm:p-9 lg:min-h-[20rem] lg:flex-row lg:gap-12 lg:p-12">
                    <div className="flex items-start justify-between gap-4 lg:w-48 lg:flex-col lg:justify-start">
                      <span aria-hidden="true" className="text-5xl font-bold leading-none tracking-tight text-accent lg:text-7xl">
                        #{String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface-2 text-accent-2">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col">
                      <h3 className="text-2xl font-bold leading-tight tracking-tight lg:text-4xl">{copy.name}</h3>
                      <p className="mt-4 max-w-2xl leading-relaxed text-muted lg:text-lg">{copy.description}</p>
                      <a
                        href={service.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-semibold text-accent hover:underline"
                      >
                        {dict.services.more} <FiExternalLink size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              </div>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${SITE.email}`} className="btn btn-primary">
              {dict.services.cta} <FiArrowUpRight size={15} aria-hidden="true" />
            </a>
            {/* Proof next to the offer: the worked case study on this site. */}
            <a href={caseLink.href} className="btn btn-glass">
              {caseLink.label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
