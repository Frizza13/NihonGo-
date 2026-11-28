import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { resetLocalDbCacheForTests } from '@/services/storage/indexedDb';
import { LocalRepository } from '@/services/storage/localRepository';

describe('LocalRepository (IndexedDB guest mode)', () => {
  let repo: LocalRepository;

  beforeEach(async () => {
    await resetLocalDbCacheForTests();
    if (typeof indexedDB !== 'undefined' && indexedDB.databases) {
      const dbs = await indexedDB.databases();
      for (const dbInfo of dbs) {
        if (dbInfo.name) {
          await new Promise<void>((resolve) => {
            const req = indexedDB.deleteDatabase(dbInfo.name!);
            req.onsuccess = () => resolve();
            req.onerror = () => resolve();
            req.onblocked = () => resolve();
          });
        }
      }
    }
    repo = new LocalRepository();
  });

  it('initializes default guest profile & bookmarks and persists progress', async () => {
    const profile = await repo.getProfile();
    expect(profile?.nama_tampilan).toBe('Tamu NihonGo!');

    await repo.updateProfile({ tema: 'dark', kecepatan_audio: 0.7 });
    const updatedProfile = await repo.getProfile();
    expect(updatedProfile?.tema).toBe('dark');
    expect(updatedProfile?.kecepatan_audio).toBe(0.7);

    await repo.upsertProgress('kanji', '山', 'hafal');
    const progress = await repo.getAllProgress();
    expect(progress).toHaveLength(1);
    expect(progress[0]).toMatchObject({
      item_type: 'kanji',
      item_id: '山',
      status: 'hafal',
    });
  });

  it('persists folders, bookmarks, SRS cards, and sums study days', async () => {
    const folder = await repo.createFolder('Ujian N5');
    await repo.upsertBookmark('kanji', '日', folder.id);
    const bookmarks = await repo.getBookmarks();
    expect(bookmarks.some((b) => b.item_id === '日' && b.folder_id === folder.id)).toBe(true);

    await repo.upsertSrsCard({
      item_type: 'vocab',
      item_id: 'みず',
      ease: 2.5,
      interval_days: 1,
      repetitions: 1,
      lapses: 0,
      due_at: '2026-11-28T00:00:00.000Z',
      last_reviewed_at: '2026-11-27T10:00:00.000Z',
    });
    const cards = await repo.getAllSrsCards();
    expect(cards).toHaveLength(1);

    await repo.recordStudyDay('2026-11-27', 1, 5);
    await repo.recordStudyDay('2026-11-27', 2, 10);
    const days = await repo.getStudyDays();
    expect(days[0]).toMatchObject({
      tanggal: '2026-11-27',
      jumlah_sesi: 3,
      menit: 15,
    });
  });
});
