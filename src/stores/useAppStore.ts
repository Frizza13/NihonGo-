import { create } from 'zustand';
import { toSrsCardPayload } from '@/lib/srs/scheduler';
import { getActiveRepository } from '@/services/storage/repositoryProvider';
import type { ProgressStatus, SrsCardRecord } from '@/services/storage/types';

export type ThemeMode = 'light' | 'dark';
export type JpTextScale = 0.9 | 1 | 1.15 | 1.3;

export interface UserProfileState {
  id: string | null;
  name: string;
  email: string;
  isGuest: boolean;
  authReady: boolean;
}

export interface PopoverTarget {
  type: 'kanji' | 'vocab';
  id: string;
  fallbackText?: string;
}

interface AppState {
  user: UserProfileState;
  theme: ThemeMode;
  jpScale: JpTextScale;
  showFurigana: boolean;
  speechRate: 1.0 | 0.7;
  drawerOpen: boolean;
  brandKitOpen: boolean;
  activePopover: PopoverTarget | null;
  popoverTriggerEl: HTMLElement | null;
  pendingMergeUserId: string | null;
  toastMessage: string | null;
  koleksiFilter: string;
  searchQuery: string;
  favoriteIds: string[];
  bookmarkedKanjiKeys: string[];
  bookmarkedVocabKeys: string[];
  progressMap: Record<string, ProgressStatus>;
  srsCardsMap: Record<string, SrsCardRecord>;
  completedIds: string[];
  historyIds: string[];

