import { describe, expect, it } from 'vitest';
import kanjiJson from '@/data/seed/kanji.n5.json';
import vocabJson from '@/data/seed/vocab.n5.json';
import type { KanjiSeed, VocabSeed } from '@/data/seed/schema';
import { buildFlashcardDeck } from '@/lib/japanese/flashcardEngine';
import {
  createInitialSrsState,
  SimplePhase4Scheduler,
  toSrsCardPayload,
} from '@/lib/srs/scheduler';
import type { ProgressStatus } from '@/services/storage/types';

describe('flashcardEngine & SrsScheduler', () => {
  const vocab = vocabJson as VocabSeed[];
  const kanji = kanjiJson as KanjiSeed[];

  it('filters flashcard deck by level, tema, status, and favorites', () => {
    const progressMap: Record<string, ProgressStatus> = {
      'vocab:水': 'hafal',
      'vocab:山': 'ragu',
    };

    const allN5 = buildFlashcardDeck(vocab, kanji, {
      sourceType: 'vocab',
      mode: 'baca_ke_arti',
      level: 'N5',
      tema: 'Semua',
      statusFilter: 'semua',
      favoritesOnly: false,
      bookmarkedVocabKeys: [],
      bookmarkedKanjiKeys: [],
      progressMap,
    });
    expect(allN5.length).toBeGreaterThanOrEqual(80);

    const onlyRagu = buildFlashcardDeck(vocab, kanji, {
      sourceType: 'vocab',
      mode: 'arti_ke_baca',
      level: 'N5',
      tema: 'Alam & Cuaca',
      statusFilter: 'ragu',
      favoritesOnly: false,
      bookmarkedVocabKeys: [],
      bookmarkedKanjiKeys: [],
      progressMap,
    });
    expect(onlyRagu).toHaveLength(1);
    expect(onlyRagu[0].itemId).toBe('山');
    expect(onlyRagu[0].frontPrimary).toBe('Gunung');
    expect(onlyRagu[0].backPrimary).toBe('山');
  });

  it('supports kanji quiz modes (kanji_ke_arti and arti_ke_kanji)', () => {
    const deck = buildFlashcardDeck(vocab, kanji, {
      sourceType: 'kanji',
      mode: 'arti_ke_kanji',
      level: 'N5',
      tema: 'Semua',
      statusFilter: 'semua',
      favoritesOnly: true,
      bookmarkedVocabKeys: [],
      bookmarkedKanjiKeys: ['山', '川'],
      progressMap: {},
    });
    expect(deck).toHaveLength(2);
    expect(deck[0].frontPrimary).toBe('Gunung');
    expect(deck[0].backPrimary).toBe('山');
  });

  it('schedules next review via SimplePhase4Scheduler interface', () => {
    const scheduler = new SimplePhase4Scheduler();
    const now = new Date('2026-11-28T00:00:00.000Z');

    const fail = scheduler.schedule(createInitialSrsState(), 'belum_hafal', now);
    expect(fail.interval_days).toBe(0);
    expect(fail.lapses).toBe(1);

    const unsure = scheduler.schedule(createInitialSrsState(), 'ragu', now);
    expect(unsure.interval_days).toBe(1);

    const good1 = scheduler.schedule(createInitialSrsState(), 'hafal', now);
    expect(good1.interval_days).toBe(3);
    expect(good1.repetitions).toBe(1);

    const payload = toSrsCardPayload('vocab', '水', undefined, 'hafal', scheduler, now);
    expect(payload.item_type).toBe('vocab');
    expect(payload.item_id).toBe('水');
  });
});
