import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import { localRepository } from '@/services/storage/localRepository';
import type {
  ExamSetSeed,
  GrammarSeed,
  KanaSeed,
  KanjiSeed,
  ModuleSeed,
  ReadingSeed,
  VocabSeed,
} from '@/data/seed/schema';
import type { KanjiDictEntry, KanaPreviewItem, LearningModule, LessonPage, PassageSegment } from '@/types/prototype';

import modulesSeedJson from '@/data/seed/modules.json';
import kanaSeedJson from '@/data/seed/kana.json';
import vocabSeedJson from '@/data/seed/vocab.n5.json';
import kanjiSeedJson from '@/data/seed/kanji.n5.json';
import grammarSeedJson from '@/data/seed/grammar.n5.json';
import readingSeedJson from '@/data/seed/reading.n5.json';
import examSeedJson from '@/data/seed/exam.n5.json';

export interface CurriculumBundle {
  modules: ModuleSeed[];
  kana: KanaSeed[];
  vocab: VocabSeed[];
  kanji: KanjiSeed[];
  grammar: GrammarSeed[];
  readings: ReadingSeed[];
  exams: ExamSetSeed[];
}

const CONTENT_CACHE_KEY = 'curriculum_bundle_v1';

function isOnline(): boolean {
  return typeof navigator === 'undefined' ? true : navigator.onLine;
}

export function getSeedCurriculumBundle(): CurriculumBundle {
  return {
    modules: modulesSeedJson as ModuleSeed[],
    kana: kanaSeedJson as KanaSeed[],
    vocab: vocabSeedJson as VocabSeed[],
    kanji: kanjiSeedJson as KanjiSeed[],
    grammar: grammarSeedJson as GrammarSeed[],
    readings: readingSeedJson as ReadingSeed[],
    exams: examSeedJson as ExamSetSeed[],
  };
}

export async function fetchCurriculumBundle(): Promise<CurriculumBundle> {
  const seed = getSeedCurriculumBundle();

  if (isSupabaseConfigured && supabase && isOnline()) {
    try {
      const [modRes, kanaRes, vocabRes, kanjiRes, grammarRes] = await Promise.all([
        supabase.from('modules').select('*').order('urutan', { ascending: true }),
        supabase.from('kana').select('*').order('urutan', { ascending: true }),
        supabase.from('vocab').select('*'),
        supabase.from('kanji').select('*'),
        supabase.from('grammar').select('*'),
      ]);

      const remoteModules = (modRes.data ?? []) as ModuleSeed[];
      const remoteKana = (kanaRes.data ?? []) as KanaSeed[];
      const remoteVocab = (vocabRes.data ?? []) as VocabSeed[];
      const remoteKanji = (kanjiRes.data ?? []) as KanjiSeed[];
      const remoteGrammar = (grammarRes.data ?? []) as GrammarSeed[];

      const merged: CurriculumBundle = {
        modules: remoteModules.length > 0 ? remoteModules : seed.modules,
        kana: remoteKana.length > 0 ? remoteKana : seed.kana,
        vocab: remoteVocab.length > 0 ? remoteVocab : seed.vocab,
        kanji: remoteKanji.length > 0 ? remoteKanji : seed.kanji,
        grammar: remoteGrammar.length > 0 ? remoteGrammar : seed.grammar,
        readings: seed.readings,
        exams: seed.exams,
      };

      await localRepository.setCachedContent(CONTENT_CACHE_KEY, merged);
      return merged;
    } catch {
      // Fallback safely to IndexedDB cache or seed JSON
    }
  }

  const cached = await localRepository.getCachedContent<CurriculumBundle>(CONTENT_CACHE_KEY);
  if (cached) return cached;

  await localRepository.setCachedContent(CONTENT_CACHE_KEY, seed);
  return seed;
}

