import type { ReactNode } from 'react';

export const BDK_HEADER_BG_IMAGE = `${import.meta.env.BASE_URL}assets/aistudio/IMG_20261204_075622_8b0d504f.jpg`;

interface PageBannerProps {
  kicker: string;
  title: string;
  description: string;
  gradientClass: string;
  kickerClass?: string;
  stripeClass?: string;
  scrimClass?: string;
  actions?: ReactNode;
}

export function PageBanner({
  kicker,
  title,
  description,
  gradientClass,
  kickerClass = 'text-amber-200',
  stripeClass = 'bg-[linear-gradient(90deg,#1d4ed8_0%,#14b8a6_35%,#fbbf24_70%,#f43f5e_100%)]',
  actions,
}: PageBannerProps) {
  return (
    <div
      className={`relative overflow-hidden ${gradientClass} text-white rounded-2xl p-7 sm:p-9 shadow-lg border border-white/15`}
    >
      {/* Subtle luminous depth accents */}
      <div
        className="pointer-events-none absolute -top-24 -right-16 w-72 h-72 rounded-full bg-white/12 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/3 w-64 h-64 rounded-full bg-black/15 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.14),transparent_48%)]"
        aria-hidden="true"
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-1.5 ${stripeClass}`}
        aria-hidden="true"
      />

      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <p className={`text-xs font-bold tracking-wider uppercase ${kickerClass}`}>
            {kicker}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-white/90 max-w-4xl leading-relaxed">
            {description}
          </p>
        </div>
        {actions ? (
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>
        ) : null}
      </div>
    </div>
  );
}
