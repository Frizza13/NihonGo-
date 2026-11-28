import { supabase } from '@/lib/supabase/client';
import { localRepository } from './localRepository';
import {
  computeGuestMergePlan,
  type CloudSnapshot,
} from './mergeGuestData';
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
  UserProgressRecord,
} from './types';

function isOnline(): boolean {
  return typeof navigator === 'undefined' ? true : navigator.onLine;
}

export class SupabaseRepository implements ProgressRepository {
  private readonly userId: string;

  constructor(userId: string) {
    this.userId = userId;
  }

  private get client() {
    if (!supabase) {
      throw new Error('Supabase belum dikonfigurasi.');
    }
    return supabase;
  }

  async getProfile(): Promise<ProfileRecord | null> {
    if (!isOnline()) return localRepository.getProfile();
    const { data, error } = await this.client
      .from('profiles')
      .select('*')
      .eq('id', this.userId)
      .maybeSingle();

    if (error) {
      console.warn('[NihonGo!] Gagal memuat profil cloud, pakai cache lokal:', error.message);
      return localRepository.getProfile();
    }
    return (data as ProfileRecord | null) ?? null;
  }

  async updateProfile(
    patch: Partial<Omit<ProfileRecord, 'id' | 'created_at'>>,
  ): Promise<ProfileRecord> {
    if (!isOnline()) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'update_profile',
        payload: patch as Record<string, unknown>,
      });
      return localRepository.updateProfile(patch);
    }

    const { data, error } = await this.client
      .from('profiles')
      .upsert({ id: this.userId, ...patch }, { onConflict: 'id' })
      .select()
      .single();

    if (error) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'update_profile',
        payload: patch as Record<string, unknown>,
      });
      return localRepository.updateProfile(patch);
    }

    return data as ProfileRecord;
  }

  async getAllProgress(): Promise<UserProgressRecord[]> {
    if (!isOnline()) return localRepository.getAllProgress();
    const { data, error } = await this.client
      .from('user_progress')
      .select('*')
      .eq('user_id', this.userId);
    if (error) return localRepository.getAllProgress();
    return (data ?? []) as UserProgressRecord[];
  }

  async upsertProgress(
    itemType: string,
    itemId: string,
    status: ProgressStatus,
    updatedAt = new Date().toISOString(),
  ): Promise<UserProgressRecord> {
    const payload = {
      user_id: this.userId,
      item_type: itemType,
      item_id: itemId,
      status,
      updated_at: updatedAt,
    };

    if (!isOnline()) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'upsert_progress',
        payload,
      });
      return localRepository.upsertProgress(itemType, itemId, status, updatedAt);
    }

    const { data, error } = await this.client
      .from('user_progress')
      .upsert(payload, { onConflict: 'user_id,item_type,item_id' })
      .select()
      .single();

    if (error) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'upsert_progress',
        payload,
      });
      return localRepository.upsertProgress(itemType, itemId, status, updatedAt);
    }
    return data as UserProgressRecord;
  }

  async getAllSrsCards(): Promise<SrsCardRecord[]> {
    if (!isOnline()) return localRepository.getAllSrsCards();
    const { data, error } = await this.client
      .from('srs_cards')
      .select('*')
      .eq('user_id', this.userId);
    if (error) return localRepository.getAllSrsCards();
    return (data ?? []) as SrsCardRecord[];
  }

  async upsertSrsCard(
    card: Omit<SrsCardRecord, 'id' | 'user_id'>,
  ): Promise<SrsCardRecord> {
    const payload = { user_id: this.userId, ...card };
    if (!isOnline()) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'upsert_srs',
        payload: payload as Record<string, unknown>,
      });
      return localRepository.upsertSrsCard(card);
    }

    const { data, error } = await this.client
      .from('srs_cards')
      .upsert(payload, { onConflict: 'user_id,item_type,item_id' })
      .select()
      .single();

    if (error) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'upsert_srs',
        payload: payload as Record<string, unknown>,
      });
      return localRepository.upsertSrsCard(card);
    }
    return data as SrsCardRecord;
  }

  async getFolders(): Promise<FolderRecord[]> {
    if (!isOnline()) return localRepository.getFolders();
    const { data, error } = await this.client
      .from('folders')
      .select('*')
      .eq('user_id', this.userId)
      .order('created_at', { ascending: true });
    if (error) return localRepository.getFolders();
    return (data ?? []) as FolderRecord[];
  }

  async createFolder(nama: string): Promise<FolderRecord> {
    const clean = nama.trim();
    if (!isOnline()) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'create_folder',
        payload: { nama: clean },
      });
      return localRepository.createFolder(clean);
    }

    const { data, error } = await this.client
      .from('folders')
      .upsert({ user_id: this.userId, nama: clean }, { onConflict: 'user_id,nama' })
      .select()
      .single();

    if (error) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'create_folder',
        payload: { nama: clean },
      });
      return localRepository.createFolder(clean);
    }
    return data as FolderRecord;
  }

  async deleteFolder(folderId: string): Promise<void> {
    if (!isOnline()) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'delete_folder',
        payload: { folderId },
      });
      return localRepository.deleteFolder(folderId);
    }

    const { error } = await this.client
      .from('folders')
      .delete()
      .eq('id', folderId)
      .eq('user_id', this.userId);
    if (error) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'delete_folder',
        payload: { folderId },
      });
    }
  }

  async getBookmarks(): Promise<BookmarkRecord[]> {
    if (!isOnline()) return localRepository.getBookmarks();
    const { data, error } = await this.client
      .from('bookmarks')
      .select('*')
      .eq('user_id', this.userId);
    if (error) return localRepository.getBookmarks();
    return (data ?? []) as BookmarkRecord[];
  }

  async upsertBookmark(
    itemType: string,
    itemId: string,
    folderId: string | null = null,
  ): Promise<BookmarkRecord> {
    const payload = {
      user_id: this.userId,
      folder_id: folderId,
      item_type: itemType,
      item_id: itemId,
    };

    if (!isOnline()) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'upsert_bookmark',
        payload,
      });
      return localRepository.upsertBookmark(itemType, itemId, folderId);
    }

    const { data, error } = await this.client
      .from('bookmarks')
      .upsert(payload, { onConflict: 'user_id,item_type,item_id' })
      .select()
      .single();

    if (error) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'upsert_bookmark',
        payload,
      });
      return localRepository.upsertBookmark(itemType, itemId, folderId);
    }
    return data as BookmarkRecord;
  }

  async removeBookmark(itemType: string, itemId: string): Promise<void> {
    if (!isOnline()) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'remove_bookmark',
        payload: { item_type: itemType, item_id: itemId },
      });
      return localRepository.removeBookmark(itemType, itemId);
    }

    const { error } = await this.client
      .from('bookmarks')
      .delete()
      .eq('user_id', this.userId)
      .eq('item_type', itemType)
      .eq('item_id', itemId);

    if (error) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'remove_bookmark',
        payload: { item_type: itemType, item_id: itemId },
      });
    }
  }

  async getStudyDays(): Promise<StudyDayRecord[]> {
    if (!isOnline()) return localRepository.getStudyDays();
    const { data, error } = await this.client
      .from('study_days')
      .select('*')
      .eq('user_id', this.userId);
    if (error) return localRepository.getStudyDays();
    return (data ?? []) as StudyDayRecord[];
  }

  async recordStudyDay(
    tanggal: string,
    sesiDelta: number,
    menitDelta: number,
  ): Promise<StudyDayRecord> {
    if (!isOnline()) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'record_study_day',
        payload: { tanggal, sesiDelta, menitDelta },
      });
      return localRepository.recordStudyDay(tanggal, sesiDelta, menitDelta);
    }

    const { data, error } = await this.client.rpc('add_study_day_minutes', {
      p_tanggal: tanggal,
      p_sesi: sesiDelta,
      p_menit: menitDelta,
    });

    if (error || !data) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'record_study_day',
        payload: { tanggal, sesiDelta, menitDelta },
      });
      return localRepository.recordStudyDay(tanggal, sesiDelta, menitDelta);
    }
    return data as StudyDayRecord;
  }

  async getPracticeSessions(): Promise<PracticeSessionRecord[]> {
    if (!isOnline()) return localRepository.getPracticeSessions();
    const { data, error } = await this.client
      .from('practice_sessions')
      .select('*')
      .eq('user_id', this.userId)
      .order('created_at', { ascending: false });
    if (error) return localRepository.getPracticeSessions();
    return (data ?? []) as PracticeSessionRecord[];
  }

  async addPracticeSession(
    session: Omit<PracticeSessionRecord, 'id' | 'user_id' | 'created_at'>,
  ): Promise<PracticeSessionRecord> {
    const payload = { user_id: this.userId, ...session };
    if (!isOnline()) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'add_practice_session',
        payload,
      });
      return localRepository.addPracticeSession(session);
    }

    const { data, error } = await this.client
      .from('practice_sessions')
      .insert(payload)
      .select()
      .single();

    if (error) {
      await localRepository.enqueueSyncMutation({
        user_id: this.userId,
        op: 'add_practice_session',
        payload,
      });
      return localRepository.addPracticeSession(session);
    }
    return data as PracticeSessionRecord;
  }

  async flushSyncQueue(): Promise<number> {
    if (!isOnline() || !supabase) return 0;
    const queue = await localRepository.getSyncQueue(this.userId);
    let flushed = 0;

    for (const item of queue) {
      try {
        switch (item.op) {
          case 'update_profile':
            await this.client
              .from('profiles')
              .upsert({ id: this.userId, ...item.payload }, { onConflict: 'id' });
            break;
          case 'upsert_progress':
            await this.client
              .from('user_progress')
              .upsert(item.payload, { onConflict: 'user_id,item_type,item_id' });
            break;
          case 'upsert_srs':
            await this.client
              .from('srs_cards')
              .upsert(item.payload, { onConflict: 'user_id,item_type,item_id' });
            break;
          case 'create_folder':
            await this.client
              .from('folders')
              .upsert(
                { user_id: this.userId, nama: item.payload.nama },
                { onConflict: 'user_id,nama' },
              );
            break;
          case 'delete_folder':
            await this.client
              .from('folders')
              .delete()
              .eq('id', item.payload.folderId)
              .eq('user_id', this.userId);
            break;
          case 'upsert_bookmark':
            await this.client
              .from('bookmarks')
              .upsert(item.payload, { onConflict: 'user_id,item_type,item_id' });
            break;
          case 'remove_bookmark':
            await this.client
              .from('bookmarks')
              .delete()
              .eq('user_id', this.userId)
              .eq('item_type', item.payload.item_type)
              .eq('item_id', item.payload.item_id);
            break;
          case 'record_study_day':
            await this.client.rpc('add_study_day_minutes', {
              p_tanggal: item.payload.tanggal,
              p_sesi: item.payload.sesiDelta,
              p_menit: item.payload.menitDelta,
            });
            break;
          case 'add_practice_session':
            await this.client.from('practice_sessions').insert(item.payload);
            break;
        }
        await localRepository.removeSyncMutation(item.id);
        flushed += 1;
      } catch {
        break;
      }
    }
    return flushed;
  }

  async mergeFromGuestSnapshot(guest: GuestSnapshot): Promise<void> {
    const [progress, srsCards, folders, bookmarks, studyDays] = await Promise.all([
      this.getAllProgress(),
      this.getAllSrsCards(),
      this.getFolders(),
      this.getBookmarks(),
      this.getStudyDays(),
    ]);

    const cloud: CloudSnapshot = {
      userId: this.userId,
      progress,
      srsCards,
      folders,
      bookmarks,
      studyDays,
    };

    const plan = computeGuestMergePlan(guest, cloud);

    // 1. Folders
    const folderIdByName = new Map<string, string>();
    for (const f of folders) {
      folderIdByName.set(f.nama.trim().toLowerCase(), f.id);
    }
    for (const folderName of plan.foldersToCreate) {
      const created = await this.createFolder(folderName);
      folderIdByName.set(created.nama.trim().toLowerCase(), created.id);
    }

    // 2. Progress
    if (plan.progressToUpsert.length > 0) {
      const rows = plan.progressToUpsert.map((p) => ({
        user_id: this.userId,
        item_type: p.item_type,
        item_id: p.item_id,
        status: p.status,
        updated_at: p.updated_at,
      }));
      await this.client
        .from('user_progress')
        .upsert(rows, { onConflict: 'user_id,item_type,item_id' });
    }

    // 3. SRS cards
    if (plan.srsCardsToUpsert.length > 0) {
      const rows = plan.srsCardsToUpsert.map((c) => ({
        user_id: this.userId,
        item_type: c.item_type,
        item_id: c.item_id,
        ease: c.ease,
        interval_days: c.interval_days,
        repetitions: c.repetitions,
        lapses: c.lapses,
        due_at: c.due_at,
        last_reviewed_at: c.last_reviewed_at,
      }));
      await this.client
        .from('srs_cards')
        .upsert(rows, { onConflict: 'user_id,item_type,item_id' });
    }

    // 4. Bookmarks
    if (plan.bookmarksToUpsert.length > 0) {
      const rows = plan.bookmarksToUpsert.map((b) => ({
        user_id: this.userId,
        item_type: b.item_type,
        item_id: b.item_id,
        folder_id: b.folder_name
          ? folderIdByName.get(b.folder_name.toLowerCase()) ?? null
          : null,
        created_at: b.created_at,
      }));
      await this.client
        .from('bookmarks')
        .upsert(rows, { onConflict: 'user_id,item_type,item_id' });
    }

    // 5. Study days
    if (plan.studyDaysToUpsert.length > 0) {
      const rows = plan.studyDaysToUpsert.map((d) => ({
        user_id: this.userId,
        tanggal: d.tanggal,
        jumlah_sesi: d.jumlah_sesi,
        menit: d.menit,
      }));
      await this.client
        .from('study_days')
        .upsert(rows, { onConflict: 'user_id,tanggal' });
    }

    await localRepository.markGuestSyncedForUser(this.userId);
  }
}
