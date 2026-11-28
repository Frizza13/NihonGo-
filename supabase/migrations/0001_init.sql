-- 0001_init.sql — Skema database NihonGo! (Idempoten)
-- Prinsip produk: tanpa XP, nyawa/hearts, atau leaderboard.

create extension if not exists pgcrypto;

do $$
begin
  create type public.progress_status as enum ('belum_hafal', 'ragu', 'hafal');
exception
  when duplicate_object then null;
end $$;

-- =========================================================================
-- 1. TABEL KONTEN (Publik, hanya baca)
-- =========================================================================

create table if not exists public.levels (
  code text primary key,
  urutan int not null,
  judul text not null
);

create table if not exists public.modules (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  level_code text not null references public.levels(code) on update cascade,
  tipe text not null check (tipe in ('kotoba', 'bunpou', 'kanji', 'tadoku', 'aksara')),
  judul text not null,
  judul_singkat text not null,
  deskripsi text not null,
  urutan int not null default 0,
  tema text not null default 'umum',
  artwork text not null default 'hiragana',
  verified boolean not null default true,
  placeholder boolean not null default false
);

create table if not exists public.kana (
  id uuid primary key default gen_random_uuid(),
  karakter text not null,
  jenis text not null check (jenis in ('hiragana', 'katakana')),
  romaji text not null,
  grup text not null check (grup in ('dasar', 'dakuten', 'handakuten', 'yoon')),
  urutan int not null,
  mnemonic_text text not null,
  mnemonic_hint text not null,
  stroke_data jsonb,
  verified boolean not null default true,
  placeholder boolean not null default false,
  unique (karakter, jenis)
);

create table if not exists public.vocab (
  id uuid primary key default gen_random_uuid(),
  kata text not null,
  kana_reading text not null,
  romaji text not null,
  arti_id text not null,
  jenis_kata text not null,
  level_code text not null references public.levels(code) on update cascade,
  tema text not null,
  contoh_kalimat jsonb not null default '[]'::jsonb,
  module_id uuid references public.modules(id) on delete set null,
  verified boolean not null default true,
  placeholder boolean not null default false
);

create table if not exists public.kanji (
  id uuid primary key default gen_random_uuid(),
  karakter text unique not null,
  arti_id text not null,
  onyomi text[] not null default '{}',
  kunyomi text[] not null default '{}',
  jumlah_coretan int not null,
  radikal text not null,
  level_code text not null references public.levels(code) on update cascade,
  jukugo jsonb not null default '[]'::jsonb,
  verified boolean not null default true,
  placeholder boolean not null default false
);

create table if not exists public.grammar (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  pola text not null,
  penjelasan text not null,
  contoh jsonb not null default '[]'::jsonb,
  perbandingan text,
  level_code text not null references public.levels(code) on update cascade,
  module_id uuid references public.modules(id) on delete set null,
  verified boolean not null default true,
  placeholder boolean not null default false
);

create table if not exists public.reading_texts (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  level_code text not null references public.levels(code) on update cascade,
  module_id uuid references public.modules(id) on delete set null,
  isi jsonb not null default '[]'::jsonb,
  terjemahan text not null,
  catatan text,
  urutan int not null default 0,
  verified boolean not null default true,
  placeholder boolean not null default false
);

create table if not exists public.exam_sets (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  level_code text not null references public.levels(code) on update cascade,
  deskripsi text not null,
  durasi_menit int not null default 15,
  verified boolean not null default true,
  placeholder boolean not null default false
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  exam_set_id uuid not null references public.exam_sets(id) on delete cascade,
  section text not null check (section in ('moji_goi', 'bunpou_dokkai', 'choukai')),
  soal text not null,
  pilihan jsonb not null,
  jawaban_benar int not null,
  penjelasan text not null,
  audio_text text,
  urutan int not null default 0,
  verified boolean not null default true,
  placeholder boolean not null default false
);

-- =========================================================================
-- 2. TABEL MILIK USER (Privat per user)
-- =========================================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nama_tampilan text not null default 'Pelajar NihonGo!',
  level_target text not null default 'N5',
  tema text not null default 'light',
  furigana_default boolean not null default true,
  kecepatan_audio numeric(3,2) not null default 1.0,
  skala_teks_jp numeric(3,2) not null default 1.0,
  created_at timestamptz not null default now()
);

create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_type text not null,
  item_id text not null,
  status public.progress_status not null default 'belum_hafal',
  updated_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);

create table if not exists public.srs_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_type text not null,
  item_id text not null,
  ease numeric(4,2) not null default 2.5,
  interval_days int not null default 0,
  repetitions int not null default 0,
  lapses int not null default 0,
  due_at timestamptz not null default now(),
  last_reviewed_at timestamptz,
  unique (user_id, item_type, item_id)
);

create index if not exists idx_srs_cards_user_due
  on public.srs_cards (user_id, due_at);

create table if not exists public.folders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  nama text not null,
  created_at timestamptz not null default now(),
  unique (user_id, nama)
);

create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  folder_id uuid references public.folders(id) on delete set null,
  item_type text not null,
  item_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);

create table if not exists public.study_days (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tanggal date not null,
  jumlah_sesi int not null default 0,
  menit int not null default 0,
  unique (user_id, tanggal)
);

create table if not exists public.practice_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tipe text not null,
  level_code text not null,
  skor_benar int not null default 0,
  skor_total int not null default 0,
  durasi_detik int not null default 0,
  created_at timestamptz not null default now()
);

-- =========================================================================
-- 3. TRIGGER OTOMATIS PROFIL USER BARU
-- =========================================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, nama_tampilan)
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'nama_tampilan'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
      split_part(coalesce(new.email, 'Pelajar NihonGo!'), '@', 1)
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
