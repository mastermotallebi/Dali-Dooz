import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Original Dali Dooz Logo preserving exact aspect ratio, form, and B&W colors */}
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-white overflow-hidden shrink-0 border border-black/10 ${
          compact ? 'w-9 h-9 p-0.5' : 'w-11 h-11 p-0.5'
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-sm' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.18em] mt-1 ${
              isLightText ? 'text-stone-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
