import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { FuriganaToggle } from '@/components/japanese/FuriganaToggle';
import { useModulesData } from '@/hooks/useCurriculumData';
import {
  buildFlashcardDeck,
  shuffleItems,
  type FlashcardItem,
  type FlashcardMode,
  type FlashcardSourceType,
  type FlashcardStatusFilter,
} from '@/lib/japanese/flashcardEngine';
import { speakJapanese } from '@/lib/audio/speech';
import type { ProgressStatus } from '@/services/storage/types';
import { useAppStore } from '@/stores/useAppStore';

const ALL_LEVEL_CODES = ['Semua', 'N5', 'N4', 'N3', 'N2', 'N1'] as const;

export function FlashcardScreen() {
  const navigate = useNavigate();
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const progressMap = useAppStore((s) => s.progressMap);
  const bookmarkedVocabKeys = useAppStore((s) => s.bookmarkedVocabKeys);
  const bookmarkedKanjiKeys = useAppStore((s) => s.bookmarkedKanjiKeys);
  const reviewFlashcard = useAppStore((s) => s.reviewFlashcard);
  const showToast = useAppStore((s) => s.showToast);

  const { bundle } = useModulesData();

  const [sourceType, setSourceType] = useState<FlashcardSourceType>('vocab');
  const [mode, setMode] = useState<FlashcardMode>('baca_ke_arti');
  const [level, setLevel] = useState<string>('Semua');
  const [tema, setTema] = useState<string>('Semua');
  const [statusFilter, setStatusFilter] = useState<FlashcardStatusFilter>('semua');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [deckOrder, setDeckOrder] = useState<FlashcardItem[] | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);
  const [sessionCounts, setSessionCounts] = useState<Record<ProgressStatus, number>>({
    belum_hafal: 0,
    ragu: 0,
    hafal: 0,
  });

  const swipeStartX = useRef<number | null>(null);

  const temaOptions = useMemo(() => {
    const set = new Set<string>();
    for (const v of bundle.vocab) set.add(v.tema);
    return ['Semua', ...Array.from(set)];
  }, [bundle.vocab]);

  const baseDeck = useMemo(
    () =>
      buildFlashcardDeck(bundle.vocab, bundle.kanji, {
        sourceType,
        mode,
        level,
        tema,
        statusFilter,
        favoritesOnly,
        bookmarkedVocabKeys,
        bookmarkedKanjiKeys,
        progressMap,
      }),
    [
      bundle.vocab,
      bundle.kanji,
      sourceType,
      mode,
      level,
      tema,
      statusFilter,
      favoritesOnly,
      bookmarkedVocabKeys,
      bookmarkedKanjiKeys,
      progressMap,
    ],
  );

  // Reset active deck when filters/source change
  useEffect(() => {
    setDeckOrder(shuffleSeed > 0 ? shuffleItems(baseDeck) : baseDeck);
    setCardIndex(0);
    setFlipped(false);
    setSessionDone(false);
  }, [sourceType, mode, level, tema, statusFilter, favoritesOnly, shuffleSeed, bundle.vocab.length, bundle.kanji.length]);

  const activeDeck = deckOrder ?? baseDeck;
  const safeIdx = Math.min(cardIndex, Math.max(0, activeDeck.length - 1));
  const currentCard = activeDeck[safeIdx];

  const handleSourceChange = (next: FlashcardSourceType) => {
    setSourceType(next);
    setMode(next === 'vocab' ? 'baca_ke_arti' : 'kanji_ke_arti');
    setTema('Semua');
  };

  const handleNext = () => {
    if (activeDeck.length === 0) return;
    if (safeIdx + 1 >= activeDeck.length) {
      setSessionDone(true);
      return;
    }
    setFlipped(false);
    setCardIndex(safeIdx + 1);
  };

  const handlePrev = () => {
    if (safeIdx <= 0) return;
    setFlipped(false);
    setCardIndex(safeIdx - 1);
  };

  // Keyboard shortcuts: Space to flip, ArrowLeft/ArrowRight to step
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleRate = (rating: ProgressStatus) => {
    if (!currentCard) return;
    reviewFlashcard(currentCard.itemType, currentCard.itemId, rating);
    setSessionCounts((prev) => ({
      ...prev,
      [rating]: prev[rating] + 1,
    }));
    const labelMap: Record<ProgressStatus, string> = {
      belum_hafal: 'Belum Hafal',
      ragu: 'Ragu-ragu',
      hafal: 'Sudah Hafal',
    };
    showToast(`📌 "${currentCard.itemId}" ditandai ${labelMap[rating]}`);
    handleNext();
  };

  const handleRestartSession = () => {
    setSessionCounts({ belum_hafal: 0, ragu: 0, hafal: 0 });
    setCardIndex(0);
    setFlipped(false);
    setSessionDone(false);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (dx < -55) handleNext();
    else if (dx > 55) handlePrev();
  };

  const modeOptions: Array<{ value: FlashcardMode; label: string }> =
    sourceType === 'vocab'
      ? [
          { value: 'baca_ke_arti', label: 'Baca → Arti' },
          { value: 'arti_ke_baca', label: 'Arti → Baca' },
        ]
      : [
          { value: 'kanji_ke_arti', label: 'Kanji → Arti' },
          { value: 'arti_ke_kanji', label: 'Arti → Kanji' },
        ];

  return (
    <AppShell showBottomNav>
      <div className="flex-1 px-4 sm:px-8 pt-4 pb-8 max-w-4xl w-full mx-auto screen-enter">
        <header className="flex items-center justify-between mb-3 md:hidden">
          <NihonGoLogo variant="default" />
          <div className="flex items-center gap-2">
            <FuriganaToggle />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Menu Kategori"
              className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi font-bold"
            >
              ☰
            </button>
          </div>
        </header>

        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-sumi">Flashcard Tenang</h1>
            <p className="text-xs sm:text-sm text-sumiMuted mt-0.5">
              Balik kartu, dengarkan suara, dan nilai pemahamanmu tanpa batas waktu atau skor.
            </p>
          </div>
          <div className="hidden md:block">
            <FuriganaToggle />
          </div>
        </div>

        {/* Source & Filter Controls */}
        <section className="p-3.5 rounded-2xl bg-rice border border-sand shadow-card space-y-3 mb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex p-1 rounded-full bg-washi border border-sand">
              <button
                type="button"
                onClick={() => handleSourceChange('vocab')}
                className={`min-h-[38px] px-4 rounded-full text-xs font-extrabold transition ${
                  sourceType === 'vocab' ? 'bg-vermilion text-[#FFFDF9]' : 'text-sumiMuted'
                }`}
              >
                Kosakata
              </button>
              <button
                type="button"
                onClick={() => handleSourceChange('kanji')}
                className={`min-h-[38px] px-4 rounded-full text-xs font-extrabold transition ${
                  sourceType === 'kanji' ? 'bg-vermilion text-[#FFFDF9]' : 'text-sumiMuted'
                }`}
              >
                Kanji
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {modeOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setMode(opt.value)}
                  className={`min-h-[38px] px-3 rounded-full text-xs font-bold border transition ${
                    mode === opt.value
                      ? 'bg-sumi text-rice border-sumi'
                      : 'bg-washi border-sand text-sumiMuted'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <select
              aria-label="Filter level flashcard"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="min-h-[40px] px-3 rounded-full bg-washi border border-sand text-xs font-bold text-sumi"
            >
              {ALL_LEVEL_CODES.map((l) => (
                <option key={l} value={l}>
                  Level: {l}
                </option>
              ))}
            </select>

            {sourceType === 'vocab' && (
              <select
                aria-label="Filter tema flashcard"
                value={tema}
                onChange={(e) => setTema(e.target.value)}
                className="min-h-[40px] px-3 rounded-full bg-washi border border-sand text-xs font-bold text-sumi"
              >
                {temaOptions.map((t) => (
                  <option key={t} value={t}>
                    Tema: {t}
                  </option>
                ))}
              </select>
            )}

            <select
              aria-label="Filter status flashcard"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as FlashcardStatusFilter)}
              className="min-h-[40px] px-3 rounded-full bg-washi border border-sand text-xs font-bold text-sumi"
            >
              <option value="semua">Status: Semua</option>
              <option value="belum_hafal">Belum Hafal</option>
              <option value="ragu">Ragu-ragu</option>
              <option value="hafal">Sudah Hafal</option>
            </select>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFavoritesOnly((v) => !v)}
                className={`flex-1 min-h-[40px] px-3 rounded-full text-xs font-bold border transition ${
                  favoritesOnly
                    ? 'bg-torii/10 border-torii text-torii'
                    : 'bg-washi border-sand text-sumiMuted'
                }`}
              >
                {favoritesOnly ? '🔖 Favorit' : 'Semua Sumber'}
              </button>
              <button
                type="button"
                onClick={() => setShuffleSeed((s) => s + 1)}
                aria-label="Acak urutan kartu"
                className="min-w-[44px] min-h-[40px] rounded-full bg-washi border border-sand text-xs font-bold text-sumi hover:border-vermilion"
              >
                🔀
              </button>
            </div>
          </div>
        </section>

        {/* Card Stage */}
        {activeDeck.length === 0 ? (
          <div className="p-8 rounded-3xl bg-rice border border-sand text-center max-w-md mx-auto shadow-card">
            <p className="text-3xl mb-2">🃏</p>
            <h2 className="text-base font-extrabold text-sumi">
              {level !== 'Semua' && level !== 'N5'
                ? `Kartu ${level} Segera Hadir`
                : 'Tidak ada kartu pada filter ini'}
            </h2>
            <p className="text-xs text-sumiMuted mt-1">
              Ubah filter status atau sumber kartu untuk memulai sesi latihan.
            </p>
          </div>
        ) : sessionDone ? (
          <section className="p-6 sm:p-8 rounded-[28px] bg-rice border-2 border-torii text-center max-w-lg mx-auto shadow-card space-y-4">
            <span className="text-sm font-jp font-black text-vermilion">お疲れさま！</span>
            <h2 className="text-2xl font-extrabold text-sumi">Sesi Flashcard Selesai</h2>
            <p className="text-xs sm:text-sm text-sumiMuted">
              Semua penilaianmu telah tersimpan untuk penjadwalan ulasan berikutnya.
            </p>
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-2xl bg-washi border border-sand">
                <span className="text-lg font-black text-sumi">{sessionCounts.belum_hafal}</span>
                <p className="text-[11px] font-bold text-sumiMuted">Belum Hafal</p>
              </div>
              <div className="p-3 rounded-2xl bg-washi border border-persimmon/40">
                <span className="text-lg font-black text-torii">{sessionCounts.ragu}</span>
                <p className="text-[11px] font-bold text-sumiMuted">Ragu-ragu</p>
              </div>
              <div className="p-3 rounded-2xl bg-torii/10 border border-torii">
                <span className="text-lg font-black text-torii">{sessionCounts.hafal}</span>
                <p className="text-[11px] font-bold text-torii">Sudah Hafal</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleRestartSession}
                className="flex-1 min-h-[46px] rounded-full bg-jp-gradient text-[#FFFDF9] text-xs font-extrabold"
              >
                Ulangi Sesi
              </button>
              <button
                type="button"
                onClick={() => navigate('/koleksi')}
                className="flex-1 min-h-[46px] rounded-full bg-washi border border-sand text-sumi text-xs font-extrabold"
              >
                Ke Koleksi Materi
              </button>
            </div>
          </section>
        ) : currentCard ? (
          <div className="max-w-lg mx-auto space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-sumiMuted px-1">
              <span>
                Kartu {safeIdx + 1} dari {activeDeck.length}
              </span>
              <span>Spasi: Balik • Panah: Geser</span>
            </div>

            {/* Interactive Flip Card */}
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Kartu flashcard ${currentCard.frontPrimary}. Ketuk untuk membalik.`}
              className="cursor-pointer select-none rounded-[28px] bg-rice border-2 border-sand hover:border-vermilion shadow-card min-h-[250px] p-6 flex flex-col items-center justify-between text-center transition-transform motion-reduce:transition-none"
            >
              <div className="w-full flex items-center justify-between text-[11px] font-extrabold text-torii">
                <span className="px-2.5 py-0.5 rounded-full bg-vermilion/10">
                  {currentCard.levelCode}
                  {currentCard.tema ? ` • ${currentCard.tema}` : ''}
                </span>
                <span className="text-sumiMuted">{flipped ? 'Sisi Belakang' : 'Sisi Depan'}</span>
              </div>

              <div className="my-auto py-4 space-y-2">
                {!flipped ? (
                  <>
                    <p className="font-jp font-black text-3xl sm:text-4xl text-sumi leading-snug">
                      {currentCard.frontPrimary}
                    </p>
                    {currentCard.frontSub && (
                      <p className="text-xs sm:text-sm text-sumiMuted font-medium">
                        {currentCard.frontSub}
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <p className="font-jp font-black text-2xl sm:text-3xl text-torii leading-snug">
                      {currentCard.backPrimary}
                    </p>
                    {currentCard.backSub && (
                      <p className="text-xs sm:text-sm text-sumi font-semibold">
                        {currentCard.backSub}
                      </p>
                    )}
                    <div
                      className="pt-2 flex items-center justify-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => speakJapanese(currentCard.speechText, 1.0)}
                        className="min-h-[40px] px-3.5 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-extrabold"
                      >
                        🔊 1.0x
                      </button>
                      <button
                        type="button"
                        onClick={() => speakJapanese(currentCard.speechText, 0.7)}
                        className="min-h-[40px] px-3.5 rounded-full bg-washi border border-sand text-sumi text-xs font-extrabold"
                      >
                        🐢 0.7x
                      </button>
                    </div>
                  </>
                )}
              </div>

              <span className="text-[11px] text-sumiMuted font-semibold">
                {flipped ? 'Pilih penilaian di bawah' : 'Ketuk kartu untuk melihat jawaban'}
              </span>
            </div>

            {/* Self-Assessment Rating Buttons */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleRate('belum_hafal')}
                className="min-h-[48px] py-2.5 px-2 rounded-2xl bg-rice border-2 border-sand hover:border-torii text-xs font-extrabold text-sumi transition"
              >
                Belum Hafal
              </button>
              <button
                type="button"
                onClick={() => handleRate('ragu')}
                className="min-h-[48px] py-2.5 px-2 rounded-2xl bg-persimmon/15 border-2 border-persimmon text-xs font-extrabold text-torii transition"
              >
                Ragu-ragu
              </button>
              <button
                type="button"
                onClick={() => handleRate('hafal')}
                className="min-h-[48px] py-2.5 px-2 rounded-2xl bg-jp-gradient text-[#FFFDF9] text-xs font-extrabold shadow-sm transition"
              >
                Sudah Hafal
              </button>
            </div>

            {/* Prev / Next Navigation */}
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={handlePrev}
                className="min-h-[44px] px-4 rounded-full bg-rice border border-sand text-xs font-bold text-sumi disabled:opacity-40"
              >
                ← Sebelumnya
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[44px] px-4 rounded-full bg-rice border border-sand text-xs font-bold text-torii"
              >
                Lewati →
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </AppShell>
  );
}
