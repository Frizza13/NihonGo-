import { getLocalDb } from './indexedDb';
import type {
  BookmarkRecord,
  FolderRecord,
  GuestSnapshot,
  PracticeSessionRecord,
  ProfileRecord,
  ProgressRepository,
  ProgressStatus,
  SrsCardRecord,
  StudyDayRecord,
  SyncQueueItem,
  UserProgressRecord,
} from './types';

export const GUEST_USER_ID = 'guest-local';
const GUEST_META_SYNCED_KEY = 'guest_synced_user_ids';
const GUEST_SEEDED_DEFAULTS_KEY = 'guest_defaults_initialized';

function makeUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function itemCompositeKey(itemType: string, itemId: string): string {
  return `${itemType}:${itemId}`;
}

export class LocalRepository implements ProgressRepository {
  async ensureInitialized(): Promise<void> {
    const db = await getLocalDb();
    const seeded = await db.get('meta', GUEST_SEEDED_DEFAULTS_KEY);
    if (seeded) return;

    const existingBookmarks = await db.getAll('bookmarks');
    if (existingBookmarks.length === 0) {
      const now = new Date().toISOString();
      const defaultFavs = ['hiragana-dasar', 'tadoku-fushimi', 'kanji-alam-n5'];
      for (const slug of defaultFavs) {
        await db.put(
          'bookmarks',
          {
            id: makeUuid(),
            user_id: GUEST_USER_ID,
            folder_id: null,
            item_type: 'module',
            item_id: slug,
            created_at: now,
          },
          itemCompositeKey('module', slug),
        );
      }
    }

    const existingProfile = await db.get('profile', GUEST_USER_ID);
    if (!existingProfile) {
      await db.put('profile', {
        id: GUEST_USER_ID,
        nama_tampilan: 'Tamu NihonGo!',
        level_target: 'N5',
        tema: 'light',
        furigana_default: true,
        kecepatan_audio: 1.0,
        skala_teks_jp: 1.0,
        created_at: new Date().toISOString(),
      });
    }

    await db.put('meta', { key: GUEST_SEEDED_DEFAULTS_KEY, value: true });
  }

  async getProfile(): Promise<ProfileRecord | null> {
    await this.ensureInitialized();
    const db = await getLocalDb();
    return (await db.get('profile', GUEST_USER_ID)) ?? null;
  }

  async updateProfile(
    patch: Partial<Omit<ProfileRecord, 'id' | 'created_at'>>,
  ): Promise<ProfileRecord> {
    const db = await getLocalDb();
    const current = (await this.getProfile()) ?? {
      id: GUEST_USER_ID,
      nama_tampilan: 'Tamu NihonGo!',
      level_target: 'N5',
      tema: 'light' as const,
      furigana_default: true,
      kecepatan_audio: 1.0,
      skala_teks_jp: 1.0,
      created_at: new Date().toISOString(),
    };
    const updated: ProfileRecord = { ...current, ...patch };
    await db.put('profile', updated);
    return updated;
  }

  async getAllProgress(): Promise<UserProgressRecord[]> {
    await this.ensureInitialized();
    const db = await getLocalDb();
    return db.getAll('user_progress');
  }

  async upsertProgress(
    itemType: string,
    itemId: string,
    status: ProgressStatus,
    updatedAt = new Date().toISOString(),
  ): Promise<UserProgressRecord> {
    const db = await getLocalDb();
    const key = itemCompositeKey(itemType, itemId);
    const existing = await db.get('user_progress', key);
    const record: UserProgressRecord = {
      id: existing?.id ?? makeUuid(),
      user_id: GUEST_USER_ID,
      item_type: itemType,
      item_id: itemId,
      status,
      updated_at: updatedAt,
    };
    await db.put('user_progress', record, key);
    return record;
  }

  async getAllSrsCards(): Promise<SrsCardRecord[]> {
    await this.ensureInitialized();
    const db = await getLocalDb();
    return db.getAll('srs_cards');
  }

  async upsertSrsCard(
    card: Omit<SrsCardRecord, 'id' | 'user_id'>,
  ): Promise<SrsCardRecord> {
    const db = await getLocalDb();
    const key = itemCompositeKey(card.item_type, card.item_id);
    const existing = await db.get('srs_cards', key);
    const record: SrsCardRecord = {
      id: existing?.id ?? makeUuid(),
      user_id: GUEST_USER_ID,
      ...card,
    };
    await db.put('srs_cards', record, key);
    return record;
  }

  async getFolders(): Promise<FolderRecord[]> {
    await this.ensureInitialized();
    const db = await getLocalDb();
    return db.getAll('folders');
  }

  async createFolder(nama: string): Promise<FolderRecord> {
    const db = await getLocalDb();
    const trimmed = nama.trim();
    const existing = (await db.getAll('folders')).find(
      (f) => f.nama.toLowerCase() === trimmed.toLowerCase(),
    );
    if (existing) return existing;

    const record: FolderRecord = {
      id: makeUuid(),
      user_id: GUEST_USER_ID,
      nama: trimmed,
      created_at: new Date().toISOString(),
    };
    await db.put('folders', record);
    return record;
  }

