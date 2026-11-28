import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import {
  ExamFileSchema,
  GrammarFileSchema,
  KanaFileSchema,
  KanjiFileSchema,
  ModulesFileSchema,
  ReadingFileSchema,
  VocabFileSchema,
} from '../src/data/seed/schema';

const SEED_DIR = path.resolve(process.cwd(), 'src/data/seed');
const OUT_FILE = path.resolve(process.cwd(), 'supabase/seed/seed.sql');

function readJson(filename: string): unknown {
  const fullPath = path.join(SEED_DIR, filename);
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
}

/** Deterministic UUID v4-formatted hash so re-running seed.sql stays 100% idempotent */
export function deterministicUuid(namespace: string, key: string): string {
  const hex = createHash('sha256').update(`${namespace}:${key}`).digest('hex');
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    `4${hex.slice(13, 16)}`,
    `8${hex.slice(17, 20)}`,
    hex.slice(20, 32),
  ].join('-');
}

function sqlStr(value: string | null | undefined): string {
  if (value === null || value === undefined) return 'null';
  return `'${value.replace(/'/g, "''")}'`;
}

function sqlJson(value: unknown): string {
  return `${sqlStr(JSON.stringify(value))}::jsonb`;
}

function sqlTextArray(arr: string[]): string {
  if (!arr.length) return `'{}'::text[]`;
  const items = arr.map((s) => `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`).join(',');
  return `'{${items}}'::text[]`;
}

