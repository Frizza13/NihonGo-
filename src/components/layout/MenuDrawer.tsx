import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { useAppStore } from '@/stores/useAppStore';

const DIRECT_MATERI_ITEMS = [
  { to: '/kotoba', icon: '🏮', label: 'Kotoba (Kosakata)', badge: 'N5–N1' },
  { to: '/bunpou', icon: '📐', label: 'Bunpou (Tata Bahasa)', badge: 'Pola' },
  { to: '/kanji', icon: '漢', label: 'Kanji N5–N1', badge: 'Detail' },
  { to: '/flashcard', icon: '🃏', label: 'Flashcard Tenang', badge: 'Hafalan' },
];

const CATEGORY_ITEMS = [
  { filter: 'Semua', icon: '📚', label: 'Semua Modul', badge: 'N5–N1' },
  { filter: 'Tadoku', icon: '📖', label: 'Bacaan Interaktif (Tadoku)', badge: 'Cerita' },
];

const JLPT_LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];

export function MenuDrawer() {
  const navigate = useNavigate();
  const drawerOpen = useAppStore((s) => s.drawerOpen);
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const setKoleksiFilter = useAppStore((s) => s.setKoleksiFilter);
  const setBrandKitOpen = useAppStore((s) => s.setBrandKitOpen);
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;

  const handleSelectCategory = (filterName: string) => {
    setKoleksiFilter(filterName);
    setDrawerOpen(false);
    navigate('/koleksi');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex md:hidden"
      onClick={() => setDrawerOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Menu Kategori"
    >
      <aside
        className="w-[84%] max-w-[320px] h-full bg-jp-pattern-cream border-r border-sand shadow-2xl p-5 flex flex-col justify-between overflow-y-auto pt-safe pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-4 border-b border-sand">
            <NihonGoLogo variant="default" />
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="min-w-[44px] min-h-[44px] rounded-full bg-sand/70 hover:bg-vermilion hover:text-[#FFFDF9] flex items-center justify-center text-sumi transition"
              aria-label="Tutup Menu"
            >
              ✕
            </button>
          </div>

          {/* Category Navigation List */}
          <div className="mt-4 space-y-1">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-sumiMuted px-2 mb-2">
              Belajar Terarah
            </p>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                navigate('/aksara');
              }}
              className="w-full min-h-[44px] text-left px-3 py-2 rounded-2xl hover:bg-vermilion/10 font-bold text-sm text-sumi flex items-center justify-between transition"
            >
              <span>あ Tabel Aksara &amp; Tulis</span>
              <span className="text-[11px] bg-vermilion text-[#FFFDF9] px-2 py-0.5 rounded-full font-bold">
                Kana
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                navigate('/jalur');
              }}
              className="w-full min-h-[44px] text-left px-3 py-2 rounded-2xl hover:bg-vermilion/10 font-bold text-sm text-sumi flex items-center justify-between transition"
            >
              <span>🗺️ Jalur Belajar</span>
              <span className="text-[11px] bg-sand px-2 py-0.5 rounded-full text-sumi font-bold">
                Peta
              </span>
            </button>

            <p className="text-[11px] font-extrabold uppercase tracking-wider text-sumiMuted px-2 pt-3 mb-2">
              Materi &amp; Latihan
            </p>
            {DIRECT_MATERI_ITEMS.map((item) => (
              <button
                key={item.to}
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate(item.to);
                }}
                className="w-full min-h-[44px] text-left px-3 py-2 rounded-2xl hover:bg-vermilion/10 font-semibold text-sm text-sumi flex items-center justify-between transition"
              >
                <span>
                  {item.icon} {item.label}
                </span>
                <span className="text-[11px] bg-sand px-2 py-0.5 rounded-full text-sumi font-bold">
                  {item.badge}
                </span>
              </button>
            ))}
            {CATEGORY_ITEMS.map((item) => (
              <button
                key={item.filter}
                type="button"
                onClick={() => handleSelectCategory(item.filter)}
                className="w-full min-h-[44px] text-left px-3 py-2 rounded-2xl hover:bg-vermilion/10 font-semibold text-sm text-sumi flex items-center justify-between transition"
              >
                <span>
                  {item.icon} {item.label}
                </span>
                <span className="text-[11px] bg-sand px-2 py-0.5 rounded-full text-sumi font-bold">
                  {item.badge}
                </span>
              </button>
            ))}
          </div>

          {/* JLPT Level Quick Chips */}
          <div className="mt-5 pt-4 border-t border-sand">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-sumiMuted px-2 mb-2.5">
              Pilih Level JLPT
            </p>
            <div className="grid grid-cols-5 gap-1.5 px-1">
              {JLPT_LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleSelectCategory(lvl)}
                  className={`min-h-[44px] rounded-xl font-bold text-xs transition ${
                    lvl === 'N5'
                      ? 'bg-vermilion text-[#FFFDF9] shadow-sm'
                      : 'bg-rice border border-sand hover:border-vermilion text-sumi'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Sumi Dark Mode Toggle + Brand Kit */}
          <div className="mt-5 pt-4 border-t border-sand space-y-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-full min-h-[44px] px-3 rounded-2xl bg-rice border border-sand hover:border-vermilion text-xs font-bold text-sumi flex items-center justify-between transition"
            >
              <span>{theme === 'dark' ? '☀️ Mode Terang (Washi)' : '🌙 Mode Gelap (Sumi)'}</span>
              <span className="text-[10px] uppercase tracking-wider text-torii">Tema</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                setBrandKitOpen(true);
              }}
              className="w-full min-h-[44px] px-3 rounded-2xl bg-rice border border-sand hover:border-vermilion text-xs font-bold text-sumi flex items-center justify-between transition"
            >
              <span>🎨 Brand Kit & Tekstur</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="pt-4 mt-4 border-t border-sand space-y-2">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              navigate('/tentang');
            }}
            className="w-full min-h-[44px] px-3 rounded-2xl bg-rice border border-sand hover:border-vermilion text-xs font-bold text-sumi flex items-center justify-between transition"
          >
            <span>ℹ️ Tentang NihonGo!</span>
            <span>→</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              navigate('/welcome');
            }}
            className="w-full min-h-[44px] px-3 rounded-2xl text-xs font-semibold text-torii hover:bg-torii/10 text-center transition"
          >
            Keluar / Layar Awal
          </button>
        </div>
      </aside>
    </div>
  );
}
