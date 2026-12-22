'use client';

import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { SITE } from '@/lib/data';
import { getDict, LOCALES, type Locale } from '@/lib/i18n';

const localeHref = (locale: Locale) => (locale === 'en' ? '/' : `/${locale}`);

function LocaleSwitcher({ current, className }: { current: Locale; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-medium uppercase ${className ?? ''}`}>
      {LOCALES.map((l, i) => (
        <span key={l} className="inline-flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="text-faint/60">/</span>}
          {l === current ? (
            <span aria-current="true" className="text-accent">
              {l}
            </span>
          ) : (
            <a href={localeHref(l)} hrefLang={l} className="text-muted transition-colors hover:text-ink">
              {l}
            </a>
          )}
        </span>
      ))}
    </span>
  );
}

export default function Navbar({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [active, setActive] = useState('');
  const list = useRef<HTMLUListElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      // The last listed section whose top has passed 40% of the screen.
      let current = '';
      for (const item of dict.nav) {
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = item.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [dict]);

  // Slide the marker under the active link (the marker is 100px wide and scaled).
  useEffect(() => {
    const place = () => {
      const link = active ? list.current?.querySelector<HTMLElement>(`a[href="${active}"]`) : null;
      if (!marker.current) return;
      marker.current.style.opacity = link ? '1' : '0';
      if (link) {
        marker.current.style.transform = `translateX(${link.parentElement!.offsetLeft}px) scaleX(${link.offsetWidth / 100})`;
      }
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-[1800px] items-center justify-between gap-4 px-5 sm:px-8 wide:px-12" aria-label="Primary">
        <a href="#top" className="whitespace-nowrap text-base font-bold tracking-tight text-ink">
          {SITE.name}
        </a>

        <ul ref={list} className="relative hidden items-center gap-4 whitespace-nowrap xl:flex 2xl:gap-6">
          {dict.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={active === item.href ? 'location' : undefined}
                className={`text-[13px] font-medium transition-colors hover:text-accent ${active === item.href ? 'text-ink' : 'text-ink/80'}`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li aria-hidden="true">
            <span
              ref={marker}
              className="absolute -bottom-2 left-0 h-0.5 w-[100px] origin-left bg-accent opacity-0 motion-safe:transition-[transform,opacity] motion-safe:duration-500"
            />
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <LocaleSwitcher current={locale} />
          <a
            href="#contact"
            className="hidden items-center gap-2.5 whitespace-nowrap rounded-full bg-ink py-1 pl-4 pr-1 text-[13px] font-semibold text-bg transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            {dict.hero.getInTouch}
            <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-accent">
              <FiArrowUpRight size={15} />
            </span>
          </a>
          <button
            type="button"
            className="text-ink xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>
      <span ref={progress} aria-hidden="true" className="absolute -bottom-px left-0 h-0.5 w-full origin-left scale-x-0 bg-accent" />

      {open && (
        <div id="mobile-nav" data-lenis-prevent className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-bg/95 xl:hidden">
          <ul className="wrap flex flex-col gap-1 py-4">
            {dict.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-[15px] text-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                {dict.hero.getInTouch} <FiArrowUpRight aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
