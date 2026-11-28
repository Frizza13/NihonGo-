import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { JapaneseArtwork } from '@/components/brand/JapaneseArtwork';
import { useModulesData } from '@/hooks/useCurriculumData';
import { speakJapanese } from '@/lib/audio/speech';
import { useAppStore } from '@/stores/useAppStore';

const QUICK_CHIPS = ['Hiragana', 'Fushimi', 'Kanji', 'Bunpou', 'N5', 'N3', 'Gunung'];

export function PencarianScreen() {
  const navigate = useNavigate();
  const searchQuery = useAppStore((s) => s.searchQuery);
  const setSearchQuery = useAppStore((s) => s.setSearchQuery);
  const openKanjiPopover = useAppStore((s) => s.openKanjiPopover);
  const recordHistory = useAppStore((s) => s.recordHistory);
  const showToast = useAppStore((s) => s.showToast);

  const { modules, kanjiDictionary, bundle } = useModulesData();

  const q = searchQuery.trim().toLowerCase();

  const results = modules.filter(
    (m) =>
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.level.toLowerCase().includes(q) ||
      m.synopsis.toLowerCase().includes(q),
  );

  const matchingKanjis = Object.values(kanjiDictionary).filter(
    (k) =>
      q &&
      (k.kanji.includes(q) ||
        k.meaning.toLowerCase().includes(q) ||
        k.furigana.toLowerCase().includes(q) ||
        k.onyomi.toLowerCase().includes(q) ||
        k.kunyomi.toLowerCase().includes(q)),
  );

  const matchingVocab = q
    ? bundle.vocab
        .filter(
          (v) =>
            v.kata.toLowerCase().includes(q) ||
            v.kana_reading.toLowerCase().includes(q) ||
            v.romaji.toLowerCase().includes(q) ||
            v.arti_id.toLowerCase().includes(q),
        )
        .slice(0, 6)
    : [];

  return (
    <AppShell>
      <div className="flex-1 px-5 sm:px-8 pt-4 pb-8 max-w-4xl w-full mx-auto screen-enter">
        {/* Top Search Input Row */}
        <div className="flex items-center gap-2.5 mb-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="Kembali ke Beranda"
            className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi font-extrabold shrink-0 hover:border-vermilion transition"
          >
            ←
          </button>
          <div className="flex-1 relative">
            <label htmlFor="search-input-box" className="sr-only">
              Cari materi, kanji, atau kotoba
            </label>
            <input
              id="search-input-box"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari materi, kanji, atau kotoba..."
              className="w-full min-h-[46px] pl-4 pr-10 py-2.5 rounded-full bg-rice border-2 border-sumi/20 focus:border-vermilion outline-none text-xs sm:text-sm font-semibold text-sumi"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs pointer-events-none">
              🔍
            </span>
          </div>
        </div>

        {/* Quick Search Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mb-5">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setSearchQuery(chip)}
              className="min-h-[36px] px-3 py-1 rounded-full bg-rice border border-sand text-xs font-bold text-sumiMuted hover:border-vermilion hover:text-torii shrink-0 transition"
            >
              {chip}
            </button>
          ))}
        </div>

        {matchingKanjis.length > 0 && (
          <section className="mb-5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii mb-2.5">
              Kamus Kanji Ditemukan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {matchingKanjis.map((k) => (
                <button
                  key={k.kanji}
                  type="button"
                  onClick={() => openKanjiPopover(k.kanji)}
                  className="p-3 rounded-2xl bg-rice border border-vermilion/40 flex items-center justify-between text-left hover:bg-vermilion/5 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-xl bg-vermilion text-[#FFFDF9] font-jp font-black text-xl flex items-center justify-center shrink-0">
                      {k.kanji}
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-sumi">{k.meaning}</p>
                      <p className="text-xs text-sumiMuted">
                        {k.furigana} • {k.level}
                      </p>
                    </div>
                  </div>
                  <span className="text-vermilion font-bold text-xs shrink-0">Lihat →</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {matchingVocab.length > 0 && (
          <section className="mb-5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii mb-2.5">
              Kosakata Ditemukan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {matchingVocab.map((v) => (
                <button
                  key={`${v.kata}-${v.kana_reading}`}
                  type="button"
                  onClick={() => {
                    speakJapanese(v.kana_reading);
                    showToast(`🔊 ${v.kata} (${v.romaji}) — ${v.arti_id}`);
                  }}
                  className="p-3 rounded-2xl bg-rice border border-sand flex items-center justify-between text-left hover:border-vermilion transition"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-sumi font-jp">
                      {v.kata}{' '}
                      <span className="text-xs font-normal text-sumiMuted">({v.kana_reading})</span>
                    </p>
                    <p className="text-xs font-semibold text-torii truncate">
                      {v.arti_id} • {v.tema}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-sumiMuted shrink-0">🔊</span>
                </button>
              ))}
            </div>
          </section>
        )}

        <h1 className="text-sm sm:text-base font-extrabold text-sumi mb-3">
          Hasil Pencarian ({results.length})
        </h1>

        <div className="space-y-2.5">
          {results.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                recordHistory(m.id);
                navigate(`/materi/${m.id}`);
              }}
              className="w-full text-left p-3 rounded-2xl bg-rice border border-sand hover:border-vermilion flex items-center justify-between gap-3 shadow-card transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-14 h-14 rounded-xl overflow-hidden border border-sand shrink-0">
                  <JapaneseArtwork type={m.artwork} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-extrabold text-sumi truncate">
                    {m.title}
                  </h3>
                  <p className="text-xs font-semibold text-sumiMuted mt-0.5">
                    {m.category} &nbsp;|&nbsp; {m.level}
                  </p>
                </div>
              </div>
              <span className="min-w-[44px] min-h-[44px] rounded-full bg-washi border border-sand text-torii flex items-center justify-center text-xs font-bold shrink-0">
                ▷
              </span>
            </button>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