function main() {
  const modules = ModulesFileSchema.parse(readJson('modules.json'));
  const kana = KanaFileSchema.parse(readJson('kana.json'));
  const vocab = VocabFileSchema.parse(readJson('vocab.n5.json'));
  const kanji = KanjiFileSchema.parse(readJson('kanji.n5.json'));
  const grammar = GrammarFileSchema.parse(readJson('grammar.n5.json'));
  const reading = ReadingFileSchema.parse(readJson('reading.n5.json'));
  const exams = ExamFileSchema.parse(readJson('exam.n5.json'));

  const moduleIdBySlug = new Map<string, string>();
  const lines: string[] = [
    '-- supabase/seed/seed.sql',
    '-- Dihasilkan otomatis oleh: npm run seed',
    '-- Aman dijalankan ulang (idempoten). Tidak memerlukan service_role key.',
    '',
    'begin;',
    '',
    '-- 1. LEVELS',
    `insert into public.levels (code, urutan, judul) values
  ('DASAR', 0, 'Aksara Dasar (Hiragana & Katakana)'),
  ('N5', 1, 'JLPT N5 — Dasar'),
  ('N4', 2, 'JLPT N4 — Pemula Lanjut'),
  ('N3', 3, 'JLPT N3 — Menengah'),
  ('N2', 4, 'JLPT N2 — Menengah Atas'),
  ('N1', 5, 'JLPT N1 — Mahir')
on conflict (code) do update set
  urutan = excluded.urutan,
  judul = excluded.judul;`,
    '',
    '-- 2. MODULES',
  ];

  for (const mod of modules) {
    const id = deterministicUuid('module', mod.slug);
    moduleIdBySlug.set(mod.slug, id);
    lines.push(
      `insert into public.modules (id, slug, level_code, tipe, judul, judul_singkat, deskripsi, urutan, tema, artwork, verified, placeholder)
values (${sqlStr(id)}::uuid, ${sqlStr(mod.slug)}, ${sqlStr(mod.level_code)}, ${sqlStr(mod.tipe)}, ${sqlStr(mod.judul)}, ${sqlStr(mod.judul_singkat)}, ${sqlStr(mod.deskripsi)}, ${mod.urutan}, ${sqlStr(mod.tema)}, ${sqlStr(mod.artwork)}, ${mod.verified}, ${mod.placeholder})
on conflict (slug) do update set
  level_code = excluded.level_code,
  tipe = excluded.tipe,
  judul = excluded.judul,
  judul_singkat = excluded.judul_singkat,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan,
  tema = excluded.tema,
  artwork = excluded.artwork,
  verified = excluded.verified,
  placeholder = excluded.placeholder;`,
    );
  }

  lines.push('', '-- 3. KANA (HIRAGANA & KATAKANA)');
  for (const item of kana) {
    const id = deterministicUuid('kana', `${item.jenis}:${item.karakter}`);
    lines.push(
      `insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values (${sqlStr(id)}::uuid, ${sqlStr(item.karakter)}, ${sqlStr(item.jenis)}, ${sqlStr(item.romaji)}, ${sqlStr(item.grup)}, ${item.urutan}, ${sqlStr(item.mnemonic_text)}, ${sqlStr(item.mnemonic_hint)}, ${item.stroke_data ? sqlJson(item.stroke_data) : 'null'}, ${item.verified}, ${item.placeholder})
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;`,
    );
  }

  lines.push('', '-- 4. VOCAB');
  for (const v of vocab) {
    const id = deterministicUuid('vocab', `${v.level_code}:${v.kata}:${v.kana_reading}`);
    const moduleId = moduleIdBySlug.get(v.module_slug) ?? null;
    lines.push(
      `insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values (${sqlStr(id)}::uuid, ${sqlStr(v.kata)}, ${sqlStr(v.kana_reading)}, ${sqlStr(v.romaji)}, ${sqlStr(v.arti_id)}, ${sqlStr(v.jenis_kata)}, ${sqlStr(v.level_code)}, ${sqlStr(v.tema)}, ${sqlJson(v.contoh_kalimat)}, ${moduleId ? `${sqlStr(moduleId)}::uuid` : 'null'}, ${v.verified}, ${v.placeholder})
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;`,
    );
  }

  lines.push('', '-- 5. KANJI');
  for (const k of kanji) {
    const id = deterministicUuid('kanji', k.karakter);
    lines.push(
      `insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values (${sqlStr(id)}::uuid, ${sqlStr(k.karakter)}, ${sqlStr(k.arti_id)}, ${sqlTextArray(k.onyomi)}, ${sqlTextArray(k.kunyomi)}, ${k.jumlah_coretan}, ${sqlStr(k.radikal)}, ${sqlStr(k.level_code)}, ${sqlJson(k.jukugo)}, ${k.verified}, ${k.placeholder})
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;`,
    );
  }

  lines.push('', '-- 6. GRAMMAR');
  for (const g of grammar) {
    const id = deterministicUuid('grammar', `${g.level_code}:${g.judul}`);
    const moduleId = moduleIdBySlug.get(g.module_slug) ?? null;
    lines.push(
      `insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values (${sqlStr(id)}::uuid, ${sqlStr(g.judul)}, ${sqlStr(g.pola)}, ${sqlStr(g.penjelasan)}, ${sqlJson(g.contoh)}, ${sqlStr(g.perbandingan ?? null)}, ${sqlStr(g.level_code)}, ${moduleId ? `${sqlStr(moduleId)}::uuid` : 'null'}, ${g.verified}, ${g.placeholder})
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;`,
    );
  }

  lines.push('', '-- 7. READING TEXTS');
  for (const r of reading) {
    const id = deterministicUuid('reading', `${r.module_slug}:${r.urutan}:${r.judul}`);
    const moduleId = moduleIdBySlug.get(r.module_slug) ?? null;
    lines.push(
      `insert into public.reading_texts (id, judul, level_code, module_id, isi, terjemahan, catatan, urutan, verified, placeholder)
values (${sqlStr(id)}::uuid, ${sqlStr(r.judul)}, ${sqlStr(r.level_code)}, ${moduleId ? `${sqlStr(moduleId)}::uuid` : 'null'}, ${sqlJson(r.isi)}, ${sqlStr(r.terjemahan)}, ${sqlStr(r.catatan ?? null)}, ${r.urutan}, ${r.verified}, ${r.placeholder})
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  isi = excluded.isi,
  terjemahan = excluded.terjemahan,
  catatan = excluded.catatan,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;`,
    );
  }

  lines.push('', '-- 8. EXAM SETS & QUESTIONS');
  for (const exam of exams) {
    const examId = deterministicUuid('exam', exam.slug);
    lines.push(
      `insert into public.exam_sets (id, judul, level_code, deskripsi, durasi_menit, verified, placeholder)
values (${sqlStr(examId)}::uuid, ${sqlStr(exam.judul)}, ${sqlStr(exam.level_code)}, ${sqlStr(exam.deskripsi)}, ${exam.durasi_menit}, ${exam.verified}, ${exam.placeholder})
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  deskripsi = excluded.deskripsi,
  durasi_menit = excluded.durasi_menit,
  verified = excluded.verified,
  placeholder = excluded.placeholder;`,
    );

    for (const q of exam.questions) {
      const qId = deterministicUuid('question', `${exam.slug}:${q.urutan}`);
      lines.push(
        `insert into public.questions (id, exam_set_id, section, soal, pilihan, jawaban_benar, penjelasan, audio_text, urutan, verified, placeholder)
values (${sqlStr(qId)}::uuid, ${sqlStr(examId)}::uuid, ${sqlStr(q.section)}, ${sqlStr(q.soal)}, ${sqlJson(q.pilihan)}, ${q.jawaban_benar}, ${sqlStr(q.penjelasan)}, ${sqlStr(q.audio_text ?? null)}, ${q.urutan}, ${q.verified}, ${q.placeholder})
on conflict (id) do update set
  exam_set_id = excluded.exam_set_id,
  section = excluded.section,
  soal = excluded.soal,
  pilihan = excluded.pilihan,
  jawaban_benar = excluded.jawaban_benar,
  penjelasan = excluded.penjelasan,
  audio_text = excluded.audio_text,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;`,
      );
    }
  }

  lines.push('', 'commit;', '');

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, lines.join('\n'), 'utf-8');

  console.log(
    `[seed] Validated & wrote ${OUT_FILE}: modules=${modules.length}, kana=${kana.length}, vocab=${vocab.length}, kanji=${kanji.length}, grammar=${grammar.length}, reading=${reading.length}, exams=${exams.length}`,
  );
}

main();
