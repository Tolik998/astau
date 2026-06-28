'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu as MenuIcon, X, Star, CalendarCheck } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';
import { restaurant, WHATSAPP_BOOKING } from '@/lib/restaurant';

const SECTIONS = [
  { id: 'about', key: 'about' },
  { id: 'menu', key: 'menu' },
  { id: 'garden', key: 'garden' },
  { id: 'signature', key: 'signature' },
  { id: 'gallery', key: 'gallery' },
  { id: 'contact', key: 'contact' },
] as const;

export default function Header() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-navy/10 bg-cream/95 backdrop-blur-md'
          : 'bg-gradient-to-b from-cream/90 to-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 sm:h-20">
        <a href="#top" aria-label="Astau">
          <Logo compact />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group relative text-xs font-semibold uppercase tracking-[0.16em] text-navy/70 transition-colors hover:text-navy"
            >
              {t(s.key)}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-terracotta transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-terracotta/40 bg-terracotta/10 px-3 py-1.5 text-xs font-semibold text-navy sm:inline-flex">
            <Star className="h-3.5 w-3.5 fill-terracotta text-terracotta" />
            {restaurant.rating.value}
          </span>

          <LocaleSwitcher />

          <a
            href={WHATSAPP_BOOKING}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-terracotta px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream shadow-glow transition-all hover:bg-terracotta-dark md:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" />
            {t('book')}
          </a>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-navy/5 text-navy lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Меню"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-navy/10 bg-cream/97 backdrop-blur-md lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className="rounded-sm px-3 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-navy/80 transition-colors hover:bg-navy/5 hover:text-terracotta"
              >
                {t(s.key)}
              </a>
            ))}
            <a
              href={WHATSAPP_BOOKING}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2"
            >
              <CalendarCheck className="h-4 w-4" />
              {t('book')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
