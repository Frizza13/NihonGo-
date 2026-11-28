import { useAppStore } from '@/stores/useAppStore';

interface FuriganaToggleProps {
  className?: string;
}

export function FuriganaToggle({ className = '' }: FuriganaToggleProps) {
  const showFurigana = useAppStore((s) => s.showFurigana);
  const toggleFurigana = useAppStore((s) => s.toggleFurigana);

  return (
    <button
      type="button"
      onClick={toggleFurigana}
      aria-pressed={showFurigana}
      className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition shrink-0 ${
        showFurigana
          ? 'bg-vermilion text-[#FFFDF9] border-vermilion'
          : 'bg-washi text-sumi border-sand hover:border-vermilion'
      } ${className}`}
    >
      Furigana: {showFurigana ? 'ON' : 'OFF'}
    </button>
  );
}
