import { useId } from 'react';

export type LogoVariant = 'default' | 'light-on-dark' | 'badge' | 'splash';

interface NihonGoLogoProps {
  variant?: LogoVariant;
  className?: string;
}

export function NihonGoLogo({ variant = 'default', className = '' }: NihonGoLogoProps) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'light-on-dark') {
    const gradId = `sunGradLight-${uid}`;
    return (
      <div className={`inline-flex items-center gap-2 select-none ${className}`}>
        <svg className="w-9 h-9 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="22" fill="#FFFDF9" />
          <circle cx="24" cy="24" r="15" fill={`url(#${gradId})`} opacity="0.22" />
          <path d="M11 16.5C16 18 32 18 37 16.5" stroke="#C83E2B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M14 21.5H34" stroke="#E0532C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 17.5V31.5M30 17.5V31.5" stroke="#C83E2B" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M13 33.5C17.5 31 21.5 32 24 34C26.5 32 30.5 31 35 33.5" stroke="#F27427" strokeWidth="2.5" strokeLinecap="round" />
          <defs>
            <linearGradient id={gradId} x1="9" y1="9" x2="39" y2="39">
              <stop stopColor="#C83E2B" />
              <stop offset="1" stopColor="#F27427" />
            </linearGradient>
          </defs>
        </svg>
        <span className="font-extrabold text-xl tracking-tight text-[#FFFDF9] drop-shadow-sm">
          Nihon<span className="text-[#FFE0B2]">Go!</span>
        </span>
      </div>
    );
  }

  if (variant === 'badge') {
    const gradId = `badgeSun-${uid}`;
    return (
      <div
        className={`w-28 h-28 rounded-full bg-rice border-4 border-torii shadow-xl flex flex-col items-center justify-center relative overflow-hidden ${className}`}
      >
        <div className="absolute inset-0 bg-jp-pattern-cream opacity-70" />
        <svg className="w-14 h-14 relative z-10" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <circle cx="28" cy="28" r="24" fill={`url(#${gradId})`} />
          <path d="M13 19C19 21 37 21 43 19" stroke="#FFFDF9" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M16 25H40" stroke="#FFFDF9" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M21 20V37M35 20V37" stroke="#FFFDF9" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M15 39C20.5 36.2 25 37.5 28 39.8C31 37.5 35.5 36.2 41 39" stroke="#FFE6C7" strokeWidth="2.8" strokeLinecap="round" />
          <defs>
            <linearGradient id={gradId} x1="4" y1="4" x2="52" y2="52">
              <stop stopColor="#C83E2B" />
              <stop offset="1" stopColor="#F27427" />
            </linearGradient>
          </defs>
        </svg>
        <span className="relative z-10 font-extrabold text-base tracking-tight text-sumi -mt-0.5">
          Nihon<span className="text-vermilion">Go!</span>
        </span>
      </div>
    );
  }

  if (variant === 'splash') {
    const gradId = `splashSun-${uid}`;
    return (
      <div className={`flex flex-col items-center gap-3 select-none ${className}`}>
        <div className="w-32 h-32 rounded-[36px] bg-[#FFFDF9] shadow-2xl border-4 border-[#FFE2C2] flex items-center justify-center relative animate-float-slow">
          <svg className="w-20 h-20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="27" fill={`url(#${gradId})`} />
            <path d="M14 21C21 23.5 43 23.5 50 21" stroke="#FFFDF9" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M18 28.5H46" stroke="#FFFDF9" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M24 22.5V42M40 22.5V42" stroke="#FFFDF9" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M17 45C23.5 41.8 28.5 43.2 32 45.8C35.5 43.2 40.5 41.8 47 45" stroke="#FFE5C4" strokeWidth="3.2" strokeLinecap="round" />
            <defs>
              <linearGradient id={gradId} x1="5" y1="5" x2="59" y2="59">
                <stop stopColor="#C83E2B" />
                <stop offset="1" stopColor="#F27427" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#FFFDF9] drop-shadow">
            Nihon<span className="text-[#FFE2B8]">Go!</span>
          </h1>
          <p className="text-xs font-bold tracking-widest uppercase text-[#FFFDF9]/90 mt-1">
            日本語を楽しく学ぼう
          </p>
        </div>
      </div>
    );
  }

  const gradId = `defLogoGrad-${uid}`;
  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg className="w-8 h-8 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="44" height="44" rx="14" fill={`url(#${gradId})`} />
        <path d="M11 16.5C16 18 32 18 37 16.5" stroke="#FFFDF9" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M14 22H34" stroke="#FFFDF9" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M18 17.5V31.5M30 17.5V31.5" stroke="#FFFDF9" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M13 34C17.5 31.5 21.5 32.5 24 34.5C26.5 32.5 30.5 31.5 35 34" stroke="#FFE3C2" strokeWidth="2.4" strokeLinecap="round" />
        <defs>
          <linearGradient id={gradId} x1="2" y1="2" x2="46" y2="46">
            <stop stopColor="#C83E2B" />
            <stop offset="1" stopColor="#F27427" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-extrabold text-xl tracking-tight text-sumi">
        Nihon<span className="text-vermilion">Go!</span>
      </span>
    </div>
  );
}
