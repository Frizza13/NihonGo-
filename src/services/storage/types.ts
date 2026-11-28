export type ProgressStatus = 'belum_hafal' | 'ragu' | 'hafal';

export interface ProfileRecord {
  id: string;
  nama_tampilan: string;
  level_target: string;
  tema: 'light' | 'dark';
  furigana_default: boolean;
  kecepatan_audio: number;
  skala_teks_jp: number;
  created_at: string;
}

export interface UserProgressRecord {
  id?: string;
  user_id: string;
  item_type: string;
  item_id: string;
  status: ProgressStatus;
  updated_at: string;
}

export interface SrsCardRecord {
  id?: string;
  user_id: string;
  item_type: string;
  item_id: string;
  ease: number;
  interval_days: number;
  repetitions: number;
  lapses: number;
  due_at: string;
  last_reviewed_at: string | null;
}

export interface FolderRecord {
  id: string;
  user_id: string;
  nama: string;
  created_at: string;
}

export interface BookmarkRecord {
  id: string;
  user_id: string;
  folder_id: string | null;
  item_type: string;
  item_id: string;
  created_at: string;
}

export interface StudyDayRecord {
  id?: string;
  user_id: string;
  tanggal: string; // YYYY-MM-DD
  jumlah_sesi: number;
  menit: number;
}

export interface PracticeSessionRecord {
  id: string;
  user_id: string;
  tipe: string;
  level_code: string;
  skor_benar: number;
  skor_total: number;
  durasi_detik: number;
  created_at: string;
}

export interface SyncQueueItem {
  id: string;
  user_id: string;
  op:
    | 'update_profile'
    | 'upsert_progress'
    | 'upsert_srs'
    | 'create_folder'
    | 'delete_folder'
    | 'upsert_bookmark'
    | 'remove_bookmark'
    | 'record_study_day'
    | 'add_practice_session';
  payload: Record<string, unknown>;
  created_at: string;
}

export interface GuestSnapshot {
  profile: ProfileRecord | null;
  progress: UserProgressRecord[];
  srsCards: SrsCardRecord[];
  folders: FolderRecord[];
  bookmarks: BookmarkRecord[];
  studyDays: StudyDayRecord[];
  practiceSessions: PracticeSessionRecord[];
  syncedForUserIds: string[];
}

export interface ProgressRepository {
  getProfile(): Promise<ProfileRecord | null>;
  updateProfile(patch: Partial<Omit<ProfileRecord, 'id' | 'created_at'>>): Promise<ProfileRecord>;

  getAllProgress(): Promise<UserProgressRecord[]>;
  upsertProgress(
    itemType: string,
    itemId: string,
    status: ProgressStatus,
    updatedAt?: string,
  ): Promise<UserProgressRecord>;

  getAllSrsCards(): Promise<SrsCardRecord[]>;
  upsertSrsCard(
    card: Omit<SrsCardRecord, 'id' | 'user_id'>,
  ): Promise<SrsCardRecord>;

  getFolders(): Promise<FolderRecord[]>;
  createFolder(nama: string): Promise<FolderRecord>;
  deleteFolder(folderId: string): Promise<void>;

  getBookmarks(): Promise<BookmarkRecord[]>;
  upsertBookmark(
    itemType: string,
    itemId: string,
    folderId?: string | null,
  ): Promise<BookmarkRecord>;
  removeBookmark(itemType: string, itemId: string): Promise<void>;

  getStudyDays(): Promise<StudyDayRecord[]>;
  recordStudyDay(tanggal: string, sesiDelta: number, menitDelta: number): Promise<StudyDayRecord>;

  getPracticeSessions(): Promise<PracticeSessionRecord[]>;
  addPracticeSession(
    session: Omit<PracticeSessionRecord, 'id' | 'user_id' | 'created_at'>,
  ): Promise<PracticeSessionRecord>;
}
