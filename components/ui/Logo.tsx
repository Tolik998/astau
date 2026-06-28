// TODO: заменить на реальный логотип
import Decor from '@/components/ui/Decor';

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className="group/logo flex select-none flex-col items-center leading-none"
      aria-label="Astau · Ethno · Estd 2024"
    >
      <span className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-terracotta" />
        ))}
      </span>
      {!compact && (
        <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.5em] text-navy/70">
          Ethno
        </span>
      )}

      <span className="relative mt-1 flex h-11 w-11 shrink-0 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-terracotta/10 blur-md transition-opacity duration-500 group-hover/logo:opacity-100" />
        <Decor className="relative h-9 w-9 text-navy" />
      </span>

      <span className="mt-1 font-display text-xl font-semibold uppercase tracking-[0.1em] text-terracotta sm:text-2xl">
        Astau
      </span>
      {!compact && (
        <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.3em] text-navy/50">
          Estd_2024
        </span>
      )}
    </span>
  );
}
