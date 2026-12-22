import { FiArrowUpRight, FiDownload, FiMapPin } from 'react-icons/fi';
import { SITE, SOCIALS } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import SocialIcon from './SocialIcon';

// The portrait lives in Stage.tsx. On wide screens the two text columns are
// capped to the space beside the face (50vw - 23svh), so they never cover it.
export default function Hero({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const side = 'wide:max-w-[calc(50vw_-_23svh_-_3rem)]';

  return (
    <section id="top" className="relative flex min-h-screen flex-col supports-[min-height:100svh]:min-h-[100svh]">
      {/* Phones: text starts under the face and sits on its own dark gradient. */}
      <div className="mt-[46vh] flex flex-1 flex-col bg-[linear-gradient(to_bottom,transparent,rgba(14,6,12,0.86)_2.5rem,rgba(14,6,12,0.92)_12rem)] supports-[margin-top:1svh]:mt-[46svh] wide:mt-0 wide:bg-none wide:pt-16 supports-[margin-top:1svh]:wide:mt-0">
        <div className="flex w-full flex-1 flex-col gap-8 px-5 pb-8 pt-10 sm:px-8 wide:flex-row wide:items-center wide:justify-between wide:px-12 wide:py-6">
          <div className={`hero-leave-left ${side}`}>
            <p className="intro-item [--i:0] mb-3 text-sm font-medium leading-snug text-accent [text-shadow:0_1px_12px_#0E060C]">
              {dict.role} <span aria-hidden="true">·</span> {dict.subRole}
            </p>

            {/* During the opening two masked lines stand in for the plain h1. */}
            <div className="relative">
              <h1 className="intro-title w-min font-display text-[clamp(3rem,13.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.03em] wide:text-[clamp(3rem,min(6.5vw,11.5svh,calc((50vw_-_23svh_-_3rem)/5.3)),7rem)]">
                {SITE.name}
              </h1>
              <div aria-hidden="true" className="intro-lines w-min font-display text-[clamp(3rem,13.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.03em] wide:text-[clamp(3rem,min(6.5vw,11.5svh,calc((50vw_-_23svh_-_3rem)/5.3)),7rem)]">
                <span data-line={SITE.firstName} />
                <span data-line={SITE.lastName} />
              </div>
            </div>

            <div className="intro-item [--i:1] mt-6 flex flex-wrap items-center gap-2.5">
              <a href="#contact" className="btn btn-primary">
                {dict.hero.getInTouch} <FiArrowUpRight aria-hidden="true" />
              </a>
              <a href="https://aidevix.uz" target="_blank" rel="noopener noreferrer" className="btn btn-glass">
                {dict.hero.visitAidevix} <FiArrowUpRight aria-hidden="true" />
              </a>
              <a href={SITE.cv} download className="btn btn-glass">
                {dict.hero.downloadCv} <FiDownload size={16} aria-hidden="true" />
              </a>
            </div>

            <ul className="intro-item [--i:2] mt-5 flex flex-wrap items-center gap-2 2xl:gap-2.5">
              {SOCIALS.filter((s) => s.hero).map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/70 text-ink transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <SocialIcon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={`hero-leave-right wide:flex wide:flex-col wide:items-end wide:text-right ${side}`}>
            <div className="intro-item [--i:3] wide:max-w-[22rem] wide:[text-shadow:0_1px_14px_rgba(14,6,12,0.9)]">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5 text-left text-xs text-ink [text-shadow:none]">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                {dict.hero.available}
              </p>
              <p className="text-2xl font-semibold leading-tight tracking-tight text-ink [text-wrap:balance] wide:text-[clamp(1.35rem,2vw,2rem)]">
                {dict.tagline}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted wide:text-[#E4D5DC]">{dict.hero.intro}</p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted wide:text-[#E4D5DC]">
                <FiMapPin size={15} aria-hidden="true" /> {dict.location}
              </p>
            </div>
          </div>
        </div>

        <ul className="intro-item [--i:4] grid grid-cols-2 gap-x-4 border-t border-line px-5 py-3 sm:px-8 wide:grid-cols-4 wide:bg-bg/80 wide:px-12">
          {dict.services.items.map((item, i) => (
            <li key={item.name}>
              <a href="#services" className="flex gap-2.5 py-2 text-sm leading-snug text-ink hover:text-accent">
                <span className="shrink-0 font-semibold text-accent">#{String(i + 1).padStart(2, '0')}</span>
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
