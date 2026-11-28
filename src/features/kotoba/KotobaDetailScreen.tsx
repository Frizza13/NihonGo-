import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { FuriganaToggle } from '@/components/japanese/FuriganaToggle';
import { InteractiveText } from '@/components/japanese/InteractiveText';
import { useModulesData } from '@/hooks/useCurriculumData';
import type { ProgressStatus } from '@/services/storage/types';
import { speakJapanese } from '@/lib/audio/speech';
import { useAppStore } from '@/stores/useAppStore';

const STATUS_OPTIONS: Array<{ value: ProgressStatus; label: string }> = [
  { value: 'belum_hafal', label: 'Belum Hafal' },
  { value: 'ragu', label: 'Ragu-ragu' },
  { value: 'hafal', label: 'Sudah Hafal' },
];

export function KotobaDetailScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const decoded = id ? decodeURIComponent(id) : '';

  const { bundle, kanjiDictionary } = useModulesData();
  const progressMap = useAppStore((s) => s.progressMap);
  const bookmarkedVocabKeys = useAppStore((s) => s.bookmarkedVocabKeys);
  const toggleVocabBookmark = useAppStore((s) => s.toggleVocabBookmark);
  const setItemProgress = useAppStore((s) => s.setItemProgress);
  const showToast = useAppStore((s) => s.showToast);

  const word = useMemo(
    () => bundle.vocab.find((v) => v.kata === decoded || v.romaji === decoded),
    [bundle.vocab, decoded],
  );

  const constituentKanjis = useMemo(() => {
    if (!word) return [];
    const uniqueChars = Array.from(new Set([...word.kata]));
    return uniqueChars
      .map((ch) => kanjiDictionary[ch])
      .filter((entry) => Boolean(entry));
  }, [word, kanjiDictionary]);

  const relatedWords = useMemo(() => {
    if (!word) return [];
    return bundle.vocab
      .filter((v) => v.kata !== word.kata && v.tema === word.tema)
      .slice(0, 6);
  }, [bundle.vocab, word]);

  if (!word) {
    return (
      <AppShell>
        <div className="flex-1 px-5 py-10 max-w-xl mx-auto text-center">
          <p className="text-3xl mb-2">🍵</p>
          <h1 className="text-lg font-extrabold text-sumi">Kosakata belum ditemukan</h1>
          <p className="text-xs text-sumiMuted mt-1">
            Entri &ldquo;{decoded}&rdquo; belum ada di data kamus saat ini.
          </p>
          <button
            type="button"
            onClick={() => navigate('/kotoba')}
            className="mt-4 min-h-[44px] px-5 py-2 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-bold"
          >
            ← Kembali ke Kotoba
          </button>
        </div>
      </AppShell>
    );
  }

  const isBookmarked = bookmarkedVocabKeys.includes(word.kata);
  const status: ProgressStatus = progressMap[`vocab:${word.kata}`] ?? 'belum_hafal';

  return (
    <AppShell>
      <div className="flex-1 px-4 sm:px-8 pt-4 pb-8 max-w-4xl w-full mx-auto space-y-5 screen-enter">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Kembali"
            className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi font-extrabold hover:border-vermilion transition"
          >
            ←
          </button>
          <div className="flex items-center gap-2">
            <FuriganaToggle />
            <button
              type="button"
              onClick={() => {
                toggleVocabBookmark(word.kata);
                showToast(
                  !isBookmarked
                    ? `🔖 "${word.kata}" disimpan ke Bookmark`
                    : `"${word.kata}" dihapus dari Bookmark`,
                );
              }}
              aria-label="Toggle bookmark"
              className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sm"
            >
              {isBookmarked ? '❤️' : '🤍'}
            </button>
          </div>
        </div>

        {/* Main Word Card */}
        <section className="p-5 sm:p-6 rounded-[28px] bg-rice border-2 border-sand shadow-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-vermilion text-[#FFFDF9] text-[10px] font-extrabold">
                  {word.level_code}
                </span>
                <span className="text-xs font-bold text-sumiMuted">
                  {word.jenis_kata} • {word.tema}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-sumi mt-2">
                <InteractiveText
                  tokens={[
                    {
                      teks: word.kata,
                      baca: word.kata !== word.kana_reading ? word.kana_reading : null,
                      ref_type: 'vocab',
                      ref_id: word.kata,
                    },
                  ]}
                  disableClick
                />
              </h1>
              <p className="text-sm font-bold text-vermilion font-jp mt-1">
                {word.kana_reading}{' '}
                <span className="text-sumiMuted font-sans font-semibold">({word.romaji})</span>
              </p>
              <p className="text-lg sm:text-xl font-extrabold text-sumi mt-2">{word.arti_id}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => speakJapanese(word.kana_reading, 1.0)}
                className="min-h-[44px] px-4 rounded-full bg-jp-gradient text-[#FFFDF9] text-xs font-extrabold shadow-sm"
              >
                🔊 Dengarkan 1.0x
              </button>
              <button
                type="button"
                onClick={() => speakJapanese(word.kana_reading, 0.7)}
                className="min-h-[44px] px-4 rounded-full bg-washi border border-sand text-xs font-extrabold text-sumi"
              >
                🐢 0.7x
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-sand">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-sumiMuted block mb-2">
              Status Hafalan
            </span>
            <div className="grid grid-cols-3 gap-2 max-w-md">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setItemProgress('vocab', word.kata, opt.value)}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-bold border transition ${
                    status === opt.value
                      ? 'bg-vermilion text-[#FFFDF9] border-vermilion'
                      : 'bg-washi border-sand text-sumi hover:border-vermilion'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* All Example Sentences */}
        <section className="p-5 rounded-2xl bg-rice border border-sand shadow-card space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii">
            Contoh Kalimat
          </h2>
          {word.contoh_kalimat.map((ex, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-washi border border-sand space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <InteractiveText text={ex.jp} className="text-base sm:text-lg" />
                <button
                  type="button"
                  onClick={() => speakJapanese(ex.kana, 1.0)}
                  aria-label="Dengarkan kalimat"
                  className="min-w-[40px] min-h-[40px] rounded-full bg-rice border border-sand text-xs shrink-0"
                >
                  🔊
                </button>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-sumi">{ex.id}</p>
              {ex.catatan && (
                <p className="text-[11px] text-sumiMuted">
                  <strong className="text-torii">Catatan:</strong> {ex.catatan}
                </p>
              )}
            </div>
          ))}
        </section>

        {/* Constituent Kanji */}
        {constituentKanjis.length > 0 && (
          <section className="p-5 rounded-2xl bg-rice border border-sand shadow-card space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii">
              Kanji Penyusun
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {constituentKanjis.map((k) => (
                <button
                  key={k.kanji}
                  type="button"
                  onClick={() => navigate(`/kanji/${encodeURIComponent(k.kanji)}`)}
                  className="p-3 rounded-xl bg-washi border border-sand hover:border-vermilion flex items-center justify-between text-left transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-xl bg-jp-gradient text-[#FFFDF9] font-jp font-black text-xl flex items-center justify-center">
                      {k.kanji}
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-sumi">{k.meaning}</p>
                      <p className="text-xs text-sumiMuted">{k.furigana}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-torii">Detail →</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Related Words */}
        {relatedWords.length > 0 && (
          <section className="p-5 rounded-2xl bg-rice border border-sand shadow-card space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii">
              Kata Terkait ({word.tema})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {relatedWords.map((rw) => (
                <button
                  key={rw.kata}
                  type="button"
                  onClick={() => navigate(`/kotoba/${encodeURIComponent(rw.kata)}`)}
                  className="p-3 rounded-xl bg-washi border border-sand hover:border-vermilion flex items-center justify-between text-left transition"
                >
                  <div>
                    <p className="font-jp font-extrabold text-sm text-sumi">{rw.kata}</p>
                    <p className="text-xs text-sumiMuted">
                      {rw.kana_reading} • {rw.arti_id}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-torii">→</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
