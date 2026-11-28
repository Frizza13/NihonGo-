import type { MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { LearningModule } from '@/types/prototype';
import { JapaneseArtwork } from '@/components/brand/JapaneseArtwork';
import { useAppStore } from '@/stores/useAppStore';

interface ModuleCardProps {
  module: LearningModule;
  showHeart?: boolean;
}

export function ModuleCard({ module, showHeart = true }: ModuleCardProps) {
  const navigate = useNavigate();
  const favoriteIds = useAppStore((s) => s.favoriteIds);
  const completedIds = useAppStore((s) => s.completedIds);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const recordHistory = useAppStore((s) => s.recordHistory);
  const showToast = useAppStore((s) => s.showToast);

  const isFavorite = favoriteIds.includes(module.id);
  const isCompleted = completedIds.includes(module.id);

  const handleOpen = () => {
    recordHistory(module.id);
    navigate(`/materi/${module.id}`);
  };

  const handleFavorite = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    toggleFavorite(module.id);
    showToast(
      !isFavorite
        ? `❤️ "${module.shortTitle}" disimpan ke Favorit`
        : `💔 Dihapus dari Favorit`,
    );
  };

  return (
    <article
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Buka materi ${module.title}`}
      className="group cursor-pointer rounded-[22px] overflow-hidden border-2 border-vermilion/85 bg-vermilion shadow-card hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-torii focus-visible:ring-offset-2"
    >
      {/* Top Square Japanese Artwork Box */}
      <div className="relative aspect-[1.08/1] bg-rice overflow-hidden">
        <JapaneseArtwork type={module.artwork} />
        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-rice/95 border border-sand text-[10px] font-extrabold text-torii shadow-sm">
          {module.level}
        </span>
        {isCompleted && (
          <span className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded-full bg-sumi/85 text-rice text-[10px] font-bold">
            ✓ Selesai
          </span>
        )}
        {showHeart && (
          <button
            type="button"
            onClick={handleFavorite}
            className="absolute top-1.5 right-1.5 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition group/fav"
            aria-label={
              isFavorite
                ? `Hapus ${module.shortTitle} dari favorit`
                : `Simpan ${module.shortTitle} ke favorit`
            }
            aria-pressed={isFavorite}
          >
            <span className="w-8 h-8 rounded-full bg-rice/95 border border-sand flex items-center justify-center text-xs shadow-sm group-hover/fav:scale-110 transition">
              {isFavorite ? '❤️' : '🤍'}
            </span>
          </button>
        )}
      </div>

      {/* Bottom Solid Vermilion Strip (Faithful to Prototype) */}
      <div className="bg-vermilion px-3 py-2.5 text-[#FFFDF9] flex-1 flex flex-col justify-between">
        <h3 className="font-bold text-xs sm:text-[13px] leading-snug line-clamp-2">
          {module.title}
        </h3>
        <div className="mt-2 flex items-center justify-between text-[10px] sm:text-[11px] text-[#FFFDF9]/90 font-semibold">
          <span>{module.category}</span>
          <span>{module.partsCount} Bagian →</span>
        </div>
      </div>
    </article>
  );
}
