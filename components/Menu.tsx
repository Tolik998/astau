'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Info, Star } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { formatPrice } from '@/lib/format';

type Item = {
  name: string;
  desc?: string;
  price?: number;
  priceText?: string;
  featured?: boolean;
};

type Category = {
  id: string;
  name: string;
  note?: string;
  items: Item[];
};

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Menu() {
  const t = useTranslations('menu');
  const categories = t.raw('categories') as Category[];
  const currency = t('currency');
  const featuredLabel = t('featuredLabel');
  const [active, setActive] = useState(categories[0]?.id);

  const current = categories.find((c) => c.id === active) ?? categories[0];

  return (
    <section id="menu" className="section bg-cream-dark">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="display text-4xl text-navy sm:text-5xl">{t('title')}</h2>
          <p className="mt-5 text-lg leading-relaxed text-navy/60">{t('subtitle')}</p>
        </Reveal>

        {/* Demo notice */}
        <Reveal delay={0.05}>
          <div className="mt-7 flex items-start gap-3 rounded-sm border border-terracotta/40 bg-terracotta/10 p-4 text-sm text-navy/85">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
            <span>{t('demoBadge')}</span>
          </div>
        </Reveal>

        {/* Tabs */}
        <div className="no-scrollbar mt-9 flex gap-2 overflow-x-auto pb-2">
          {categories.map((c) => {
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                  isActive
                    ? 'text-cream'
                    : 'border border-navy/12 bg-navy/5 text-navy/55 hover:border-terracotta/40 hover:text-navy'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-tab"
                    className="absolute inset-0 rounded-full bg-terracotta shadow-glow"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{c.name}</span>
              </button>
            );
          })}
        </div>

        {/* Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            variants={listVariants}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
            className="mt-9"
          >
            {current.note && (
              <p className="mb-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-terracotta">
                <Star className="h-4 w-4 fill-current" />
                {current.note}
              </p>
            )}
            <div className="grid gap-x-12 gap-y-1 sm:grid-cols-2">
              {current.items.map((item) => (
                <motion.div
                  key={item.name}
                  variants={itemVariants}
                  className="group flex items-baseline gap-3 border-b border-navy/10 py-4 transition-colors hover:border-terracotta/50"
                >
                  <div className="min-w-0 flex-1">
                    <span className="heading text-base text-navy">
                      {item.name}
                      {item.featured && (
                        <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-terracotta/15 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-[0.1em] text-terracotta">
                          <Star className="h-3 w-3 fill-current" />
                          {featuredLabel}
                        </span>
                      )}
                    </span>
                    {item.desc && (
                      <p className="mt-0.5 font-body text-sm normal-case tracking-normal text-navy/50">
                        {item.desc}
                      </p>
                    )}
                  </div>
                  <span className="hidden flex-1 translate-y-[-3px] border-b border-dotted border-navy/20 transition-colors group-hover:border-terracotta/50 sm:block" />
                  <span className="tnum whitespace-nowrap font-display text-lg font-semibold text-terracotta">
                    {item.priceText
                      ? `${item.priceText} ${currency}`
                      : `${formatPrice(item.price ?? 0)} ${currency}`}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
