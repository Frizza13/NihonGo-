import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { JapaneseArtwork } from '@/components/brand/JapaneseArtwork';
import { useModulesData } from '@/hooks/useCurriculumData';
import { signOutAccount } from '@/services/auth/authService';
import { useAppStore, type JpTextScale } from '@/stores/useAppStore';

const TEXT_SCALES: { label: string; value: JpTextScale }[] = [
  { label: 'Kecil', value: 0.9 },
  { label: 'Normal', value: 1 },
  { label: 'Besar', value: 1.15 },
  { label: 'Ekstra', value: 1.3 },
];

export function AkunScreen() {
  const navigate = useNavigate();
  const user = useAppStore((s) => s.user);
  const completedIds = useAppStore((s) => s.completedIds);
  const historyIds = useAppStore((s) => s.historyIds);
  const favoriteIds = useAppStore((s) => s.favoriteIds);
  const progressMap = useAppStore((s) => s.progressMap);
  const { bundle } = useModulesData();

  const hiraMastered = useMemo(
    () =>
      bundle.kana.filter(
        (k) => k.jenis === 'hiragana' && progressMap[`kana:hiragana:${k.karakter}`] === 'hafal',
      ).length,
    [bundle.kana, progressMap],
  );
  const kataMastered = useMemo(
    () =>
      bundle.kana.filter(
        (k) => k.jenis === 'katakana' && progressMap[`kana:katakana:${k.karakter}`] === 'hafal',
      ).length,
    [bundle.kana, progressMap],
  );
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const jpScale = useAppStore((s) => s.jpScale);
  const setJpScale = useAppStore((s) => s.setJpScale);
  const setBrandKitOpen = useAppStore((s) => s.setBrandKitOpen);
  const showToast = useAppStore((s) => s.showToast);

  const handleLogoutOrSwitch = async () => {
    if (!user.isGuest) {
      await signOutAccount();
      showToast('Anda telah keluar dari akun.');
    }
    navigate('/welcome');
  };

  return (
    <AppShell showBottomNav>
      <div className="flex-1 px-5 sm:px-8 pt-4 pb-8 max-w-4xl w-full mx-auto flex flex-col justify-between screen-enter">
        <div>
          {/* Top Logo */}
          <div className="flex items-center justify-between mb-5">
            <div className="md:hidden">
              <NihonGoLogo variant="default" />
            </div>
            <h1 className="hidden md:block text-2xl font-extrabold text-sumi">Profil &amp; Akun</h1>
            <button
              type="button"
              onClick={() => navigate('/tentang')}
              className="min-h-[44px] px-2 text-xs sm:text-sm font-bold text-torii hover:underline inline-flex items-center"
            >
              Tentang Kami
            </button>
          </div>

          {/* Circular Japanese Avatar + Name + Email */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-jp-gradient p-1 shadow-md shrink-0">
              <div className="w-full h-full rounded-full bg-rice flex items-center justify-center overflow-hidden">
                <JapaneseArtwork type="daruma-win" />
              </div>
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-extrabold text-sumi leading-tight truncate">
                {user.name}
              </h2>
              <p className="text-xs sm:text-sm text-sumiMuted font-medium mt-0.5 truncate">
                {user.email}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                <span className="inline-block px-3 py-0.5 rounded-full bg-vermilion/15 text-torii text-[11px] font-extrabold">
                  Target: JLPT N5 → N1
                </span>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-washi border border-sand text-sumiMuted text-[11px] font-bold">
                  {user.isGuest ? 'Mode Tamu (Lokal)' : 'Akun Terhubung'}
                </span>
              </div>
            </div>
          </div>

          {user.isGuest && (
            <div className="mt-4 p-4 rounded-2xl bg-rice border border-vermilion/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-card">
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-sumi">
                  Progres tersimpan di perangkat ini
                </p>
                <p className="text-xs text-sumiMuted mt-0.5">
                  Daftar akun gratis untuk menyinkronkan hafalan dan riwayat lintas perangkat.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/register')}
                className="min-h-[44px] px-5 py-2 rounded-full bg-jp-gradient text-[#FFFDF9] text-xs font-extrabold shrink-0 hover:opacity-95 transition"
              >
                Daftar untuk menyimpan progres
              </button>
            </div>
          )}

          <hr className="my-5 border-t-2 border-sumi/15 rounded-full" />

          {/* Calm Kana Progress Tracker */}
          <section className="mb-4 p-4 rounded-2xl bg-rice border border-sand grid grid-cols-1 sm:grid-cols-2 gap-3 shadow-card">
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-sumi">Hiragana</span>
                <span className="text-torii">{hiraMastered}/104 dikuasai</span>
              </div>
              <div className="h-2 rounded-full bg-washi overflow-hidden border border-sand">
                <div
                  className="h-full bg-jp-gradient transition-all"
                  style={{ width: `${Math.round((hiraMastered / 104) * 100)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-sumi">Katakana</span>
                <span className="text-torii">{kataMastered}/104 dikuasai</span>
              </div>
              <div className="h-2 rounded-full bg-washi overflow-hidden border border-sand">
                <div
                  className="h-full bg-jp-gradient transition-all"
                  style={{ width: `${Math.round((kataMastered / 104) * 100)}%` }}
                />
              </div>
            </div>
          </section>

          {/* 3 Clean List Items */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => navigate('/koleksi')}
              className="w-full min-h-[68px] p-3.5 rounded-2xl bg-rice border border-sand hover:border-vermilion flex items-center justify-between transition text-left shadow-card"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-washi border border-sand flex items-center justify-center text-base shrink-0">
                  📚
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold text-sumi">Koleksi Saya</h3>
                  <p className="text-[11px] text-sumiMuted font-medium truncate">
                    {completedIds.length} Selesai • Dipelajari
                  </p>
                </div>
              </div>
              <span className="text-torii font-bold text-sm shrink-0">▷</span>
            </button>

            <button
              type="button"
              onClick={() => navigate(`/materi/${historyIds[0] || 'tadoku-fushimi'}`)}
              className="w-full min-h-[68px] p-3.5 rounded-2xl bg-rice border border-sand hover:border-vermilion flex items-center justify-between transition text-left shadow-card"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-washi border border-sand flex items-center justify-center text-base shrink-0">
                  🕒
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold text-sumi">Riwayat Belajar</h3>
                  <p className="text-[11px] text-sumiMuted font-medium truncate">
                    Terakhir ({historyIds.length} Modul)
                  </p>
                </div>
              </div>
              <span className="text-torii font-bold text-sm shrink-0">▷</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/favorit')}
              className="w-full min-h-[68px] p-3.5 rounded-2xl bg-rice border border-sand hover:border-vermilion flex items-center justify-between transition text-left shadow-card"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-washi border border-sand flex items-center justify-center text-base shrink-0">
                  ❤️
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold text-sumi">Favorit Saya</h3>
                  <p className="text-[11px] text-sumiMuted font-medium truncate">
                    {favoriteIds.length} Materi Tersimpan
                  </p>
                </div>
              </div>
              <span className="text-torii font-bold text-sm shrink-0">▷</span>
            </button>
          </div>

          {/* Reading & Theme Preferences */}
          <section className="mt-5 p-4 rounded-2xl bg-rice border border-sand space-y-4 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-sumi">Tampilan Tema</h3>
                <p className="text-xs text-sumiMuted">
                  Pilih Washi Cream (terang) atau Sumi Night (gelap hangat)
                </p>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="min-h-[44px] px-4 py-2 rounded-full bg-washi border border-sand hover:border-vermilion text-xs font-extrabold text-sumi shrink-0 transition"
              >
                {theme === 'dark' ? '☀️ Washi' : '🌙 Sumi'}
              </button>
            </div>

            <div className="pt-3 border-t border-sand flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
              <div>
                <h3 className="text-sm font-extrabold text-sumi">Ukuran Teks Jepang</h3>
                <p className="text-xs text-sumiMuted">
                  Sesuaikan kenyamanan membaca Kanji &amp; Kana
                </p>
              </div>
              <div className="grid grid-cols-4 gap-1.5 shrink-0">
                {TEXT_SCALES.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setJpScale(opt.value)}
                    className={`min-h-[40px] px-2.5 rounded-xl text-xs font-bold border transition ${
                      jpScale === opt.value
                        ? 'bg-vermilion text-[#FFFDF9] border-vermilion'
                        : 'bg-washi border-sand text-sumi hover:border-vermilion'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-sand flex items-center justify-between">
              <span className="text-xs font-bold text-sumiMuted">Sistem Desain Visual</span>
              <button
                type="button"
                onClick={() => setBrandKitOpen(true)}
                className="min-h-[40px] px-3.5 rounded-full bg-washi border border-sand text-xs font-bold text-torii hover:border-vermilion transition"
              >
                🎨 Brand Kit &amp; Tekstur
              </button>
            </div>
          </section>
        </div>

        {/* Switch Account / Logout Button */}
        <button
          type="button"
          onClick={handleLogoutOrSwitch}
          className="mt-6 w-full min-h-[48px] py-3 rounded-full bg-rice border border-torii/40 text-torii text-xs sm:text-sm font-extrabold hover:bg-torii hover:text-[#FFFDF9] transition"
        >
          {user.isGuest ? 'Masuk / Daftar Akun' : 'Keluar dari Akun'}
        </button>
      </div>
    </AppShell>
  );
}
