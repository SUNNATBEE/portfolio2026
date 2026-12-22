import { FiMail, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import { SITE, SOCIALS } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import SocialIcon from './SocialIcon';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Contact({ locale }: { locale: Locale }) {
  const dict = getDict(locale);

  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="wrap">
        <Reveal>
          <div className="card grid gap-10 p-7 backdrop-blur-md sm:p-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionHeading eyebrow={dict.contact.eyebrow} title={dict.contact.title} className="mb-5" />
              <p className="max-w-xl text-lg leading-relaxed text-muted">{dict.contact.blurb}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${SITE.email}`} className="btn btn-primary max-w-full px-4 text-[13px] [overflow-wrap:anywhere] sm:px-5 sm:text-[15px]">
                  <FiMail aria-hidden="true" className="shrink-0" /> {SITE.email}
                </a>
                <a href={SITE.cv} download className="btn btn-glass">
                  <FiDownload aria-hidden="true" /> {dict.contact.downloadCv}
                </a>
              </div>
            </div>

            <ul className="self-end">
              {SOCIALS.map((s) => (
                <li key={s.url} className="border-b border-line last:border-b-0">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 py-3 text-ink transition-colors hover:text-accent"
                  >
                    <SocialIcon name={s.icon} size={16} /> {s.label}
                    {s.icon === 'instagram' && <span className="text-sm text-muted">{s.handle}</span>}
                    <FiArrowUpRight size={15} aria-hidden="true" className="ml-auto text-accent" />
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
