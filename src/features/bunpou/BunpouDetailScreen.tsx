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
  { value: 'belum_hafal', label: 'Belum' },
  { value: 'ragu', label: 'Ragu-ragu' },
  { value: 'hafal', label: 'Paham' },
];

export function BunpouDetailScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const decoded = id ? decodeURIComponent(id) : '';

  const { bundle } = useModulesData();
  const progressMap = useAppStore((s) => s.progressMap);
  const setItemProgress = useAppStore((s) => s.setItemProgress);
  const showToast = useAppStore((s) => s.showToast);

  const grammar = useMemo(
    () => bundle.grammar.find((g) => g.judul === decoded),
    [bundle.grammar, decoded],
  );

  const relatedGrammars = useMemo(() => {
    if (!grammar) return [];
    const currentIdx = bundle.grammar.indexOf(grammar);
    return bundle.grammar
      .filter((g, idx) => g.judul !== grammar.judul && Math.abs(idx - currentIdx) <= 2)
      .slice(0, 3);
  }, [bundle.grammar, grammar]);

  if (!grammar) {
    return (
      <AppShell>
        <div className="flex-1 px-5 py-10 max-w-xl mx-auto text-center">
          <p className="text-3xl mb-2">📐</p>
          <h1 className="text-lg font-extrabold text-sumi">Pola Bunpou tidak ditemukan</h1>
          <button
            type="button"
            onClick={() => navigate('/bunpou')}
            className="mt-4 min-h-[44px] px-5 py-2 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-bold"
          >
            ← Kembali ke Bunpou
          </button>
        </div>
      </AppShell>
    );
  }

  const status: ProgressStatus = progressMap[`grammar:${grammar.judul}`] ?? 'belum_hafal';

  return (
    <AppShell>
      <div className="flex-1 px-4 sm:px-8 pt-4 pb-8 max-w-4xl w-full mx-auto space-y-5 screen-enter">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('/bunpou')}
            aria-label="Kembali ke Bunpou"
            className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi font-extrabold hover:border-vermilion transition"
          >
            ←
          </button>
          <FuriganaToggle />
        </div>

        {/* Formula Card */}
        <section className="p-5 sm:p-6 rounded-[28px] bg-rice border-2 border-sand shadow-card space-y-4">
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-vermilion text-[#FFFDF9] text-[10px] font-extrabold">
              {grammar.level_code}
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-sumi mt-2">{grammar.judul}</h1>
          </div>

          <div className="p-4 rounded-2xl bg-jp-pattern-vermilion text-[#FFFDF9] shadow-sm overflow-hidden">
            <div className="relative z-10">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FFFDF9]/85 block">
                Rumus Pola
              </span>
              <p className="font-jp text-lg sm:text-xl font-black mt-1">「{grammar.pola}」</p>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-sumiMuted">
              Penjelasan
            </h2>
            <p className="text-sm text-sumi mt-1 leading-relaxed">{grammar.penjelasan}</p>
          </div>

          <div className="pt-3 border-t border-sand">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-sumiMuted block mb-2">
              Status Pemahaman
            </span>
            <div className="grid grid-cols-3 gap-2 max-w-md">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setItemProgress('grammar', grammar.judul, opt.value);
                    showToast(`📐 ${grammar.judul}: ${opt.label}`);
                  }}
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

        {/* Example Sentences */}
        <section className="p-5 rounded-2xl bg-rice border border-sand shadow-card space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii">
            Contoh Kalimat (Klik Kanji/Kata untuk Arti)
          </h2>
          {grammar.contoh.map((ex, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-washi border border-sand space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <InteractiveText text={ex.jp} className="text-base sm:text-lg" />
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => speakJapanese(ex.kana, 1.0)}
                    aria-label="Dengarkan 1.0x"
                    className="min-w-[40px] min-h-[40px] rounded-full bg-rice border border-sand text-xs"
                  >
                    🔊
                  </button>
                  <button
                    type="button"
                    onClick={() => speakJapanese(ex.kana, 0.7)}
                    aria-label="Dengarkan 0.7x"
                    className="min-w-[40px] min-h-[40px] rounded-full bg-rice border border-sand text-xs"
                  >
                    🐢
                  </button>
                </div>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-sumi">{ex.id}</p>
            </div>
          ))}
        </section>

        {/* Comparison Section */}
        <section className="p-5 rounded-2xl bg-rice border border-sand shadow-card space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii">
            Bandingkan dengan Pola Mirip
          </h2>
          {grammar.perbandingan && (
            <div className="p-3.5 rounded-xl bg-sand/40 border border-sand text-xs sm:text-sm text-sumi leading-relaxed">
              {grammar.perbandingan}
            </div>
          )}

          {relatedGrammars.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-sand text-sumiMuted">
                    <th className="py-2 pr-3 font-extrabold">Pola</th>
                    <th className="py-2 pr-3 font-extrabold">Fungsi Singkat</th>
                    <th className="py-2 font-extrabold">Lihat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand/60">
                  <tr className="bg-vermilion/5">
                    <td className="py-2.5 pr-3 font-jp font-extrabold text-torii">
                      {grammar.pola}
                    </td>
                    <td className="py-2.5 pr-3 text-sumi">{grammar.judul}</td>
                    <td className="py-2.5 font-bold text-sumiMuted">Sedang dibuka</td>
                  </tr>
                  {relatedGrammars.map((rg) => (
                    <tr key={rg.judul}>
                      <td className="py-2.5 pr-3 font-jp font-bold text-sumi">{rg.pola}</td>
                      <td className="py-2.5 pr-3 text-sumiMuted">{rg.judul}</td>
                      <td className="py-2.5">
                        <button
                          type="button"
                          onClick={() => navigate(`/bunpou/${encodeURIComponent(rg.judul)}`)}
                          className="font-extrabold text-torii hover:underline"
                        >
                          Buka →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
