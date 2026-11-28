import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { FuriganaToggle } from '@/components/japanese/FuriganaToggle';
import { InteractiveText } from '@/components/japanese/InteractiveText';
import { useModulesData } from '@/hooks/useCurriculumData';
import type { VocabSeed } from '@/data/seed/schema';
import type { ProgressStatus } from '@/services/storage/types';
import { speakJapanese } from '@/lib/audio/speech';
import { useAppStore } from '@/stores/useAppStore';

const ALL_LEVEL_CODES = ['N5', 'N4', 'N3', 'N2', 'N1'] as const;

const STATUS_TABS: Array<{ value: 'Semua' | ProgressStatus; label: string }> = [
  { value: 'Semua', label: 'Semua' },
  { value: 'belum_hafal', label: 'Belum Hafal' },
  { value: 'ragu', label: 'Ragu-ragu' },
  { value: 'hafal', label: 'Sudah Hafal' },
];

export function KotobaScreen() {
  const navigate = useNavigate();
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const progressMap = useAppStore((s) => s.progressMap);
  const bookmarkedVocabKeys = useAppStore((s) => s.bookmarkedVocabKeys);
  const toggleVocabBookmark = useAppStore((s) => s.toggleVocabBookmark);
  const setItemProgress = useAppStore((s) => s.setItemProgress);
  const showToast = useAppStore((s) => s.showToast);

  const { bundle, isLoading } = useModulesData();

  const [levelFilter, setLevelFilter] = useState<string>('Semua');
  const [temaFilter, setTemaFilter] = useState<string>('Semua');
  const [jenisFilter, setJenisFilter] = useState<string>('Semua');
  const [statusFilter, setStatusFilter] = useState<'Semua' | ProgressStatus>('Semua');
  const [query, setQuery] = useState('');

  // Dynamic options extracted from data (never hardcoded counts)
  const temaOptions = useMemo(() => {
    const set = new Set<string>();
    for (const v of bundle.vocab) set.add(v.tema);
    return ['Semua', ...Array.from(set)];
  }, [bundle.vocab]);

  const jenisOptions = useMemo(() => {
    const set = new Set<string>();
    for (const v of bundle.vocab) set.add(v.jenis_kata);
    return ['Semua', ...Array.from(set)];
  }, [bundle.vocab]);

  const filteredVocab = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.vocab.filter((v) => {
      if (levelFilter !== 'Semua' && v.level_code !== levelFilter) return false;
      if (temaFilter !== 'Semua' && v.tema !== temaFilter) return false;
      if (jenisFilter !== 'Semua' && v.jenis_kata !== jenisFilter) return false;
      const st: ProgressStatus = progressMap[`vocab:${v.kata}`] ?? 'belum_hafal';
      if (statusFilter !== 'Semua' && st !== statusFilter) return false;
      if (q) {
        const hit =
          v.kata.toLowerCase().includes(q) ||
          v.kana_reading.toLowerCase().includes(q) ||
          v.romaji.toLowerCase().includes(q) ||
          v.arti_id.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [bundle.vocab, levelFilter, temaFilter, jenisFilter, statusFilter, query, progressMap]);

  const listRef = useRef<HTMLDivElement | null>(null);
  const virtualizer = useWindowVirtualizer({
    count: filteredVocab.length,
    estimateSize: () => 235,
    overscan: 6,
    scrollMargin: listRef.current?.offsetTop ?? 0,
  });

  const renderVocabCard = (v: VocabSeed) => {
    const status: ProgressStatus = progressMap[`vocab:${v.kata}`] ?? 'belum_hafal';
    const isBookmarked = bookmarkedVocabKeys.includes(v.kata);
    const ex = v.contoh_kalimat[0];

    return (
      <article className="p-4 rounded-2xl bg-rice border border-sand shadow-card space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-vermilion/10 text-torii text-[10px] font-extrabold">
                {v.level_code}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-washi border border-sand text-[10px] font-bold text-sumiMuted">
                {v.jenis_kata}
              </span>
              <span className="text-[11px] font-semibold text-sumiMuted">{v.tema}</span>
            </div>

            <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
              <h2 className="text-xl sm:text-2xl font-black text-sumi">
                <InteractiveText
                  tokens={[
                    {
                      teks: v.kata,
                      baca: v.kata !== v.kana_reading ? v.kana_reading : null,
                      ref_type: 'vocab',
                      ref_id: v.kata,
                    },
                  ]}
                />
              </h2>
              <span className="text-xs sm:text-sm font-bold text-vermilion font-jp">
                {v.kana_reading}
              </span>
              <span className="text-xs text-sumiMuted">({v.romaji})</span>
            </div>

            <p className="text-sm sm:text-base font-extrabold text-sumi mt-1">{v.arti_id}</p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                speakJapanese(v.kana_reading, 1.0);
                showToast(`🔊 ${v.kata} (1.0x)`);
              }}
              aria-label={`Dengarkan ${v.kata} kecepatan normal`}
              className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-vermilion text-[#FFFDF9] text-xs font-bold hover:bg-torii transition"
            >
              🔊 1x
            </button>
            <button
              type="button"
              onClick={() => {
                speakJapanese(v.kana_reading, 0.7);
                showToast(`🐢 ${v.kata} (0.7x)`);
              }}
              aria-label={`Dengarkan ${v.kata} kecepatan lambat`}
              className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-washi border border-sand text-sumi text-xs font-bold hover:border-vermilion transition"
            >
              0.7x
            </button>
            <button
              type="button"
              onClick={() => {
                toggleVocabBookmark(v.kata);
                showToast(
                  !isBookmarked
                    ? `🔖 "${v.kata}" disimpan ke Favorit`
                    : `"${v.kata}" dihapus dari Favorit`,
                );
              }}
              aria-label={isBookmarked ? `Hapus ${v.kata} dari favorit` : `Simpan ${v.kata} ke favorit`}
              aria-pressed={isBookmarked}
              className={`min-w-[44px] min-h-[44px] rounded-xl border text-xs transition ${
                isBookmarked
                  ? 'bg-torii/10 border-torii text-torii'
                  : 'bg-washi border-sand text-sumiMuted hover:border-vermilion'
              }`}
            >
              {isBookmarked ? '❤️' : '🤍'}
            </button>
          </div>
        </div>

        {ex && (
          <div className="p-3 rounded-xl bg-washi border border-sand text-xs space-y-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <InteractiveText text={ex.jp} className="text-sm sm:text-base" />
              </div>
              <button
                type="button"
                onClick={() => speakJapanese(ex.kana, 1.0)}
                aria-label="Dengarkan contoh kalimat"
                className="min-w-[36px] min-h-[36px] rounded-full bg-rice border border-sand text-xs shrink-0 hover:border-vermilion transition"
              >
                🔊
              </button>
            </div>
            <p className="text-sumiMuted font-medium">{ex.id}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            {STATUS_TABS.slice(1).map((st) => (
              <button
                key={st.value}
                type="button"
                onClick={() =>
                  setItemProgress('vocab', v.kata, st.value as ProgressStatus)
                }
                className={`min-h-[36px] px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                  status === st.value
                    ? 'bg-vermilion text-[#FFFDF9] border-vermilion'
                    : 'bg-washi border-sand text-sumiMuted hover:border-vermilion'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigate(`/kotoba/${encodeURIComponent(v.kata)}`)}
            className="min-h-[36px] px-3 text-xs font-extrabold text-torii hover:underline"
          >
            Detail Kata →
          </button>
        </div>
      </article>
    );
  };

  return (
    <AppShell showBottomNav>
      <div className="flex-1 px-4 sm:px-8 pt-4 pb-8 max-w-5xl w-full mx-auto screen-enter">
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

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-sumi">
              Kotoba (Kosakata JLPT)
            </h1>
            <p className="text-xs sm:text-sm text-sumiMuted mt-0.5">
              Klik kata atau Kanji pada contoh kalimat untuk membuka arti instan.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <FuriganaToggle />
            <button
              type="button"
              onClick={() => navigate('/flashcard')}
              className="min-h-[40px] px-4 py-1.5 rounded-full bg-jp-gradient text-[#FFFDF9] text-xs font-extrabold shadow-sm hover:opacity-95 transition"
            >
              🃏 Latih Flashcard
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <section className="p-3.5 sm:p-4 rounded-2xl bg-rice border border-sand shadow-card space-y-3 mb-5">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kosakata, kana, romaji, atau arti Indonesia..."
              aria-label="Cari kosakata"
              className="flex-1 min-h-[44px] px-4 rounded-full bg-washi border border-sand focus:border-vermilion outline-none text-xs sm:text-sm font-semibold text-sumi"
            />
            <select
              aria-label="Filter tema kosakata"
              value={temaFilter}
              onChange={(e) => setTemaFilter(e.target.value)}
              className="min-h-[44px] px-3.5 rounded-full bg-washi border border-sand text-xs font-bold text-sumi outline-none"
            >
              {temaOptions.map((t) => (
                <option key={t} value={t}>
                  Tema: {t}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter jenis kata"
              value={jenisFilter}
              onChange={(e) => setJenisFilter(e.target.value)}
              className="min-h-[44px] px-3.5 rounded-full bg-washi border border-sand text-xs font-bold text-sumi outline-none"
            >
              {jenisOptions.map((j) => (
                <option key={j} value={j}>
                  Jenis: {j}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {['Semua', ...ALL_LEVEL_CODES].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`min-h-[38px] px-3.5 rounded-full text-xs font-bold shrink-0 transition ${
                  levelFilter === lvl
                    ? 'bg-vermilion text-[#FFFDF9]'
                    : 'bg-washi border border-sand text-sumi hover:border-vermilion'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {STATUS_TABS.map((st) => (
              <button
                key={st.value}
                type="button"
                onClick={() => setStatusFilter(st.value)}
                className={`min-h-[36px] px-3 rounded-full text-[11px] font-bold shrink-0 transition ${
                  statusFilter === st.value
                    ? 'bg-sumi text-rice'
                    : 'bg-washi border border-sand text-sumiMuted hover:border-vermilion'
                }`}
              >
                {st.label}
              </button>
            ))}
            <span className="ml-auto text-[11px] font-bold text-sumiMuted shrink-0">
              {filteredVocab.length} entri
            </span>
          </div>
        </section>

        {/* Content List (Virtualized) */}
        {isLoading && bundle.vocab.length === 0 ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-44 rounded-2xl bg-rice border border-sand animate-pulse"
              />
            ))}
          </div>
        ) : filteredVocab.length === 0 ? (
          <div className="p-8 rounded-3xl bg-rice border border-sand text-center max-w-md mx-auto shadow-card">
            <p className="text-3xl mb-2">🍵</p>
            <h2 className="text-base font-extrabold text-sumi">
              {levelFilter !== 'Semua' ? `Kosakata ${levelFilter} Segera Hadir` : 'Tidak Ada Hasil'}
            </h2>
            <p className="text-xs sm:text-sm text-sumiMuted mt-1">
              {levelFilter !== 'Semua' && levelFilter !== 'N5'
                ? `Materi kosakata untuk level ${levelFilter} sedang disiapkan.`
                : 'Coba ubah filter atau kata kunci pencarian.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setLevelFilter('Semua');
                setTemaFilter('Semua');
                setJenisFilter('Semua');
                setStatusFilter('Semua');
                setQuery('');
              }}
              className="mt-4 min-h-[44px] px-5 py-2 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-bold"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div ref={listRef}>
            <div
              style={{
                height: `${virtualizer.getTotalSize()}px`,
                width: '100%',
                position: 'relative',
              }}
            >
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const v = filteredVocab[virtualRow.index];
                return (
                  <div
                    key={`${v.kata}-${v.kana_reading}-${virtualRow.index}`}
                    data-index={virtualRow.index}
                    ref={virtualizer.measureElement}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      transform: `translateY(${
                        virtualRow.start - virtualizer.options.scrollMargin
                      }px)`,
                    }}
                    className="pb-3"
                  >
                    {renderVocabCard(v)}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
