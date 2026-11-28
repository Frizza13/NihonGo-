import { describe, expect, it } from 'vitest';
import modulesJson from '@/data/seed/modules.json';
import type { ModuleSeed } from '@/data/seed/schema';
import { buildLearningPathNodes } from '@/lib/japanese/learningPath';
import type { ProgressStatus } from '@/services/storage/types';

describe('learningPath', () => {
  const modules = modulesJson as ModuleSeed[];

  it('recommends the first node when no progress exists and locks nothing', () => {
    const nodes = buildLearningPathNodes(modules, {});
    expect(nodes[0].id).toBe('hiragana-row-a');
    expect(nodes[0].status).toBe('belum_mulai');
    expect(nodes[0].isRecommended).toBe(true);

    // Non-placeholder nodes are never locked (every actionable node has a route)
    const actionable = nodes.filter((n) => n.status !== 'segera_hadir');
    expect(actionable.every((n) => Boolean(n.route))).toBe(true);
  });

  it('marks a kana row completed when all letters are at least ragu and advances recommendation', () => {
    const progress: Record<string, ProgressStatus> = {
      'kana:hiragana:あ': 'hafal',
      'kana:hiragana:い': 'hafal',
      'kana:hiragana:う': 'ragu',
      'kana:hiragana:え': 'hafal',
      'kana:hiragana:お': 'hafal',
      'kana:hiragana:か': 'ragu',
    };

    const nodes = buildLearningPathNodes(modules, progress);
    const rowA = nodes.find((n) => n.id === 'hiragana-row-a');
    const rowKa = nodes.find((n) => n.id === 'hiragana-row-ka');

    expect(rowA?.status).toBe('selesai');
    expect(rowA?.isRecommended).toBe(false);

    expect(rowKa?.status).toBe('sedang_berjalan');
    expect(rowKa?.completedCount).toBe(1);
    expect(rowKa?.isRecommended).toBe(true);
  });
});
