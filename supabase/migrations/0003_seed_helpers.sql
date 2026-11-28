-- 0003_seed_helpers.sql — Indeks & fungsi bantu sinkronisasi yang aman

create index if not exists idx_modules_level_urutan on public.modules (level_code, urutan);
create index if not exists idx_vocab_level_tema on public.vocab (level_code, tema);
create index if not exists idx_kanji_level on public.kanji (level_code);
create index if not exists idx_grammar_level on public.grammar (level_code);
create index if not exists idx_reading_texts_level on public.reading_texts (level_code, urutan);
create index if not exists idx_questions_exam_section on public.questions (exam_set_id, section, urutan);
create index if not exists idx_user_progress_user on public.user_progress (user_id, item_type);
create index if not exists idx_bookmarks_user_folder on public.bookmarks (user_id, folder_id);

-- Fungsi aman untuk menjumlahkan menit & sesi belajar harian milik user yang sedang login
create or replace function public.add_study_day_minutes(
  p_tanggal date,
  p_sesi int,
  p_menit int
)
returns public.study_days
language plpgsql
security invoker
as $$
declare
  v_row public.study_days;
begin
  if auth.uid() is null then
    raise exception 'Harus login untuk mencatat hari belajar';
  end if;

  insert into public.study_days (user_id, tanggal, jumlah_sesi, menit)
  values (auth.uid(), p_tanggal, greatest(0, p_sesi), greatest(0, p_menit))
  on conflict (user_id, tanggal)
  do update set
    jumlah_sesi = public.study_days.jumlah_sesi + excluded.jumlah_sesi,
    menit = public.study_days.menit + excluded.menit
  returning * into v_row;

  return v_row;
end;
$$;
