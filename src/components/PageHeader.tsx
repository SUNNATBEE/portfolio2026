import { SITE } from '@/lib/data';
import { LOCALES, type Locale } from '@/lib/i18n';

// Stand-alone pages have their own header: the home Navbar links to in-page
// anchors (#about …) that do not exist there.
export default function PageHeader({
  locale,
  contact,
  pathFor,
}: {
  locale: Locale;
  contact: string;
  pathFor: (locale: Locale) => string;
}) {
  const home = locale === 'en' ? '/' : `/${locale}`;

  return (
    <header className="border-b border-line">
      <nav className="wrap flex min-h-16 items-center justify-between gap-4 py-2" aria-label="Primary">
        <a href={home} className="text-base font-bold tracking-tight text-ink">
          {SITE.name}
        </a>
        <div className="flex items-center gap-5">
          <a href={`${home}#contact`} className="text-sm text-muted hover:text-ink">
            {contact}
          </a>
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase">
            {LOCALES.map((l, i) => (
              <span key={l} className="inline-flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden="true" className="text-faint/60">
                    /
                  </span>
                )}
                {l === locale ? (
                  <span aria-current="true" className="text-accent">
                    {l}
                  </span>
                ) : (
                  <a href={pathFor(l)} hrefLang={l} className="text-muted transition-colors hover:text-ink">
                    {l}
                  </a>
                )}
              </span>
            ))}
          </span>
        </div>
      </nav>
    </header>
  );
}
