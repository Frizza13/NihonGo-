import { useEffect } from 'react';
import { useAppStore } from '@/stores/useAppStore';
import { NihonGoLogo } from './NihonGoLogo';

export function BrandKitModal() {
  const open = useAppStore((s) => s.brandKitOpen);
  const setBrandKitOpen = useAppStore((s) => s.setBrandKitOpen);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBrandKitOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, setBrandKitOpen]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setBrandKitOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="brand-kit-title"
    >
      <div
        className="bg-rice border border-sand rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 shadow-popover screen-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-sand">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-torii">
              Identitas Visual & Desain Sistem
            </span>
            <h2 id="brand-kit-title" className="text-xl font-extrabold text-sumi">
              Brand Kit — NihonGo!
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setBrandKitOpen(false)}
            aria-label="Tutup Brand Kit"
            className="min-w-[44px] min-h-[44px] rounded-full bg-washi border border-sand hover:bg-vermilion hover:text-[#FFFDF9] font-bold transition flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* 1. Logo Variants */}
        <div className="mt-5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-sumiMuted mb-3">
            1. Variasi Logo (Gerbang Torii, Stempel Hanko & Matahari Jingga)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-washi border border-sand flex flex-col items-center justify-center gap-2">
              <NihonGoLogo variant="default" />
              <span className="text-[11px] font-semibold text-sumiMuted">Utama (Header Cream)</span>
            </div>
            <div className="p-4 rounded-2xl bg-jp-pattern-vermilion border border-torii flex flex-col items-center justify-center gap-2 overflow-hidden">
              <NihonGoLogo variant="light-on-dark" className="relative z-10" />
              <span className="relative z-10 text-[11px] font-semibold text-[#FFFDF9]/90">
                Splash & Banner
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-rice border border-sand flex flex-col items-center justify-center gap-2">
              <NihonGoLogo variant="badge" />
              <span className="text-[11px] font-semibold text-sumiMuted">Emblem Login / App Icon</span>
            </div>
          </div>
        </div>

        {/* 2. Color Palette */}
        <div className="mt-6">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-sumiMuted mb-3">
            2. Palet Warna (Cream Kertas Washi & Merah ke Jingga)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { name: 'Washi Cream', hex: '#FAF3E8', border: true },
              { name: 'Torii Vermilion', hex: '#C83E2B', border: false },
              { name: 'Red-Orange Card', hex: '#E0532C', border: false },
              { name: 'Persimmon Jingga', hex: '#F27427', border: false },
            ].map((c) => (
              <div key={c.hex} className="p-2.5 rounded-2xl border border-sand bg-washi">
                <div
                  className={`h-12 rounded-xl mb-2 ${c.border ? 'border border-sand' : ''}`}
                  style={{ backgroundColor: c.hex }}
                />
                <p className="text-xs font-bold text-sumi">{c.name}</p>
                <p className="text-[11px] text-sumiMuted font-mono">{c.hex}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Seamless Japanese Script & Ornament Texture */}
        <div className="mt-6">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-sumiMuted mb-3">
            3. Tekstur Latar Aksara & Ornamen Jepang
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="h-28 rounded-2xl bg-jp-pattern-cream border border-sand p-3 flex items-end">
              <span className="bg-rice/90 px-2.5 py-1 rounded-lg text-[11px] font-bold text-sumi border border-sand">
                Tekstur Washi Cream (Hiragana, Katakana, Kanji, Torii, Sakura)
              </span>
            </div>
            <div className="h-28 rounded-2xl bg-jp-pattern-vermilion border border-torii p-3 flex items-end overflow-hidden">
              <span className="relative z-10 bg-[#2A1D18]/75 text-[#FFFDF9] px-2.5 py-1 rounded-lg text-[11px] font-bold">
                Tekstur Vermilion-Jingga (Splash, Header & Banner)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
