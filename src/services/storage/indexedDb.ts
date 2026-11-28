import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type {
  BookmarkRecord,
  FolderRecord,
  PracticeSessionRecord,
  ProfileRecord,
  SrsCardRecord,
  StudyDayRecord,
  SyncQueueItem,
  UserProgressRecord,
} from './types';

export interface NihonGoDBSchema extends DBSchema {
  profile: {
    key: string;
    value: ProfileRecord;
  };
  user_progress: {
    key: string; // `${item_type}:${item_id}`
    value: UserProgressRecord;
  };
  srs_cards: {
    key: string; // `${item_type}:${item_id}`
    value: SrsCardRecord;
  };
  folders: {
    key: string; // id
    value: FolderRecord;
  };
  bookmarks: {
    key: string; // `${item_type}:${item_id}`
    value: BookmarkRecord;
  };
  study_days: {
    key: string; // tanggal YYYY-MM-DD
    value: StudyDayRecord;
  };
  practice_sessions: {
    key: string; // id
    value: PracticeSessionRecord;
  };
  content_cache: {
    key: string;
    value: {
      key: string;
      data: unknown;
      updated_at: string;
    };
  };
  sync_queue: {
    key: string;
    value: SyncQueueItem;
  };
  meta: {
    key: string;
    value: {
      key: string;
      value: unknown;
    };
  };
}

const DB_NAME = 'nihongo-local-db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<NihonGoDBSchema>> | null = null;

export function getLocalDb(): Promise<IDBPDatabase<NihonGoDBSchema>> {
  if (!dbPromise) {
    dbPromise = openDB<NihonGoDBSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('profile')) {
          db.createObjectStore('profile', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('user_progress')) {
          db.createObjectStore('user_progress');
        }
        if (!db.objectStoreNames.contains('srs_cards')) {
          db.createObjectStore('srs_cards');
        }
        if (!db.objectStoreNames.contains('folders')) {
          db.createObjectStore('folders', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('bookmarks')) {
          db.createObjectStore('bookmarks');
        }
        if (!db.objectStoreNames.contains('study_days')) {
          db.createObjectStore('study_days');
        }
        if (!db.objectStoreNames.contains('practice_sessions')) {
          db.createObjectStore('practice_sessions', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('content_cache')) {
          db.createObjectStore('content_cache', { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains('sync_queue')) {
          db.createObjectStore('sync_queue', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('meta')) {
          db.createObjectStore('meta', { keyPath: 'key' });
        }
      },
    });
  }
  return dbPromise;
}

export async function resetLocalDbCacheForTests(): Promise<void> {
  if (dbPromise) {
    const db = await dbPromise;
    db.close();
  }
  dbPromise = null;
}