export function buildKanjiDictionary(kanjiList: KanjiSeed[]): Record<string, KanjiDictEntry> {
  const dict: Record<string, KanjiDictEntry> = {};
  for (const k of kanjiList) {
    const firstReading = [
      ...k.onyomi.slice(0, 1).map((o) => o.toLowerCase()),
      ...k.kunyomi.slice(0, 1).map((ku) => ku.replace('.', '')),
    ]
      .filter(Boolean)
      .join(' / ');
    const firstJukugo = k.jukugo[0];

    dict[k.karakter] = {
      kanji: k.karakter,
      furigana: firstReading || '-',
      meaning: k.arti_id,
      onyomi: k.onyomi.length ? k.onyomi.join(', ') : '-',
      kunyomi: k.kunyomi.length ? k.kunyomi.join(', ') : '-',
      strokes: k.jumlah_coretan,
      level: k.level_code,
      example: firstJukugo
        ? `${firstJukugo.kata} (${firstJukugo.baca}) = ${firstJukugo.arti}`
        : k.arti_id,
      radical: k.radikal,
    };
  }
  return dict;
}

function mapCategory(tipe: ModuleSeed['tipe'], slug: string): LearningModule['category'] {
  if (slug.includes('katakana')) return 'Katakana';
  switch (tipe) {
    case 'aksara':
      return 'Hiragana';
    case 'kotoba':
      return 'Kotoba';
    case 'bunpou':
      return 'Bunpou';
    case 'kanji':
      return 'Kanji';
    case 'tadoku':
      return 'Tadoku';
  }
}

function mapLevelLabel(levelCode: ModuleSeed['level_code']): string {
  if (levelCode === 'DASAR') return 'Nol / Dasar';
  return `JLPT ${levelCode}`;
}

