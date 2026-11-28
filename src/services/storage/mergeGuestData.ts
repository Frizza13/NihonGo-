import type {
  BookmarkRecord,
  FolderRecord,
  GuestSnapshot,
  SrsCardRecord,
  StudyDayRecord,
  UserProgressRecord,
} from './types';

export interface CloudSnapshot {
  userId: string;
  progress: UserProgressRecord[];
  srsCards: SrsCardRecord[];
  folders: FolderRecord[];
  bookmarks: BookmarkRecord[];
  studyDays: StudyDayRecord[];
}

export interface MergePlan {
  progressToUpsert: UserProgressRecord[];
  srsCardsToUpsert: SrsCardRecord[];
  foldersToCreate: string[];
  bookmarksToUpsert: Array<{
    item_type: string;
    item_id: string;
    folder_name: string | null;
    created_at: string;
  }>;
  studyDaysToUpsert: StudyDayRecord[];
  alreadySyncedForUser: boolean;
}

function toTimestamp(iso: string | null | undefined): number {
  if (!iso) return 0;
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? 0 : ms;
}

function itemKey(itemType: string, itemId: string): string {
  return `${itemType}::${itemId}`;
}

export function hasMergeableGuestData(snapshot: GuestSnapshot, targetUserId?: string): boolean {
  if (targetUserId && snapshot.syncedForUserIds.includes(targetUserId)) {
    return false;
  }
  return (
    snapshot.progress.length > 0 ||
    snapshot.srsCards.length > 0 ||
    snapshot.folders.length > 0 ||
    snapshot.bookmarks.length > 0 ||
    snapshot.studyDays.length > 0
  );
}

/**
 * Pure, deterministic, idempotent merge planner between local GuestSnapshot and CloudSnapshot.
 * - Never deletes cloud records.
 * - progress: picks newer updated_at (cloud wins ties).
 * - srs_cards: picks newer last_reviewed_at (cloud wins ties).
 * - folders & bookmarks: deduplicates cleanly by folder name and (item_type, item_id).
 * - study_days: sums jumlah_sesi and menit per date ONLY if this snapshot hasn't already been synced for targetUserId.
 */
export function computeGuestMergePlan(
  guest: GuestSnapshot,
  cloud: CloudSnapshot,
): MergePlan {
  const alreadySyncedForUser = guest.syncedForUserIds.includes(cloud.userId);

  // 1. Progress: pick strictly newer guest updated_at
  const cloudProgressMap = new Map<string, UserProgressRecord>();
  for (const row of cloud.progress) {
    cloudProgressMap.set(itemKey(row.item_type, row.item_id), row);
  }

  const progressToUpsert: UserProgressRecord[] = [];
  for (const g of guest.progress) {
    const c = cloudProgressMap.get(itemKey(g.item_type, g.item_id));
    if (!c || toTimestamp(g.updated_at) > toTimestamp(c.updated_at)) {
      progressToUpsert.push({
        ...g,
        user_id: cloud.userId,
      });
    }
  }

  // 2. SRS cards: pick strictly newer guest last_reviewed_at; never overwrite newer cloud card
  const cloudSrsMap = new Map<string, SrsCardRecord>();
  for (const row of cloud.srsCards) {
    cloudSrsMap.set(itemKey(row.item_type, row.item_id), row);
  }

  const srsCardsToUpsert: SrsCardRecord[] = [];
  for (const g of guest.srsCards) {
    const c = cloudSrsMap.get(itemKey(g.item_type, g.item_id));
    if (!c) {
      srsCardsToUpsert.push({
        ...g,
        user_id: cloud.userId,
      });
      continue;
    }
    const guestReviewMs = toTimestamp(g.last_reviewed_at);
    const cloudReviewMs = toTimestamp(c.last_reviewed_at);
    if (guestReviewMs > cloudReviewMs) {
      srsCardsToUpsert.push({
        ...g,
        user_id: cloud.userId,
      });
    }
  }

  // 3. Folders: collect folder names missing in cloud
  const cloudFolderNames = new Set(cloud.folders.map((f) => f.nama.trim().toLowerCase()));
  const guestFolderById = new Map<string, FolderRecord>();
  const foldersToCreate: string[] = [];

  for (const gf of guest.folders) {
    guestFolderById.set(gf.id, gf);
    const normalized = gf.nama.trim().toLowerCase();
    if (!cloudFolderNames.has(normalized)) {
      cloudFolderNames.add(normalized);
      foldersToCreate.push(gf.nama.trim());
    }
  }

  // 4. Bookmarks: deduplicate by (item_type, item_id)
  const cloudBookmarkKeys = new Set(
    cloud.bookmarks.map((b) => itemKey(b.item_type, b.item_id)),
  );
  const bookmarksToUpsert: MergePlan['bookmarksToUpsert'] = [];
  const seenGuestBookmarks = new Set<string>();

  for (const gb of guest.bookmarks) {
    const key = itemKey(gb.item_type, gb.item_id);
    if (cloudBookmarkKeys.has(key) || seenGuestBookmarks.has(key)) continue;
    seenGuestBookmarks.add(key);

    const folderName = gb.folder_id
      ? guestFolderById.get(gb.folder_id)?.nama.trim() ?? null
      : null;

    bookmarksToUpsert.push({
      item_type: gb.item_type,
      item_id: gb.item_id,
      folder_name: folderName,
      created_at: gb.created_at,
    });
  }

  // 5. Study days: sum sesi & menit per tanggal (only once per targetUserId for idempotency)
  const studyDaysToUpsert: StudyDayRecord[] = [];
  if (!alreadySyncedForUser) {
    const cloudDaysMap = new Map<string, StudyDayRecord>();
    for (const d of cloud.studyDays) {
      cloudDaysMap.set(d.tanggal, d);
    }

    for (const gd of guest.studyDays) {
      if (gd.jumlah_sesi <= 0 && gd.menit <= 0) continue;
      const existing = cloudDaysMap.get(gd.tanggal);
      studyDaysToUpsert.push({
        user_id: cloud.userId,
        tanggal: gd.tanggal,
        jumlah_sesi: (existing?.jumlah_sesi ?? 0) + gd.jumlah_sesi,
        menit: (existing?.menit ?? 0) + gd.menit,
      });
    }
  }

  return {
    progressToUpsert,
    srsCardsToUpsert,
    foldersToCreate,
    bookmarksToUpsert,
    studyDaysToUpsert,
    alreadySyncedForUser,
  };
}
