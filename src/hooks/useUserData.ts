import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getActiveRepository } from '@/services/storage/repositoryProvider';
import type { ProgressStatus, ProfileRecord } from '@/services/storage/types';
import { useAppStore } from '@/stores/useAppStore';

export function useUserDataRepository() {
  const userId = useAppStore((s) => s.user.id);
  const isGuest = useAppStore((s) => s.user.isGuest);
  return {
    repo: getActiveRepository(userId, isGuest),
    userKey: isGuest || !userId ? 'guest' : userId,
  };
}

export function useProfileQuery() {
  const { repo, userKey } = useUserDataRepository();
  return useQuery({
    queryKey: ['user-profile', userKey],
    queryFn: () => repo.getProfile(),
  });
}

export function useBookmarksQuery() {
  const { repo, userKey } = useUserDataRepository();
  return useQuery({
    queryKey: ['user-bookmarks', userKey],
    queryFn: () => repo.getBookmarks(),
  });
}

export function useProgressQuery() {
  const { repo, userKey } = useUserDataRepository();
  return useQuery({
    queryKey: ['user-progress', userKey],
    queryFn: () => repo.getAllProgress(),
  });
}

export function useFoldersQuery() {
  const { repo, userKey } = useUserDataRepository();
  return useQuery({
    queryKey: ['user-folders', userKey],
    queryFn: () => repo.getFolders(),
  });
}

export function useStudyDaysQuery() {
  const { repo, userKey } = useUserDataRepository();
  return useQuery({
    queryKey: ['user-study-days', userKey],
    queryFn: () => repo.getStudyDays(),
  });
}

export function useToggleModuleFavoriteMutation() {
  const queryClient = useQueryClient();
  const { repo, userKey } = useUserDataRepository();

  return useMutation({
    mutationFn: async ({ moduleId, nextFavorite }: { moduleId: string; nextFavorite: boolean }) => {
      if (nextFavorite) {
        await repo.upsertBookmark('module', moduleId, null);
      } else {
        await repo.removeBookmark('module', moduleId);
      }
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['user-bookmarks', userKey] });
    },
  });
}

export function useUpsertProgressMutation() {
  const queryClient = useQueryClient();
  const { repo, userKey } = useUserDataRepository();

  return useMutation({
    mutationFn: ({
      itemType,
      itemId,
      status,
    }: {
      itemType: string;
      itemId: string;
      status: ProgressStatus;
    }) => repo.upsertProgress(itemType, itemId, status),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['user-progress', userKey] });
    },
  });
}

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();
  const { repo, userKey } = useUserDataRepository();

  return useMutation({
    mutationFn: (patch: Partial<Omit<ProfileRecord, 'id' | 'created_at'>>) =>
      repo.updateProfile(patch),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['user-profile', userKey] });
    },
  });
}
