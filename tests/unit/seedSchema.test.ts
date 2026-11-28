import { describe, expect, it } from 'vitest';
import {
  ExamFileSchema,
  GrammarFileSchema,
  KanaFileSchema,
  KanjiFileSchema,
  ModulesFileSchema,
  ReadingFileSchema,
  VocabFileSchema,
} from '@/data/seed/schema';
import modulesJson from '@/data/seed/modules.json';
import kanaJson from '@/data/seed/kana.json';
import vocabJson from '@/data/seed/vocab.n5.json';
import kanjiJson from '@/data/seed/kanji.n5.json';
import grammarJson from '@/data/seed/grammar.n5.json';
import readingJson from '@/data/seed/reading.n5.json';
import examJson from '@/data/seed/exam.n5.json';

describe('seed data schema & completeness', () => {
  it('validates all seed JSON files against strict Zod schemas', () => {
    const modules = ModulesFileSchema.parse(modulesJson);
    const kana = KanaFileSchema.parse(kanaJson);
    const vocab = VocabFileSchema.parse(vocabJson);
    const kanji = KanjiFileSchema.parse(kanjiJson);
    const grammar = GrammarFileSchema.parse(grammarJson);
    const readings = ReadingFileSchema.parse(readingJson);
    const exams = ExamFileSchema.parse(examJson);

    // Complete Hiragana & Katakana (46 dasar + 20 dakuten + 5 handakuten + 33 yoon = 104 each)
    const hiragana = kana.filter((k) => k.jenis === 'hiragana');
    const katakana = kana.filter((k) => k.jenis === 'katakana');
    expect(hiragana).toHaveLength(104);
    expect(katakana).toHaveLength(104);

    // N5 core minimums
    expect(vocab.length).toBeGreaterThanOrEqual(80);
    const n5Kanji = kanji.filter((k) => k.level_code === 'N5');
    expect(n5Kanji.length).toBeGreaterThanOrEqual(40);
    expect(grammar.length).toBeGreaterThanOrEqual(15);

    const n5Readings = readings.filter((r) => r.level_code === 'N5');
    expect(n5Readings.length).toBeGreaterThanOrEqual(3);

    expect(exams.length).toBeGreaterThanOrEqual(1);
    const sections = new Set(exams[0].questions.map((q) => q.section));
    expect(sections).toEqual(new Set(['moji_goi', 'bunpou_dokkai', 'choukai']));

    expect(modules.length).toBeGreaterThanOrEqual(5);
  });

  it('rejects malformed seed data loudly', () => {
    expect(() =>
      VocabFileSchema.parse([{ kata: '', arti_id: 'Salah' }]),
    ).toThrow();
  });
});
