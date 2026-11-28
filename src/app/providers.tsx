import { useEffect, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '@/lib/supabase/client';
import { localRepository } from '@/services/storage/localRepository';
import { hasMergeableGuestData } from '@/services/storage/mergeGuestData';
import {
  getActiveRepository,
  getSupabaseRepositoryIfReady,
} from '@/services/storage/repositoryProvider';
import type { ProgressStatus, SrsCardRecord } from '@/services/storage/types';
import { useAppStore, type JpTextScale } from '@/stores/useAppStore';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

function normalizeScale(val?: number): JpTextScale {
  if (val === 0.9 || val === 1 || val === 1.15 || val === 1.3) return val;
  return 1;
}

async function syncUserFromRepository(userId: string | null, isGuest: boolean) {
  const repo = getActiveRepository(userId, isGuest);
  const [profile, bookmarks, progress, srsCards] = await Promise.all([
    repo.getProfile(),
    repo.getBookmarks(),
    repo.getAllProgress(),
    repo.getAllSrsCards(),
  ]);

  const favoriteIds = bookmarks
    .filter((b) => b.item_type === 'module')
    .map((b) => b.item_id);
  const bookmarkedKanjiKeys = bookmarks
    .filter((b) => b.item_type === 'kanji')
    .map((b) => b.item_id);
  const bookmarkedVocabKeys = bookmarks
    .filter((b) => b.item_type === 'vocab')
    .map((b) => b.item_id);

  const progressMap: Record<string, ProgressStatus> = {};
  const completedIds: string[] = [];
  for (const p of progress) {
    progressMap[`${p.item_type}:${p.item_id}`] = p.status;
    if (p.item_type === 'module' && p.status === 'hafal') {
      completedIds.push(p.item_id);
    }
  }

  const srsCardsMap: Record<string, SrsCardRecord> = {};
  for (const card of srsCards) {
    srsCardsMap[`${card.item_type}:${card.item_id}`] = card;
  }

  useAppStore.getState().hydrateFromRepository({
    favoriteIds,
    bookmarkedKanjiKeys,
    bookmarkedVocabKeys,
    progressMap,
    srsCardsMap,
    completedIds,
    theme: profile?.tema === 'dark' ? 'dark' : profile?.tema === 'light' ? 'light' : undefined,
    jpScale: profile ? normalizeScale(Number(profile.skala_teks_jp)) : undefined,
    showFurigana: profile?.furigana_default,
    speechRate: profile?.kecepatan_audio === 0.7 ? 0.7 : profile ? 1.0 : undefined,
  });

  if (profile?.nama_tampilan && !isGuest) {
    useAppStore.getState().setUser({ name: profile.nama_tampilan });
  }
}

async function applyAuthSession(user: User | null) {
  const store = useAppStore.getState();

  if (!user) {
    store.setUser({
      id: null,
      name: 'Tamu NihonGo!',
      email: 'Mode Tamu (Lokal)',
      isGuest: true,
      authReady: true,
    });
    await syncUserFromRepository(null, true);
    return;
  }

  const displayName =
    (user.user_metadata?.nama_tampilan as string | undefined) ||
    (user.user_metadata?.full_name as string | undefined) ||
    user.email?.split('@')[0] ||
    'Pelajar NihonGo!';

  store.setUser({
    id: user.id,
    name: displayName,
    email: user.email ?? '',
    isGuest: false,
    authReady: true,
  });

  const supaRepo = getSupabaseRepositoryIfReady(user.id);
  if (supaRepo) {
    await supaRepo.flushSyncQueue().catch(() => 0);
  }

  const guestSnapshot = await localRepository.exportGuestSnapshot();
  if (hasMergeableGuestData(guestSnapshot, user.id)) {
    store.setPendingMergeUserId(user.id);
  }

  await syncUserFromRepository(user.id, false);
}

export function AppProviders({ children }: { children: ReactNode }) {
  const theme = useAppStore((s) => s.theme);
  const jpScale = useAppStore((s) => s.jpScale);
  const userId = useAppStore((s) => s.user.id);
  const isGuest = useAppStore((s) => s.user.isGuest);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty('--jp-scale', String(jpScale));
  }, [jpScale]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    async function initAuth() {
      if (!isSupabaseConfigured || !supabase) {
        if (mounted) {
          await applyAuthSession(null);
        }
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (mounted) {
        await applyAuthSession(data.session?.user ?? null);
      }
    }

    void initAuth();

    if (!isSupabaseConfigured || !supabase) {
      return () => {
        mounted = false;
      };
    }

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        void applyAuthSession(session?.user ?? null);
      }
    });

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      if (!isGuest && userId) {
        const supaRepo = getSupabaseRepositoryIfReady(userId);
        if (supaRepo) {
          void supaRepo.flushSyncQueue().then((count) => {
            if (count > 0) {
              void queryClient.invalidateQueries();
            }
          });
        }
      }
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [isGuest, userId]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
