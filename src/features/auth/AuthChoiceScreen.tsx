import { useNavigate } from 'react-router-dom';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';
import { useAppStore } from '@/stores/useAppStore';

export function AuthChoiceScreen() {
  const navigate = useNavigate();
  const setUser = useAppStore((s) => s.setUser);
  const showToast = useAppStore((s) => s.showToast);

  const handleGuestMode = () => {
    setUser({ id: null, name: 'Tamu NihonGo!', email: 'Mode Tamu (Lokal)', isGuest: true });
    showToast('🍵 Masuk sebagai Mode Tamu');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-jp-pattern-cream flex flex-col items-center justify-between p-6 sm:p-10 screen-enter pt-safe pb-safe">
      <div className="w-full max-w-md flex justify-start">
        <button
          type="button"
          onClick={() => navigate('/splash')}
          aria-label="Kembali ke Splash"
          className="min-w-[44px] min-h-[44px] rounded-full bg-rice border border-sand flex items-center justify-center text-sumi font-bold text-sm hover:border-vermilion transition"
        >
          ←
        </button>
      </div>

      <div className="flex flex-col items-center text-center my-auto w-full max-w-sm py-8">
        <NihonGoLogo variant="badge" />
        <h1 className="mt-5 text-2xl font-extrabold text-sumi">Selamat Datang di NihonGo!</h1>
        <p className="mt-2 text-xs sm:text-sm text-sumiMuted max-w-[300px] leading-relaxed">
          Belajar bahasa Jepang terstruktur dari nol hingga mahir tanpa tekanan skor.
        </p>

        <div className="w-full max-w-[290px] mt-8 space-y-3.5">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="w-full min-h-[48px] py-3.5 rounded-full bg-jp-gradient text-[#FFFDF9] font-extrabold text-sm tracking-wide shadow-md hover:opacity-95 transition"
          >
            MASUK
          </button>
          <button
            type="button"
            onClick={() => navigate('/register')}
            className="w-full min-h-[48px] py-3.5 rounded-full bg-rice border-2 border-torii text-torii font-extrabold text-sm tracking-wide hover:bg-torii/5 transition"
          >
            DAFTAR
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={handleGuestMode}
        className="min-h-[44px] px-4 text-xs sm:text-sm font-bold text-sumiMuted hover:text-vermilion underline underline-offset-4 mb-2"
      >
        Masuk Langsung ke Beranda (Mode Tamu)
      </button>
    </div>
  );
}
