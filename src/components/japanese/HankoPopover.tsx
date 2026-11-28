import { useEffect, useRef } from 'react';
import { useModulesData } from '@/hooks/useCurriculumData';
import { speakJapanese } from '@/lib/audio/speech';
import { useAppStore } from '@/stores/useAppStore';

interface HankoPopoverProps {
  onNavigate?: (path: string) => void;
}

export function HankoPopover({ onNavigate }: HankoPopoverProps = {}) {
  const activePopover = useAppStore((s) => s.activePopover);
  const closePopover = useAppStore((s) => s.closePopover);
  const bookmarkedKanjiKeys = useAppStore((s) => s.bookmarkedKanjiKeys);
  const bookmarkedVocabKeys = useAppStore((s) => s.bookmarkedVocabKeys);
  const toggleKanjiBookmark = useAppStore((s) => s.toggleKanjiBookmark);
  const toggleVocabBookmark = useAppStore((s) => s.toggleVocabBookmark);
  const showToast = useAppStore((s) => s.showToast);

  const { kanjiDictionary, bundle } = useModulesData();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activePopover) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePopover();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePopover, closePopover]);

  if (!activePopover) return null;

  const kanjiEntry =
    activePopover.type === 'kanji'
      ? kanjiDictionary[activePopover.id]
      : kanjiDictionary[activePopover.id[0] ?? ''];

  const vocabEntry =
    activePopover.type === 'vocab'
      ? bundle.vocab.find((v) => v.kata === activePopover.id)
      : undefined;

  const isVocabMode = Boolean(vocabEntry && activePopover.type === 'vocab');
  const isKanjiMode = Boolean(kanjiEntry && !isVocabMode);
  const notFound = !isVocabMode && !isKanjiMode;

  const displayChar = isVocabMode
    ? vocabEntry!.kata
    : isKanjiMode
      ? kanjiEntry!.kanji
      : activePopover.fallbackText || activePopover.id;

  const isBookmarked = isVocabMode
    ? bookmarkedVocabKeys.includes(vocabEntry!.kata)
    : isKanjiMode
      ? bookmarkedKanjiKeys.includes(kanjiEntry!.kanji)
      : false;

  const handleBookmark = () => {
    if (isVocabMode && vocabEntry) {
      toggleVocabBookmark(vocabEntry.kata);
      showToast(
        !isBookmarked
          ? `🔖 "${vocabEntry.kata}" disimpan ke Bookmark`
          : `"${vocabEntry.kata}" dihapus dari Bookmark`,
      );
    } else if (isKanjiMode && kanjiEntry) {
      toggleKanjiBookmark(kanjiEntry.kanji);
      showToast(
        !isBookmarked
          ? `🔖 Kanji "${kanjiEntry.kanji}" disimpan ke Bookmark`
          : `Kanji "${kanjiEntry.kanji}" dihapus dari Bookmark`,
      );
    }
  };

  const handleSpeak = () => {
    const txt = isVocabMode ? vocabEntry!.kana_reading : displayChar;
    speakJapanese(txt, 0.9);
    showToast(`🔊 Memutar suara "${displayChar}"`);
  };

  const handleGoDetail = () => {
    closePopover();
    const dest =
      isVocabMode && vocabEntry
        ? `/kotoba/${encodeURIComponent(vocabEntry.kata)}`
        : isKanjiMode && kanjiEntry
          ? `/kanji/${encodeURIComponent(kanjiEntry.kanji)}`
          : null;
    if (!dest) return;
    if (onNavigate) {
      onNavigate(dest);
    } else {
      window.location.assign(dest);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-3 sm:p-4"
      onClick={closePopover}
      role="dialog"
      aria-modal="true"
      aria-label={`Detail ${displayChar}`}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md max-h-[88vh] overflow-y-auto bg-rice rounded-[28px] border-2 border-torii shadow-popover p-5 screen-enter pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            {/* Hanko Stamp Box */}
            <div className="w-16 h-16 rounded-2xl bg-jp-gradient text-[#FFFDF9] flex flex-col items-center justify-center shadow-md border-2 border-[#FFE0B2] shrink-0 px-1 text-center">
              <span
                className={`font-black font-jp leading-none ${
                  [...displayChar].length > 2 ? 'text-lg' : 'text-3xl'
                }`}
              >
                {displayChar}
              </span>
              {(isKanjiMode || isVocabMode) && (
                <span className="text-[9px] font-bold uppercase tracking-wider mt-1 opacity-90">
                  {isVocabMode ? vocabEntry!.level_code : kanjiEntry!.level}
                </span>
              )}
            </div>

            <div className="min-w-0">
              {notFound ? (
                <>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-sumiMuted">
                    Info Kamus
                  </span>
                  <h4 className="text-base font-extrabold text-sumi leading-tight">
                    Belum ada di kamus
                  </h4>
                  <p className="text-xs text-sumiMuted mt-0.5">
                    Entri untuk &ldquo;{displayChar}&rdquo; belum tersedia di data saat ini.
                  </p>
                </>
              ) : isVocabMode && vocabEntry ? (
                <>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-torii">
                    Kosakata • {vocabEntry.jenis_kata}
                  </span>
                  <h4 className="text-lg font-extrabold text-sumi leading-tight">
                    {vocabEntry.arti_id}
                  </h4>
                  <p className="text-xs font-semibold text-sumiMuted mt-0.5">
                    Baca:{' '}
                    <span className="text-vermilion font-bold font-jp">
                      {vocabEntry.kana_reading}
                    </span>{' '}
                    ({vocabEntry.romaji})
                  </p>
                </>
              ) : kanjiEntry ? (
                <>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-torii">
                    Detail Kanji • {kanjiEntry.strokes} Coretan
                  </span>
                  <h4 className="text-lg font-extrabold text-sumi leading-tight">
                    {kanjiEntry.meaning}
                  </h4>
                  <p className="text-xs font-semibold text-sumiMuted mt-0.5">
                    Cara baca: <span className="text-vermilion font-bold">{kanjiEntry.furigana}</span>
                  </p>
                </>
              ) : null}
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={closePopover}
            aria-label="Tutup detail kanji"
            className="min-w-[44px] min-h-[44px] rounded-full bg-washi border border-sand text-sumi font-bold text-sm hover:bg-vermilion hover:text-[#FFFDF9] transition flex items-center justify-center shrink-0"
          >
            ✕
          </button>
        </div>

        {isKanjiMode && kanjiEntry && (
          <div className="grid grid-cols-2 gap-2.5 mt-4 text-xs">
            <div className="p-3 rounded-xl bg-washi border border-sand">
              <span className="text-[10px] font-bold uppercase text-sumiMuted block">
                Onyomi (カタカナ)
              </span>
              <span className="font-bold text-torii font-jp mt-0.5 block">{kanjiEntry.onyomi}</span>
            </div>
            <div className="p-3 rounded-xl bg-washi border border-sand">
              <span className="text-[10px] font-bold uppercase text-sumiMuted block">
                Kunyomi (ひらがな)
              </span>
              <span className="font-bold text-sumi font-jp mt-0.5 block">{kanjiEntry.kunyomi}</span>
            </div>
          </div>
        )}

        {isVocabMode && vocabEntry?.contoh_kalimat[0] && (
          <div className="mt-4 p-3 rounded-xl bg-washi border border-sand text-xs">
            <span className="text-[10px] font-bold uppercase text-sumiMuted block">
              Contoh Kalimat
            </span>
            <p className="font-jp font-bold text-sumi mt-0.5">{vocabEntry.contoh_kalimat[0].jp}</p>
            <p className="text-sumiMuted mt-0.5">{vocabEntry.contoh_kalimat[0].id}</p>
          </div>
        )}

        <div className="mt-3 p-3 rounded-xl bg-sand/45 border border-sand flex items-center justify-between gap-2">
          <div className="min-w-0">
            {isKanjiMode && kanjiEntry && (
              <>
                <span className="text-[10px] font-bold uppercase text-sumiMuted block">
                  Contoh Kata (Jukugo)
                </span>
                <span className="text-xs font-bold text-sumi">{kanjiEntry.example}</span>
              </>
            )}
            {isVocabMode && vocabEntry && (
              <>
                <span className="text-[10px] font-bold uppercase text-sumiMuted block">Tema</span>
                <span className="text-xs font-bold text-sumi">{vocabEntry.tema}</span>
              </>
            )}
            {notFound && (
              <span className="text-xs font-semibold text-sumiMuted">
                Putar pelafalan karakter ini
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!notFound && (
              <button
                type="button"
                onClick={handleBookmark}
                aria-label={isBookmarked ? 'Hapus bookmark' : 'Simpan ke bookmark'}
                aria-pressed={isBookmarked}
                className={`min-w-[44px] min-h-[44px] px-3 rounded-xl border text-xs font-bold transition ${
                  isBookmarked
                    ? 'bg-torii/10 border-torii text-torii'
                    : 'bg-rice border-sand text-sumi hover:border-vermilion'
                }`}
              >
                {isBookmarked ? '🔖' : '📑'}
              </button>
            )}
            <button
              type="button"
              onClick={handleSpeak}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-vermilion text-[#FFFDF9] text-xs font-bold shadow-sm hover:bg-torii transition shrink-0"
            >
              🔊 Suara
            </button>
          </div>
        </div>

        {!notFound && (
          <button
            type="button"
            onClick={handleGoDetail}
            className="mt-3 w-full min-h-[44px] py-2.5 rounded-full bg-washi border border-vermilion/40 text-torii text-xs font-extrabold hover:bg-vermilion/5 transition"
          >
            Lihat detail lengkap →
          </button>
        )}
      </div>
    </div>
  );
}
