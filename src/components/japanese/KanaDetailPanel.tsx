import { useEffect, useState } from 'react';
import type { KanaSeed, VocabSeed } from '@/data/seed/schema';
import type { ProgressStatus } from '@/services/storage/types';
import { speakJapanese } from '@/lib/audio/speech';
import { useAppStore } from '@/stores/useAppStore';
import { KanaMnemonicIllustration } from './KanaMnemonicIllustration';
import { StrokeOrderPlayer } from './StrokeOrderPlayer';
import { TracingCanvas } from './TracingCanvas';

interface KanaDetailPanelProps {
  kana: KanaSeed;
  vocabExamples: VocabSeed[];
  onClose?: () => void;
  isModal?: boolean;
}

type DetailTab = 'mnemonic' | 'stroke' | 'tracing';

const STATUS_OPTIONS: Array<{ value: ProgressStatus; label: string }> = [
  { value: 'belum_hafal', label: 'Belum Hafal' },
  { value: 'ragu', label: 'Ragu-ragu' },
  { value: 'hafal', label: 'Sudah Hafal' },
];

export function KanaDetailPanel({
  kana,
  vocabExamples,
  onClose,
  isModal = false,
}: KanaDetailPanelProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('mnemonic');
  const progressMap = useAppStore((s) => s.progressMap);
  const setItemProgress = useAppStore((s) => s.setItemProgress);
  const showToast = useAppStore((s) => s.showToast);

  const itemId = `${kana.jenis}:${kana.karakter}`;
  const currentStatus: ProgressStatus = progressMap[`kana:${itemId}`] ?? 'belum_hafal';

  useEffect(() => {
    setActiveTab('mnemonic');
  }, [kana.karakter, kana.jenis]);

  const handleStatusChange = (status: ProgressStatus) => {
    setItemProgress('kana', itemId, status);
    const label = STATUS_OPTIONS.find((s) => s.value === status)?.label ?? status;
    showToast(`📌 ${kana.karakter} (${kana.romaji}): ${label}`);
  };

  const handlePlay = (rate: 1.0 | 0.7) => {
    const ok = speakJapanese(kana.karakter, rate);
    if (ok) {
      showToast(`🔊 ${kana.karakter} (${kana.romaji}) • ${rate}x`);
    } else {
      showToast('Browser tidak mendukung pemutar suara Web Speech API.');
    }
  };

  return (
    <div
      className={`bg-rice rounded-[28px] border-2 border-torii shadow-popover p-4 sm:p-5 flex flex-col gap-4 ${
        isModal ? 'w-full max-w-md max-h-[88vh] overflow-y-auto screen-enter pb-safe' : ''
      }`}
    >
      {/* Header: Hanko Character Badge + Romaji + Audio + Close */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="w-16 h-16 rounded-2xl bg-jp-gradient text-[#FFFDF9] flex flex-col items-center justify-center shadow-md border-2 border-[#FFE0B2] shrink-0">
            <span className="text-3xl font-black font-jp leading-none">{kana.karakter}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider mt-1 opacity-90">
              {kana.romaji}
            </span>
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-torii">
              {kana.jenis} • {kana.grup}
            </span>
            <h3 className="text-xl font-extrabold text-sumi leading-tight">
              Dibaca &ldquo;{kana.romaji}&rdquo;
            </h3>
            <div className="flex items-center gap-1.5 mt-2">
              <button
                type="button"
                onClick={() => handlePlay(1.0)}
                className="min-h-[38px] px-3 py-1 rounded-full bg-vermilion text-[#FFFDF9] text-xs font-extrabold hover:bg-torii transition"
              >
                🔊 1.0x
              </button>
              <button
                type="button"
                onClick={() => handlePlay(0.7)}
                className="min-h-[38px] px-3 py-1 rounded-full bg-washi border border-sand text-sumi text-xs font-extrabold hover:border-vermilion transition"
              >
                🐢 0.7x
              </button>
            </div>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail huruf"
            className="min-w-[44px] min-h-[44px] rounded-full bg-washi border border-sand text-sumi font-bold text-sm hover:bg-vermilion hover:text-[#FFFDF9] transition flex items-center justify-center shrink-0"
          >
            ✕
          </button>
        )}
      </div>

      {/* Mode Tabs: Mnemonic | Urutan Goresan | Latihan Tulis */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-washi border border-sand">
        <button
          type="button"
          onClick={() => setActiveTab('mnemonic')}
          className={`min-h-[40px] px-2 rounded-full text-[11px] sm:text-xs font-extrabold transition ${
            activeTab === 'mnemonic' ? 'bg-vermilion text-[#FFFDF9]' : 'text-sumiMuted hover:text-sumi'
          }`}
        >
          Mnemonic
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('stroke')}
          className={`min-h-[40px] px-2 rounded-full text-[11px] sm:text-xs font-extrabold transition ${
            activeTab === 'stroke' ? 'bg-vermilion text-[#FFFDF9]' : 'text-sumiMuted hover:text-sumi'
          }`}
        >
          Urutan Goresan
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('tracing')}
          className={`min-h-[40px] px-2 rounded-full text-[11px] sm:text-xs font-extrabold transition ${
            activeTab === 'tracing' ? 'bg-vermilion text-[#FFFDF9]' : 'text-sumiMuted hover:text-sumi'
          }`}
        >
          Latihan Tulis
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'mnemonic' && (
        <div className="space-y-3">
          <KanaMnemonicIllustration
            char={kana.karakter}
            mnemonicText={kana.mnemonic_text}
            mnemonicHint={kana.mnemonic_hint}
            grup={kana.grup}
          />
          <button
            type="button"
            onClick={() => setActiveTab('stroke')}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-full bg-washi border border-vermilion/40 text-torii text-xs font-extrabold hover:bg-vermilion/5 transition"
          >
            ✍️ Lihat urutan goresan &amp; latihan menulis →
          </button>
        </div>
      )}

      {activeTab === 'stroke' && <StrokeOrderPlayer char={kana.karakter} />}

      {activeTab === 'tracing' && (
        <TracingCanvas
          char={kana.karakter}
          isMastered={currentStatus === 'hafal'}
          onMarkMastered={() => handleStatusChange('hafal')}
        />
      )}

      {/* Status Hafalan */}
      <div className="p-3 rounded-2xl bg-washi border border-sand">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-sumiMuted block mb-2">
          Status Penguasaan Huruf
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleStatusChange(opt.value)}
              className={`min-h-[40px] px-2 py-1 rounded-xl text-[11px] font-bold border transition ${
                currentStatus === opt.value
                  ? 'bg-vermilion text-[#FFFDF9] border-vermilion'
                  : 'bg-rice border-sand text-sumi hover:border-vermilion'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Example Vocab */}
      {vocabExamples.length > 0 && (
        <div className="space-y-1.5">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-sumiMuted block">
            Contoh Kata Memakai {kana.karakter}
          </span>
          <div className="space-y-1.5">
            {vocabExamples.map((v) => (
              <button
                key={`${v.kata}-${v.kana_reading}`}
                type="button"
                onClick={() => {
                  speakJapanese(v.kana_reading, 1.0);
                  showToast(`🔊 ${v.kana_reading} (${v.arti_id})`);
                }}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-washi border border-sand hover:border-vermilion flex items-center justify-between text-left transition"
              >
                <div className="min-w-0">
                  <span className="font-jp font-bold text-sm text-sumi">{v.kata}</span>{' '}
                  <span className="text-xs text-sumiMuted">({v.kana_reading})</span>
                  <p className="text-[11px] font-semibold text-torii truncate">{v.arti_id}</p>
                </div>
                <span className="text-xs shrink-0">🔊</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
