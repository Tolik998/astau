'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Reveal from '@/components/ui/Reveal';

// Real Unsplash photos: national dishes, garden greenery, ethnic interior, tea service.
const PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=1100&q=80', alt: 'Бешбармак с мясом', span: 'sm:col-span-2 sm:row-span-2' },
  { src: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80', alt: 'Казы и тіскебасар' },
  { src: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=80', alt: 'Летний сад' },
  { src: 'https://images.unsplash.com/photo-1631292784640-2b24be784d5d?w=800&q=80', alt: 'Палау' },
  { src: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=800&q=80', alt: 'Традиционный чай' },
  { src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1100&q=80', alt: 'Этнический интерьер', span: 'sm:col-span-2' },
  { src: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=800&q=80', alt: 'Манты на пару' },
] as const;

export default function Gallery() {
  const t = useTranslations('gallery');

  return (
    <section id="gallery" className="section bg-cream-dark">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="display text-4xl text-navy sm:text-5xl">{t('title')}</h2>
          <p className="mt-5 text-lg leading-relaxed text-navy/60">{t('subtitle')}</p>
        </Reveal>

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[210px] sm:grid-cols-4">
          {PHOTOS.map((p, i) => (
            <Reveal
              key={`${p.src}-${i}`}
              delay={(i % 4) * 0.06}
              className={`group relative overflow-hidden rounded-sm border border-navy/10 ${
                'span' in p ? (p.span as string) : ''
              }`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 to-transparent" />
              <div className="absolute inset-0 bg-terracotta/0 transition-colors duration-300 group-hover:bg-terracotta/20" />
              <span className="absolute bottom-3 left-3 translate-y-2 text-xs font-semibold uppercase tracking-[0.12em] text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {p.alt}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
