import { localRepository } from './localRepository';
import { SupabaseRepository } from './supabaseRepository';
import type { ProgressRepository } from './types';
import { isSupabaseConfigured } from '@/lib/supabase/client';

const supabaseRepos = new Map<string, SupabaseRepository>();

export function getActiveRepository(userId: string | null | undefined, isGuest: boolean): ProgressRepository {
  if (!userId || isGuest || !isSupabaseConfigured) {
    return localRepository;
  }
  let repo = supabaseRepos.get(userId);
  if (!repo) {
    repo = new SupabaseRepository(userId);
    supabaseRepos.set(userId, repo);
  }
  return repo;
}

export function getSupabaseRepositoryIfReady(userId: string | null | undefined): SupabaseRepository | null {
  if (!userId || !isSupabaseConfigured) return null;
  let repo = supabaseRepos.get(userId);
  if (!repo) {
    repo = new SupabaseRepository(userId);
    supabaseRepos.set(userId, repo);
  }
  return repo;
}
