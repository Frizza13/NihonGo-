import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { JapaneseArtwork } from '@/components/brand/JapaneseArtwork';
import { useModulesData } from '@/hooks/useCurriculumData';
import { speakJapanese } from '@/lib/audio/speech';
import type { ProgressStatus } from '@/services/storage/types';
import { useAppStore } from '@/stores/useAppStore';

const STATUS_OPTIONS: Array<{ value: ProgressStatus; label: string }> = [
  { value: 'belum_hafal', label: 'Belum Hafal' },
  { value: 'ragu', label: 'Ragu-ragu' },
  { value: 'hafal', label: 'Sudah Hafal' },
];

export function DetailMateriScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const favoriteIds = useAppStore((s) => s.favoriteIds);
  const progressMap = useAppStore((s) => s.progressMap);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const setItemProgress = useAppStore((s) => s.setItemProgress);
  const showToast = useAppStore((s) => s.showToast);

  const { modules, bundle } = useModulesData();
  const mod = modules.find((m) => m.id === id) ?? modules[0];

  const moduleItemsPreview = useMemo(() => {
    if (!mod) return [];
    if (mod.category === 'Kotoba') {
      const matched = bundle.vocab.filter((v) => v.module_slug === mod.id);
      return matched.slice(0, 10).map((v) => ({
        title: v.kata,
        sub: `${v.kana_reading} • ${v.arti_id}`,
        speech: v.kana_reading,
        route: `/kotoba/${encodeURIComponent(v.kata)}`,
      }));
    }
    if (mod.category === 'Bunpou') {
      const matched = bundle.grammar.filter((g) => g.module_slug === mod.id);
      return matched.slice(0, 10).map((g) => ({
        title: g.judul,
        sub: g.pola,
        speech: g.contoh[0]?.kana ?? '',
        route: `/bunpou/${encodeURIComponent(g.judul)}`,
      }));
    }
    if (mod.category === 'Kanji') {
      const level = mod.level.replace('JLPT ', '');
      const matched = bundle.kanji.filter((k) => k.level_code === level);
      return matched.slice(0, 10).map((k) => ({
        title: k.karakter,
        sub: `${k.arti_id} (${k.jumlah_coretan} coretan)`,
        speech: k.kunyomi[0]?.replace('.', '') || k.onyomi[0] || k.karakter,
        route: `/kanji/${encodeURIComponent(k.karakter)}`,
      }));
    }
    return [];
  }, [mod, bundle]);

  if (!mod) return null;

  const isFavorite = favoriteIds.includes(mod.id);
  const currentStatus: ProgressStatus = progressMap[`module:${mod.id}`] ?? 'belum_hafal';

  const handleToggleFavorite = () => {
    toggleFavorite(mod.id);
    showToast(
      !isFavorite
        ? `❤️ "${mod.shortTitle}" disimpan ke Favorit`
        : `💔 Dihapus dari Favorit`,
    );
  };

  const handleStatusChange = (status: ProgressStatus) => {
    setItemProgress('module', mod.id, status);
    const label = STATUS_OPTIONS.find((s) => s.value === status)?.label ?? status;
    showToast(`📌 Status "${mod.shortTitle}": ${label}`);
  };

  return (
    <AppShell>
      <div className="flex-1 px-5 sm:px-8 pt-4 pb-8 max-w-5xl w-full mx-auto flex flex-col justify-between space-y-6 screen-enter">
        <div>
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              aria-label="Kembali ke Beranda"
              className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi font-extrabold hover:border-vermilion transition"
            >
              ←
            </button>
            <span className="text-xs font-extrabold uppercase tracking-wider text-sumiMuted">
              Detail Materi
            </span>
            <button
              type="button"
              onClick={handleToggleFavorite}
              aria-label={isFavorite ? 'Hapus dari favorit' : 'Simpan ke favorit'}
              aria-pressed={isFavorite}
              className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sm shadow-sm hover:border-vermilion transition"
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-5 aspect-[1.2/1] rounded-[28px] overflow-hidden border-2 border-vermilion/30 bg-rice shadow-md">
              <JapaneseArtwork type={mod.artwork} />
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-sumi leading-snug">
                {mod.title}
              </h1>

              <div className="mt-4 py-3 px-4 rounded-2xl bg-rice border border-sand grid grid-cols-3 text-center divide-x divide-sand shadow-card">
                <div>
                  <span className="text-[11px] text-sumiMuted font-semibold block">Kategori</span>
                  <span className="text-xs sm:text-sm font-extrabold text-torii">
                    {mod.category}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-sumiMuted font-semibold block">Level</span>
                  <span className="text-xs sm:text-sm font-extrabold text-sumi">{mod.level}</span>
                </div>
                <div>
                  <span className="text-[11px] text-sumiMuted font-semibold block">Durasi</span>
                  <span className="text-xs sm:text-sm font-extrabold text-sumi">
                    {mod.partsCount} Bagian
                  </span>
                </div>
              </div>

              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-sumiMuted font-medium">
                {mod.synopsis}
              </p>

              <div className="mt-4 p-3 rounded-2xl bg-rice border border-sand">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-sumiMuted block mb-2">
                  Status Penguasaan
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleStatusChange(opt.value)}
                      className={`min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                        currentStatus === opt.value
                          ? 'bg-vermilion text-[#FFFDF9] border-vermilion'
                          : 'bg-washi border-sand text-sumi hover:border-vermilion'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate(`/belajar/${mod.id}`)}
                className="mt-5 w-full lg:w-auto lg:self-start lg:px-10 min-h-[50px] py-3.5 rounded-full bg-jp-gradient text-[#FFFDF9] font-extrabold text-sm tracking-wide shadow-lg hover:opacity-95 active:scale-[0.99] transition"
              >
                Mulai Belajar
              </button>
            </div>
          </div>

          {moduleItemsPreview.length > 0 && (
            <section className="mt-6 p-4 sm:p-5 rounded-2xl bg-rice border border-sand shadow-card space-y-2.5">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-torii">
                Daftar Item dalam Modul ({moduleItemsPreview.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {moduleItemsPreview.map((item) => (
                  <div
                    key={item.title}
                    className="p-3 rounded-xl bg-washi border border-sand flex items-center justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => navigate(item.route)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="font-jp font-extrabold text-sm text-sumi truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-sumiMuted truncate">{item.sub}</p>
                    </button>
                    {item.speech && (
                      <button
                        type="button"
                        onClick={() => speakJapanese(item.speech, 1.0)}
                        aria-label={`Dengarkan ${item.title}`}
                        className="min-w-[38px] min-h-[38px] rounded-full bg-rice border border-sand text-xs shrink-0"
                      >
                        🔊
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </AppShell>
  );
}
