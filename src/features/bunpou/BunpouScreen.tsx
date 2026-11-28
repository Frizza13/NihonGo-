import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { FuriganaToggle } from '@/components/japanese/FuriganaToggle';
import { useModulesData } from '@/hooks/useCurriculumData';
import type { ProgressStatus } from '@/services/storage/types';
import { useAppStore } from '@/stores/useAppStore';

const ALL_LEVEL_CODES = ['N5', 'N4', 'N3', 'N2', 'N1'] as const;

export function BunpouScreen() {
  const navigate = useNavigate();
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const progressMap = useAppStore((s) => s.progressMap);
  const { bundle } = useModulesData();

  const [levelFilter, setLevelFilter] = useState('Semua');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bundle.grammar.filter((g) => {
      if (levelFilter !== 'Semua' && g.level_code !== levelFilter) return false;
      if (q) {
        return (
          g.judul.toLowerCase().includes(q) ||
          g.pola.toLowerCase().includes(q) ||
          g.penjelasan.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [bundle.grammar, levelFilter, query]);

  const statusBadge = (status: ProgressStatus) => {
    if (status === 'hafal') return { label: 'Paham', cls: 'bg-torii text-[#FFFDF9]' };
    if (status === 'ragu') return { label: 'Ragu-ragu', cls: 'bg-persimmon/20 text-torii' };
    return { label: 'Belum', cls: 'bg-washi border border-sand text-sumiMuted' };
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

        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-sumi">
              Bunpou (Tata Bahasa Jepang)
            </h1>
            <p className="text-xs sm:text-sm text-sumiMuted mt-0.5">
              Rumus pola kalimat, penjelasan lugas, dan perbandingan pola yang mirip.
            </p>
          </div>
          <div className="hidden md:block">
            <FuriganaToggle />
          </div>
        </div>

        <section className="p-3.5 rounded-2xl bg-rice border border-sand shadow-card space-y-3 mb-5">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pola bunpou, partikel, atau penjelasan..."
            aria-label="Cari pola bunpou"
            className="w-full min-h-[44px] px-4 rounded-full bg-washi border border-sand focus:border-vermilion outline-none text-xs sm:text-sm font-semibold text-sumi"
          />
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
        </section>

        {filtered.length === 0 ? (
          <div className="p-8 rounded-3xl bg-rice border border-sand text-center max-w-md mx-auto shadow-card">
            <p className="text-3xl mb-2">📐</p>
            <h2 className="text-base font-extrabold text-sumi">
              {levelFilter !== 'Semua' ? `Bunpou ${levelFilter} Segera Hadir` : 'Tidak Ada Hasil'}
            </h2>
            <p className="text-xs text-sumiMuted mt-1">
              Materi tata bahasa untuk filter ini sedang disusun.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filtered.map((g) => {
              const st: ProgressStatus = progressMap[`grammar:${g.judul}`] ?? 'belum_hafal';
              const badge = statusBadge(st);
              return (
                <button
                  key={g.judul}
                  type="button"
                  onClick={() => navigate(`/bunpou/${encodeURIComponent(g.judul)}`)}
                  className="text-left p-4 rounded-2xl bg-rice border border-sand hover:border-vermilion shadow-card transition flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-vermilion/10 text-torii text-[10px] font-extrabold">
                        {g.level_code}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${badge.cls}`}>
                        {badge.label}
                      </span>
                    </div>
                    <h2 className="text-sm sm:text-base font-extrabold text-sumi">{g.judul}</h2>
                    <div className="mt-2 p-2.5 rounded-xl bg-washi border border-sand font-jp text-xs sm:text-sm font-bold text-torii">
                      「{g.pola}」
                    </div>
                    <p className="mt-2 text-xs text-sumiMuted line-clamp-2 leading-relaxed">
                      {g.penjelasan}
                    </p>
                  </div>
                  <span className="text-xs font-extrabold text-vermilion">
                    Pelajari rumus &amp; perbandingan →
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
