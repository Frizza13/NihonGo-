import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { JapaneseArtwork } from '@/components/brand/JapaneseArtwork';
import { useModulesData } from '@/hooks/useCurriculumData';
import { useAppStore } from '@/stores/useAppStore';

export function SelesaiScreen() {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const showToast = useAppStore((s) => s.showToast);
  const completedIds = useAppStore((s) => s.completedIds);
  const { modules } = useModulesData();

  const mod = modules.find((m) => m.id === id) ?? modules[0];
  const state = (location.state as { viewedCount?: number; totalCount?: number } | null) ?? {};

  const handleShare = () => {
    showToast('📋 Tautan progres belajar disalin!');
  };

  return (
    <AppShell>
      <div className="flex-1 px-6 pt-4 pb-8 max-w-2xl w-full mx-auto flex flex-col items-center justify-between text-center screen-enter">
        <div className="w-full flex justify-start md:hidden">
          <NihonGoLogo variant="default" />
        </div>

        <div className="my-auto flex flex-col items-center py-6">
          <span className="text-sm font-black font-jp text-vermilion tracking-widest">
            おめでとう！
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-sumi tracking-tight mt-0.5">
            HORE!
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-sumiMuted max-w-[320px] leading-relaxed">
            Kamu sudah menyelesaikan materi
            <br />
            <strong className="text-sumi text-sm sm:text-base">
              {mod?.title ?? 'Materi NihonGo!'}
            </strong>
          </p>

          <div className="mt-3 px-4 py-2 rounded-2xl bg-rice border border-sand text-xs font-semibold text-sumiMuted">
            {state.viewedCount
              ? `${state.viewedCount}/${state.totalCount ?? state.viewedCount} bagian dipelajari • `
              : ''}
            Total {completedIds.length} modul selesai tercatat hari ini
          </div>

          <div className="w-44 h-40 my-5 rounded-[28px] overflow-hidden border-2 border-vermilion/30 shadow-md">
            <JapaneseArtwork type="daruma-win" />
          </div>

          <div className="w-full max-w-[290px] space-y-2.5">
            <button
              type="button"
              onClick={() => navigate('/koleksi')}
              className="w-full min-h-[48px] py-3.5 rounded-full bg-jp-gradient text-[#FFFDF9] font-extrabold text-xs sm:text-sm tracking-wide shadow-md hover:opacity-95 transition"
            >
              Kembali Ke Daftar Materi
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="w-full min-h-[48px] py-3.5 rounded-full bg-sumi text-rice font-extrabold text-xs sm:text-sm tracking-wide hover:opacity-90 transition"
            >
              Bagikan Progres
            </button>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => navigate('/favorit')}
                className="min-h-[46px] py-3 rounded-full bg-rice border-2 border-vermilion text-torii font-extrabold text-xs flex items-center justify-center gap-1.5 hover:bg-vermilion/5 transition"
              >
                <span>❤️</span> <span>Favorit</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/flashcard')}
                className="min-h-[46px] py-3 rounded-full bg-rice border-2 border-sumi/25 text-sumi font-extrabold text-xs flex items-center justify-center gap-1.5 hover:border-vermilion transition"
              >
                <span>🃏</span> <span>Flashcard</span>
              </button>
            </div>
          </div>
        </div>

        <div className="h-2" />
      </div>
    </AppShell>
  );
}
