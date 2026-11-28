import type { KanjiSeed, VocabSeed } from '@/data/seed/schema';
import type { ProgressStatus } from '@/services/storage/types';

export type FlashcardSourceType = 'vocab' | 'kanji';
export type FlashcardMode =
  | 'arti_ke_baca'
  | 'baca_ke_arti'
  | 'kanji_ke_arti'
  | 'arti_ke_kanji';
export type FlashcardStatusFilter = 'semua' | ProgressStatus;

export interface FlashcardItem {
  itemType: 'vocab' | 'kanji';
  itemId: string;
  frontPrimary: string;
  frontSub?: string;
  backPrimary: string;
  backSub?: string;
  speechText: string;
  levelCode: string;
  tema?: string;
  status: ProgressStatus;
}

export interface FlashcardFilterOptions {
  sourceType: FlashcardSourceType;
  mode: FlashcardMode;
  level: string; // 'Semua' | 'N5' | ...
  tema: string; // 'Semua' | tema
  statusFilter: FlashcardStatusFilter;
  favoritesOnly: boolean;
  bookmarkedVocabKeys: string[];
  bookmarkedKanjiKeys: string[];
  progressMap: Record<string, ProgressStatus>;
}

export function buildFlashcardDeck(
  vocabList: VocabSeed[],
  kanjiList: KanjiSeed[],
  options: FlashcardFilterOptions,
): FlashcardItem[] {
  const {
    sourceType,
    mode,
    level,
    tema,
    statusFilter,
    favoritesOnly,
    bookmarkedVocabKeys,
    bookmarkedKanjiKeys,
    progressMap,
  } = options;

  if (sourceType === 'vocab') {
    const filtered = vocabList.filter((v) => {
      if (level !== 'Semua' && v.level_code !== level) return false;
      if (tema !== 'Semua' && v.tema !== tema) return false;
      if (favoritesOnly && !bookmarkedVocabKeys.includes(v.kata)) return false;

      const st: ProgressStatus = progressMap[`vocab:${v.kata}`] ?? 'belum_hafal';
      if (statusFilter !== 'semua' && st !== statusFilter) return false;
      return true;
    });

    return filtered.map((v): FlashcardItem => {
      const st: ProgressStatus = progressMap[`vocab:${v.kata}`] ?? 'belum_hafal';
      if (mode === 'arti_ke_baca') {
        return {
          itemType: 'vocab',
          itemId: v.kata,
          frontPrimary: v.arti_id,
          frontSub: `${v.jenis_kata} • ${v.tema}`,
          backPrimary: v.kata,
          backSub: `${v.kana_reading} (${v.romaji})`,
          speechText: v.kana_reading,
          levelCode: v.level_code,
          tema: v.tema,
          status: st,
        };
      }
      return {
        itemType: 'vocab',
        itemId: v.kata,
        frontPrimary: v.kata,
        frontSub: v.kata !== v.kana_reading ? `${v.kana_reading} • ${v.romaji}` : v.romaji,
        backPrimary: v.arti_id,
        backSub: `${v.jenis_kata} • ${v.contoh_kalimat[0]?.id ?? ''}`,
        speechText: v.kana_reading,
        levelCode: v.level_code,
        tema: v.tema,
        status: st,
      };
    });
  }

  // Kanji deck
  const filteredKanji = kanjiList.filter((k) => {
    if (level !== 'Semua' && k.level_code !== level) return false;
    if (favoritesOnly && !bookmarkedKanjiKeys.includes(k.karakter)) return false;

    const st: ProgressStatus = progressMap[`kanji:${k.karakter}`] ?? 'belum_hafal';
    if (statusFilter !== 'semua' && st !== statusFilter) return false;
    return true;
  });

  return filteredKanji.map((k): FlashcardItem => {
    const st: ProgressStatus = progressMap[`kanji:${k.karakter}`] ?? 'belum_hafal';
    const readings = [
      k.onyomi.length ? `On: ${k.onyomi.join(', ')}` : '',
      k.kunyomi.length ? `Kun: ${k.kunyomi.join(', ')}` : '',
    ]
      .filter(Boolean)
      .join(' • ');

    const speech = k.kunyomi[0]?.replace('.', '') || k.onyomi[0] || k.karakter;

    if (mode === 'arti_ke_kanji') {
      return {
        itemType: 'kanji',
        itemId: k.karakter,
        frontPrimary: k.arti_id,
        frontSub: `${k.level_code} • ${k.jumlah_coretan} coretan`,
        backPrimary: k.karakter,
        backSub: readings,
        speechText: speech,
        levelCode: k.level_code,
        status: st,
      };
    }

    return {
      itemType: 'kanji',
      itemId: k.karakter,
      frontPrimary: k.karakter,
      frontSub: `${k.level_code} • Radikal ${k.radikal}`,
      backPrimary: k.arti_id,
      backSub: readings,
      speechText: speech,
      levelCode: k.level_code,
      status: st,
    };
  });
}

export function shuffleItems<T>(items: T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
