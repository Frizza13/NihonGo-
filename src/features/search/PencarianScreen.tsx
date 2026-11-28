import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { JapaneseArtwork } from '@/components/brand/JapaneseArtwork';
import { useModulesData } from '@/hooks/useCurriculumData';
import { speakJapanese } from '@/lib/audio/speech';
import { isMostlyAscii, romajiToHiragana } from '@/lib/japanese/romajiToKana';
import { dictionarySearchIndex } from '@/lib/search/dictionaryIndex';
import { useAppStore } from '@/stores/useAppStore';

const QUICK_CHIPS = ['yama', 'taberu', 'Hiragana', 'Fushimi', 'Kanji', 'Bunpou', 'Gunung'];

export function PencarianScreen() {
  const navigate = useNavigate();
  const searchQuery = useAppStore((s) => s.searchQuery);
  const setSearchQuery = useAppStore((s) => s.setSearchQuery);
  const openKanjiPopover = useAppStore((s) => s.openKanjiPopover);
  const recordHistory = useAppStore((s) => s.recordHistory);
  const showToast = useAppStore((s) => s.showToast);

  const { modules, bundle } = useModulesData();
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  const q = debouncedQuery.trim();
  const romajiHint = useMemo(() => {
    if (!q || !isMostlyAscii(q)) return '';
    return romajiToHiragana(q);
  }, [q]);

  const grouped = useMemo(
    () => dictionarySearchIndex.search(q, bundle.vocab, bundle.kanji, bundle.grammar),
    [q, bundle.vocab, bundle.kanji, bundle.grammar],
  );

  const moduleResults = useMemo(() => {
    const lower = q.toLowerCase();
    return modules.filter(
      (m) =>
        !lower ||
        m.title.toLowerCase().includes(lower) ||
        m.category.toLowerCase().includes(lower) ||
        m.level.toLowerCase().includes(lower) ||
        m.synopsis.toLowerCase().includes(lower),
    );
  }, [modules, q]);

  const totalDictionaryHits =
    grouped.kanji.length + grouped.vocab.length + grouped.grammar.length;

  return (
    <AppShell>
      <div className="flex-1 px-5 sm:px-8 pt-4 pb-8 max-w-4xl w-full mx-auto screen-enter">
        {/* Top Search Input Row */}
        <div className="flex items-center gap-2.5 mb-3">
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
              Cari kanji, kana, romaji, bunpou, atau arti Indonesia
            </label>
            <input
              id="search-input-box"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari Kanji, Kana, Romaji (mis. yama), atau arti..."
              className="w-full min-h-[46px] pl-4 pr-10 py-2.5 rounded-full bg-rice border-2 border-sumi/20 focus:border-vermilion outline-none text-xs sm:text-sm font-semibold text-sumi"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs pointer-events-none">
              🔍
            </span>
          </div>
        </div>

        {romajiHint && (
          <p className="text-[11px] font-semibold text-sumiMuted mb-3 px-2">
            Konversi romaji: <span className="font-jp font-bold text-torii">{romajiHint}</span>
          </p>
        )}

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

        {/* Grouped Kanji Results */}
        {grouped.kanji.length > 0 && (
          <section className="mb-5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii mb-2.5">
              Kanji ({grouped.kanji.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {grouped.kanji.map((doc) => (
                <div
                  key={doc.id}
                  className="p-3 rounded-2xl bg-rice border border-vermilion/40 flex items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => openKanjiPopover(doc.title)}
                    className="flex items-center gap-3 text-left min-w-0 flex-1"
                  >
                    <span className="w-11 h-11 rounded-xl bg-vermilion text-[#FFFDF9] font-jp font-black text-xl flex items-center justify-center shrink-0">
                      {doc.title}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-sumi truncate">{doc.meaningId}</p>
                      <p className="text-xs text-sumiMuted truncate">
                        {doc.reading} • {doc.meta}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(doc.route)}
                    className="min-h-[38px] px-3 rounded-full bg-washi border border-sand text-xs font-bold text-torii shrink-0"
                  >
                    Detail →
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Grouped Vocab Results */}
        {grouped.vocab.length > 0 && (
          <section className="mb-5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii mb-2.5">
              Kosakata ({grouped.vocab.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {grouped.vocab.map((doc) => (
                <div
                  key={doc.id}
                  className="p-3 rounded-2xl bg-rice border border-sand flex items-center justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => navigate(doc.route)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="text-sm font-extrabold text-sumi font-jp truncate">
                      {doc.title}{' '}
                      <span className="text-xs font-normal text-sumiMuted">({doc.reading})</span>
                    </p>
                    <p className="text-xs font-semibold text-torii truncate">{doc.meaningId}</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      speakJapanese(doc.reading, 1.0);
                      showToast(`🔊 ${doc.title}`);
                    }}
                    aria-label={`Dengarkan ${doc.title}`}
                    className="min-w-[40px] min-h-[40px] rounded-full bg-washi border border-sand text-xs shrink-0"
                  >
                    🔊
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Grouped Grammar Results */}
        {grouped.grammar.length > 0 && (
          <section className="mb-5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii mb-2.5">
              Bunpou ({grouped.grammar.length})
            </h2>
            <div className="space-y-2">
              {grouped.grammar.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => navigate(doc.route)}
                  className="w-full p-3 rounded-2xl bg-rice border border-sand hover:border-vermilion text-left flex items-center justify-between gap-3 transition"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-sumi truncate">{doc.title}</p>
                    <p className="text-xs font-jp text-torii truncate">{doc.reading}</p>
                  </div>
                  <span className="text-xs font-bold text-torii shrink-0">Buka →</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {q && totalDictionaryHits === 0 && moduleResults.length === 0 && (
          <div className="p-6 rounded-2xl bg-rice border border-sand text-center text-xs text-sumiMuted mb-5">
            Belum ada hasil untuk &ldquo;{q}&rdquo;. Coba kata kunci lain seperti <em>yama</em>,{' '}
            <em>makan</em>, atau <em>hiragana</em>.
          </div>
        )}

        <h1 className="text-sm sm:text-base font-extrabold text-sumi mb-3">
          Modul Materi ({moduleResults.length})
        </h1>

        <div className="space-y-2.5">
          {moduleResults.map((m) => (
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
