import type { ArtworkType } from '@/types/prototype';

interface JapaneseArtworkProps {
  type: ArtworkType;
  className?: string;
}

export function JapaneseArtwork({ type, className = 'w-full h-full' }: JapaneseArtworkProps) {
  switch (type) {
    case 'fuji-hero':
      return (
        <svg className={className} viewBox="0 0 180 150" fill="none" aria-hidden="true">
          <circle cx="122" cy="48" r="34" fill="#FFE0B5" opacity="0.9" />
          <path d="M22 128L76 48L130 128H22Z" fill="#FFFDF9" />
          <path d="M62 69L76 48L90 69L83 65L76 71L69 65L62 69Z" fill="#F27427" />
          <path d="M106 128V86M146 128V86" stroke="#8C1D13" strokeWidth="5" strokeLinecap="round" />
          <path d="M98 86C112 90 140 90 154 86" stroke="#8C1D13" strokeWidth="6" strokeLinecap="round" />
          <path d="M102 97H150" stroke="#8C1D13" strokeWidth="4" strokeLinecap="round" />
          <rect x="34" y="104" width="46" height="28" rx="6" fill="#FFE8CC" stroke="#C83E2B" strokeWidth="2.5" />
          <text x="45" y="123" fill="#C83E2B" fontSize="14" fontWeight="800" fontFamily="Noto Sans JP">
            あ・漢
          </text>
          <circle cx="30" cy="36" r="5" fill="#FFD1DC" />
          <circle cx="156" cy="30" r="4" fill="#FFD1DC" />
          <circle cx="164" cy="54" r="3.5" fill="#FFD1DC" />
        </svg>
      );

    case 'hiragana':
      return (
        <svg className={className} viewBox="0 0 140 120" fill="none" aria-hidden="true">
          <rect width="140" height="120" fill="#FFF7EB" />
          <circle cx="70" cy="60" r="42" fill="#FDE4C8" />
          <text x="70" y="75" textAnchor="middle" fill="#C83E2B" fontSize="52" fontWeight="900" fontFamily="Noto Sans JP">
            あ
          </text>
          <text x="24" y="32" fill="#F27427" fontSize="16" fontWeight="700" fontFamily="Noto Sans JP">
            い
          </text>
          <text x="108" y="34" fill="#E0532C" fontSize="16" fontWeight="700" fontFamily="Noto Sans JP">
            う
          </text>
          <text x="26" y="102" fill="#E0532C" fontSize="16" fontWeight="700" fontFamily="Noto Sans JP">
            え
          </text>
          <text x="108" y="102" fill="#F27427" fontSize="16" fontWeight="700" fontFamily="Noto Sans JP">
            お
          </text>
        </svg>
      );

    case 'torii-story':
      return (
        <svg className={className} viewBox="0 0 140 120" fill="none" aria-hidden="true">
          <rect width="140" height="120" fill="#FCEAD2" />
          <circle cx="70" cy="48" r="28" fill="#F27427" opacity="0.28" />
          <path d="M32 34C48 39 92 39 108 34" stroke="#C83E2B" strokeWidth="6" strokeLinecap="round" />
          <path d="M38 47H102" stroke="#E0532C" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M48 37V96M92 37V96" stroke="#C83E2B" strokeWidth="6" strokeLinecap="round" />
          <path d="M20 96H120" stroke="#C83E2B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="28" cy="26" r="4" fill="#F27427" />
          <circle cx="114" cy="24" r="3.5" fill="#C83E2B" />
        </svg>
      );

    case 'kanji-n5':
      return (
        <svg className={className} viewBox="0 0 140 120" fill="none" aria-hidden="true">
          <rect width="140" height="120" fill="#FFF5E6" />
          <rect
            x="28"
            y="18"
            width="84"
            height="84"
            rx="18"
            fill="#FFFDF9"
            stroke="#E0532C"
            strokeWidth="2.5"
            strokeDasharray="5 4"
          />
          <text x="70" y="75" textAnchor="middle" fill="#2A1D18" fontSize="48" fontWeight="900" fontFamily="Noto Sans JP">
            山
          </text>
          <circle cx="104" cy="26" r="9" fill="#C83E2B" />
          <text x="104" y="30" textAnchor="middle" fill="#FFFDF9" fontSize="10" fontWeight="800">
            N5
          </text>
        </svg>
      );

    case 'bunpou':
      return (
        <svg className={className} viewBox="0 0 140 120" fill="none" aria-hidden="true">
          <rect width="140" height="120" fill="#FBE8D0" />
          <rect x="20" y="28" width="44" height="26" rx="8" fill="#C83E2B" />
          <text x="42" y="45" textAnchor="middle" fill="#FFFDF9" fontSize="13" fontWeight="700" fontFamily="Noto Sans JP">
            食べる
          </text>
          <path d="M68 41H76" stroke="#2A1D18" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="80" y="28" width="40" height="26" rx="8" fill="#F27427" />
          <text x="100" y="45" textAnchor="middle" fill="#FFFDF9" fontSize="13" fontWeight="700" fontFamily="Noto Sans JP">
            ます
          </text>
          <rect x="30" y="66" width="80" height="26" rx="13" fill="#FFFDF9" stroke="#E0532C" strokeWidth="2" />
          <text x="70" y="83" textAnchor="middle" fill="#C83E2B" fontSize="12" fontWeight="800" fontFamily="Noto Sans JP">
            食べます
          </text>
        </svg>
      );

    case 'sakura-n3':
      return (
        <svg className={className} viewBox="0 0 140 120" fill="none" aria-hidden="true">
          <rect width="140" height="120" fill="#FFF3E4" />
          <circle cx="70" cy="60" r="36" fill="#FDE0C8" />
          <text x="70" y="74" textAnchor="middle" fill="#C83E2B" fontSize="44" fontWeight="900" fontFamily="Noto Sans JP">
            桜
          </text>
          <circle cx="30" cy="30" r="6" fill="#F48FB1" />
          <circle cx="110" cy="88" r="6" fill="#F48FB1" />
        </svg>
      );

    case 'business-n1':
      return (
        <svg className={className} viewBox="0 0 140 120" fill="none" aria-hidden="true">
          <rect width="140" height="120" fill="#F7E3C9" />
          <circle cx="70" cy="58" r="36" fill="#C83E2B" />
          <text x="70" y="72" textAnchor="middle" fill="#FFFDF9" fontSize="40" fontWeight="900" fontFamily="Noto Sans JP">
            語
          </text>
        </svg>
      );

    case 'daruma-win':
    default:
      return (
        <svg className={className} viewBox="0 0 160 140" fill="none" aria-hidden="true">
          <rect width="160" height="140" rx="24" fill="#FCEAD2" />
          <circle cx="80" cy="74" r="42" fill="#C83E2B" />
          <ellipse cx="80" cy="66" rx="28" ry="20" fill="#FFFDF9" />
          <circle cx="69" cy="65" r="5" fill="#2A1D18" />
          <circle cx="91" cy="65" r="5" fill="#2A1D18" />
          <path d="M62 56C66 53 72 54 74 57M86 57C88 54 94 53 98 56" stroke="#2A1D18" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M72 76C76 79 84 79 88 76" stroke="#C83E2B" strokeWidth="2.5" strokeLinecap="round" />
          <text x="80" y="103" textAnchor="middle" fill="#FFE0B2" fontSize="16" fontWeight="900" fontFamily="Noto Sans JP">
            合格
          </text>
          <circle cx="30" cy="32" r="5" fill="#F27427" />
          <circle cx="132" cy="34" r="6" fill="#E0532C" />
        </svg>
      );
  }
}
