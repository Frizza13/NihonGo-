import { NavLink, useNavigate } from 'react-router-dom';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { useAppStore } from '@/stores/useAppStore';

const NAV_TABS = [
  { to: '/', label: 'Beranda', icon: 'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z' },
  { to: '/aksara', label: 'Aksara (Kana)', icon: 'M5 4h14M12 4v16M7 12c0 4 3 7 8 7' },
  { to: '/jalur', label: 'Jalur Belajar', icon: 'M4 18l5-5 4 4 7-9M15 8h5v5' },
  { to: '/koleksi', label: 'Koleksi', icon: 'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5zm4 3h8M8 12h8M8 16h5' },
  { to: '/favorit', label: 'Favorit', icon: 'M12 20.5s-7-4.5-9-9a5.2 5.2 0 0 1 9-4.7A5.2 5.2 0 0 1 21 11.5c-2 4.5-9 9-9 9z' },
  { to: '/pencarian', label: 'Pencarian & Kamus', icon: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.35-4.35' },
  { to: '/akun', label: 'Akun & Progres', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0' },
];

const QUICK_CATEGORIES = [
  { filter: 'Semua', label: '📚 Semua Materi' },
  { filter: 'Hiragana', label: 'あ Aksara Kana' },
  { filter: 'Kotoba', label: '🏮 Kotoba' },
  { filter: 'Bunpou', label: '📐 Bunpou' },
  { filter: 'Kanji', label: '漢 Kanji N5–N1' },
  { filter: 'Tadoku', label: '📖 Tadoku' },
];

export function DesktopSidebar() {
  const navigate = useNavigate();
  const setKoleksiFilter = useAppStore((s) => s.setKoleksiFilter);
  const koleksiFilter = useAppStore((s) => s.koleksiFilter);
  const setBrandKitOpen = useAppStore((s) => s.setBrandKitOpen);
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);

  const handleCategoryClick = (filter: string) => {
    setKoleksiFilter(filter);
    navigate('/koleksi');
  };

  return (
    <aside
      aria-label="Navigasi Utama Desktop"
      className="hidden md:flex md:flex-col md:w-64 lg:w-72 shrink-0 bg-rice border-r border-sand min-h-screen sticky top-0 max-h-screen overflow-y-auto p-5 justify-between"
    >
      <div>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-torii rounded-xl p-1"
        >
          <NihonGoLogo variant="default" />
          <span className="block text-[11px] text-sumiMuted font-semibold mt-1 pl-1">
            Nol sampai JLPT N1 • Tanpa Tekanan
          </span>
        </button>

        {/* Main Navigation */}
        <nav className="mt-6 space-y-1.5" aria-label="Menu Utama">
          {NAV_TABS.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `min-h-[44px] px-3.5 py-2.5 rounded-2xl flex items-center gap-3 text-sm font-bold transition ${
                  isActive
                    ? 'bg-jp-gradient text-[#FFFDF9] shadow-sm'
                    : 'text-sumi hover:bg-washi'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <svg
                    className="w-5 h-5 shrink-0"
                    viewBox="0 0 24 24"
                    fill={isActive && tab.to !== '/pencarian' ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={tab.icon} />
                  </svg>
                  <span>{tab.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Category Shortcuts */}
        <div className="mt-6 pt-5 border-t border-sand">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-sumiMuted px-2 mb-2">
            Kategori Belajar
          </p>
          <div className="space-y-1">
            {QUICK_CATEGORIES.map((cat) => (
              <button
                key={cat.filter}
                type="button"
                onClick={() => handleCategoryClick(cat.filter)}
                className={`w-full min-h-[40px] px-3 py-1.5 rounded-xl text-left text-xs font-bold transition flex items-center justify-between ${
                  koleksiFilter === cat.filter
                    ? 'bg-vermilion/10 text-torii'
                    : 'text-sumiMuted hover:text-sumi hover:bg-washi'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-5 gap-1.5 mt-3">
            {['N5', 'N4', 'N3', 'N2', 'N1'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => handleCategoryClick(lvl)}
                className={`min-h-[36px] rounded-xl text-xs font-extrabold transition border ${
                  koleksiFilter === lvl
                    ? 'bg-vermilion text-[#FFFDF9] border-vermilion'
                    : 'bg-washi border-sand text-sumi hover:border-vermilion'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar Bottom Controls */}
      <div className="pt-4 mt-6 border-t border-sand space-y-2">
        <button
          type="button"
          onClick={toggleTheme}
          className="w-full min-h-[44px] px-3 rounded-2xl bg-washi border border-sand hover:border-vermilion text-xs font-bold text-sumi flex items-center justify-between transition"
        >
          <span>{theme === 'dark' ? '☀️ Mode Washi' : '🌙 Mode Sumi'}</span>
          <span className="text-[10px] font-extrabold text-torii uppercase">
            {theme === 'dark' ? 'Terang' : 'Gelap'}
          </span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setBrandKitOpen(true)}
            className="min-h-[44px] px-2.5 rounded-2xl bg-washi border border-sand hover:border-vermilion text-[11px] font-bold text-sumi transition"
          >
            🎨 Brand Kit
          </button>
          <NavLink
            to="/tentang"
            className="min-h-[44px] px-2.5 rounded-2xl bg-washi border border-sand hover:border-vermilion text-[11px] font-bold text-sumi flex items-center justify-center transition"
          >
            ℹ️ Tentang
          </NavLink>
        </div>
      </div>
    </aside>
  );
}
