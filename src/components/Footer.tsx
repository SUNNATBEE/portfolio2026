import { SITE, SOCIALS } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';

export default function Footer({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  // Section anchors live on the home page, so links carry its path.
  const home = locale === 'en' ? '/' : `/${locale}`;
  const link = 'text-sm text-muted transition-colors hover:text-accent';

  return (
    <footer className="border-t border-line bg-bg/95 pb-8 pt-14">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="text-2xl font-bold tracking-tight text-ink">{SITE.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{dict.role}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="space-y-2">
            {dict.nav.map((item) => (
              <li key={item.href}>
                <a href={`${home}${item.href}`} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="space-y-2">
          {SOCIALS.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
                {s.label}
                {s.icon === 'instagram' && ` ${s.handle}`}
              </a>
            </li>
          ))}
        </ul>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink">{dict.nav[dict.nav.length - 1].label}</p>
          <p>
            <a href={`mailto:${SITE.email}`} className={`${link} [overflow-wrap:anywhere]`}>
              {SITE.email}
            </a>
          </p>
          <p className="text-sm text-muted">{dict.location}</p>
          <p>
            <a href={SITE.cv} download className={link}>
              {dict.contact.downloadCv}
            </a>
          </p>
        </div>
      </div>

      <div className="wrap mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-xs text-faint sm:flex-row">
        <p>
          © {new Date().getFullYear()} {SITE.name}. {dict.footer.built}
        </p>
        <p>
          {dict.footer.credit} {SITE.firstName}
        </p>
      </div>
    </footer>
  );
}
