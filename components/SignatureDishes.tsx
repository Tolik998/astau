'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { formatPrice } from '@/lib/format';
import { whatsappLink } from '@/lib/restaurant';

// Real Unsplash photos: beshbarmak/meat platter, kazy, plov, manty, traditional tea.
const IMAGES = [
  'https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=1100&q=80',
  'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1100&q=80',
  'https://images.unsplash.com/photo-1631292784640-2b24be784d5d?w=1100&q=80',
  'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=1100&q=80',
  'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=1100&q=80',
];

type Sig = { name: string; desc: string; price: number; tag: string };

export default function SignatureDishes() {
  const t = useTranslations('signature');
  const currency = useTranslations('menu')('currency');
  const items = t.raw('items') as Sig[];

  return (
    <section id="signature" className="section bg-cream">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="display text-4xl text-navy sm:text-5xl">{t('title')}</h2>
          <p className="mt-5 text-lg leading-relaxed text-navy/60">{t('subtitle')}</p>
        </Reveal>
      </div>

      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:mx-auto lg:max-w-7xl">
        {items.map((item, i) => (
          <Reveal
            key={item.name}
            delay={(i % 4) * 0.08}
            className="w-[300px] shrink-0 snap-start sm:w-[360px]"
          >
            <div className="group relative h-full overflow-hidden rounded-sm border border-navy/10 transition-colors hover:border-terracotta/50">
              <div className="relative h-64 overflow-hidden sm:h-72">
                <Image
                  src={IMAGES[i % IMAGES.length]}
                  alt={item.name}
                  fill
                  sizes="360px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/20 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-terracotta px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-cream shadow-glow">
                  {item.tag}
                </span>
              </div>
              <div className="flex items-end justify-between gap-4 bg-cream p-6">
                <div className="min-w-0">
                  <h3 className="heading text-xl text-navy">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/55">{item.desc}</p>
                  <div className="tnum mt-4 font-display text-2xl font-semibold text-terracotta">
                    {formatPrice(item.price)} {currency}
                  </div>
                </div>
                <a
                  href={whatsappLink(`Здравствуйте! Хочу заказать «${item.name}».`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('orderCta')}: ${item.name}`}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-cream transition-all hover:bg-terracotta"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
