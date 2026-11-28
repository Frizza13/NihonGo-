-- 0002_rls.sql — Kebijakan Row Level Security untuk seluruh tabel NihonGo!

-- Aktifkan RLS di SEMUA tabel
alter table public.levels enable row level security;
alter table public.modules enable row level security;
alter table public.kana enable row level security;
alter table public.vocab enable row level security;
alter table public.kanji enable row level security;
alter table public.grammar enable row level security;
alter table public.reading_texts enable row level security;
alter table public.exam_sets enable row level security;
alter table public.questions enable row level security;

alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.srs_cards enable row level security;
alter table public.folders enable row level security;
alter table public.bookmarks enable row level security;
alter table public.study_days enable row level security;
alter table public.practice_sessions enable row level security;

-- =========================================================================
-- 1. TABEL KONTEN: SELECT untuk anon & authenticated, tanpa write dari client
-- =========================================================================

drop policy if exists "levels_read_all" on public.levels;
create policy "levels_read_all" on public.levels
  for select to anon, authenticated using (true);

drop policy if exists "modules_read_all" on public.modules;
create policy "modules_read_all" on public.modules
  for select to anon, authenticated using (true);

drop policy if exists "kana_read_all" on public.kana;
create policy "kana_read_all" on public.kana
  for select to anon, authenticated using (true);

drop policy if exists "vocab_read_all" on public.vocab;
create policy "vocab_read_all" on public.vocab
  for select to anon, authenticated using (true);

drop policy if exists "kanji_read_all" on public.kanji;
create policy "kanji_read_all" on public.kanji
  for select to anon, authenticated using (true);

drop policy if exists "grammar_read_all" on public.grammar;
create policy "grammar_read_all" on public.grammar
  for select to anon, authenticated using (true);

drop policy if exists "reading_texts_read_all" on public.reading_texts;
create policy "reading_texts_read_all" on public.reading_texts
  for select to anon, authenticated using (true);

drop policy if exists "exam_sets_read_all" on public.exam_sets;
create policy "exam_sets_read_all" on public.exam_sets
  for select to anon, authenticated using (true);

drop policy if exists "questions_read_all" on public.questions;
create policy "questions_read_all" on public.questions
  for select to anon, authenticated using (true);

-- =========================================================================
-- 2. TABEL USER: Hanya pemilik (auth.uid() = user_id / id)
-- =========================================================================

-- profiles
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "profiles_delete_own" on public.profiles;
create policy "profiles_delete_own" on public.profiles
  for delete to authenticated using (auth.uid() = id);

-- user_progress
drop policy if exists "user_progress_select_own" on public.user_progress;
create policy "user_progress_select_own" on public.user_progress
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "user_progress_insert_own" on public.user_progress;
create policy "user_progress_insert_own" on public.user_progress
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "user_progress_update_own" on public.user_progress;
create policy "user_progress_update_own" on public.user_progress
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "user_progress_delete_own" on public.user_progress;
create policy "user_progress_delete_own" on public.user_progress
  for delete to authenticated using (auth.uid() = user_id);

-- srs_cards
drop policy if exists "srs_cards_select_own" on public.srs_cards;
create policy "srs_cards_select_own" on public.srs_cards
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "srs_cards_insert_own" on public.srs_cards;
create policy "srs_cards_insert_own" on public.srs_cards
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "srs_cards_update_own" on public.srs_cards;
create policy "srs_cards_update_own" on public.srs_cards
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "srs_cards_delete_own" on public.srs_cards;
create policy "srs_cards_delete_own" on public.srs_cards
  for delete to authenticated using (auth.uid() = user_id);

-- folders
drop policy if exists "folders_select_own" on public.folders;
create policy "folders_select_own" on public.folders
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "folders_insert_own" on public.folders;
create policy "folders_insert_own" on public.folders
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "folders_update_own" on public.folders;
create policy "folders_update_own" on public.folders
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "folders_delete_own" on public.folders;
create policy "folders_delete_own" on public.folders
  for delete to authenticated using (auth.uid() = user_id);

-- bookmarks
drop policy if exists "bookmarks_select_own" on public.bookmarks;
create policy "bookmarks_select_own" on public.bookmarks
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "bookmarks_insert_own" on public.bookmarks;
create policy "bookmarks_insert_own" on public.bookmarks
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "bookmarks_update_own" on public.bookmarks;
create policy "bookmarks_update_own" on public.bookmarks
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "bookmarks_delete_own" on public.bookmarks;
create policy "bookmarks_delete_own" on public.bookmarks
  for delete to authenticated using (auth.uid() = user_id);

-- study_days
drop policy if exists "study_days_select_own" on public.study_days;
create policy "study_days_select_own" on public.study_days
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "study_days_insert_own" on public.study_days;
create policy "study_days_insert_own" on public.study_days
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "study_days_update_own" on public.study_days;
create policy "study_days_update_own" on public.study_days
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "study_days_delete_own" on public.study_days;
create policy "study_days_delete_own" on public.study_days
  for delete to authenticated using (auth.uid() = user_id);

-- practice_sessions
drop policy if exists "practice_sessions_select_own" on public.practice_sessions;
create policy "practice_sessions_select_own" on public.practice_sessions
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "practice_sessions_insert_own" on public.practice_sessions;
create policy "practice_sessions_insert_own" on public.practice_sessions
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "practice_sessions_update_own" on public.practice_sessions;
create policy "practice_sessions_update_own" on public.practice_sessions
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "practice_sessions_delete_own" on public.practice_sessions;
create policy "practice_sessions_delete_own" on public.practice_sessions
  for delete to authenticated using (auth.uid() = user_id);
