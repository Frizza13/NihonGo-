import type { KanaSeed } from '@/data/seed/schema';

export interface GojuuonRow {
  rowKey: string;
  label: string;
  cells: (string | null)[];
}

export const VOWEL_COLUMNS = ['a', 'i', 'u', 'e', 'o'] as const;
export const YOON_COLUMNS = ['ya', 'yu', 'yo'] as const;

export const HIRAGANA_DASAR_ROWS: GojuuonRow[] = [
  { rowKey: 'a', label: 'あ', cells: ['あ', 'い', 'う', 'え', 'お'] },
  { rowKey: 'ka', label: 'か', cells: ['か', 'き', 'く', 'け', 'こ'] },
  { rowKey: 'sa', label: 'さ', cells: ['さ', 'し', 'す', 'せ', 'そ'] },
  { rowKey: 'ta', label: 'た', cells: ['た', 'ち', 'つ', 'て', 'と'] },
  { rowKey: 'na', label: 'な', cells: ['な', 'に', 'ぬ', 'ね', 'の'] },
  { rowKey: 'ha', label: 'は', cells: ['は', 'ひ', 'ふ', 'へ', 'ほ'] },
  { rowKey: 'ma', label: 'ま', cells: ['ま', 'み', 'む', 'め', 'も'] },
  { rowKey: 'ya', label: 'や', cells: ['や', null, 'ゆ', null, 'よ'] },
  { rowKey: 'ra', label: 'ら', cells: ['ら', 'り', 'る', 'れ', 'ろ'] },
  { rowKey: 'wa', label: 'わ', cells: ['わ', null, null, null, 'を'] },
  { rowKey: 'n', label: 'ん', cells: ['ん', null, null, null, null] },
];

