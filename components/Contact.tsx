'use client';

import { useTranslations } from 'next-intl';
import { MapPin, Phone, Clock, UtensilsCrossed, AtSign, MessageCircle } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { restaurant, WHATSAPP_BOOKING } from '@/lib/restaurant';

export default function Contact() {
  const t = useTranslations('contact');

  return (
    <section id="contact" className="section bg-cream-dark">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="display text-4xl text-navy sm:text-5xl">{t('title')}</h2>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-terracotta">
            {restaurant.city} · {restaurant.branchesCount} филиала
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Info column */}
          <Reveal>
            <div className="space-y-4">
              <InfoRow Icon={MapPin} label={t('addressLabel')}>
                {restaurant.addressFull}
              </InfoRow>
              <InfoRow Icon={Phone} label={t('phoneLabel')}>
                <a
                  href={`tel:${restaurant.phoneRaw}`}
                  className="transition-colors hover:text-terracotta"
                >
                  {restaurant.phone}
                </a>
              </InfoRow>
              <InfoRow Icon={Clock} label={t('hoursHallLabel')}>
                {restaurant.hoursHall.label}
              </InfoRow>
              <InfoRow Icon={UtensilsCrossed} label={t('hoursKitchenLabel')}>
                {restaurant.hoursKitchen.label}
              </InfoRow>
              <InfoRow Icon={AtSign} label={t('socialLabel')}>
                <a
                  href={restaurant.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-terracotta"
                >
                  {restaurant.social.instagramHandle}
                </a>
              </InfoRow>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={WHATSAPP_BOOKING}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('cta')}
                </a>
                <a href={`tel:${restaurant.phoneRaw}`} className="btn-ghost">
                  <Phone className="h-4 w-4" />
                  {t('call')}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Map column */}
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-sm border border-navy/10">
              {/* TODO: заменить на реальный iframe карты */}
              <iframe
                title={t('mapTitle')}
                className="h-[340px] w-full sm:h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                  restaurant.geo.lng - 0.01
                }%2C${restaurant.geo.lat - 0.006}%2C${
                  restaurant.geo.lng + 0.01
                }%2C${restaurant.geo.lat + 0.006}&layer=mapnik&marker=${
                  restaurant.geo.lat
                }%2C${restaurant.geo.lng}`}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  Icon,
  label,
  children,
}: {
  Icon: typeof MapPin;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card-surface flex items-start gap-4 p-5">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-terracotta/40 bg-terracotta/10 text-terracotta">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
          {label}
        </div>
        <div className="mt-1 text-navy/85">{children}</div>
      </div>
    </div>
  );
}
