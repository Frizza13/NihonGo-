import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { KanaDetailPanel } from '@/components/japanese/KanaDetailPanel';
import { useModulesData } from '@/hooks/useCurriculumData';
import type { KanaSeed, VocabSeed } from '@/data/seed/schema';
import {
  buildKanaLookupMap,
  HIRAGANA_DAKUTEN_ROWS,
  HIRAGANA_DASAR_ROWS,
  HIRAGANA_HANDAKUTEN_ROWS,
  HIRAGANA_YOON_ROWS,
  KATAKANA_DAKUTEN_ROWS,
  KATAKANA_DASAR_ROWS,
  KATAKANA_HANDAKUTEN_ROWS,
  KATAKANA_YOON_ROWS,
  VOWEL_COLUMNS,
  YOON_COLUMNS,
  type GojuuonRow,
} from '@/lib/japanese/gojuuon';
import {
  getSpeechAvailability,
  speakJapanese,
  subscribeSpeechVoicesChanged,
} from '@/lib/audio/speech';
import { useAppStore } from '@/stores/useAppStore';

type KanaTab = 'hiragana' | 'katakana';

export function AksaraScreen() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab: KanaTab =
    searchParams.get('tab') === 'katakana' ? 'katakana' : 'hiragana';

  const [tab, setTab] = useState<KanaTab>(initialTab);
  const [showRomaji, setShowRomaji] = useState(true);
  const [selectedChar, setSelectedChar] = useState<string | null>(null);
  const [speechState, setSpeechState] = useState(getSpeechAvailability);

  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const progressMap = useAppStore((s) => s.progressMap);
  const { bundle } = useModulesData();

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t === 'katakana' || t === 'hiragana') {
      setTab(t);
    }
  }, [searchParams]);

  useEffect(() => {
    setSpeechState(getSpeechAvailability());
    return subscribeSpeechVoicesChanged(() => {
      setSpeechState(getSpeechAvailability());
    });
  }, []);

  const kanaMap = useMemo(
    () => buildKanaLookupMap(bundle.kana, tab),
    [bundle.kana, tab],
  );

  const tabKanaList = useMemo(
    () => bundle.kana.filter((k) => k.jenis === tab),
    [bundle.kana, tab],
  );

  const masteredCount = useMemo(() => {
    return tabKanaList.filter((k) => progressMap[`kana:${tab}:${k.karakter}`] === 'hafal')
      .length;
  }, [tabKanaList, progressMap, tab]);

  const selectedKana: KanaSeed | null = useMemo(() => {
    if (!selectedChar) return null;
    return kanaMap.get(selectedChar) ?? null;
  }, [kanaMap, selectedChar]);

  const desktopFallbackKana: KanaSeed | null = useMemo(() => {
    if (selectedKana) return selectedKana;
    return kanaMap.get(tab === 'hiragana' ? 'あ' : 'ア') ?? null;
  }, [selectedKana, kanaMap, tab]);

  const getExamplesForKana = (kana: KanaSeed | null): VocabSeed[] => {
    if (!kana) return [];
    const matches = bundle.vocab.filter(
      (v) => v.kana_reading.includes(kana.karakter) || v.kata.includes(kana.karakter),
    );
    return matches.slice(0, 3);
  };

  const handleSelectKana = (ch: string) => {
    setSelectedChar(ch);
    speakJapanese(ch, 1.0);
  };

  const handleSwitchTab = (next: KanaTab) => {
    setTab(next);
    setSelectedChar(null);
    setSearchParams({ tab: next });
  };

  const dasarRows = tab === 'hiragana' ? HIRAGANA_DASAR_ROWS : KATAKANA_DASAR_ROWS;
  const dakutenRows = tab === 'hiragana' ? HIRAGANA_DAKUTEN_ROWS : KATAKANA_DAKUTEN_ROWS;
  const handakutenRows =
    tab === 'hiragana' ? HIRAGANA_HANDAKUTEN_ROWS : KATAKANA_HANDAKUTEN_ROWS;
  const yoonRows = tab === 'hiragana' ? HIRAGANA_YOON_ROWS : KATAKANA_YOON_ROWS;

  const renderGridSection = (
    title: string,
    subtitle: string,
    rows: GojuuonRow[],
    cols: readonly string[],
  ) => (
    <section className="p-3.5 sm:p-4 rounded-2xl bg-rice border border-sand shadow-card space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-xs sm:text-sm font-extrabold text-torii uppercase tracking-wider">
            {title}
          </h2>
          <p className="text-[11px] text-sumiMuted">{subtitle}</p>
        </div>
      </div>

      {/* Column Headers */}
      <div
        className={`grid gap-1.5 sm:gap-2 ${
          cols.length === 3 ? 'grid-cols-3' : 'grid-cols-5'
        }`}
      >
        {cols.map((col) => (
          <div
            key={col}
            className="text-center text-[10px] font-extrabold uppercase tracking-wider text-sumiMuted pb-0.5"
          >
            -{col}
          </div>
        ))}
      </div>

      {/* Rows */}
      <div className="space-y-1.5 sm:space-y-2">
        {rows.map((row) => (
          <div
            key={row.rowKey}
            className={`grid gap-1.5 sm:gap-2 ${
              cols.length === 3 ? 'grid-cols-3' : 'grid-cols-5'
            }`}
          >
            {row.cells.map((ch, idx) => {
              if (!ch) {
                return (
                  <div
                    key={`${row.rowKey}-empty-${idx}`}
                    aria-hidden="true"
                    className="min-h-[54px] rounded-xl border border-dashed border-sand/60 bg-washi/30"
                  />
                );
              }
              const entry = kanaMap.get(ch);
              const status = progressMap[`kana:${tab}:${ch}`] ?? 'belum_hafal';
              const isSelected = selectedChar === ch;

              let statusClass = 'bg-washi border-sand text-sumi';
              if (status === 'hafal') {
                statusClass = 'bg-torii/12 border-torii text-sumi';
              } else if (status === 'ragu') {
                statusClass = 'bg-persimmon/15 border-persimmon text-sumi';
              }

              return (
                <button
                  key={ch}
                  type="button"
                  onClick={() => handleSelectKana(ch)}
                  aria-label={`${ch} (${entry?.romaji ?? ''})`}
                  aria-pressed={isSelected}
                  className={`min-h-[56px] sm:min-h-[62px] py-1.5 px-1 rounded-xl border-2 flex flex-col items-center justify-center transition hover:border-vermilion relative ${statusClass} ${
                    isSelected ? 'ring-2 ring-torii ring-offset-1' : ''
                  }`}
                >
                  <span className="font-jp font-black text-lg sm:text-xl leading-none">
                    {ch}
                  </span>
                  {showRomaji && (
                    <span className="text-[10px] font-bold text-sumiMuted mt-1">
                      {entry?.romaji.split(' ')[0]}
                    </span>
                  )}
                  {status !== 'belum_hafal' && (
                    <span
                      aria-hidden="true"
                      className={`absolute top-1 right-1 w-2 h-2 rounded-full ${
                        status === 'hafal' ? 'bg-torii' : 'bg-persimmon'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <AppShell showBottomNav>
      <div className="flex-1 px-4 sm:px-8 pt-4 pb-8 max-w-6xl w-full mx-auto screen-enter">
        {/* Top Mobile Header */}
        <header className="flex items-center justify-between mb-3 md:hidden">
          <NihonGoLogo variant="default" />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/jalur')}
              className="min-h-[44px] px-3 rounded-full bg-rice border border-sand text-xs font-bold text-torii"
            >
              🗺️ Jalur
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

        {/* Title + Calm Mastery Counter */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-sumi">
              Tabel Aksara Kana Interaktif
            </h1>
            <p className="text-xs sm:text-sm text-sumiMuted mt-0.5">
              Ketuk huruf untuk mendengar suara, melihat mnemonic visual, urutan goresan, &amp;
              latihan menulis.
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-2xl bg-rice border border-sand text-xs font-extrabold text-sumi shrink-0">
            {tab === 'hiragana' ? 'Hiragana' : 'Katakana'}:{' '}
            <span className="text-torii">{masteredCount}/104</span> dikuasai
          </div>
        </div>

        {/* Missing Japanese TTS Voice Friendly Notice */}
        {(!speechState.supported || (speechState.voicesLoaded && !speechState.hasJapaneseVoice)) && (
          <div
            role="status"
            className="mb-4 p-3 rounded-2xl bg-rice border border-persimmon/50 text-xs text-sumi leading-relaxed"
          >
            <strong className="text-torii">Info Audio Jepang:</strong> Suara bahasa Jepang
            (<code className="font-mono">ja-JP</code>) belum terdeteksi di perangkat ini. Anda
            tetap bisa belajar penuh; untuk mengaktifkan suara, tambahkan paket suara{' '}
            <strong>Japanese</strong> di pengaturan Speech / Text-to-Speech perangkat Anda.
          </div>
        )}

        {/* Controls Bar: Tab Hiragana/Katakana + Romaji Toggle + Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
          <div className="inline-flex p-1 rounded-full bg-rice border border-sand">
            <button
              type="button"
              onClick={() => handleSwitchTab('hiragana')}
              className={`min-h-[42px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition ${
                tab === 'hiragana' ? 'bg-jp-gradient text-[#FFFDF9] shadow-sm' : 'text-sumiMuted'
              }`}
            >
              あ Hiragana
            </button>
            <button
              type="button"
              onClick={() => handleSwitchTab('katakana')}
              className={`min-h-[42px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition ${
                tab === 'katakana' ? 'bg-jp-gradient text-[#FFFDF9] shadow-sm' : 'text-sumiMuted'
              }`}
            >
              ア Katakana
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowRomaji((v) => !v)}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-extrabold border transition ${
                showRomaji
                  ? 'bg-vermilion text-[#FFFDF9] border-vermilion'
                  : 'bg-rice text-sumi border-sand'
              }`}
            >
              Romaji: {showRomaji ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Status Legend */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-sumiMuted mb-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sand border border-sumi/20" /> Belum Hafal
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-persimmon" /> Ragu-ragu
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-torii" /> Sudah Hafal
          </span>
        </div>

        {/* Main Responsive Layout: Left Tables + Right Sticky Detail Panel (Desktop lg+) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-5">
            {renderGridSection(
              '1. Dasar (Gojuuon • 46 Huruf)',
              'Susunan vokal a-i-u-e-o dengan sel kosong pada bunyi yang tidak ada.',
              dasarRows,
              VOWEL_COLUMNS,
            )}
            {renderGridSection(
              '2. Dakuten (Tanda ゛ • 20 Huruf)',
              'Konsonan k, s, t, h berubah menjadi g, z, d, b.',
              dakutenRows,
              VOWEL_COLUMNS,
            )}
            {renderGridSection(
              '3. Handakuten (Tanda ゜ • 5 Huruf)',
              'Baris h berubah menjadi bunyi p.',
              handakutenRows,
              VOWEL_COLUMNS,
            )}
            {renderGridSection(
              '4. Yoon (Bunyi Gabungan • 33 Huruf)',
              'Gabungan huruf bervokal -i dengan ya/yu/yo kecil.',
              yoonRows,
              YOON_COLUMNS,
            )}
          </div>

          {/* Desktop Side Detail Panel */}
          <aside className="hidden lg:block lg:col-span-5 sticky top-6">
            {desktopFallbackKana && (
              <KanaDetailPanel
                kana={desktopFallbackKana}
                vocabExamples={getExamplesForKana(desktopFallbackKana)}
              />
            )}
          </aside>
        </div>

        {/* Mobile / Tablet Modal Detail Panel */}
        {selectedKana && (
          <div
            className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-3"
            onClick={() => setSelectedChar(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Detail huruf ${selectedKana.karakter}`}
          >
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md">
              <KanaDetailPanel
                kana={selectedKana}
                vocabExamples={getExamplesForKana(selectedKana)}
                onClose={() => setSelectedChar(null)}
                isModal
              />
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
