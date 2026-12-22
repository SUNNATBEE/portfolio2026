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
        <SectionHeading eyebrow={dict.ceoAi.eyebrow} title={CEO_AI.name} />

        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <span className="chip border-accent-2/40 text-accent-2">{dict.ceoAi.badge}</span>
              <h3 className="mt-5 text-3xl font-bold leading-tight tracking-tight">{dict.ceoAi.heading}</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted">{dict.ceoAi.description}</p>
            </div>

            <ul className="card self-start px-6 py-2 backdrop-blur-md">
              {links.map((s) => (
                <li key={s.label} className="border-b border-line last:border-b-0">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 py-4 font-medium text-ink transition-colors hover:text-accent"
                  >
                    {s.label} <FiArrowUpRight size={18} aria-hidden="true" className="text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
