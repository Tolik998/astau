'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Trees, MessageCircle } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { WHATSAPP_BOOKING } from '@/lib/restaurant';

// Atmospheric greenery / garden terrace photo.
const GARDEN_IMG =
  'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=1600&q=80';

export default function SummerGarden() {
  const t = useTranslations('summerGarden');
  const points = t.raw('points') as string[];

  return (
    <section id="garden" className="section relative overflow-hidden bg-navy-deep">
      <div className="absolute inset-0">
        <Image src={GARDEN_IMG} alt="" fill sizes="100vw" className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/30" />
      </div>

      <div className="container-x relative">
        <Reveal className="max-w-2xl">
          <span className="kicker text-terracotta-light">
            <Trees className="h-4 w-4" />
            {t('kicker')}
          </span>
          <h2 className="display text-4xl text-cream sm:text-5xl">{t('title')}</h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/75">{t('text')}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-9 flex flex-wrap gap-3">
            {points.map((p) => (
              <li
                key={p}
                className="rounded-full border border-cream/20 bg-cream/10 px-4 py-2 text-sm text-cream/90 backdrop-blur"
              >
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.18}>
          <a
            href={WHATSAPP_BOOKING}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-9 inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            {t('cta')}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
