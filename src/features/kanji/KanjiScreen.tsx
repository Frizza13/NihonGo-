import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { FuriganaToggle } from '@/components/japanese/FuriganaToggle';
import { useModulesData } from '@/hooks/useCurriculumData';
import type { ProgressStatus } from '@/services/storage/types';
import { useAppStore } from '@/stores/useAppStore';

const ALL_LEVEL_CODES = ['N5', 'N4', 'N3', 'N2', 'N1'] as const;

export function KanjiScreen() {
  const navigate = useNavigate();
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const progressMap = useAppStore((s) => s.progressMap);
  const { bundle } = useModulesData();

  const [levelFilter, setLevelFilter] = useState('Semua');
  const [strokeFilter, setStrokeFilter] = useState('Semua');
  const [radicalFilter, setRadicalFilter] = useState('Semua');
  const [statusFilter, setStatusFilter] = useState<'Semua' | ProgressStatus>('Semua');
  const [query, setQuery] = useState('');
  const [colsCount, setColsCount] = useState(4);

  useEffect(() => {
    const updateCols = () => {
      const w = window.innerWidth;
      if (w >= 1280) setColsCount(6);
      else if (w >= 1024) setColsCount(5);
      else if (w >= 640) setColsCount(4);
      else setColsCount(3);
    };
    updateCols();
    window.addEventListener('resize', updateCols);
    return () => window.removeEventListener('resize', updateCols);
  }, []);

  const strokeOptions = useMemo(() => {
    const counts = Array.from(new Set(bundle.kanji.map((k) => k.jumlah_coretan))).sort(
      (a, b) => a - b,
    );
    return ['Semua', ...counts.map(String)];
  }, [bundle.kanji]);

  const radicalOptions = useMemo(() => {
    const rads = Array.from(new Set(bundle.kanji.map((k) => k.radikal)));
    return ['Semua', ...rads];
  }, [bundle.kanji]);

  const filteredKanji = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.kanji.filter((k) => {
      if (levelFilter !== 'Semua' && k.level_code !== levelFilter) return false;
      if (strokeFilter !== 'Semua' && String(k.jumlah_coretan) !== strokeFilter) return false;
      if (radicalFilter !== 'Semua' && k.radikal !== radicalFilter) return false;
      const st: ProgressStatus = progressMap[`kanji:${k.karakter}`] ?? 'belum_hafal';
      if (statusFilter !== 'Semua' && st !== statusFilter) return false;
      if (q) {
        const hit =
          k.karakter.includes(q) ||
          k.arti_id.toLowerCase().includes(q) ||
          k.onyomi.some((o) => o.toLowerCase().includes(q)) ||
          k.kunyomi.some((ku) => ku.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [bundle.kanji, levelFilter, strokeFilter, radicalFilter, statusFilter, query, progressMap]);

  const rowCount = Math.ceil(filteredKanji.length / colsCount);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const virtualizer = useWindowVirtualizer({
    count: rowCount,
    estimateSize: () => 138,
    overscan: 4,
    scrollMargin: gridRef.current?.offsetTop ?? 0,
  });

  return (
    <AppShell showBottomNav>
      <div className="flex-1 px-4 sm:px-8 pt-4 pb-8 max-w-6xl w-full mx-auto screen-enter">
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

        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-sumi">
              Kamus &amp; Daftar Kanji
            </h1>
            <p className="text-xs sm:text-sm text-sumiMuted mt-0.5">
              Pilih Kanji untuk melihat Onyomi, Kunyomi, Jukugo, dan animasi urutan goresan.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <FuriganaToggle />
            <button
              type="button"
              onClick={() => navigate('/flashcard')}
              className="min-h-[40px] px-4 py-1.5 rounded-full bg-jp-gradient text-[#FFFDF9] text-xs font-extrabold shadow-sm"
            >
              🃏 Flashcard Kanji
            </button>
          </div>
        </div>

        <section className="p-3.5 rounded-2xl bg-rice border border-sand shadow-card space-y-3 mb-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari Kanji, bacaan, atau arti..."
              aria-label="Cari Kanji"
              className="min-h-[44px] px-4 rounded-full bg-washi border border-sand focus:border-vermilion outline-none text-xs sm:text-sm font-semibold text-sumi"
            />
            <select
              aria-label="Filter jumlah coretan"
              value={strokeFilter}
              onChange={(e) => setStrokeFilter(e.target.value)}
              className="min-h-[44px] px-3.5 rounded-full bg-washi border border-sand text-xs font-bold text-sumi outline-none"
            >
              {strokeOptions.map((c) => (
                <option key={c} value={c}>
                  {c === 'Semua' ? 'Coretan: Semua' : `${c} Coretan`}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter radikal"
              value={radicalFilter}
              onChange={(e) => setRadicalFilter(e.target.value)}
              className="min-h-[44px] px-3.5 rounded-full bg-washi border border-sand text-xs font-bold text-sumi outline-none"
            >
              {radicalOptions.map((r) => (
                <option key={r} value={r}>
                  Radikal: {r}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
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
              {(
                [
                  { v: 'Semua', l: 'Semua' },
                  { v: 'belum_hafal', l: 'Belum' },
                  { v: 'ragu', l: 'Ragu' },
                  { v: 'hafal', l: 'Hafal' },
                ] as const
              ).map((st) => (
                <button
                  key={st.v}
                  type="button"
                  onClick={() => setStatusFilter(st.v)}
                  className={`min-h-[36px] px-3 rounded-full text-[11px] font-bold shrink-0 transition ${
                    statusFilter === st.v
                      ? 'bg-sumi text-rice'
                      : 'bg-washi border border-sand text-sumiMuted'
                  }`}
                >
                  {st.l}
                </button>
              ))}
            </div>
          </div>
        </section>

        {filteredKanji.length === 0 ? (
          <div className="p-8 rounded-3xl bg-rice border border-sand text-center max-w-md mx-auto shadow-card">
            <p className="text-3xl mb-2">漢</p>
            <h2 className="text-base font-extrabold text-sumi">
              {levelFilter !== 'Semua' ? `Kanji ${levelFilter} Segera Hadir` : 'Tidak Ada Kanji'}
            </h2>
            <p className="text-xs text-sumiMuted mt-1">
              Coba ubah filter level, coretan, atau kata kunci pencarian.
            </p>
          </div>
        ) : (
          <div ref={gridRef}>
            <div
              style={{
                height: `${virtualizer.getTotalSize()}px`,
                width: '100%',
                position: 'relative',
              }}
            >
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const startIdx = virtualRow.index * colsCount;
                const rowItems = filteredKanji.slice(startIdx, startIdx + colsCount);
                return (
                  <div
                    key={virtualRow.index}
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
                      gridTemplateColumns: `repeat(${colsCount}, minmax(0, 1fr))`,
                    }}
                    className="grid gap-2.5 sm:gap-3 pb-3"
                  >
                    {rowItems.map((k) => {
                      const st: ProgressStatus =
                        progressMap[`kanji:${k.karakter}`] ?? 'belum_hafal';
                      return (
                        <button
                          key={k.karakter}
                          type="button"
                          onClick={() => navigate(`/kanji/${encodeURIComponent(k.karakter)}`)}
                          className={`p-3 rounded-2xl bg-rice border-2 hover:border-vermilion text-center flex flex-col items-center justify-between min-h-[122px] shadow-card transition relative ${
                            st === 'hafal'
                              ? 'border-torii'
                              : st === 'ragu'
                                ? 'border-persimmon'
                                : 'border-sand'
                          }`}
                        >
                          <span className="self-start px-2 py-0.5 rounded-full bg-washi border border-sand text-[9px] font-extrabold text-torii">
                            {k.level_code}
                          </span>
                          <span className="font-jp font-black text-3xl sm:text-4xl text-sumi leading-none my-1">
                            {k.karakter}
                          </span>
                          <span className="text-[11px] font-bold text-sumiMuted line-clamp-1">
                            {k.arti_id}
                          </span>
                        </button>
                      );
                    })}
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
