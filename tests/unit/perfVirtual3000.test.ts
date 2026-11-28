import { describe, expect, it } from 'vitest';
import type { GrammarSeed, KanjiSeed, VocabSeed } from '@/data/seed/schema';
import { dictionarySearchIndex } from '@/lib/search/dictionaryIndex';

describe('scalability with 3,000+ entries (Kotoba & Kanji)', () => {
  it('indexes and searches 3,000 synthetic vocab + 2,136 kanji entries smoothly', () => {
    const bigVocab: VocabSeed[] = Array.from({ length: 3000 }, (_, i) => ({
      kata: `単語${i}`,
      kana_reading: `たんご${i}`,
      romaji: `tango${i}`,
      arti_id: `Kosakata uji ${i}`,
      jenis_kata: 'kata benda',
      level_code: (['N5', 'N4', 'N3', 'N2', 'N1'] as const)[i % 5],
      tema: `Tema ${i % 10}`,
      contoh_kalimat: [{ jp: `単語${i}です。`, kana: `たんご${i}です。`, id: `Contoh ${i}` }],
      module_slug: 'kotoba-n5-inti',
      verified: true,
      placeholder: true,
    }));

    const bigKanji: KanjiSeed[] = Array.from({ length: 2136 }, (_, i) => ({
      karakter: String.fromCodePoint(0x4e00 + i),
      arti_id: `Kanji uji ${i}`,
      onyomi: ['カン'],
      kunyomi: ['み.る'],
      jumlah_coretan: (i % 16) + 1,
      radikal: '一 (Satu)',
      level_code: (['N5', 'N4', 'N3', 'N2', 'N1'] as const)[i % 5],
      jukugo: [{ kata: `漢${i}`, baca: `かん${i}`, arti: `Arti ${i}` }],
      verified: true,
      placeholder: true,
    }));

    const grammar: GrammarSeed[] = [];

    const t0 = performance.now();
    const res = dictionarySearchIndex.search('tango2500', bigVocab, bigKanji, grammar);
    const elapsedMs = performance.now() - t0;

    expect(res.vocab.some((v) => v.title === '単語2500')).toBe(true);
    expect(elapsedMs).toBeLessThan(1500);
  });
});
