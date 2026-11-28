import { describe, expect, it } from 'vitest';
import {
  computeGuestMergePlan,
  hasMergeableGuestData,
  type CloudSnapshot,
} from '@/services/storage/mergeGuestData';
import type { GuestSnapshot } from '@/services/storage/types';

function makeGuestSnapshot(overrides: Partial<GuestSnapshot> = {}): GuestSnapshot {
  return {
    profile: null,
    progress: [],
    srsCards: [],
    folders: [],
    bookmarks: [],
    studyDays: [],
    practiceSessions: [],
    syncedForUserIds: [],
    ...overrides,
  };
}

function makeCloudSnapshot(overrides: Partial<CloudSnapshot> = {}): CloudSnapshot {
  return {
    userId: 'user-cloud-1',
    progress: [],
    srsCards: [],
    folders: [],
    bookmarks: [],
    studyDays: [],
    ...overrides,
  };
}

describe('mergeGuestData', () => {
  it('picks newer progress by updated_at without overwriting newer cloud records', () => {
    const guest = makeGuestSnapshot({
      progress: [
        {
          user_id: 'guest-local',
          item_type: 'kanji',
          item_id: '日',
          status: 'hafal',
          updated_at: '2026-11-27T12:00:00.000Z', // newer than cloud
        },
        {
          user_id: 'guest-local',
          item_type: 'kanji',
          item_id: '山',
          status: 'belum_hafal',
          updated_at: '2026-11-26T08:00:00.000Z', // older than cloud
        },
      ],
    });

    const cloud = makeCloudSnapshot({
      progress: [
        {
          user_id: 'user-cloud-1',
          item_type: 'kanji',
          item_id: '日',
          status: 'ragu',
          updated_at: '2026-11-27T10:00:00.000Z',
        },
        {
          user_id: 'user-cloud-1',
          item_type: 'kanji',
          item_id: '山',
          status: 'hafal',
          updated_at: '2026-11-27T09:00:00.000Z',
        },
      ],
    });

    const plan = computeGuestMergePlan(guest, cloud);
    expect(plan.progressToUpsert).toHaveLength(1);
    expect(plan.progressToUpsert[0].item_id).toBe('日');
    expect(plan.progressToUpsert[0].status).toBe('hafal');
    expect(plan.progressToUpsert[0].user_id).toBe('user-cloud-1');
  });

  it('picks newer srs_cards by last_reviewed_at and preserves newer cloud cards', () => {
    const guest = makeGuestSnapshot({
      srsCards: [
        {
          user_id: 'guest-local',
          item_type: 'vocab',
          item_id: 'みず',
          ease: 2.6,
          interval_days: 6,
          repetitions: 2,
          lapses: 0,
          due_at: '2026-12-03T00:00:00.000Z',
          last_reviewed_at: '2026-11-27T15:00:00.000Z', // newer
        },
        {
          user_id: 'guest-local',
          item_type: 'vocab',
          item_id: 'やま',
          ease: 2.1,
          interval_days: 1,
          repetitions: 1,
          lapses: 1,
          due_at: '2026-11-28T00:00:00.000Z',
          last_reviewed_at: '2026-11-25T10:00:00.000Z', // older than cloud
        },
      ],
    });

    const cloud = makeCloudSnapshot({
      srsCards: [
        {
          user_id: 'user-cloud-1',
          item_type: 'vocab',
          item_id: 'みず',
          ease: 2.5,
          interval_days: 1,
          repetitions: 1,
          lapses: 0,
          due_at: '2026-11-28T00:00:00.000Z',
          last_reviewed_at: '2026-11-26T10:00:00.000Z',
        },
        {
          user_id: 'user-cloud-1',
          item_type: 'vocab',
          item_id: 'やま',
          ease: 2.7,
          interval_days: 10,
          repetitions: 3,
          lapses: 0,
          due_at: '2026-12-07T00:00:00.000Z',
          last_reviewed_at: '2026-11-27T11:00:00.000Z',
        },
      ],
    });

    const plan = computeGuestMergePlan(guest, cloud);
    expect(plan.srsCardsToUpsert).toHaveLength(1);
    expect(plan.srsCardsToUpsert[0].item_id).toBe('みず');
  });

  it('deduplicates folders & bookmarks and sums study_days per date', () => {
    const guest = makeGuestSnapshot({
      folders: [
        { id: 'gf-1', user_id: 'guest-local', nama: 'Kanji Sulit', created_at: '2026-11-27T00:00:00Z' },
        { id: 'gf-2', user_id: 'guest-local', nama: 'Favorit N5', created_at: '2026-11-27T00:00:00Z' },
      ],
      bookmarks: [
        { id: 'gb-1', user_id: 'guest-local', folder_id: 'gf-1', item_type: 'kanji', item_id: '語', created_at: '2026-11-27T00:00:00Z' },
        { id: 'gb-2', user_id: 'guest-local', folder_id: 'gf-2', item_type: 'module', item_id: 'hiragana-dasar', created_at: '2026-11-27T00:00:00Z' },
      ],
      studyDays: [
        { user_id: 'guest-local', tanggal: '2026-11-27', jumlah_sesi: 2, menit: 15 },
      ],
    });

    const cloud = makeCloudSnapshot({
      folders: [
        { id: 'cf-1', user_id: 'user-cloud-1', nama: 'favorit n5', created_at: '2026-11-26T00:00:00Z' },
      ],
      bookmarks: [
        { id: 'cb-1', user_id: 'user-cloud-1', folder_id: 'cf-1', item_type: 'module', item_id: 'hiragana-dasar', created_at: '2026-11-26T00:00:00Z' },
      ],
      studyDays: [
        { user_id: 'user-cloud-1', tanggal: '2026-11-27', jumlah_sesi: 1, menit: 10 },
      ],
    });

    const plan = computeGuestMergePlan(guest, cloud);
    expect(plan.foldersToCreate).toEqual(['Kanji Sulit']);
    expect(plan.bookmarksToUpsert).toHaveLength(1);
    expect(plan.bookmarksToUpsert[0]).toMatchObject({
      item_type: 'kanji',
      item_id: '語',
      folder_name: 'Kanji Sulit',
    });
    expect(plan.studyDaysToUpsert).toEqual([
      {
        user_id: 'user-cloud-1',
        tanggal: '2026-11-27',
        jumlah_sesi: 3,
        menit: 25,
      },
    ]);
  });

  it('is idempotent when run a second time after marking user as synced', () => {
    const guest = makeGuestSnapshot({
      progress: [
        {
          user_id: 'guest-local',
          item_type: 'module',
          item_id: 'hiragana-dasar',
          status: 'hafal',
          updated_at: '2026-11-27T12:00:00.000Z',
        },
      ],
      studyDays: [
        { user_id: 'guest-local', tanggal: '2026-11-27', jumlah_sesi: 2, menit: 20 },
      ],
      syncedForUserIds: ['user-cloud-1'],
    });

    const cloud = makeCloudSnapshot({
      progress: [
        {
          user_id: 'user-cloud-1',
          item_type: 'module',
          item_id: 'hiragana-dasar',
          status: 'hafal',
          updated_at: '2026-11-27T12:00:00.000Z',
        },
      ],
      studyDays: [
        { user_id: 'user-cloud-1', tanggal: '2026-11-27', jumlah_sesi: 2, menit: 20 },
      ],
    });

    expect(hasMergeableGuestData(guest, 'user-cloud-1')).toBe(false);
    const secondPlan = computeGuestMergePlan(guest, cloud);
    expect(secondPlan.alreadySyncedForUser).toBe(true);
    expect(secondPlan.progressToUpsert).toHaveLength(0);
    expect(secondPlan.studyDaysToUpsert).toHaveLength(0);
    expect(secondPlan.bookmarksToUpsert).toHaveLength(0);
  });
});
