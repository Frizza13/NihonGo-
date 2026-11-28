import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { JapaneseArtwork } from '@/components/brand/JapaneseArtwork';
import { FuriganaToggle } from '@/components/japanese/FuriganaToggle';
import { InteractiveText } from '@/components/japanese/InteractiveText';
import { useModulesData } from '@/hooks/useCurriculumData';
import { speakJapanese } from '@/lib/audio/speech';
import type { InteractiveToken } from '@/lib/japanese/tokenizer';
import { useAppStore, type JpTextScale } from '@/stores/useAppStore';

const SCALE_OPTIONS: JpTextScale[] = [0.9, 1, 1.15, 1.3];

export function BelajarScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { modules } = useModulesData();

  const mod = modules.find((m) => m.id === id) ?? modules[0];
  const [pageIndex, setPageIndex] = useState(0);
  const [viewedPages, setViewedPages] = useState<number[]>([0]);

  const showFurigana = useAppStore((s) => s.showFurigana);
  const speechRate = useAppStore((s) => s.speechRate);
  const toggleSpeechRate = useAppStore((s) => s.toggleSpeechRate);
  const jpScale = useAppStore((s) => s.jpScale);
  const setJpScale = useAppStore((s) => s.setJpScale);
  const markCompleted = useAppStore((s) => s.markCompleted);
  const showToast = useAppStore((s) => s.showToast);

  const pageTokens = useMemo<InteractiveToken[]>(() => {
    if (!mod) return [];
    const total = mod.pages.length;
    const idx = Math.min(Math.max(pageIndex, 0), total - 1);
    const page = mod.pages[idx];
    return page.segments.map((seg) => ({
      teks: seg.text,
      baca: seg.furigana ?? null,
      ref_type: seg.kanjiKey ? 'kanji' : null,
      ref_id: seg.kanjiKey ?? null,
      break_after: seg.breakAfter,
    }));
  }, [mod, pageIndex]);

  if (!mod) return null;

  const total = mod.pages.length;
  const idx = Math.min(Math.max(pageIndex, 0), total - 1);
  const page = mod.pages[idx];

  const handleSpeak = () => {
    speakJapanese(page.speechText, speechRate);
    showToast(`🔊 Memutar suara Jepang (${speechRate}x)...`);
  };

  const handleToggleRate = () => {
    const nextRate = speechRate === 1.0 ? 0.7 : 1.0;
    toggleSpeechRate();
    showToast(`Kecepatan suara: ${nextRate}x`);
  };

  const cycleJpScale = () => {
    const currentIdx = SCALE_OPTIONS.indexOf(jpScale);
    const next = SCALE_OPTIONS[(currentIdx + 1) % SCALE_OPTIONS.length];
    setJpScale(next);
    showToast(`Ukuran teks Jepang: ${Math.round(next * 100)}%`);
  };

  const handlePrev = () => {
    if (idx > 0) {
      setPageIndex(idx - 1);
    } else {
      navigate(`/materi/${mod.id}`);
    }
  };

  const handleNext = () => {
    if (idx < total - 1) {
      const nextIdx = idx + 1;
      setPageIndex(nextIdx);
      setViewedPages((prev) => (prev.includes(nextIdx) ? prev : [...prev, nextIdx]));
    } else {
      markCompleted(mod.id);
      navigate(`/selesai/${mod.id}`, {
        state: { viewedCount: viewedPages.length, totalCount: total },
      });
    }
  };

  return (
    <AppShell>
      <div className="flex-1 px-4 sm:px-8 pt-4 pb-6 max-w-6xl w-full mx-auto flex flex-col gap-4 screen-enter">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
          {/* TOP / LEFT LARGE ROUNDED CARD */}
          <section className="lg:col-span-5 relative rounded-[28px] bg-rice border-2 border-sand shadow-card p-4 sm:p-5 flex flex-col justify-between min-h-[250px] lg:min-h-[380px]">
            <div className="flex items-center justify-between gap-2 z-10 flex-wrap">
              <button
                type="button"
                onClick={() => navigate(`/materi/${mod.id}`)}
                aria-label="Kembali ke Detail Materi"
                className="min-w-[44px] min-h-[44px] rounded-full bg-washi border border-sand flex items-center justify-center text-sumi font-extrabold hover:border-vermilion transition"
              >
                ←
              </button>

              <div className="flex items-center gap-1.5 flex-wrap">
                <FuriganaToggle />
                <button
                  type="button"
                  onClick={handleToggleRate}
                  aria-label="Ubah kecepatan suara"
                  className="min-h-[40px] px-3 py-1.5 rounded-full bg-washi border border-sand text-xs font-extrabold text-sumi hover:border-vermilion transition"
                >
                  🐢 {speechRate}x
                </button>
                <button
                  type="button"
                  onClick={cycleJpScale}
                  aria-label="Ubah ukuran teks Jepang"
                  className="min-h-[40px] px-2.5 py-1.5 rounded-full bg-washi border border-sand text-xs font-extrabold text-sumi hover:border-vermilion transition"
                >
                  あA
                </button>
              </div>
            </div>

            <div className="w-44 h-32 sm:w-52 sm:h-36 lg:w-64 lg:h-48 mx-auto my-4 rounded-2xl overflow-hidden">
              <JapaneseArtwork type={mod.artwork} />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-sand/60">
              <span className="text-xs font-bold text-sumiMuted truncate">{mod.shortTitle}</span>
              <button
                type="button"
                onClick={handleSpeak}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-jp-gradient text-[#FFFDF9] text-xs font-extrabold shadow-sm hover:opacity-95 active:scale-95 transition shrink-0"
              >
                <span>🔊 Dengarkan</span>
              </button>
            </div>
          </section>

          {/* BOTTOM / RIGHT LARGE ROUNDED CARD */}
          <section className="lg:col-span-7 rounded-[28px] bg-rice border-2 border-sand shadow-card p-4 sm:p-6 flex flex-col justify-between lg:min-h-[380px]">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-vermilion/10 text-torii text-[11px] font-extrabold">
                  💡 Klik Kanji/kata bergaris putus untuk arti
                </span>
                <span className="text-xs font-bold text-sumiMuted shrink-0">{mod.level}</span>
              </div>

              <div className="mt-2 p-4 sm:p-5 rounded-2xl bg-washi/90 border border-sand">
                {pageTokens.some((t) => t.ref_type) ? (
                  <InteractiveText tokens={pageTokens} showFurigana={showFurigana} />
                ) : (
                  <InteractiveText
                    text={pageTokens.map((t) => t.teks).join('')}
                    showFurigana={showFurigana}
                  />
                )}
              </div>

              <div className="mt-4">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-sumiMuted">
                  Arti Bahasa Indonesia
                </span>
                <p className="text-sm font-bold text-sumi mt-1 leading-relaxed">
                  {page.translation}
                </p>
              </div>

              <div className="mt-3 p-3 rounded-xl bg-sand/40 border border-sand text-xs text-sumiMuted leading-relaxed">
                <strong className="text-torii">Catatan:</strong> {page.note}
              </div>
            </div>

            <div className="pt-4 mt-5 border-t border-sand flex items-center justify-between text-xs font-extrabold">
              <button
                type="button"
                onClick={handlePrev}
                className={`min-h-[44px] px-4 py-2 rounded-full transition ${
                  idx > 0 ? 'text-torii hover:bg-torii/10' : 'text-sumiMuted hover:bg-washi'
                }`}
              >
                Sebelumnya
              </button>

              <span className="px-4 py-1.5 rounded-full bg-washi border border-sand text-sumi">
                {idx + 1}/{total}
              </span>

              <button
                type="button"
                onClick={handleNext}
                className="min-h-[44px] px-5 py-2 rounded-full bg-vermilion text-[#FFFDF9] shadow-sm hover:bg-torii transition"
              >
                {idx === total - 1 ? 'Selesai ✓' : 'Selanjutnya'}
              </button>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
