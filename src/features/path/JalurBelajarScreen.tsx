import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { useModulesData } from '@/hooks/useCurriculumData';
import { buildLearningPathNodes, type PathNodeStatus } from '@/lib/japanese/learningPath';
import { useAppStore } from '@/stores/useAppStore';

function statusBadge(status: PathNodeStatus) {
  switch (status) {
    case 'selesai':
      return {
        label: 'Selesai',
        cls: 'bg-torii text-[#FFFDF9]',
      };
    case 'sedang_berjalan':
      return {
        label: 'Sedang Berjalan',
        cls: 'bg-persimmon/20 text-torii border border-persimmon/50',
      };
    case 'segera_hadir':
      return {
        label: 'Segera Hadir',
        cls: 'bg-sand/70 text-sumiMuted',
      };
    case 'belum_mulai':
    default:
      return {
        label: 'Belum Dimulai',
        cls: 'bg-washi border border-sand text-sumiMuted',
      };
  }
}

export function JalurBelajarScreen() {
  const navigate = useNavigate();
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const progressMap = useAppStore((s) => s.progressMap);
  const { bundle } = useModulesData();

  const nodes = useMemo(
    () => buildLearningPathNodes(bundle.modules, progressMap),
    [bundle.modules, progressMap],
  );

  const recommendedNode = nodes.find((n) => n.isRecommended);

  const stages = ['Hiragana', 'Katakana', 'Salam Dasar', 'JLPT N5', 'JLPT N4–N1'] as const;

  return (
    <AppShell showBottomNav>
      <div className="flex-1 px-4 sm:px-8 pt-4 pb-8 max-w-4xl w-full mx-auto screen-enter">
        <header className="flex items-center justify-between mb-4 md:hidden">
          <NihonGoLogo variant="default" />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/aksara')}
              className="min-h-[44px] px-3 rounded-full bg-rice border border-sand text-xs font-bold text-torii"
            >
              あ Aksara
            </button>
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

        <div className="mb-5">
          <span className="text-xs font-extrabold uppercase tracking-wider text-torii">
            Peta Belajar Bertahap
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-sumi mt-0.5">
            Jalur Belajar NihonGo!
          </h1>
          <p className="text-xs sm:text-sm text-sumiMuted mt-1">
            Rekomendasi urutan dari nol hingga N1. Tidak ada materi yang dikunci — kamu bebas
            melompat ke materi mana saja kapan pun.
          </p>
        </div>

        {recommendedNode && (
          <div className="mb-6 p-4 rounded-3xl bg-jp-pattern-vermilion text-[#FFFDF9] shadow-md overflow-hidden">
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFFDF9]/20 text-[10px] font-extrabold uppercase tracking-wider">
                  ✨ Lanjut di sini
                </span>
                <h2 className="text-base sm:text-lg font-extrabold mt-1">
                  {recommendedNode.title}
                </h2>
                <p className="text-xs text-[#FFFDF9]/90 mt-0.5">{recommendedNode.subtitle}</p>
              </div>
              {recommendedNode.route && (
                <button
                  type="button"
                  onClick={() => navigate(recommendedNode.route!)}
                  className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#FFFDF9] text-[#C83E2B] text-xs font-extrabold shrink-0 hover:scale-[1.02] transition"
                >
                  Buka Materi →
                </button>
              )}
            </div>
          </div>
        )}

        {/* Ordered Stages */}
        <div className="space-y-6">
          {stages.map((stage) => {
            const stageNodes = nodes.filter((n) => n.stage === stage);
            return (
              <section key={stage} className="space-y-2.5">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii px-1">
                  {stage}
                </h2>
                <div className="relative pl-5 border-l-2 border-sand space-y-3">
                  {stageNodes.map((node) => {
                    const badge = statusBadge(node.status);
                    const disabled = !node.route;
                    return (
                      <div key={node.id} className="relative">
                        {/* Timeline dot */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[27px] top-4 w-3.5 h-3.5 rounded-full border-2 border-rice ${
                            node.isRecommended
                              ? 'bg-vermilion ring-4 ring-vermilion/20'
                              : node.status === 'selesai'
                                ? 'bg-torii'
                                : node.status === 'sedang_berjalan'
                                  ? 'bg-persimmon'
                                  : 'bg-sand'
                          }`}
                        />

                        <button
                          type="button"
                          disabled={disabled}
                          onClick={() => node.route && navigate(node.route)}
                          className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition flex items-center justify-between gap-3 shadow-card ${
                            node.isRecommended
                              ? 'bg-rice border-2 border-vermilion'
                              : disabled
                                ? 'bg-rice/70 border-sand opacity-80 cursor-default'
                                : 'bg-rice border-sand hover:border-vermilion'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 mb-1">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${badge.cls}`}
                              >
                                {badge.label}
                              </span>
                              {node.isRecommended && (
                                <span className="px-2 py-0.5 rounded-full bg-vermilion text-[#FFFDF9] text-[10px] font-extrabold">
                                  Lanjut di sini
                                </span>
                              )}
                              {node.totalCount > 1 && (
                                <span className="text-[11px] font-bold text-sumiMuted">
                                  {node.completedCount}/{node.totalCount} huruf
                                </span>
                              )}
                            </div>
                            <h3 className="text-sm font-extrabold text-sumi">{node.title}</h3>
                            <p className="text-xs text-sumiMuted line-clamp-1 mt-0.5">
                              {node.subtitle}
                            </p>
                          </div>

                          {node.route && (
                            <span className="min-w-[40px] min-h-[40px] rounded-full bg-washi border border-sand text-torii flex items-center justify-center text-xs font-bold shrink-0">
                              →
                            </span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
