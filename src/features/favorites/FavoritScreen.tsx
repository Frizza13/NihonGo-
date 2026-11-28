import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { ModuleCard } from '@/components/learning/ModuleCard';
import { useModulesData } from '@/hooks/useCurriculumData';
import { useAppStore } from '@/stores/useAppStore';

export function FavoritScreen() {
  const navigate = useNavigate();
  const favoriteIds = useAppStore((s) => s.favoriteIds);
  const bookmarkedKanjiKeys = useAppStore((s) => s.bookmarkedKanjiKeys);
  const bookmarkedVocabKeys = useAppStore((s) => s.bookmarkedVocabKeys);
  const openKanjiPopover = useAppStore((s) => s.openKanjiPopover);
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const { modules, kanjiDictionary, bundle } = useModulesData();

  const favModules = modules.filter((m) => favoriteIds.includes(m.id));
  const favKanjis = bookmarkedKanjiKeys
    .map((key) => kanjiDictionary[key])
    .filter((entry) => Boolean(entry));
  const favVocabs = bookmarkedVocabKeys
    .map((key) => bundle.vocab.find((v) => v.kata === key))
    .filter((entry) => Boolean(entry));

  return (
    <AppShell showBottomNav>
      <div className="flex-1 px-5 sm:px-8 pt-4 pb-8 max-w-6xl w-full mx-auto screen-enter">
        <header className="flex items-center justify-between mb-4 md:hidden">
          <NihonGoLogo variant="default" />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/pencarian')}
              aria-label="Pencarian"
              className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi"
            >
              🔍
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka Menu Kategori"
              className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi font-bold"
            >
              ☰
            </button>
          </div>
        </header>

        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg sm:text-2xl font-extrabold text-sumi">Materi Favorit</h1>
          <span className="px-3 py-1 rounded-full bg-vermilion/15 text-torii text-xs font-extrabold">
            {favModules.length + favKanjis.length + favVocabs.length} Tersimpan
          </span>
        </div>

        {favKanjis.length > 0 && (
          <section className="mb-5 p-4 rounded-2xl bg-rice border border-sand shadow-card">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii mb-2.5">
              🔖 Kanji Tersimpan ({favKanjis.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {favKanjis.map((k) => (
                <button
                  key={k.kanji}
                  type="button"
                  onClick={() => openKanjiPopover(k.kanji)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-washi border border-sand hover:border-vermilion flex items-center gap-2 transition"
                >
                  <span className="font-jp font-black text-lg text-torii">{k.kanji}</span>
                  <span className="text-xs font-bold text-sumi">{k.meaning}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {favVocabs.length > 0 && (
          <section className="mb-5 p-4 rounded-2xl bg-rice border border-sand shadow-card">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii mb-2.5">
              🏮 Kosakata Tersimpan ({favVocabs.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {favVocabs.map((v) =>
                v ? (
                  <button
                    key={v.kata}
                    type="button"
                    onClick={() => navigate(`/kotoba/${encodeURIComponent(v.kata)}`)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-washi border border-sand hover:border-vermilion flex items-center gap-2 transition"
                  >
                    <span className="font-jp font-black text-base text-torii">{v.kata}</span>
                    <span className="text-xs font-bold text-sumi">{v.arti_id}</span>
                  </button>
                ) : null,
              )}
            </div>
          </section>
        )}

        {favModules.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {favModules.map((m) => (
              <ModuleCard key={m.id} module={m} />
            ))}
          </div>
        ) : favKanjis.length === 0 && favVocabs.length === 0 ? (
          <div className="mt-10 p-8 rounded-3xl bg-rice border border-sand text-center max-w-md mx-auto shadow-card">
            <p className="text-3xl mb-2">🏮</p>
            <h2 className="text-base font-bold text-sumi">Belum ada materi favorit</h2>
            <p className="text-xs sm:text-sm text-sumiMuted mt-1">
              Ketuk ikon hati pada kartu materi untuk menyimpannya di sini.
            </p>
            <button
              type="button"
              onClick={() => navigate('/koleksi')}
              className="mt-4 min-h-[44px] px-6 py-2.5 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-bold hover:bg-torii transition"
            >
              Jelajahi Materi
            </button>
          </div>
        ) : null}
      </div>
    </AppShell>
  );
}