  async deleteFolder(folderId: string): Promise<void> {
    const db = await getLocalDb();
    await db.delete('folders', folderId);
    const bookmarks = await db.getAll('bookmarks');
    for (const b of bookmarks) {
      if (b.folder_id === folderId) {
        await db.put(
          'bookmarks',
          { ...b, folder_id: null },
          itemCompositeKey(b.item_type, b.item_id),
        );
      }
    }
  }

  async getBookmarks(): Promise<BookmarkRecord[]> {
    await this.ensureInitialized();
    const db = await getLocalDb();
    return db.getAll('bookmarks');
  }

  async upsertBookmark(
    itemType: string,
    itemId: string,
    folderId: string | null = null,
  ): Promise<BookmarkRecord> {
    const db = await getLocalDb();
    const key = itemCompositeKey(itemType, itemId);
    const existing = await db.get('bookmarks', key);
    const record: BookmarkRecord = {
      id: existing?.id ?? makeUuid(),
      user_id: GUEST_USER_ID,
      folder_id: folderId,
      item_type: itemType,
      item_id: itemId,
      created_at: existing?.created_at ?? new Date().toISOString(),
    };
    await db.put('bookmarks', record, key);
    return record;
  }

  async removeBookmark(itemType: string, itemId: string): Promise<void> {
    const db = await getLocalDb();
    await db.delete('bookmarks', itemCompositeKey(itemType, itemId));
  }

  async getStudyDays(): Promise<StudyDayRecord[]> {
    await this.ensureInitialized();
    const db = await getLocalDb();
    return db.getAll('study_days');
  }

  async recordStudyDay(
    tanggal: string,
    sesiDelta: number,
    menitDelta: number,
  ): Promise<StudyDayRecord> {
    const db = await getLocalDb();
    const existing = await db.get('study_days', tanggal);
    const record: StudyDayRecord = {
      id: existing?.id ?? makeUuid(),
      user_id: GUEST_USER_ID,
      tanggal,
      jumlah_sesi: (existing?.jumlah_sesi ?? 0) + Math.max(0, sesiDelta),
      menit: (existing?.menit ?? 0) + Math.max(0, menitDelta),
    };
    await db.put('study_days', record, tanggal);
    return record;
  }

  async getPracticeSessions(): Promise<PracticeSessionRecord[]> {
    await this.ensureInitialized();
    const db = await getLocalDb();
    return db.getAll('practice_sessions');
  }

  async addPracticeSession(
    session: Omit<PracticeSessionRecord, 'id' | 'user_id' | 'created_at'>,
  ): Promise<PracticeSessionRecord> {
    const db = await getLocalDb();
    const record: PracticeSessionRecord = {
      id: makeUuid(),
      user_id: GUEST_USER_ID,
      ...session,
      created_at: new Date().toISOString(),
    };
    await db.put('practice_sessions', record);
    return record;
  }

  // Content offline cache helpers
  async getCachedContent<T>(key: string): Promise<T | null> {
    const db = await getLocalDb();
    const row = await db.get('content_cache', key);
    return row ? (row.data as T) : null;
  }

  async setCachedContent<T>(key: string, data: T): Promise<void> {
    const db = await getLocalDb();
    await db.put('content_cache', {
      key,
      data,
      updated_at: new Date().toISOString(),
    });
  }

  // Offline sync queue helpers
  async getSyncQueue(userId: string): Promise<SyncQueueItem[]> {
    const db = await getLocalDb();
    const all = await db.getAll('sync_queue');
    return all
      .filter((item) => item.user_id === userId)
      .sort((a, b) => a.created_at.localeCompare(b.created_at));
  }

  async enqueueSyncMutation(item: Omit<SyncQueueItem, 'id' | 'created_at'>): Promise<void> {
    const db = await getLocalDb();
    await db.put('sync_queue', {
      id: makeUuid(),
      ...item,
      created_at: new Date().toISOString(),
    });
  }

  async removeSyncMutation(id: string): Promise<void> {
    const db = await getLocalDb();
    await db.delete('sync_queue', id);
  }

  // Guest snapshot & sync tracking helpers
  async exportGuestSnapshot(): Promise<GuestSnapshot> {
    const db = await getLocalDb();
    const syncedEntry = await db.get('meta', GUEST_META_SYNCED_KEY);
    const syncedForUserIds = Array.isArray(syncedEntry?.value)
      ? (syncedEntry.value as string[])
      : [];

    return {
      profile: await this.getProfile(),
      progress: await db.getAll('user_progress'),
      srsCards: await db.getAll('srs_cards'),
      folders: await db.getAll('folders'),
      bookmarks: await db.getAll('bookmarks'),
      studyDays: await db.getAll('study_days'),
      practiceSessions: await db.getAll('practice_sessions'),
      syncedForUserIds,
    };
  }

  async markGuestSyncedForUser(userId: string): Promise<void> {
    const db = await getLocalDb();
    const syncedEntry = await db.get('meta', GUEST_META_SYNCED_KEY);
    const current = Array.isArray(syncedEntry?.value)
      ? (syncedEntry.value as string[])
      : [];
    if (!current.includes(userId)) {
      await db.put('meta', {
        key: GUEST_META_SYNCED_KEY,
        value: [...current, userId],
      });
    }
  }
}

export const localRepository = new LocalRepository();
