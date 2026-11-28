import { describe, expect, it } from 'vitest';
import kanjiJson from '@/data/seed/kanji.n5.json';
import vocabJson from '@/data/seed/vocab.n5.json';
import type { KanjiSeed, VocabSeed } from '@/data/seed/schema';
import { tokenizeJapaneseText } from '@/lib/japanese/tokenizer';

describe('tokenizeJapaneseText (longest-match fallback)', () => {
  const vocab = vocabJson as VocabSeed[];
  const kanji = kanjiJson as KanjiSeed[];

  it('matches longest known vocab compounds before falling back to single kanji', () => {
    const tokens = tokenizeJapaneseText('毎日学校へ行きます。', vocab, kanji);

    const texts = tokens.map((t) => t.teks);
    expect(texts).toContain('毎日');
    expect(texts).toContain('学校');
    expect(texts).toContain('行');

    const ikuKanji = tokens.find((t) => t.teks === '行');
    expect(ikuKanji?.ref_type).toBe('kanji');

    const mainichi = tokens.find((t) => t.teks === '毎日');
    expect(mainichi?.ref_type).toBe('vocab');
    expect(mainichi?.baca).toBe('まいにち');

    const gakkou = tokens.find((t) => t.teks === '学校');
    expect(gakkou?.ref_type).toBe('vocab');
    expect(gakkou?.baca).toBe('がっこう');
  });

  it('marks unknown kanji gracefully so popover can show "Belum ada di kamus"', () => {
    const tokens = tokenizeJapaneseText('綺麗な桜', vocab, kanji);
    const kireiKanji = tokens.find((t) => t.teks === '綺');
    expect(kireiKanji?.ref_type).toBe('kanji');
    expect(kireiKanji?.ref_id).toBe('綺');
  });
});
