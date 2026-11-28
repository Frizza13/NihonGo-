import { z } from 'zod';

export const LevelCodeSchema = z.enum(['DASAR', 'N5', 'N4', 'N3', 'N2', 'N1']);

export const ModuleSeedSchema = z.object({
  slug: z.string().min(1),
  level_code: LevelCodeSchema,
  tipe: z.enum(['kotoba', 'bunpou', 'kanji', 'tadoku', 'aksara']),
  judul: z.string().min(1),
  judul_singkat: z.string().min(1),
  deskripsi: z.string().min(1),
  urutan: z.number().int().nonnegative(),
  tema: z.string().min(1),
  artwork: z.enum([
    'fuji-hero',
    'hiragana',
    'torii-story',
    'kanji-n5',
    'bunpou',
    'sakura-n3',
    'business-n1',
    'daruma-win',
  ]),
  verified: z.boolean().default(true),
  placeholder: z.boolean().default(false),
});

export const KanaSeedSchema = z.object({
  karakter: z.string().min(1),
  jenis: z.enum(['hiragana', 'katakana']),
  romaji: z.string().min(1),
  grup: z.enum(['dasar', 'dakuten', 'handakuten', 'yoon']),
  urutan: z.number().int().positive(),
  mnemonic_text: z.string().min(1),
  mnemonic_hint: z.string().min(1),
  stroke_data: z.record(z.string(), z.unknown()).nullable().optional(),
  verified: z.boolean().default(true),
  placeholder: z.boolean().default(false),
});

export const VocabExampleSchema = z.object({
  jp: z.string().min(1),
  kana: z.string().min(1),
  id: z.string().min(1),
  catatan: z.string().optional(),
});

export const VocabSeedSchema = z.object({
  kata: z.string().min(1),
  kana_reading: z.string().min(1),
  romaji: z.string().min(1),
  arti_id: z.string().min(1),
  jenis_kata: z.string().min(1),
  level_code: LevelCodeSchema,
  tema: z.string().min(1),
  contoh_kalimat: z.array(VocabExampleSchema).min(1),
  module_slug: z.string().min(1),
  verified: z.boolean().default(true),
  placeholder: z.boolean().default(false),
});

export const KanjiJukugoSchema = z.object({
  kata: z.string().min(1),
  baca: z.string().min(1),
  arti: z.string().min(1),
});

export const KanjiSeedSchema = z.object({
  karakter: z.string().min(1),
  arti_id: z.string().min(1),
  onyomi: z.array(z.string()),
  kunyomi: z.array(z.string()),
  jumlah_coretan: z.number().int().positive(),
  radikal: z.string().min(1),
  level_code: LevelCodeSchema,
  jukugo: z.array(KanjiJukugoSchema).min(1),
  verified: z.boolean().default(true),
  placeholder: z.boolean().default(false),
});

export const GrammarSeedSchema = z.object({
  judul: z.string().min(1),
  pola: z.string().min(1),
  penjelasan: z.string().min(1),
  contoh: z.array(VocabExampleSchema).min(1),
  perbandingan: z.string().nullable().optional(),
  level_code: LevelCodeSchema,
  module_slug: z.string().min(1),
  verified: z.boolean().default(true),
  placeholder: z.boolean().default(false),
});

export const ReadingTokenSchema = z.object({
  teks: z.string().min(1),
  baca: z.string().nullable().optional(),
  ref_type: z.enum(['kanji', 'vocab', 'grammar']).nullable().optional(),
  ref_id: z.string().nullable().optional(),
  break_after: z.boolean().optional(),
});

export const ReadingSeedSchema = z.object({
  judul: z.string().min(1),
  level_code: LevelCodeSchema,
  module_slug: z.string().min(1),
  urutan: z.number().int().nonnegative(),
  isi: z.array(ReadingTokenSchema).min(1),
  terjemahan: z.string().min(1),
  catatan: z.string().nullable().optional(),
  verified: z.boolean().default(true),
  placeholder: z.boolean().default(false),
});

export const QuestionSeedSchema = z.object({
  section: z.enum(['moji_goi', 'bunpou_dokkai', 'choukai']),
  soal: z.string().min(1),
  pilihan: z.array(z.string().min(1)).length(4),
  jawaban_benar: z.number().int().min(0).max(3),
  penjelasan: z.string().min(1),
  audio_text: z.string().nullable().optional(),
  urutan: z.number().int().positive(),
  verified: z.boolean().default(true),
  placeholder: z.boolean().default(false),
});

export const ExamSetSeedSchema = z.object({
  slug: z.string().min(1),
  judul: z.string().min(1),
  level_code: LevelCodeSchema,
  deskripsi: z.string().min(1),
  durasi_menit: z.number().int().positive(),
  verified: z.boolean().default(true),
  placeholder: z.boolean().default(false),
  questions: z.array(QuestionSeedSchema).min(1),
});

export const ModulesFileSchema = z.array(ModuleSeedSchema).min(1);
export const KanaFileSchema = z.array(KanaSeedSchema).min(1);
export const VocabFileSchema = z.array(VocabSeedSchema).min(1);
export const KanjiFileSchema = z.array(KanjiSeedSchema).min(1);
export const GrammarFileSchema = z.array(GrammarSeedSchema).min(1);
export const ReadingFileSchema = z.array(ReadingSeedSchema).min(1);
export const ExamFileSchema = z.array(ExamSetSeedSchema).min(1);

export type ModuleSeed = z.infer<typeof ModuleSeedSchema>;
export type KanaSeed = z.infer<typeof KanaSeedSchema>;
export type VocabSeed = z.infer<typeof VocabSeedSchema>;
export type KanjiSeed = z.infer<typeof KanjiSeedSchema>;
export type GrammarSeed = z.infer<typeof GrammarSeedSchema>;
export type ReadingTokenSeed = z.infer<typeof ReadingTokenSchema>;
export type ReadingSeed = z.infer<typeof ReadingSeedSchema>;
export type QuestionSeed = z.infer<typeof QuestionSeedSchema>;
export type ExamSetSeed = z.infer<typeof ExamSetSeedSchema>;
