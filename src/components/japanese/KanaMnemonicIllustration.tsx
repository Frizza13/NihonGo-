import { KANA_MNEMONIC_VISUALS } from '@/data/mnemonics/kanaMnemonics';

interface KanaMnemonicIllustrationProps {
  char: string;
  mnemonicText: string;
  mnemonicHint: string;
  grup: string;
}

export function KanaMnemonicIllustration({
  char,
  mnemonicText,
  mnemonicHint,
  grup,
}: KanaMnemonicIllustrationProps) {
  const visual = KANA_MNEMONIC_VISUALS[char];

  if (!visual || grup !== 'dasar') {
    return (
      <div className="p-4 rounded-2xl bg-washi border border-sand flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-2xl bg-jp-gradient text-[#FFFDF9] font-jp font-black text-2xl flex items-center justify-center shrink-0 shadow-sm">
          {char}
        </div>
        <div className="min-w-0">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-torii block">
            Aturan Perubahan Bunyi ({grup})
          </span>
          <p className="text-xs font-semibold text-sumi mt-1 leading-relaxed">{mnemonicText}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3.5 rounded-2xl bg-washi border border-sand flex flex-col sm:flex-row items-center gap-4">
      <div className="relative w-28 h-28 rounded-2xl bg-rice border border-sand flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
        {/* Faint reference character behind original mnemonic vector */}
        <span
          aria-hidden="true"
          className="font-jp font-black text-[76px] leading-none text-sumi/10 select-none"
        >
          {char}
        </span>
        <svg
          viewBox="0 0 120 120"
          className="absolute inset-0 w-full h-full"
          aria-label={`Ilustrasi mnemonic ${char}: ${visual.caption}`}
          dangerouslySetInnerHTML={{ __html: visual.svgShapes }}
        />
      </div>

      <div className="min-w-0 text-center sm:text-left">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-vermilion/10 text-torii text-[10px] font-extrabold uppercase tracking-wider">
          💡 Mnemonic Visual • {mnemonicHint}
        </span>
        <p className="text-xs sm:text-sm font-bold text-sumi mt-2 leading-relaxed">
          {mnemonicText}
        </p>
        <p className="text-[11px] text-sumiMuted mt-1">{visual.caption}</p>
      </div>
    </div>
  );
}
