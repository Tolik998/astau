'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Star, Clock, UtensilsCrossed, CalendarCheck, ChevronDown } from 'lucide-react';
import { restaurant, WHATSAPP_BOOKING } from '@/lib/restaurant';

// Kazakh national meat platter / beshbarmak-style dish on a large tray.
const HERO_IMG =
  'https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=1920&q=80';

export default function Hero() {
  const t = useTranslations('hero');
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const yPhoto = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%']);
  const scalePhoto = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const yContent = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-12%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const lines = [t('title1'), t('title2')];

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] w-full overflow-hidden bg-navy-deep"
    >
      <motion.div style={{ y: yPhoto, scale: scalePhoto }} className="absolute inset-0">
        <Image src={HERO_IMG} alt="" fill priority sizes="100vw" className="object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-deep/55 to-navy-deep" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(22,32,44,0.6)_100%)]" />

      <motion.div
        style={{ y: yContent, opacity }}
        className="container-x relative flex min-h-[100svh] flex-col justify-center pb-24 pt-28"
      >
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="kicker text-terracotta-light"
          >
            {t('kicker')}
          </motion.span>

          <h1 className="display text-cream text-[3rem] leading-[1] sm:text-6xl md:text-7xl">
            {lines.map((line, i) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {i === 1 ? <span className="text-terracotta">{line}</span> : line}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="rule-terracotta mt-7 max-w-xs origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-cream/80 sm:text-xl"
          >
            {t('subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <span className="badge">
              <Star className="h-4 w-4 fill-terracotta text-terracotta" />
              <span className="tnum">{restaurant.rating.value}</span>
              <span className="text-cream/60">
                · {restaurant.rating.count} {t('ratingLabel')}
              </span>
            </span>
            <span className="badge">
              <Clock className="h-4 w-4 text-sand" />
              {t('hoursBadge')}
            </span>
            <span className="badge">
              <UtensilsCrossed className="h-4 w-4 text-sand" />
              {t('kitchenBadge')}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href={WHATSAPP_BOOKING}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary animate-pulse-soft"
            >
              <CalendarCheck className="h-4 w-4" />
              {t('ctaBook')}
            </a>
            <a href="#menu" className="btn-ghost">
              {t('ctaMenu')}
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="absolute inset-x-0 bottom-7 z-10 flex justify-center"
      >
        <ChevronDown className="h-6 w-6 animate-bounce text-cream/50" />
      </motion.div>
    </section>
  );
}
