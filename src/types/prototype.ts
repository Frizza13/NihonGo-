export type ArtworkType =
  | 'fuji-hero'
  | 'hiragana'
  | 'torii-story'
  | 'kanji-n5'
  | 'bunpou'
  | 'sakura-n3'
  | 'business-n1'
  | 'daruma-win';

export interface KanjiDictEntry {
  kanji: string;
  furigana: string;
  meaning: string;
  onyomi: string;
  kunyomi: string;
  strokes: number;
  level: string;
  example: string;
  radical?: string;
}

export interface PassageSegment {
  text: string;
  furigana?: string;
  kanjiKey?: string;
  breakAfter?: boolean;
}

export interface LessonPage {
  segments: PassageSegment[];
  speechText: string;
  translation: string;
  note: string;
}

export interface LearningModule {
  id: string;
  title: string;
  shortTitle: string;
  category: 'Hiragana' | 'Katakana' | 'Kotoba' | 'Bunpou' | 'Kanji' | 'Tadoku';
  level: string;
  partsCount: number;
  artwork: ArtworkType;
  defaultFavorite: boolean;
  inProgress: boolean;
  synopsis: string;
  pages: LessonPage[];
}

export interface KanaPreviewItem {
  char: string;
  romaji: string;
  type: string;
  strokes: number;
  meaning: string;
}