export function buildLearningModules(bundle: CurriculumBundle): LearningModule[] {
  return bundle.modules.map((mod) => {
    const pages: LessonPage[] = [];

    if (mod.tipe === 'tadoku') {
      const moduleReadings = bundle.readings
        .filter((r) => r.module_slug === mod.slug)
        .sort((a, b) => a.urutan - b.urutan);

      for (const r of moduleReadings) {
        pages.push({
          segments: r.isi.map(
            (tok): PassageSegment => ({
              text: tok.teks,
              furigana: tok.baca ?? undefined,
              kanjiKey: tok.ref_type === 'kanji' ? (tok.ref_id ?? tok.teks) : undefined,
              breakAfter: tok.break_after,
            }),
          ),
          speechText: r.isi.map((t) => t.teks).join(''),
          translation: r.terjemahan,
          note: r.catatan ?? 'Klik huruf Kanji bergaris putus untuk membuka detail artinya.',
        });
      }
    } else if (mod.tipe === 'aksara') {
      const jenis = mod.slug.includes('katakana') ? 'katakana' : 'hiragana';
      const dasarKana = bundle.kana
        .filter((k) => k.jenis === jenis && k.grup === 'dasar')
        .sort((a, b) => a.urutan - b.urutan);

      for (let i = 0; i < Math.min(5, Math.ceil(dasarKana.length / 5)); i += 1) {
        const group = dasarKana.slice(i * 5, i * 5 + 5);
        const segments: PassageSegment[] = [];
        group.forEach((k, idx) => {
          segments.push({ text: k.karakter, furigana: k.romaji });
          if (idx < group.length - 1) segments.push({ text: ' ・ ' });
        });
        pages.push({
          segments,
          speechText: group.map((g) => g.karakter).join('、'),
          translation: group.map((g) => g.romaji.toUpperCase()).join(' - '),
          note: group[0]?.mnemonic_text ?? 'Klik dengarkan untuk mengulang pelafalan native.',
        });
      }
    } else if (mod.tipe === 'kanji') {
      const kanjis = bundle.kanji
        .filter((k) => k.level_code === mod.level_code)
        .slice(0, 5);
      for (const k of kanjis) {
        const firstJ = k.jukugo[0];
        pages.push({
          segments: [
            { text: k.karakter, furigana: k.kunyomi[0]?.replace('.', '') || k.onyomi[0], kanjiKey: k.karakter },
            { text: firstJ ? ` — ${firstJ.kata}` : '', furigana: firstJ?.baca },
          ],
          speechText: firstJ ? `${k.karakter}、${firstJ.baca}` : k.karakter,
          translation: `${k.arti_id}${firstJ ? ` — Contoh: ${firstJ.kata} (${firstJ.arti})` : ''}`,
          note: `Radikal: ${k.radikal} • ${k.jumlah_coretan} coretan. Klik Kanji untuk membuka stempel Hanko.`,
        });
      }
    } else if (mod.tipe === 'bunpou') {
      const grammars = bundle.grammar.slice(0, 5);
      for (const g of grammars) {
        const ex = g.contoh[0];
        pages.push({
          segments: [{ text: ex.jp }],
          speechText: ex.kana,
          translation: `${g.judul} — "${ex.id}"`,
          note: `Rumus: ${g.pola}. ${g.perbandingan ?? g.penjelasan}`,
        });
      }
    } else if (mod.tipe === 'kotoba') {
      const moduleVocabs = bundle.vocab.filter((v) => v.module_slug === mod.slug);
      const vocabs = (moduleVocabs.length > 0 ? moduleVocabs : bundle.vocab).slice(
        0,
        mod.slug === 'salam-dasar' ? 10 : 5,
      );
      for (const v of vocabs) {
        const ex = v.contoh_kalimat[0];
        pages.push({
          segments: [
            { text: v.kata, furigana: v.kana_reading !== v.kata ? v.kana_reading : undefined },
            { text: ` — ${ex.jp}` },
          ],
          speechText: `${v.kana_reading}。${ex.kana}`,
          translation: `${v.arti_id} (${v.jenis_kata}) — "${ex.id}"`,
          note: ex.catatan ?? `Tema: ${v.tema} • Romaji: ${v.romaji}`,
        });
      }
    }

    if (pages.length === 0) {
      pages.push({
        segments: [{ text: mod.judul_singkat }],
        speechText: mod.judul_singkat,
        translation: mod.deskripsi,
        note: 'Materi interaktif siap dipelajari.',
      });
    }

    return {
      id: mod.slug,
      title: mod.judul,
      shortTitle: mod.judul_singkat,
      category: mapCategory(mod.tipe, mod.slug),
      level: mapLevelLabel(mod.level_code),
      partsCount: pages.length,
      artwork: mod.artwork,
      defaultFavorite: ['hiragana-dasar', 'tadoku-fushimi', 'kanji-alam-n5'].includes(mod.slug),
      inProgress: ['hiragana-dasar', 'tadoku-fushimi'].includes(mod.slug),
      synopsis: mod.deskripsi,
      pages,
    };
  });
}

export function buildKanaPreviewItems(bundle: CurriculumBundle): KanaPreviewItem[] {
  const previewChars = ['あ', 'い', 'う', 'え', 'お', 'カ', 'サ'];
  const kanaItems: KanaPreviewItem[] = previewChars.map((ch) => {
    const found = bundle.kana.find((k) => k.karakter === ch);
    return {
      char: ch,
      romaji: found?.romaji ?? '',
      type: found?.jenis === 'katakana' ? 'Katakana' : 'Hiragana',
      strokes: 2,
      meaning: found?.mnemonic_hint ?? ch,
    };
  });

  const previewKanji = ['日', '本', '語', '学', '山', '花', '桜', '夢'];
  const kanjiItems: KanaPreviewItem[] = previewKanji
    .map((ch) => bundle.kanji.find((k) => k.karakter === ch))
    .filter((k): k is KanjiSeed => Boolean(k))
    .map((k) => ({
      char: k.karakter,
      romaji: k.onyomi[0]?.toLowerCase() ?? k.kunyomi[0] ?? '',
      type: `Kanji ${k.level_code}`,
      strokes: k.jumlah_coretan,
      meaning: k.arti_id,
    }));

  return [...kanaItems, ...kanjiItems];
}
