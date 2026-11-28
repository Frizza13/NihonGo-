import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { JapaneseArtwork } from '@/components/brand/JapaneseArtwork';
import { ModuleCard } from '@/components/learning/ModuleCard';
import { useModulesData } from '@/hooks/useCurriculumData';
import { buildLearningPathNodes } from '@/lib/japanese/learningPath';
import { useAppStore } from '@/stores/useAppStore';

const QUICK_LEVELS = ['Hiragana', 'Katakana', 'N5', 'N4', 'N3', 'N2', 'N1'];

export function BerandaScreen() {
  const navigate = useNavigate();
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const setKoleksiFilter = useAppStore((s) => s.setKoleksiFilter);
  const progressMap = useAppStore((s) => s.progressMap);
  const { modules, bundle, isLoading, isError } = useModulesData();

  const pathNodes = useMemo(
    () => buildLearningPathNodes(bundle.modules, progressMap),
    [bundle.modules, progressMap],
  );
  const recommendedNode = pathNodes.find((n) => n.isRecommended);

  const hiraCount = useMemo(
    () =>
      bundle.kana.filter(
        (k) => k.jenis === 'hiragana' && progressMap[`kana:hiragana:${k.karakter}`] === 'hafal',
      ).length,
    [bundle.kana, progressMap],
  );
  const kataCount = useMemo(
    () =>
      bundle.kana.filter(
        (k) => k.jenis === 'katakana' && progressMap[`kana:katakana:${k.karakter}`] === 'hafal',
      ).length,
    [bundle.kana, progressMap],
  );

  const handleQuickFilter = (lvl: string) => {
    setKoleksiFilter(lvl);
    navigate('/koleksi');
  };

  return (
    <AppShell showBottomNav>
      <div className="flex-1 bg-jp-pattern-vermilion flex flex-col screen-enter">
        {/* Top Bar */}
        <header className="relative z-10 px-5 sm:px-8 pt-4 pb-2 flex items-center justify-between max-w-6xl w-full mx-auto">
          <div className="md:hidden">
            <NihonGoLogo variant="light-on-dark" />
          </div>
          <div className="hidden md:flex items-center gap-2 text-[#FFFDF9]/90 text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-[#FFFDF9]/15 border border-[#FFFDF9]/25">
              Jalur Tenang • Nol ke JLPT N1
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/pencarian')}
              className="min-w-[44px] min-h-[44px] md:px-4 rounded-full bg-[#FFFDF9]/15 hover:bg-[#FFFDF9]/25 text-[#FFFDF9] flex items-center justify-center gap-2 transition"
              aria-label="Pencarian"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <span className="hidden md:inline text-xs font-bold">Cari Materi &amp; Kamus</span>
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="md:hidden min-w-[44px] min-h-[44px] rounded-full bg-[#FFFDF9]/15 hover:bg-[#FFFDF9]/25 text-[#FFFDF9] flex items-center justify-center transition"
              aria-label="Menu Kategori"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </header>

        {/* Hero Banner */}
        <section className="relative z-10 px-5 sm:px-8 pt-2 pb-6 max-w-6xl w-full mx-auto grid grid-cols-12 items-center gap-3 sm:gap-6">
          <div className="col-span-7 md:col-span-7 text-[#FFFDF9]">
            <h1 className="text-[22px] sm:text-3xl lg:text-4xl font-extrabold leading-[1.18] tracking-tight">
              Kuasai Bahasa Jepang dari Nol
            </h1>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base leading-relaxed text-[#FFFDF9]/90 font-medium max-w-xl">
              Belajar Hiragana, Katakana, Bunpou, Kotoba, hingga Kanji N5–N1 secara interaktif
              tanpa tekanan skor atau nyawa.
            </p>
            <div className="hidden sm:flex items-center gap-3 mt-5">
              <button
                type="button"
                onClick={() => navigate('/materi/hiragana-dasar')}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#FFFDF9] text-[#C83E2B] text-xs font-extrabold shadow-md hover:scale-[1.02] transition"
              >
                Mulai dari Hiragana →
              </button>
              <button
                type="button"
                onClick={() => navigate('/koleksi')}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#FFFDF9]/15 border border-[#FFFDF9]/35 text-[#FFFDF9] text-xs font-bold hover:bg-[#FFFDF9]/25 transition"
              >
                Jelajahi Koleksi
              </button>
            </div>
          </div>
          <div className="col-span-5 md:col-span-5 flex justify-end">
            <div className="w-full max-w-[160px] sm:max-w-[220px] lg:max-w-[260px]">
              <JapaneseArtwork type="fuji-hero" />
            </div>
          </div>
        </section>

        {/* Rounded Light-Cream Bottom Sheet Container ("Materi Pilihan") */}
        <section className="relative z-10 flex-1 bg-jp-pattern-cream rounded-t-[32px] px-5 sm:px-8 pt-5 pb-8 shadow-sheet">
          <div className="max-w-6xl mx-auto">
            {/* Quick JLPT & Kana Strip */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3.5 mb-4 border-b border-sand/80">
              <button
                type="button"
                onClick={() => navigate('/aksara')}
                className="min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-extrabold shrink-0 transition"
              >
                あ Tabel Kana
              </button>
              <button
                type="button"
                onClick={() => navigate('/jalur')}
                className="min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-rice border border-vermilion/40 text-torii text-xs font-extrabold shrink-0 transition"
              >
                🗺️ Jalur Belajar
              </button>
              {QUICK_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleQuickFilter(lvl)}
                  className="min-h-[44px] sm:min-h-[38px] px-4 py-1.5 rounded-full bg-rice border border-sand hover:border-vermilion hover:text-vermilion text-xs font-extrabold text-sumi shrink-0 transition"
                >
                  {lvl}
                </button>
              ))}
            </div>

            {/* Lanjutkan Belajar + Calm Kana Progress Tracker */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-5">
              {recommendedNode && (
                <div className="lg:col-span-7 p-4 rounded-2xl bg-rice border border-sand shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-torii">
                      ✨ Lanjutkan Belajar • {recommendedNode.stage}
                    </span>
                    <h2 className="text-sm sm:text-base font-extrabold text-sumi truncate mt-0.5">
                      {recommendedNode.title}
                    </h2>
                    <p className="text-xs text-sumiMuted truncate">{recommendedNode.subtitle}</p>
                  </div>
                  {recommendedNode.route && (
                    <button
                      type="button"
                      onClick={() => navigate(recommendedNode.route!)}
                      className="min-h-[44px] px-4 py-2 rounded-full bg-jp-gradient text-[#FFFDF9] text-xs font-extrabold shrink-0 hover:opacity-95 transition"
                    >
                      Lanjut di sini →
                    </button>
                  )}
                </div>
              )}

              <div className="lg:col-span-5 p-4 rounded-2xl bg-rice border border-sand shadow-card flex flex-col justify-center gap-2.5">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-1">
                    <span className="text-sumi">Hiragana</span>
                    <span className="text-torii">{hiraCount}/104 dikuasai</span>
                  </div>
                  <div className="h-2 rounded-full bg-washi overflow-hidden border border-sand">
                    <div
                      className="h-full bg-jp-gradient transition-all"
                      style={{ width: `${Math.round((hiraCount / 104) * 100)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-1">
                    <span className="text-sumi">Katakana</span>
                    <span className="text-torii">{kataCount}/104 dikuasai</span>
                  </div>
                  <div className="h-2 rounded-full bg-washi overflow-hidden border border-sand">
                    <div
                      className="h-full bg-jp-gradient transition-all"
                      style={{ width: `${Math.round((kataCount / 104) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base sm:text-xl font-extrabold text-sumi">Materi Pilihan</h2>
              <button
                type="button"
                onClick={() => navigate('/koleksi')}
                className="min-h-[44px] px-2 text-xs sm:text-sm font-bold text-vermilion hover:underline inline-flex items-center"
              >
                Lihat Semua →
              </button>
            </div>

            {isLoading && modules.length === 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="h-56 rounded-[22px] bg-rice border border-sand animate-pulse"
                  />
                ))}
              </div>
            ) : isError && modules.length === 0 ? (
              <div className="p-6 rounded-3xl bg-rice border border-sand text-center text-xs text-sumiMuted">
                Gagal memuat materi. Coba muat ulang halaman.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {modules.slice(0, 4).map((m) => (
                  <ModuleCard key={m.id} module={m} />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
