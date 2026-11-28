-- supabase/tests/rls_check.sql
-- Jalankan di SQL Editor Supabase (dalam blok transaksi yang di-rollback)
-- untuk memverifikasi isolasi RLS antara User A dan User B.

begin;

-- Siapkan 2 user uji di auth.users (hanya dalam transaksi tes ini)
insert into auth.users (id, email, aud, role)
values
  ('11111111-1111-1111-1111-111111111111', 'user_a@test.nihongo.id', 'authenticated', 'authenticated'),
  ('22222222-2222-2222-2222-222222222222', 'user_b@test.nihongo.id', 'authenticated', 'authenticated')
on conflict (id) do nothing;

-- Data milik User B
insert into public.user_progress (user_id, item_type, item_id, status)
values ('22222222-2222-2222-2222-222222222222', 'kanji', '日', 'hafal')
on conflict (user_id, item_type, item_id) do nothing;

insert into public.srs_cards (user_id, item_type, item_id, ease, interval_days, repetitions)
values ('22222222-2222-2222-2222-222222222222', 'vocab', 'nihon', 2.5, 1, 1)
on conflict (user_id, item_type, item_id) do nothing;

insert into public.folders (id, user_id, nama)
values ('33333333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222', 'Folder Rahasia B')
on conflict (user_id, nama) do nothing;

-- Simulasikan sesi sebagai User A
set local role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', true);
select set_config('request.jwt.claim.role', 'authenticated', true);

do $$
declare
  v_count int;
begin
  -- 1. User A TIDAK boleh melihat progress User B
  select count(*) into v_count from public.user_progress
  where user_id = '22222222-2222-2222-2222-222222222222';
  if v_count <> 0 then
    raise exception 'RLS GAGAL: User A bisa membaca user_progress User B!';
  end if;

  -- 2. User A TIDAK boleh melihat srs_cards User B
  select count(*) into v_count from public.srs_cards
  where user_id = '22222222-2222-2222-2222-222222222222';
  if v_count <> 0 then
    raise exception 'RLS GAGAL: User A bisa membaca srs_cards User B!';
  end if;

  -- 3. User A TIDAK boleh melihat folder User B
  select count(*) into v_count from public.folders
  where user_id = '22222222-2222-2222-2222-222222222222';
  if v_count <> 0 then
    raise exception 'RLS GAGAL: User A bisa membaca folders User B!';
  end if;

  -- 4. User A TIDAK boleh mengubah progress User B
  update public.user_progress
  set status = 'belum_hafal'
  where user_id = '22222222-2222-2222-2222-222222222222';
  get diagnostics v_count = row_count;
  if v_count <> 0 then
    raise exception 'RLS GAGAL: User A bisa mengubah user_progress User B!';
  end if;

  -- 5. User A TIDAK boleh insert data dengan user_id milik User B
  begin
    insert into public.user_progress (user_id, item_type, item_id, status)
    values ('22222222-2222-2222-2222-222222222222', 'kanji', '山', 'hafal');
    raise exception 'RLS GAGAL: User A bisa insert atas nama User B!';
  exception
    when insufficient_privilege then null;
  end;

  -- 6. User A TIDAK boleh menulis ke tabel konten publik (mis. levels)
  begin
    insert into public.levels (code, urutan, judul) values ('N0', 99, 'Hack');
    raise exception 'RLS GAGAL: User A bisa insert ke tabel konten!';
  exception
    when insufficient_privilege then null;
  end;

  raise notice 'SEMUA CEK RLS BERHASIL: Isolasi data antar user dan proteksi tabel konten aman.';
end $$;

rollback;
