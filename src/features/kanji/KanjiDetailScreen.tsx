import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { FuriganaToggle } from '@/components/japanese/FuriganaToggle';
import { InteractiveText } from '@/components/japanese/InteractiveText';
import { StrokeOrderPlayer } from '@/components/japanese/StrokeOrderPlayer';
import { useModulesData } from '@/hooks/useCurriculumData';
import { hasStrokeData } from '@/lib/japanese/strokeLoader';
import { speakJapanese } from '@/lib/audio/speech';
import type { ProgressStatus } from '@/services/storage/types';
import { useAppStore } from '@/stores/useAppStore';

const STATUS_OPTIONS: Array<{ value: ProgressStatus; label: string }> = [
  { value: 'belum_hafal', label: 'Belum Hafal' },
  { value: 'ragu', label: 'Ragu-ragu' },
  { value: 'hafal', label: 'Sudah Hafal' },
];

export function KanjiDetailScreen() {
  const { karakter } = useParams<{ karakter: string }>();
  const navigate = useNavigate();
  const decoded = karakter ? decodeURIComponent(karakter) : '';

  const { bundle } = useModulesData();
  const progressMap = useAppStore((s) => s.progressMap);
  const bookmarkedKanjiKeys = useAppStore((s) => s.bookmarkedKanjiKeys);
  const toggleKanjiBookmark = useAppStore((s) => s.toggleKanjiBookmark);
  const setItemProgress = useAppStore((s) => s.setItemProgress);
  const showToast = useAppStore((s) => s.showToast);

  const kanji = useMemo(
    () => bundle.kanji.find((k) => k.karakter === decoded),
    [bundle.kanji, decoded],
  );

  if (!kanji) {
    return (
      <AppShell>
        <div className="flex-1 px-5 py-10 max-w-xl mx-auto text-center">
          <p className="text-3xl mb-2">漢</p>
          <h1 className="text-lg font-extrabold text-sumi">Kanji belum ada di kamus</h1>
          <button
            type="button"
            onClick={() => navigate('/kanji')}
            className="mt-4 min-h-[44px] px-5 py-2 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-bold"
          >
            ← Kembali ke Daftar Kanji
          </button>
        </div>
      </AppShell>
    );
  }

  const isBookmarked = bookmarkedKanjiKeys.includes(kanji.karakter);
  const status: ProgressStatus = progressMap[`kanji:${kanji.karakter}`] ?? 'belum_hafal';
  const strokeAvailable = hasStrokeData(kanji.karakter);

  return (
    <AppShell>
      <div className="flex-1 px-4 sm:px-8 pt-4 pb-8 max-w-5xl w-full mx-auto space-y-5 screen-enter">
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
                toggleKanjiBookmark(kanji.karakter);
                showToast(
                  !isBookmarked
                    ? `🔖 Kanji "${kanji.karakter}" disimpan`
                    : `Kanji "${kanji.karakter}" dihapus`,
                );
              }}
              aria-label="Toggle bookmark kanji"
              className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sm"
            >
              {isBookmarked ? '🔖' : '📑'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Character Identity, Onyomi/Kunyomi, Status */}
          <section className="lg:col-span-7 p-5 sm:p-6 rounded-[28px] bg-rice border-2 border-sand shadow-card space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-24 h-24 rounded-3xl bg-jp-gradient text-[#FFFDF9] flex flex-col items-center justify-center shadow-md border-2 border-[#FFE0B2] shrink-0">
                <span className="font-jp font-black text-5xl leading-none">{kanji.karakter}</span>
                <span className="text-[10px] font-extrabold uppercase mt-1">{kanji.level_code}</span>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-torii">
                  <span>{kanji.jumlah_coretan} Coretan</span>
                  <span>•</span>
                  <span>Radikal: {kanji.radikal}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-sumi mt-1">
                  {kanji.arti_id}
                </h1>
                <div className="flex items-center gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() =>
                      speakJapanese(
                        kanji.kunyomi[0]?.replace('.', '') || kanji.onyomi[0] || kanji.karakter,
                        1.0,
                      )
                    }
                    className="min-h-[40px] px-4 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-extrabold"
                  >
                    🔊 Bacaan
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      speakJapanese(
                        kanji.kunyomi[0]?.replace('.', '') || kanji.onyomi[0] || kanji.karakter,
                        0.7,
                      )
                    }
                    className="min-h-[40px] px-3.5 rounded-full bg-washi border border-sand text-xs font-extrabold text-sumi"
                  >
                    🐢 0.7x
                  </button>
                </div>
              </div>
            </div>

            {/* Visually Distinct Onyomi (Katakana) & Kunyomi (Hiragana) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-torii/5 border border-torii/30">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-torii block">
                  Onyomi (音読み • Katakana)
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {kanji.onyomi.length > 0 ? (
                    kanji.onyomi.map((on) => (
                      <button
                        key={on}
                        type="button"
                        onClick={() => speakJapanese(on, 0.9)}
                        className="px-2.5 py-1 rounded-lg bg-rice border border-torii/30 font-jp font-extrabold text-sm text-torii hover:bg-torii hover:text-[#FFFDF9] transition"
                      >
                        {on}
                      </button>
                    ))
                  ) : (
                    <span className="text-xs text-sumiMuted">—</span>
                  )}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-washi border border-sand">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-sumiMuted block">
                  Kunyomi (訓読み • Hiragana)
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {kanji.kunyomi.length > 0 ? (
                    kanji.kunyomi.map((kun) => (
                      <button
                        key={kun}
                        type="button"
                        onClick={() => speakJapanese(kun.replace('.', ''), 0.9)}
                        className="px-2.5 py-1 rounded-lg bg-rice border border-sand font-jp font-extrabold text-sm text-sumi hover:border-vermilion transition"
                      >
                        {kun}
                      </button>
                    ))
                  ) : (
                    <span className="text-xs text-sumiMuted">—</span>
                  )}
                </div>
              </div>
            </div>

            {/* Jukugo List */}
            <div>
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii mb-2">
                Kata Majemuk (Jukugo)
              </h2>
              <div className="space-y-2">
                {kanji.jukugo.map((j) => (
                  <div
                    key={`${j.kata}-${j.baca}`}
                    className="p-3 rounded-xl bg-washi border border-sand flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-base font-extrabold text-sumi">
                        <InteractiveText
                          tokens={[
                            { teks: j.kata, baca: j.baca, ref_type: 'vocab', ref_id: j.kata },
                          ]}
                        />
                      </div>
                      <p className="text-xs font-semibold text-sumiMuted mt-0.5">{j.arti}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJapanese(j.baca, 1.0)}
                      aria-label={`Dengarkan ${j.kata}`}
                      className="min-w-[40px] min-h-[40px] rounded-full bg-rice border border-sand text-xs shrink-0"
                    >
                      🔊
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Mastery Status */}
            <div className="pt-3 border-t border-sand">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-sumiMuted block mb-2">
                Status Hafalan Kanji
              </span>
              <div className="grid grid-cols-3 gap-2">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setItemProgress('kanji', kanji.karakter, opt.value)}
                    className={`min-h-[40px] px-2.5 rounded-xl text-xs font-bold border transition ${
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

          {/* Right: Lazy-loaded StrokeOrderPlayer */}
          <section className="lg:col-span-5 p-5 rounded-[28px] bg-rice border-2 border-sand shadow-card space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii text-center">
              Urutan Goresan Kanji
            </h2>
            {strokeAvailable ? (
              <StrokeOrderPlayer char={kanji.karakter} />
            ) : (
              <div className="p-6 rounded-2xl bg-washi border border-sand text-center text-xs text-sumiMuted">
                Data goresan segera hadir untuk Kanji {kanji.karakter}.
              </div>
            )}
          </section>
        </div>
      </div>
    </AppShell>
  );
}
