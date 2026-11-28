import type { ModuleSeed } from '@/data/seed/schema';
import type { ProgressStatus } from '@/services/storage/types';
import {
  HIRAGANA_DAKUTEN_ROWS,
  HIRAGANA_DASAR_ROWS,
  HIRAGANA_HANDAKUTEN_ROWS,
  HIRAGANA_YOON_ROWS,
  KATAKANA_DAKUTEN_ROWS,
  KATAKANA_DASAR_ROWS,
  KATAKANA_HANDAKUTEN_ROWS,
  KATAKANA_YOON_ROWS,
} from './gojuuon';

export type PathNodeStatus = 'belum_mulai' | 'sedang_berjalan' | 'selesai' | 'segera_hadir';

export interface LearningPathNode {
  id: string;
  stage: 'Hiragana' | 'Katakana' | 'Salam Dasar' | 'JLPT N5' | 'JLPT N4–N1';
  title: string;
  subtitle: string;
  route: string | null;
  status: PathNodeStatus;
  completedCount: number;
  totalCount: number;
  isRecommended: boolean;
}

function evaluateKanaGroupStatus(
  jenis: 'hiragana' | 'katakana',
  chars: string[],
  progressMap: Record<string, ProgressStatus>,
): { status: PathNodeStatus; completedCount: number } {
  let startedOrDone = 0;
  for (const ch of chars) {
    const st = progressMap[`kana:${jenis}:${ch}`];
    if (st === 'ragu' || st === 'hafal') {
      startedOrDone += 1;
    }
  }
  if (startedOrDone === 0) return { status: 'belum_mulai', completedCount: 0 };
  if (startedOrDone >= chars.length) return { status: 'selesai', completedCount: chars.length };
  return { status: 'sedang_berjalan', completedCount: startedOrDone };
}

function evaluateModuleStatus(
  slug: string,
  progressMap: Record<string, ProgressStatus>,
): PathNodeStatus {
  const st = progressMap[`module:${slug}`];
  if (st === 'hafal') return 'selesai';
  if (st === 'ragu') return 'sedang_berjalan';
  return 'belum_mulai';
}

