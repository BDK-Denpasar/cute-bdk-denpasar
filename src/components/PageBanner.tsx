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
  scrimClass = 'bg-gradient-to-r from-slate-950/82 via-slate-900/56 to-slate-900/62',
  actions,
}: PageBannerProps) {
  return (
    <div
      className={`relative overflow-hidden ${gradientClass} text-white rounded-2xl px-7 py-9 sm:px-10 sm:py-11 min-h-[176px] flex items-center shadow-lg border border-white/15`}
    >
      {/* Foto Kantor BDK Denpasar */}
      <img
        src={BDK_HEADER_BG_IMAGE}
        alt="Gedung Balai Diklat Keagamaan Denpasar"
        referrerPolicy="no-referrer"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[center_42%] scale-[1.14]"
      />

      {/* Overlay warna sesuai tema masing-masing halaman */}
      <div className={`pointer-events-none absolute inset-0 ${scrimClass}`} aria-hidden="true" />

      {/* Vignette kontras vertikal tipis agar teks putih tajam & foto tetap terlihat jelas */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/24"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(255,255,255,0.12),transparent_46%)]"
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-1.5 ${stripeClass}`}
        aria-hidden="true"
      />

      <div className="relative w-full flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <p
            className={`text-xs font-bold tracking-wider uppercase drop-shadow-xs ${kickerClass}`}
          >
            {kicker}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white text-balance drop-shadow-sm">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-white/95 max-w-4xl leading-relaxed drop-shadow-xs">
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
