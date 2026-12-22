import Image from 'next/image';
import { GALLERY } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Gallery({ locale }: { locale: Locale }) {
  const dict = getDict(locale);

  return (
    <section id="highlights" className="scroll-mt-24 py-24">
      <div className="wrap">
        <SectionHeading eyebrow={dict.highlights.eyebrow} title={dict.highlights.title} />

        {/* Achievements — credible, crawlable facts about the person. */}
        <Reveal>
          <ul className="mb-10 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {dict.highlights.achievements.map((a) => (
              <li key={a.title} className="flex flex-col border-b border-line py-5 sm:pr-6">
                <p className="mb-2 text-2xl font-bold text-accent">{a.year}</p>
                <p className="font-bold leading-snug text-ink">{a.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Photo grid — real, name-tagged images for people search & Google Images. */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {GALLERY.map((item, i) => (
            <Reveal
              key={item.src}
              delay={(i % 3) * 0.06}
              className={item.wide ? 'col-span-2 lg:col-span-2' : ''}
            >
              <figure data-clip tabIndex={0} className="card photo relative h-full overflow-hidden">
                <div className={`relative w-full overflow-hidden ${item.wide ? 'aspect-[16/10]' : 'aspect-[4/5]'}`}>
                  <div data-parallax className="absolute inset-0">
                    <Image
                      src={item.src}
                      alt={dict.highlights.alts[i]}
                      fill
                      sizes={
                        item.wide
                          ? '(max-width: 1024px) 100vw, 66vw'
                          : '(max-width: 1024px) 50vw, 33vw'
                      }
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/10 to-transparent" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-ink [text-shadow:0_1px_8px_#0E060C]">
                  {dict.highlights.captions[i]}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
