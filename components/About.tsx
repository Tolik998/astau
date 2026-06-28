'use client';

import { useTranslations } from 'next-intl';
import { UtensilsCrossed, Sparkles, Trees, Store } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

const CARDS = [
  { key: 'kitchen', Icon: UtensilsCrossed },
  { key: 'ethno', Icon: Sparkles },
  { key: 'garden', Icon: Trees },
  { key: 'branches', Icon: Store },
] as const;

export default function About() {
  const t = useTranslations('about');

  return (
    <section id="about" className="section bg-cream">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="display text-4xl text-navy sm:text-5xl">{t('title')}</h2>
          <p className="mt-5 text-lg leading-relaxed text-navy/60">{t('subtitle')}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ key, Icon }, i) => (
            <Reveal key={key} delay={i * 0.08}>
              <div className="group card-surface h-full p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-terracotta/50 hover:shadow-lift">
                <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full border border-sand/40 bg-navy/5 text-navy transition-colors duration-300 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-cream">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="heading text-xl text-navy">{t(`cards.${key}.title`)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/55">
                  {t(`cards.${key}.text`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