  setUser: (user: Partial<UserProfileState>) => void;
  setPendingMergeUserId: (userId: string | null) => void;
  hydrateFromRepository: (data: {
    favoriteIds: string[];
    bookmarkedKanjiKeys: string[];
    bookmarkedVocabKeys: string[];
    progressMap: Record<string, ProgressStatus>;
    srsCardsMap: Record<string, SrsCardRecord>;
    completedIds: string[];
    theme?: ThemeMode;
    jpScale?: JpTextScale;
    showFurigana?: boolean;
    speechRate?: 1.0 | 0.7;
  }) => void;

  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setJpScale: (scale: JpTextScale) => void;
  toggleFurigana: () => void;
  toggleSpeechRate: () => void;
  setDrawerOpen: (open: boolean) => void;
  setBrandKitOpen: (open: boolean) => void;
  openPopover: (target: PopoverTarget, triggerEl?: HTMLElement | null) => void;
  openKanjiPopover: (kanjiKey: string, triggerEl?: HTMLElement | null) => void;
  closePopover: () => void;
  closeKanjiPopover: () => void;
  showToast: (message: string) => void;
  clearToast: () => void;
  setKoleksiFilter: (filter: string) => void;
  setSearchQuery: (query: string) => void;
  toggleFavorite: (moduleId: string) => void;
  toggleKanjiBookmark: (kanjiChar: string) => void;
  toggleVocabBookmark: (kata: string) => void;
  setItemProgress: (itemType: string, itemId: string, status: ProgressStatus) => void;
  reviewFlashcard: (itemType: 'vocab' | 'kanji', itemId: string, rating: ProgressStatus) => void;
  markCompleted: (moduleId: string) => void;
  recordHistory: (moduleId: string) => void;
}

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('nihongo-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

function persistProfilePatch(
  state: AppState,
  patch: Partial<{
    tema: 'light' | 'dark';
    furigana_default: boolean;
    kecepatan_audio: number;
    skala_teks_jp: number;
  }>,
) {
  const repo = getActiveRepository(state.user.id, state.user.isGuest);
  void repo.updateProfile(patch).catch(() => {});
}

export const useAppStore = create<AppState>((set, get) => ({
  user: {
    id: null,
    name: 'Tamu NihonGo!',
    email: 'Mode Tamu (Lokal)',
    isGuest: true,
    authReady: false,
  },
  theme: getInitialTheme(),
  jpScale: 1,
  showFurigana: true,
  speechRate: 1.0,
  drawerOpen: false,
  brandKitOpen: false,
  activePopover: null,
  popoverTriggerEl: null,
  pendingMergeUserId: null,
  toastMessage: null,
  koleksiFilter: 'Semua',
  searchQuery: '',
  favoriteIds: ['hiragana-dasar', 'tadoku-fushimi', 'kanji-alam-n5'],
  bookmarkedKanjiKeys: [],
  bookmarkedVocabKeys: [],
  progressMap: {},
  srsCardsMap: {},
  completedIds: [],
  historyIds: ['tadoku-fushimi', 'hiragana-dasar'],

  setUser: (partial) => set((state) => ({ user: { ...state.user, ...partial } })),

  setPendingMergeUserId: (pendingMergeUserId) => set({ pendingMergeUserId }),

  hydrateFromRepository: (data) =>
    set((state) => ({
      favoriteIds: data.favoriteIds,
      bookmarkedKanjiKeys: data.bookmarkedKanjiKeys,
      bookmarkedVocabKeys: data.bookmarkedVocabKeys,
      progressMap: data.progressMap,
      srsCardsMap: data.srsCardsMap,
      completedIds: data.completedIds,
      theme: data.theme ?? state.theme,
      jpScale: data.jpScale ?? state.jpScale,
      showFurigana: data.showFurigana ?? state.showFurigana,
      speechRate: data.speechRate ?? state.speechRate,
    })),

  toggleTheme: () => {
    const state = get();
    const next: ThemeMode = state.theme === 'light' ? 'dark' : 'light';
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('nihongo-theme', next);
    }
    set({ theme: next });
    persistProfilePatch(state, { tema: next });
  },

  setTheme: (theme) => {
    const state = get();
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('nihongo-theme', theme);
    }
    set({ theme });
    persistProfilePatch(state, { tema: theme });
  },

  setJpScale: (jpScale) => {
    const state = get();
    set({ jpScale });
    persistProfilePatch(state, { skala_teks_jp: jpScale });
  },

  toggleFurigana: () => {
    const state = get();
    const next = !state.showFurigana;
    set({ showFurigana: next });
    persistProfilePatch(state, { furigana_default: next });
  },

  toggleSpeechRate: () => {
    const state = get();
    const next: 1.0 | 0.7 = state.speechRate === 1.0 ? 0.7 : 1.0;
    set({ speechRate: next });
    persistProfilePatch(state, { kecepatan_audio: next });
  },

  setDrawerOpen: (drawerOpen) => set({ drawerOpen }),

  setBrandKitOpen: (brandKitOpen) => set({ brandKitOpen }),

  openPopover: (activePopover, triggerEl = null) =>
    set({ activePopover, popoverTriggerEl: triggerEl }),

  openKanjiPopover: (kanjiKey, triggerEl = null) =>
    set({ activePopover: { type: 'kanji', id: kanjiKey }, popoverTriggerEl: triggerEl }),

  closePopover: () => {
    const prevEl = get().popoverTriggerEl;
    set({ activePopover: null, popoverTriggerEl: null });
    if (prevEl && typeof prevEl.focus === 'function') {
      window.requestAnimationFrame(() => prevEl.focus());
    }
  },

  closeKanjiPopover: () => get().closePopover(),

  showToast: (toastMessage) => set({ toastMessage }),

  clearToast: () => set({ toastMessage: null }),

  setKoleksiFilter: (koleksiFilter) => set({ koleksiFilter }),

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  toggleFavorite: (moduleId) => {
    const state = get();
    const exists = state.favoriteIds.includes(moduleId);
    const favoriteIds = exists
      ? state.favoriteIds.filter((id) => id !== moduleId)
      : [...state.favoriteIds, moduleId];
    set({ favoriteIds });

    const repo = getActiveRepository(state.user.id, state.user.isGuest);
    if (exists) {
      void repo.removeBookmark('module', moduleId).catch(() => {});
    } else {
      void repo.upsertBookmark('module', moduleId, null).catch(() => {});
    }
  },

  toggleKanjiBookmark: (kanjiChar) => {
    const state = get();
    const exists = state.bookmarkedKanjiKeys.includes(kanjiChar);
    const bookmarkedKanjiKeys = exists
      ? state.bookmarkedKanjiKeys.filter((k) => k !== kanjiChar)
      : [...state.bookmarkedKanjiKeys, kanjiChar];
    set({ bookmarkedKanjiKeys });

    const repo = getActiveRepository(state.user.id, state.user.isGuest);
    if (exists) {
      void repo.removeBookmark('kanji', kanjiChar).catch(() => {});
    } else {
      void repo.upsertBookmark('kanji', kanjiChar, null).catch(() => {});
    }
  },

  toggleVocabBookmark: (kata) => {
    const state = get();
    const exists = state.bookmarkedVocabKeys.includes(kata);
    const bookmarkedVocabKeys = exists
      ? state.bookmarkedVocabKeys.filter((k) => k !== kata)
      : [...state.bookmarkedVocabKeys, kata];
    set({ bookmarkedVocabKeys });

    const repo = getActiveRepository(state.user.id, state.user.isGuest);
    if (exists) {
      void repo.removeBookmark('vocab', kata).catch(() => {});
    } else {
      void repo.upsertBookmark('vocab', kata, null).catch(() => {});
    }
  },

  setItemProgress: (itemType, itemId, status) => {
    const state = get();
    const key = `${itemType}:${itemId}`;
    const nextMap = { ...state.progressMap, [key]: status };
    const completedIds =
      itemType === 'module'
        ? status === 'hafal'
          ? Array.from(new Set([...state.completedIds, itemId]))
          : state.completedIds.filter((id) => id !== itemId)
        : state.completedIds;

    set({ progressMap: nextMap, completedIds });
    const repo = getActiveRepository(state.user.id, state.user.isGuest);
    void repo.upsertProgress(itemType, itemId, status).catch(() => {});
  },

  reviewFlashcard: (itemType, itemId, rating) => {
    const state = get();
    const key = `${itemType}:${itemId}`;
    const existingSrs = state.srsCardsMap[key];
    const nextPayload = toSrsCardPayload(itemType, itemId, existingSrs, rating);

    const nextProgress = { ...state.progressMap, [key]: rating };
    const nextSrsMap: Record<string, SrsCardRecord> = {
      ...state.srsCardsMap,
      [key]: {
        ...nextPayload,
        id: existingSrs?.id,
        user_id: state.user.id ?? 'guest-local',
      },
    };
    set({ progressMap: nextProgress, srsCardsMap: nextSrsMap });

    const repo = getActiveRepository(state.user.id, state.user.isGuest);
    void repo.upsertProgress(itemType, itemId, rating).catch(() => {});
    void repo.upsertSrsCard(nextPayload).catch(() => {});
  },

  markCompleted: (moduleId) => {
    const state = get();
    const completedIds = state.completedIds.includes(moduleId)
      ? state.completedIds
      : [...state.completedIds, moduleId];
    const nextMap: Record<string, ProgressStatus> = {
      ...state.progressMap,
      [`module:${moduleId}`]: 'hafal',
    };
    set({ completedIds, progressMap: nextMap });

    const repo = getActiveRepository(state.user.id, state.user.isGuest);
    const today = new Date().toISOString().slice(0, 10);
    void repo.upsertProgress('module', moduleId, 'hafal').catch(() => {});
    void repo.recordStudyDay(today, 1, 5).catch(() => {});
  },

  recordHistory: (moduleId) =>
    set((state) => ({
      historyIds: [moduleId, ...state.historyIds.filter((id) => id !== moduleId)],
    })),
}));