export const KATAKANA_DASAR_ROWS: GojuuonRow[] = [
  { rowKey: 'a', label: 'ア', cells: ['ア', 'イ', 'ウ', 'エ', 'オ'] },
  { rowKey: 'ka', label: 'カ', cells: ['カ', 'キ', 'ク', 'ケ', 'コ'] },
  { rowKey: 'sa', label: 'サ', cells: ['サ', 'シ', 'ス', 'セ', 'ソ'] },
  { rowKey: 'ta', label: 'タ', cells: ['タ', 'チ', 'ツ', 'テ', 'ト'] },
  { rowKey: 'na', label: 'ナ', cells: ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'] },
  { rowKey: 'ha', label: 'ハ', cells: ['ハ', 'ヒ', 'フ', 'ヘ', 'ホ'] },
  { rowKey: 'ma', label: 'マ', cells: ['マ', 'ミ', 'ム', 'メ', 'モ'] },
  { rowKey: 'ya', label: 'ヤ', cells: ['ヤ', null, 'ユ', null, 'ヨ'] },
  { rowKey: 'ra', label: 'ラ', cells: ['ラ', 'リ', 'ル', 'レ', 'ロ'] },
  { rowKey: 'wa', label: 'ワ', cells: ['ワ', null, null, null, 'ヲ'] },
  { rowKey: 'n', label: 'ン', cells: ['ン', null, null, null, null] },
];

export const HIRAGANA_DAKUTEN_ROWS: GojuuonRow[] = [
  { rowKey: 'ga', label: 'が', cells: ['が', 'ぎ', 'ぐ', 'げ', 'ご'] },
  { rowKey: 'za', label: 'ざ', cells: ['ざ', 'じ', 'ず', 'ぜ', 'ぞ'] },
  { rowKey: 'da', label: 'だ', cells: ['だ', 'ぢ', 'づ', 'で', 'ど'] },
  { rowKey: 'ba', label: 'ば', cells: ['ば', 'び', 'ぶ', 'べ', 'ぼ'] },
];

export const KATAKANA_DAKUTEN_ROWS: GojuuonRow[] = [
  { rowKey: 'ga', label: 'ガ', cells: ['ガ', 'ギ', 'グ', 'ゲ', 'ゴ'] },
  { rowKey: 'za', label: 'ザ', cells: ['ザ', 'ジ', 'ズ', 'ゼ', 'ゾ'] },
  { rowKey: 'da', label: 'ダ', cells: ['ダ', 'ヂ', 'ヅ', 'デ', 'ド'] },
  { rowKey: 'ba', label: 'バ', cells: ['バ', 'ビ', 'ブ', 'ベ', 'ボ'] },
];

export const HIRAGANA_HANDAKUTEN_ROWS: GojuuonRow[] = [
  { rowKey: 'pa', label: 'ぱ', cells: ['ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ'] },
];

export const KATAKANA_HANDAKUTEN_ROWS: GojuuonRow[] = [
  { rowKey: 'pa', label: 'パ', cells: ['パ', 'ピ', 'プ', 'ペ', 'ポ'] },
];

export const HIRAGANA_YOON_ROWS: GojuuonRow[] = [
  { rowKey: 'kya', label: 'きゃ', cells: ['きゃ', 'きゅ', 'きょ'] },
  { rowKey: 'sha', label: 'しゃ', cells: ['しゃ', 'しゅ', 'しょ'] },
  { rowKey: 'cha', label: 'ちゃ', cells: ['ちゃ', 'ちゅ', 'ちょ'] },
  { rowKey: 'nya', label: 'にゃ', cells: ['にゃ', 'にゅ', 'にょ'] },
  { rowKey: 'hya', label: 'ひゃ', cells: ['ひゃ', 'ひゅ', 'ひょ'] },
  { rowKey: 'mya', label: 'みゃ', cells: ['みゃ', 'みゅ', 'みょ'] },
  { rowKey: 'rya', label: 'りゃ', cells: ['りゃ', 'りゅ', 'りょ'] },
  { rowKey: 'gya', label: 'ぎゃ', cells: ['ぎゃ', 'ぎゅ', 'ぎょ'] },
  { rowKey: 'ja', label: 'じゃ', cells: ['じゃ', 'じゅ', 'じょ'] },
  { rowKey: 'bya', label: 'びゃ', cells: ['びゃ', 'びゅ', 'びょ'] },
  { rowKey: 'pya', label: 'ぴゃ', cells: ['ぴゃ', 'ぴゅ', 'ぴょ'] },
];

export const KATAKANA_YOON_ROWS: GojuuonRow[] = [
  { rowKey: 'kya', label: 'キャ', cells: ['キャ', 'キュ', 'キョ'] },
  { rowKey: 'sha', label: 'シャ', cells: ['シャ', 'シュ', 'ショ'] },
  { rowKey: 'cha', label: 'チャ', cells: ['チャ', 'チュ', 'チョ'] },
  { rowKey: 'nya', label: 'ニャ', cells: ['ニャ', 'ニュ', 'ニョ'] },
  { rowKey: 'hya', label: 'ヒャ', cells: ['ヒャ', 'ヒュ', 'ヒョ'] },
  { rowKey: 'mya', label: 'ミャ', cells: ['ミャ', 'ミュ', 'ミョ'] },
  { rowKey: 'rya', label: 'リャ', cells: ['リャ', 'リュ', 'リョ'] },
  { rowKey: 'gya', label: 'ギャ', cells: ['ギャ', 'ギュ', 'ギョ'] },
  { rowKey: 'ja', label: 'ジャ', cells: ['ジャ', 'ジュ', 'ジョ'] },
  { rowKey: 'bya', label: 'ビャ', cells: ['ビャ', 'ビュ', 'ビョ'] },
  { rowKey: 'pya', label: 'ピャ', cells: ['ピャ', 'ピュ', 'ピョ'] },
];

export function buildKanaLookupMap(kanaList: KanaSeed[], jenis: 'hiragana' | 'katakana') {
  const map = new Map<string, KanaSeed>();
  for (const item of kanaList) {
    if (item.jenis === jenis) {
      map.set(item.karakter, item);
    }
  }
  return map;
}
