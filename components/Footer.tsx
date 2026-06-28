'use client';

import { useTranslations } from 'next-intl';
import { AtSign, Phone, MapPin, Clock } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { restaurant } from '@/lib/restaurant';

export default function Footer() {
  const t = useTranslations('footer');
  const year = restaurant.foundedYear <= 2026 ? 2026 : restaurant.foundedYear;

  return (
    <footer className="border-t border-navy/10 bg-navy-deep">
      <div className="container-x py-16">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <span className="inline-block rounded-2xl bg-cream px-4 py-3">
              <Logo compact />
            </span>
            <p className="mt-5 text-sm leading-relaxed text-cream/55">{t('tagline')}</p>
          </div>

          <div className="space-y-3 text-sm text-cream/75">
            <a
              href={`tel:${restaurant.phoneRaw}`}
              className="flex items-center gap-2.5 transition-colors hover:text-terracotta-light"
            >
              <Phone className="h-4 w-4 text-terracotta-light" />
              {restaurant.phone}
            </a>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-light" />
              <span>{restaurant.addressFull}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-terracotta-light" />
              {restaurant.hoursHall.label}
            </div>
            {/* Instagram — lucide has no Instagram icon, use AtSign */}
            <a
              href={restaurant.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 transition-colors hover:text-terracotta-light"
            >
              <AtSign className="h-4 w-4 text-terracotta-light" />
              {restaurant.social.instagramHandle}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {restaurant.name}. {t('rights')} {t('demoNote')}
          </span>
          <span>Estd_{restaurant.foundedYear}</span>
        </div>
      </div>
    </footer>
  );
}
