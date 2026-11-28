import { useEffect } from 'react';
import { useModulesData } from '@/hooks/useCurriculumData';
import { speakJapanese } from '@/lib/audio/speech';
import { useAppStore } from '@/stores/useAppStore';

export function HankoPopover() {
  const activeKanjiKey = useAppStore((s) => s.activeKanjiKey);
  const closeKanjiPopover = useAppStore((s) => s.closeKanjiPopover);
  const bookmarkedKanjiKeys = useAppStore((s) => s.bookmarkedKanjiKeys);
  const toggleKanjiBookmark = useAppStore((s) => s.toggleKanjiBookmark);
  const showToast = useAppStore((s) => s.showToast);

  const { kanjiDictionary } = useModulesData();

  useEffect(() => {
    if (!activeKanjiKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeKanjiPopover();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeKanjiKey, closeKanjiPopover]);

  if (!activeKanjiKey) return null;
  const entry = kanjiDictionary[activeKanjiKey];
  if (!entry) return null;

  const isBookmarked = bookmarkedKanjiKeys.includes(entry.kanji);

  const handleSpeak = () => {
    speakJapanese(entry.kanji, 0.9);
    showToast(`🔊 Memutar suara "${entry.kanji}"`);
  };

  const handleBookmark = () => {
    toggleKanjiBookmark(entry.kanji);
    showToast(
      !isBookmarked
        ? `🔖 Kanji "${entry.kanji}" disimpan ke Bookmark`
        : `Kanji "${entry.kanji}" dihapus dari Bookmark`,
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-3 sm:p-4"
      onClick={closeKanjiPopover}
      role="dialog"
      aria-modal="true"
      aria-label={`Detail Kanji ${entry.kanji}`}
    >
      <div
        className="w-full max-w-md bg-rice rounded-[28px] border-2 border-torii shadow-popover p-5 screen-enter pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            {/* Hanko Stamp Styled Kanji Box */}
            <div className="w-16 h-16 rounded-2xl bg-jp-gradient text-[#FFFDF9] flex flex-col items-center justify-center shadow-md border-2 border-[#FFE0B2] shrink-0">
              <span className="text-3xl font-black font-jp leading-none">{entry.kanji}</span>
              <span className="text-[9px] font-bold uppercase tracking-wider mt-1 opacity-90">
                {entry.level}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-torii">
                Detail Kanji • {entry.strokes} Coretan
              </span>
              <h4 className="text-lg font-extrabold text-sumi leading-tight">{entry.meaning}</h4>
              <p className="text-xs font-semibold text-sumiMuted mt-0.5">
                Cara baca: <span className="text-vermilion font-bold">{entry.furigana}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeKanjiPopover}
            aria-label="Tutup detail kanji"
            className="min-w-[44px] min-h-[44px] rounded-full bg-washi border border-sand text-sumi font-bold text-sm hover:bg-vermilion hover:text-[#FFFDF9] transition flex items-center justify-center shrink-0"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mt-4 text-xs">
          <div className="p-3 rounded-xl bg-washi border border-sand">
            <span className="text-[10px] font-bold uppercase text-sumiMuted block">
              Onyomi (音読み)
            </span>
            <span className="font-bold text-sumi font-jp mt-0.5 block">{entry.onyomi}</span>
          </div>
          <div className="p-3 rounded-xl bg-washi border border-sand">
            <span className="text-[10px] font-bold uppercase text-sumiMuted block">
              Kunyomi (訓読み)
            </span>
            <span className="font-bold text-sumi font-jp mt-0.5 block">{entry.kunyomi}</span>
          </div>
        </div>

        <div className="mt-3 p-3 rounded-xl bg-sand/45 border border-sand flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase text-sumiMuted block">
              Contoh Kata (Jukugo)
            </span>
            <span className="text-xs font-bold text-sumi">{entry.example}</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleBookmark}
              aria-label={isBookmarked ? 'Hapus bookmark kanji' : 'Simpan kanji ke bookmark'}
              aria-pressed={isBookmarked}
              className={`min-w-[44px] min-h-[44px] px-3 rounded-xl border text-xs font-bold transition ${
                isBookmarked
                  ? 'bg-torii/10 border-torii text-torii'
                  : 'bg-rice border-sand text-sumi hover:border-vermilion'
              }`}
            >
              {isBookmarked ? '🔖' : '📑'}
            </button>
            <button
              type="button"
              onClick={handleSpeak}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-vermilion text-[#FFFDF9] text-xs font-bold shadow-sm hover:bg-torii transition shrink-0"
            >
              🔊 Suara
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