export function buildLearningPathNodes(
  modules: ModuleSeed[],
  progressMap: Record<string, ProgressStatus>,
): LearningPathNode[] {
  const nodes: Omit<LearningPathNode, 'isRecommended'>[] = [];

  // 1. Hiragana per row + Dakuten/Handakuten + Yoon
  for (const row of HIRAGANA_DASAR_ROWS) {
    const chars = row.cells.filter((c): c is string => Boolean(c));
    const res = evaluateKanaGroupStatus('hiragana', chars, progressMap);
    nodes.push({
      id: `hiragana-row-${row.rowKey}`,
      stage: 'Hiragana',
      title: `Hiragana Baris ${row.label} (${chars.join('・')})`,
      subtitle: 'Huruf dasar & mnemonic visual',
      route: '/aksara?tab=hiragana',
      status: res.status,
      completedCount: res.completedCount,
      totalCount: chars.length,
    });
  }

  const hiraDakutenChars = [
    ...HIRAGANA_DAKUTEN_ROWS.flatMap((r) => r.cells),
    ...HIRAGANA_HANDAKUTEN_ROWS.flatMap((r) => r.cells),
  ].filter((c): c is string => Boolean(c));
  const hiraDakutenRes = evaluateKanaGroupStatus('hiragana', hiraDakutenChars, progressMap);
  nodes.push({
    id: 'hiragana-dakuten-handakuten',
    stage: 'Hiragana',
    title: 'Hiragana Dakuten & Handakuten (が・ぱ)',
    subtitle: 'Perubahan bunyi dengan tanda ゛ dan ゜',
    route: '/aksara?tab=hiragana',
    status: hiraDakutenRes.status,
    completedCount: hiraDakutenRes.completedCount,
    totalCount: hiraDakutenChars.length,
  });

  const hiraYoonChars = HIRAGANA_YOON_ROWS.flatMap((r) => r.cells).filter(
    (c): c is string => Boolean(c),
  );
  const hiraYoonRes = evaluateKanaGroupStatus('hiragana', hiraYoonChars, progressMap);
  nodes.push({
    id: 'hiragana-yoon',
    stage: 'Hiragana',
    title: 'Hiragana Yoon (きゃ・しゅ・ちょ)',
    subtitle: '33 bunyi gabungan Hiragana',
    route: '/aksara?tab=hiragana',
    status: hiraYoonRes.status,
    completedCount: hiraYoonRes.completedCount,
    totalCount: hiraYoonChars.length,
  });

  // 2. Katakana per row + Dakuten/Handakuten + Yoon
  for (const row of KATAKANA_DASAR_ROWS) {
    const chars = row.cells.filter((c): c is string => Boolean(c));
    const res = evaluateKanaGroupStatus('katakana', chars, progressMap);
    nodes.push({
      id: `katakana-row-${row.rowKey}`,
      stage: 'Katakana',
      title: `Katakana Baris ${row.label} (${chars.join('・')})`,
      subtitle: 'Aksara kata serapan & nama asing',
      route: '/aksara?tab=katakana',
      status: res.status,
      completedCount: res.completedCount,
      totalCount: chars.length,
    });
  }

  const kataDakutenChars = [
    ...KATAKANA_DAKUTEN_ROWS.flatMap((r) => r.cells),
    ...KATAKANA_HANDAKUTEN_ROWS.flatMap((r) => r.cells),
  ].filter((c): c is string => Boolean(c));
  const kataDakutenRes = evaluateKanaGroupStatus('katakana', kataDakutenChars, progressMap);
  nodes.push({
    id: 'katakana-dakuten-handakuten',
    stage: 'Katakana',
    title: 'Katakana Dakuten & Handakuten (ガ・パ)',
    subtitle: 'Perubahan bunyi Katakana dengan ゛ dan ゜',
    route: '/aksara?tab=katakana',
    status: kataDakutenRes.status,
    completedCount: kataDakutenRes.completedCount,
    totalCount: kataDakutenChars.length,
  });

  const kataYoonChars = KATAKANA_YOON_ROWS.flatMap((r) => r.cells).filter(
    (c): c is string => Boolean(c),
  );
  const kataYoonRes = evaluateKanaGroupStatus('katakana', kataYoonChars, progressMap);
  nodes.push({
    id: 'katakana-yoon',
    stage: 'Katakana',
    title: 'Katakana Yoon (キャ・シュ・チョ)',
    subtitle: '33 bunyi gabungan Katakana',
    route: '/aksara?tab=katakana',
    status: kataYoonRes.status,
    completedCount: kataYoonRes.completedCount,
    totalCount: kataYoonChars.length,
  });

  // 3. Salam Dasar
  const salamMod = modules.find((m) => m.slug === 'salam-dasar');
  if (salamMod) {
    const st = evaluateModuleStatus('salam-dasar', progressMap);
    nodes.push({
      id: 'module-salam-dasar',
      stage: 'Salam Dasar',
      title: salamMod.judul,
      subtitle: '10 ungkapan sapaan sopan + kapan memakainya',
      route: '/materi/salam-dasar',
      status: st,
      completedCount: st === 'selesai' ? 1 : 0,
      totalCount: 1,
    });
  }

  // 4. JLPT N5 core sequence: Kotoba -> Bunpou -> Kanji -> Tadoku
  const n5Slugs = [
    'kotoba-n5-inti',
    'bunpou-sopansantun',
    'kanji-alam-n5',
    'tadoku-fushimi',
  ];
  for (const slug of n5Slugs) {
    const mod = modules.find((m) => m.slug === slug);
    if (!mod) continue;
    const st = evaluateModuleStatus(slug, progressMap);
    nodes.push({
      id: `module-${slug}`,
      stage: 'JLPT N5',
      title: mod.judul,
      subtitle: mod.deskripsi,
      route: `/materi/${slug}`,
      status: st,
      completedCount: st === 'selesai' ? 1 : 0,
      totalCount: 1,
    });
  }

  // 5. JLPT N4 -> N1
  nodes.push({
    id: 'level-n4',
    stage: 'JLPT N4–N1',
    title: 'JLPT N4 — Pemula Lanjut',
    subtitle: 'Kurikulum Kotoba, Bunpou, dan Kanji N4 lengkap.',
    route: null,
    status: 'segera_hadir',
    completedCount: 0,
    totalCount: 1,
  });

  const n3Mod = modules.find((m) => m.slug === 'sakura-n3');
  if (n3Mod) {
    const st = evaluateModuleStatus('sakura-n3', progressMap);
    nodes.push({
      id: 'module-sakura-n3',
      stage: 'JLPT N4–N1',
      title: `JLPT N3 — ${n3Mod.judul}`,
      subtitle: n3Mod.deskripsi,
      route: '/materi/sakura-n3',
      status: st,
      completedCount: st === 'selesai' ? 1 : 0,
      totalCount: 1,
    });
  }

  nodes.push({
    id: 'level-n2',
    stage: 'JLPT N4–N1',
    title: 'JLPT N2 — Menengah Atas',
    subtitle: 'Bacaan berita, bisnis formal, dan tata bahasa lanjutan.',
    route: null,
    status: 'segera_hadir',
    completedCount: 0,
    totalCount: 1,
  });

  const n1Mod = modules.find((m) => m.slug === 'expert-n1');
  if (n1Mod) {
    const st = evaluateModuleStatus('expert-n1', progressMap);
    nodes.push({
      id: 'module-expert-n1',
      stage: 'JLPT N4–N1',
      title: `JLPT N1 — ${n1Mod.judul}`,
      subtitle: n1Mod.deskripsi,
      route: '/materi/expert-n1',
      status: st,
      completedCount: st === 'selesai' ? 1 : 0,
      totalCount: 1,
    });
  }

  // Pick recommended next node: first actionable node that is not 'selesai'
  let recommendedAssigned = false;
  return nodes.map((node) => {
    const canRecommend =
      !recommendedAssigned && node.route !== null && node.status !== 'selesai';
    if (canRecommend) {
      recommendedAssigned = true;
    }
    return {
      ...node,
      isRecommended: canRecommend,
    };
  });
}
