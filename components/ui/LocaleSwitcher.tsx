'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { useTransition } from 'react';

const locales = [
  { code: 'ru', label: 'RU' },
  { code: 'kk', label: 'KZ' },
] as const;

export default function LocaleSwitcher() {
  const active = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div
      className="flex items-center rounded-full border border-navy/15 bg-navy/5 p-0.5 text-xs font-semibold"
      role="group"
      aria-label="Язык / Тіл"
    >
      {locales.map((l) => {
        const isActive = active === l.code;
        return (
          <button
            key={l.code}
            disabled={isPending}
            onClick={() =>
              startTransition(() => {
                router.replace(pathname, { locale: l.code });
              })
            }
            className={`rounded-full px-3 py-1 tracking-[0.1em] transition-colors ${
              isActive
                ? 'bg-terracotta text-cream shadow-glow'
                : 'text-navy/55 hover:text-navy'
            }`}
            aria-pressed={isActive}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
