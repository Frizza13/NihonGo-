import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { localRepository } from '@/services/storage/localRepository';
import { getSupabaseRepositoryIfReady } from '@/services/storage/repositoryProvider';
import { useAppStore } from '@/stores/useAppStore';

export function GuestMergeModal() {
  const queryClient = useQueryClient();
  const pendingMergeUserId = useAppStore((s) => s.pendingMergeUserId);
  const setPendingMergeUserId = useAppStore((s) => s.setPendingMergeUserId);
  const showToast = useAppStore((s) => s.showToast);

  const [isMerging, setIsMerging] = useState(false);

  if (!pendingMergeUserId) return null;

  const handleMerge = async () => {
    const repo = getSupabaseRepositoryIfReady(pendingMergeUserId);
    if (!repo) {
      setPendingMergeUserId(null);
      return;
    }

    setIsMerging(true);
    try {
      const snapshot = await localRepository.exportGuestSnapshot();
      await repo.mergeFromGuestSnapshot(snapshot);
      await queryClient.invalidateQueries();
      showToast('✨ Progres tamu berhasil digabungkan ke akun Anda!');
      setPendingMergeUserId(null);
    } catch {
      showToast('Gagal menggabungkan progres. Data lokal tetap aman.');
    } finally {
      setIsMerging(false);
    }
  };

  const handleSkip = async () => {
    await localRepository.markGuestSyncedForUser(pendingMergeUserId);
    setPendingMergeUserId(null);
    showToast('Progres lokal dibiarkan terpisah.');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="merge-dialog-title"
    >
      <div className="bg-rice border-2 border-torii rounded-[28px] max-w-md w-full p-6 shadow-popover screen-enter">
        <span className="inline-block px-3 py-1 rounded-full bg-vermilion/10 text-torii text-[11px] font-extrabold uppercase tracking-wider">
          Sinkronisasi Mode Tamu
        </span>
        <h2 id="merge-dialog-title" className="mt-3 text-xl font-extrabold text-sumi">
          Gabungkan progres tamu ke akun?
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-sumiMuted leading-relaxed">
          Kami menemukan progres belajar, favorit, atau kartu hafalan dari sesi Mode Tamu di
          perangkat ini. Apakah ingin digabungkan ke akun Anda tanpa menghapus data cloud?
        </p>

        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            disabled={isMerging}
            onClick={handleMerge}
            className="flex-1 min-h-[46px] px-5 py-3 rounded-full bg-jp-gradient text-[#FFFDF9] text-xs sm:text-sm font-extrabold shadow-md hover:opacity-95 disabled:opacity-60 transition"
          >
            {isMerging ? 'Menggabungkan...' : 'Ya, Gabungkan Progres'}
          </button>
          <button
            type="button"
            disabled={isMerging}
            onClick={handleSkip}
            className="min-h-[46px] px-5 py-3 rounded-full bg-washi border border-sand text-sumi text-xs sm:text-sm font-bold hover:border-vermilion transition"
          >
            Biarkan Terpisah
          </button>
        </div>
      </div>
    </div>
  );
}
