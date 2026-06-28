/**
 * Stylized Kazakh ornament glyph — the abstract figure from the Astau brand mark.
 * Used as the logo icon and as a recurring thin decorative accent between sections.
 */
export default function Decor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 18c-4 4-6 8-6 12" />
        <path d="M44 18c4 4 6 8 6 12" />
        <circle cx="32" cy="22" r="7" />
        <path d="M32 29v6c5 0 9 3 9 7s-4 6-9 6-9-2-9-6 4-7 9-7" />
        <path d="M18 48h28" />
        <path d="M20 48v20" />
        <path d="M27 48v20" />
        <path d="M32 48v20" />
        <path d="M37 48v20" />
        <path d="M44 48v20" />
      </g>
    </svg>
  );
}
