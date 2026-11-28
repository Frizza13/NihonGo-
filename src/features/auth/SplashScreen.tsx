import { useNavigate } from 'react-router-dom';
import { NihonGoLogo } from '@/components/brand/NihonGoLogo';

export function SplashScreen() {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate('/welcome')}
      className="min-h-screen bg-jp-pattern-vermilion flex flex-col items-center justify-between p-6 sm:p-10 cursor-pointer select-none screen-enter pt-safe pb-safe"
    >
      <div className="relative z-10 mt-6">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFFDF9]/20 border border-[#FFFDF9]/35 text-[#FFFDF9] text-xs font-bold tracking-wide text-center">
          Hiragana • Katakana • Bunpou • Kanji N5–N1
        </span>
      </div>

      <div className="relative z-10 my-auto py-8">
        <NihonGoLogo variant="splash" />
      </div>

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center gap-3 mb-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            navigate('/welcome');
          }}
          className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-[#FFFDF9] text-[#C83E2B] font-extrabold text-sm shadow-xl hover:scale-[1.02] active:scale-95 transition"
        >
          Mulai Belajar →
        </button>
        <span className="text-xs text-[#FFFDF9]/85 font-medium">
          Ketuk layar untuk melanjutkan
        </span>
      </div>
    </div>
  );
}
