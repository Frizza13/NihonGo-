import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { JapaneseArtwork } from '@/components/brand/JapaneseArtwork';
import { useAppStore } from '@/stores/useAppStore';

export function TentangScreen() {
  const navigate = useNavigate();
  const setBrandKitOpen = useAppStore((s) => s.setBrandKitOpen);

  return (
    <AppShell>
      <div className="flex-1 px-5 sm:px-8 pt-4 pb-8 max-w-4xl w-full mx-auto flex flex-col justify-between screen-enter">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="md:hidden">
              <NihonGoLogo variant="default" />
            </div>
            <div className="hidden md:block">
              <span className="text-xs font-extrabold uppercase tracking-wider text-torii">
                Filosofi & Desain Sistem
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('/')}
              aria-label="Kembali ke Beranda"
              className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi font-bold text-xs hover:border-vermilion transition"
            >
              ✕
            </button>
          </div>

          {/* Wide Hero Banner Illustration */}
          <div className="w-full min-h-[150px] sm:min-h-[180px] rounded-[24px] bg-jp-pattern-vermilion p-5 sm:p-7 flex items-center justify-between overflow-hidden shadow-md">
            <div className="relative z-10 text-[#FFFDF9] max-w-[60%]">
              <span className="inline-block text-[10px] sm:text-xs font-extrabold uppercase tracking-wider bg-[#FFFDF9]/20 px-2.5 py-0.5 rounded-full">
                Dari Nol ke Mahir
              </span>
              <h1 className="text-lg sm:text-2xl font-extrabold mt-2 leading-snug">
                Belajar Tenang Tanpa Tekanan
              </h1>
            </div>
            <div className="relative z-10 w-32 h-28 sm:w-44 sm:h-36 shrink-0">
              <JapaneseArtwork type="fuji-hero" />
            </div>
          </div>

          {/* Title & Description */}
          <h2 className="mt-5 text-lg sm:text-xl font-extrabold text-sumi">Tentang NihonGo!</h2>
          <p className="mt-2 text-xs sm:text-sm text-sumiMuted leading-relaxed">
            <strong>NihonGo!</strong> adalah platform belajar bahasa Jepang interaktif yang menemani
            langkahmu dari pengenalan huruf Hiragana &amp; Katakana hingga penguasaan Kanji JLPT
            N5–N1 secara terstruktur, tanpa tekanan sistem nyawa maupun papan peringkat.
          </p>

          {/* 3 Feature Cards in a Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
            <div className="p-4 rounded-2xl bg-rice border border-sand text-center flex flex-col items-center shadow-card">
              <div className="w-12 h-12 rounded-xl bg-vermilion/10 text-torii flex items-center justify-center text-lg font-black mb-2">
                あ漢
              </div>
              <h3 className="text-xs sm:text-sm font-extrabold text-sumi leading-tight">
                Kurikulum N5–N1
              </h3>
              <p className="text-[11px] text-sumiMuted mt-1 leading-snug">
                Materi bertahap dari dasar hingga ahli
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-rice border border-sand text-center flex flex-col items-center shadow-card">
              <div className="w-12 h-12 rounded-xl bg-persimmon/15 text-vermilion flex items-center justify-center text-lg mb-2">
                🔊
              </div>
              <h3 className="text-xs sm:text-sm font-extrabold text-sumi leading-tight">
                Klik Kanji &amp; Audio
              </h3>
              <p className="text-[11px] text-sumiMuted mt-1 leading-snug">
                Ketuk huruf untuk arti &amp; suara native
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-rice border border-sand text-center flex flex-col items-center shadow-card">
              <div className="w-12 h-12 rounded-xl bg-torii/10 text-torii flex items-center justify-center text-lg mb-2">
                🍵
              </div>
              <h3 className="text-xs sm:text-sm font-extrabold text-sumi leading-tight">
                Tanpa Tekanan
              </h3>
              <p className="text-[11px] text-sumiMuted mt-1 leading-snug">
                Fokus paham tanpa nyawa &amp; ranking
              </p>
            </div>
          </div>

          {/* Open-Source Data Attribution */}
          <section className="mt-5 p-4 rounded-2xl bg-rice border border-sand text-xs text-sumiMuted leading-relaxed shadow-card">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-torii mb-1.5">
              Sumber Data &amp; Lisensi Terbuka
            </h3>
            <ul className="space-y-1 list-disc list-inside">
              <li>
                <strong>Urutan Goresan (Stroke Order)</strong>: menggunakan data{' '}
                <strong>KanjiVG</strong> oleh Ulrich Apel di bawah lisensi{' '}
                <span className="font-semibold text-sumi">CC BY-SA 3.0</span> (melalui paket
                terstruktur <code className="font-mono">@madcat/kanjivg</code>).
              </li>
              <li>
                <strong>Kosakata &amp; Kanji</strong>: dikurasi mandiri dalam bahasa Indonesia
                dengan mengacu pada struktur <strong>JMdict / KANJIDIC2</strong> (EDRDG,{' '}
                <span className="font-semibold text-sumi">CC BY-SA 4.0</span>).
              </li>
              <li>
                <strong>Ilustrasi Mnemonic Kana</strong>: karya vektor orisinal NihonGo!.
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex-1 min-h-[48px] py-3.5 rounded-full bg-jp-gradient text-[#FFFDF9] font-extrabold text-xs sm:text-sm shadow-md hover:opacity-95 transition"
          >
            Mulai Belajar di Beranda
          </button>
          <button
            type="button"
            onClick={() => setBrandKitOpen(true)}
            className="min-h-[48px] px-6 py-3.5 rounded-full bg-rice border border-sand text-sumi font-extrabold text-xs sm:text-sm hover:border-vermilion transition"
          >
            🎨 Buka Brand Kit &amp; Tekstur
          </button>
        </div>
      </div>
    </AppShell>
  );
}
