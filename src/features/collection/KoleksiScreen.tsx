import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { ModuleCard } from '@/components/learning/ModuleCard';
import { useModulesData } from '@/hooks/useCurriculumData';
import { speakJapanese } from '@/lib/audio/speech';
import { useAppStore } from '@/stores/useAppStore';

const FILTERS = [
  'Semua',
  'Hiragana',
  'Katakana',
  'N5',
  'N4',
  'N3',
  'N2',
  'N1',
  'Kotoba',
  'Bunpou',
  'Kanji',
  'Tadoku',
];

export function KoleksiScreen() {
  const navigate = useNavigate();
  const koleksiFilter = useAppStore((s) => s.koleksiFilter);
  const setKoleksiFilter = useAppStore((s) => s.setKoleksiFilter);
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const openKanjiPopover = useAppStore((s) => s.openKanjiPopover);
  const showToast = useAppStore((s) => s.showToast);

  const { modules, kanaPreview, kanjiDictionary, isLoading } = useModulesData();

  const filteredModules = modules.filter((m) => {
    if (koleksiFilter === 'Semua') return true;
    if (koleksiFilter === 'Katakana') return m.category === 'Katakana';
    if (koleksiFilter === 'Hiragana') return m.category === 'Hiragana';
    if (['N5', 'N4', 'N3', 'N2', 'N1'].includes(koleksiFilter)) {
      return (
        m.level.includes(koleksiFilter) ||
        (koleksiFilter === 'N5' && m.level.includes('Nol'))
      );
    }
    return m.category === koleksiFilter;
  });

  return (
    <AppShell showBottomNav>
      <div className="flex-1 px-5 sm:px-8 pt-4 pb-8 max-w-6xl w-full mx-auto screen-enter">
        {/* Top Header */}
        <header className="flex items-center justify-between mb-4">
          <div className="md:hidden">
            <NihonGoLogo variant="default" />
          </div>
          <div className="hidden md:block">
            <h1 className="text-2xl font-extrabold text-sumi">Koleksi Materi &amp; Aksara</h1>
            <p className="text-sm text-sumiMuted mt-0.5">
              Klik huruf di bawah untuk mendengar pelafalan native, atau pilih modul belajar.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/pencarian')}
              aria-label="Pencarian"
              className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi hover:border-vermilion transition"
            >
              🔍
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka Menu Kategori"
              className="md:hidden min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi font-bold hover:border-vermilion transition"
            >
              ☰
            </button>
          </div>
        </header>

        <div className="md:hidden">
          <h1 className="text-lg font-extrabold text-sumi">Koleksi Materi &amp; Aksara</h1>
          <p className="text-xs text-sumiMuted">
            Klik huruf di bawah untuk mendengar pelafalan native.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-3">
          {FILTERS.map((f) => {
            const active = koleksiFilter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setKoleksiFilter(f)}
                className={`min-h-[44px] sm:min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition ${
                  active
                    ? 'bg-vermilion text-[#FFFDF9] shadow-sm'
                    : 'bg-rice border border-sand text-sumi hover:border-vermilion'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Interactive Kana & Kanji Sound Grid */}
        <section className="p-3.5 sm:p-4 rounded-2xl bg-rice border border-sand mb-5 shadow-card">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-torii">
              🔊 Papan Suara Kana &amp; Kanji
            </span>
            <span className="text-[11px] text-sumiMuted">Ketuk karakter</span>
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-8 xl:grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5 sm:gap-2">
            {kanaPreview.map((item) => (
              <button
                key={item.char}
                type="button"
                onClick={() => {
                  speakJapanese(item.char);
                  if (kanjiDictionary[item.char]) {
                    openKanjiPopover(item.char);
                  } else {
                    showToast(`🔊 ${item.char} (${item.romaji}) — ${item.meaning}`);
                  }
                }}
                className="min-h-[54px] py-2 px-1 rounded-xl bg-washi hover:bg-vermilion hover:text-[#FFFDF9] border border-sand flex flex-col items-center justify-center transition group"
              >
                <span className="text-base sm:text-lg font-black font-jp leading-none">
                  {item.char}
                </span>
                <span className="text-[10px] font-bold text-sumiMuted group-hover:text-[#FFFDF9]/90 mt-1">
                  {item.romaji.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Filtered Modules Grid or Calm "Segera hadir" state */}
        {isLoading && modules.length === 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-56 rounded-[22px] bg-rice border border-sand animate-pulse"
              />
            ))}
          </div>
        ) : filteredModules.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {filteredModules.map((m) => (
              <ModuleCard key={m.id} module={m} />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-3xl bg-rice border border-sand text-center max-w-md mx-auto shadow-card">
            <p className="text-3xl mb-2">🍵</p>
            <h2 className="text-base font-extrabold text-sumi">
              Materi {koleksiFilter} Segera Hadir
            </h2>
            <p className="text-xs sm:text-sm text-sumiMuted mt-1 leading-relaxed">
              Kurikulum untuk kategori <strong>{koleksiFilter}</strong> sedang disiapkan dengan
              cermat. Sementara ini, jelajahi materi Dasar &amp; JLPT N5 yang sudah tersedia.
            </p>
            <button
              type="button"
              onClick={() => setKoleksiFilter('Semua')}
              className="mt-4 min-h-[44px] px-5 py-2.5 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-bold hover:bg-torii transition"
            >
              Lihat Semua Materi Tersedia
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
