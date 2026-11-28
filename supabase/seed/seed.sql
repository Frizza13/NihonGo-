-- supabase/seed/seed.sql
-- Dihasilkan otomatis oleh: npm run seed
-- Aman dijalankan ulang (idempoten). Tidak memerlukan service_role key.

begin;

-- 1. LEVELS
insert into public.levels (code, urutan, judul) values
  ('DASAR', 0, 'Aksara Dasar (Hiragana & Katakana)'),
  ('N5', 1, 'JLPT N5 — Dasar'),
  ('N4', 2, 'JLPT N4 — Pemula Lanjut'),
  ('N3', 3, 'JLPT N3 — Menengah'),
  ('N2', 4, 'JLPT N2 — Menengah Atas'),
  ('N1', 5, 'JLPT N1 — Mahir')
on conflict (code) do update set
  urutan = excluded.urutan,
  judul = excluded.judul;

-- 2. MODULES
insert into public.modules (id, slug, level_code, tipe, judul, judul_singkat, deskripsi, urutan, tema, artwork, verified, placeholder)
values ('adf8bf7d-0f92-4597-8023-944c315f1ae7'::uuid, 'hiragana-dasar', 'DASAR', 'aksara', 'Mengenal Hiragana dari Nol', 'Hiragana Dasar', 'Langkah pertama belajar bahasa Jepang dari nol! Pelajari 46 huruf dasar Hiragana beserta dakuten, handakuten, yoon, pelafalan native, dan jembatan keledai visual.', 1, 'aksara', 'hiragana', true, false)
on conflict (slug) do update set
  level_code = excluded.level_code,
  tipe = excluded.tipe,
  judul = excluded.judul,
  judul_singkat = excluded.judul_singkat,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan,
  tema = excluded.tema,
  artwork = excluded.artwork,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.modules (id, slug, level_code, tipe, judul, judul_singkat, deskripsi, urutan, tema, artwork, verified, placeholder)
values ('19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, 'salam-dasar', 'N5', 'kotoba', 'Salam Dasar & Ungkapan Sehari-hari', 'Salam Dasar', '10 ungkapan sapaan paling penting dalam budaya Jepang lengkap dengan pelafalan native, arti bahasa Indonesia, dan catatan waktu serta situasi pemakaiannya.', 2, 'salam-dasar', 'torii-story', true, false)
on conflict (slug) do update set
  level_code = excluded.level_code,
  tipe = excluded.tipe,
  judul = excluded.judul,
  judul_singkat = excluded.judul_singkat,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan,
  tema = excluded.tema,
  artwork = excluded.artwork,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.modules (id, slug, level_code, tipe, judul, judul_singkat, deskripsi, urutan, tema, artwork, verified, placeholder)
values ('6d134bf5-457f-4c9b-8f09-200d2458134b'::uuid, 'tadoku-fushimi', 'N5', 'tadoku', 'Petualangan di Kuil Fushimi', 'Tadoku Kuil Fushimi', 'Cerita pendek interaktif level N5 tentang perjalanan ke Kyoto melewati ribuan gerbang Torii merah yang megah. Klik setiap Kanji untuk membaca artinya!', 2, 'wisata-budaya', 'torii-story', true, false)
on conflict (slug) do update set
  level_code = excluded.level_code,
  tipe = excluded.tipe,
  judul = excluded.judul,
  judul_singkat = excluded.judul_singkat,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan,
  tema = excluded.tema,
  artwork = excluded.artwork,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.modules (id, slug, level_code, tipe, judul, judul_singkat, deskripsi, urutan, tema, artwork, verified, placeholder)
values ('5e177212-dba5-4b8d-8bea-b8a09797ef8d'::uuid, 'kanji-alam-n5', 'N5', 'kanji', 'Hafalan Kanji Alam & Waktu', 'Kanji Alam N5', 'Kuasai Kanji dasar JLPT N5 bertema alam, angka, waktu, dan aktivitas sehari-hari lengkap dengan Onyomi, Kunyomi, radikal, dan contoh jukugo.', 3, 'alam-waktu', 'kanji-n5', true, false)
on conflict (slug) do update set
  level_code = excluded.level_code,
  tipe = excluded.tipe,
  judul = excluded.judul,
  judul_singkat = excluded.judul_singkat,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan,
  tema = excluded.tema,
  artwork = excluded.artwork,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.modules (id, slug, level_code, tipe, judul, judul_singkat, deskripsi, urutan, tema, artwork, verified, placeholder)
values ('7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, 'bunpou-sopansantun', 'N5', 'bunpou', 'Bunpou Dasar: Bentuk-て & Izin', 'Bunpou Bentuk-て', 'Pahami rumus tata bahasa paling penting di level N5: perkenalan diri, partikel dasar, permintaan izin (~てもいいですか), dan larangan sopan (~てはいけません).', 4, 'tata-bahasa', 'bunpou', true, false)
on conflict (slug) do update set
  level_code = excluded.level_code,
  tipe = excluded.tipe,
  judul = excluded.judul,
  judul_singkat = excluded.judul_singkat,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan,
  tema = excluded.tema,
  artwork = excluded.artwork,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.modules (id, slug, level_code, tipe, judul, judul_singkat, deskripsi, urutan, tema, artwork, verified, placeholder)
values ('4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, 'kotoba-n5-inti', 'N5', 'kotoba', 'Kosakata Inti Sehari-hari N5', 'Kotoba Inti N5', '80 kosakata esensial JLPT N5 yang dikelompokkan berdasarkan tema: salam, angka & waktu, keluarga, makanan, tempat, kata kerja, dan kata sifat.', 5, 'kehidupan-sehari-hari', 'hiragana', true, false)
on conflict (slug) do update set
  level_code = excluded.level_code,
  tipe = excluded.tipe,
  judul = excluded.judul,
  judul_singkat = excluded.judul_singkat,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan,
  tema = excluded.tema,
  artwork = excluded.artwork,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.modules (id, slug, level_code, tipe, judul, judul_singkat, deskripsi, urutan, tema, artwork, verified, placeholder)
values ('c47817fc-f294-4f0c-8af4-1b345e5382ac'::uuid, 'katakana-dasar', 'DASAR', 'aksara', 'Katakana Lengkap & Kata Serapan', 'Katakana Dasar', 'Kuasai seluruh aksara Katakana (dasar, dakuten, handakuten, dan yoon) yang dipakai untuk menulis kata serapan asing dan nama tempat.', 6, 'aksara', 'hiragana', true, false)
on conflict (slug) do update set
  level_code = excluded.level_code,
  tipe = excluded.tipe,
  judul = excluded.judul,
  judul_singkat = excluded.judul_singkat,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan,
  tema = excluded.tema,
  artwork = excluded.artwork,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.modules (id, slug, level_code, tipe, judul, judul_singkat, deskripsi, urutan, tema, artwork, verified, placeholder)
values ('ecc97ea6-30a4-40f0-8752-802fb25e3673'::uuid, 'sakura-n3', 'N3', 'kanji', 'Nuansa Musim & Kanji Menengah', 'Kanji & Budaya N3', 'Tingkatkan kemampuan membaca ke level menengah (JLPT N3) dengan kosakata bernuansa budaya Jepang dan Kanji gabungan.', 7, 'budaya', 'sakura-n3', true, true)
on conflict (slug) do update set
  level_code = excluded.level_code,
  tipe = excluded.tipe,
  judul = excluded.judul,
  judul_singkat = excluded.judul_singkat,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan,
  tema = excluded.tema,
  artwork = excluded.artwork,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.modules (id, slug, level_code, tipe, judul, judul_singkat, deskripsi, urutan, tema, artwork, verified, placeholder)
values ('a016feff-2d6a-4a3d-8c60-ba18f173d52f'::uuid, 'expert-n1', 'N1', 'tadoku', 'Wacana & Kanji Tingkat Ahli', 'Wacana Expert N1', 'Bacaan tingkat lanjut (JLPT N2–N1) yang mengasah pemahaman nuansa bahasa formal, idiom Kanji, dan ekspresi akademis Jepang.', 8, 'wacana-akademis', 'business-n1', true, true)
on conflict (slug) do update set
  level_code = excluded.level_code,
  tipe = excluded.tipe,
  judul = excluded.judul,
  judul_singkat = excluded.judul_singkat,
  deskripsi = excluded.deskripsi,
  urutan = excluded.urutan,
  tema = excluded.tema,
  artwork = excluded.artwork,
  verified = excluded.verified,
  placeholder = excluded.placeholder;

-- 3. KANA (HIRAGANA & KATAKANA)
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0d7c2ce3-cc24-4110-8f82-a8b603a24e6d'::uuid, 'あ', 'hiragana', 'a', 'dasar', 1, 'Bentuknya seperti huruf ''a'' yang diberi atap dan lingkaran.', 'Apel bertangkai', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('8fa0db58-0056-4762-8381-a062eeb927ee'::uuid, 'い', 'hiragana', 'i', 'dasar', 2, 'Dua garis berdiri sejajar seperti dua huruf ''i'' yang sedang mengobrol.', 'Dua ikan berenang', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('9938c011-447f-4635-8c76-b20a6389fb45'::uuid, 'う', 'hiragana', 'u', 'dasar', 3, 'Garis melengkung seperti huruf ''U'' yang miring ke samping.', 'Ular melengkung', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('41070f26-9538-4e2c-8e75-e93f9da75b45'::uuid, 'え', 'hiragana', 'e', 'dasar', 4, 'Terlihat seperti penari energik yang sedang mengangkat tangan.', 'Elang terbang', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('df736859-5b73-4c3f-812a-32bb8d53b448'::uuid, 'お', 'hiragana', 'o', 'dasar', 5, 'Seperti huruf ''o'' dengan garis silang dan titik kecil di atas kanan.', 'Orang bermain golf', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('6e12e34a-672c-4b6a-8f82-f88947bfa042'::uuid, 'か', 'hiragana', 'ka', 'dasar', 6, 'Seperti pisau pemotong yang membelah kertas: ''ka-t''.', 'Kapasitas / Pedang', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('81371f26-bb76-4625-8211-a40891fc0e13'::uuid, 'き', 'hiragana', 'ki', 'dasar', 7, 'Bentuknya menyerupai kunci klasik (''key'').', 'Kunci tua', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c71127fb-1e22-46b0-828f-782d93d94237'::uuid, 'く', 'hiragana', 'ku', 'dasar', 8, 'Terbuka ke kanan seperti paruh burung ''kuku''.', 'Paruh burung', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c5a9d4f8-fa5c-4801-8632-7489ab1fd19f'::uuid, 'け', 'hiragana', 'ke', 'dasar', 9, 'Seperti tong kayu (''keg'') dengan dua bilah di sampingnya.', 'Tong kayu', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('5af856e4-5359-46f9-86d4-9731c34ac4ae'::uuid, 'こ', 'hiragana', 'ko', 'dasar', 10, 'Dua garis melengkung horizontal bagaikan koin atau dua ikan koi.', 'Dua ikan koi', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('de8a03a2-f6bc-487f-885f-8836f794fa8c'::uuid, 'さ', 'hiragana', 'sa', 'dasar', 11, 'Seperti topi samurai atau wajah tersenyum miring.', 'Samurai', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('b137d520-e23d-4abc-8a8f-3d373e08e0ed'::uuid, 'し', 'hiragana', 'shi', 'dasar', 12, 'Seperti kail pancing berbentuk huruf J.', 'Kail pancing', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c190e163-0642-4161-898e-f77d3ca8975c'::uuid, 'す', 'hiragana', 'su', 'dasar', 13, 'Garis vertikal dengan simpul melingkar di tengah seperti ayunan.', 'Ayunan', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c7a17bae-f54b-4e8f-83bb-6a7102a19f78'::uuid, 'せ', 'hiragana', 'se', 'dasar', 14, 'Berasal dari kata ''sekai'' (dunia) dengan garis melintang.', 'Kursi', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('83e8f19a-9b93-4aa4-8a15-cb61bf91a1f5'::uuid, 'そ', 'hiragana', 'so', 'dasar', 15, 'Garis zig-zag tunggal seperti jahitan mesin (''sew'').', 'Jahitan zig-zag', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('8f7372d0-4f8e-44b5-8c1d-f1a140acdf60'::uuid, 'た', 'hiragana', 'ta', 'dasar', 16, 'Di sisi kiri terlihat seperti huruf ''t'' dan di kanan seperti ''a'' kecil.', 'T dan A', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('7452894e-85ec-4a60-83c8-cc4989aec2e9'::uuid, 'ち', 'hiragana', 'chi', 'dasar', 17, 'Bentuknya mirip angka 5 dengan garis atas miring.', 'Angka 5', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('7ab3b5f9-623f-4894-86c0-0ce05e983294'::uuid, 'つ', 'hiragana', 'tsu', 'dasar', 18, 'Melengkung besar seperti ombak ''tsunami''.', 'Ombak tsunami', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('47b459d0-37ad-4a7d-8c44-6b94fe6068a2'::uuid, 'て', 'hiragana', 'te', 'dasar', 19, 'Seperti huruf T yang ekornya melengkung ke bawah.', 'Pegangan tangan', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('ac4f7447-8b1d-439c-8fc3-5e55e41c34c9'::uuid, 'と', 'hiragana', 'to', 'dasar', 20, 'Seperti jari kaki (''toe'') yang tertusuk duri kecil.', 'Tornado kecil', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0f4904ca-cf03-4d33-8da1-4fb0866b9382'::uuid, 'な', 'hiragana', 'na', 'dasar', 21, 'Salib kecil di kiri atas dengan simpul pita di bawahnya.', 'Simpul tali', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('96a16ecc-9b61-49dd-84d0-efce1b6a9137'::uuid, 'に', 'hiragana', 'ni', 'dasar', 22, 'Garis tegak di kiri dan dua garis pendek seperti lutut (''knee'').', 'Jarum dan benang', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('8578149d-ff4f-40a0-8cd2-5a503297bcf8'::uuid, 'ぬ', 'hiragana', 'nu', 'dasar', 23, 'Garis menyilang dengan dua lingkaran seperti mie (''noodle'') yang melilit sumpit.', 'Mie melingkar', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('2cf0969e-d340-4bce-8c13-76307142c6a2'::uuid, 'ね', 'hiragana', 'ne', 'dasar', 24, 'Seperti kucing (''neko'') yang meringkuk di tiang.', 'Ekor kucing', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('ccd6b593-51e0-44e5-85eb-32aa064a1ec5'::uuid, 'の', 'hiragana', 'no', 'dasar', 25, 'Lingkaran spiral tunggal seperti tanda larangan ''No''.', 'Spiral tunggal', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('77220e79-8fbb-4e28-8200-6934a14b89b7'::uuid, 'は', 'hiragana', 'ha', 'dasar', 26, 'Seperti huruf H dengan simpul kecil di kakinya (''ha-ha'').', 'Huruf H bersimpul', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('da69fbe6-8caa-4867-80cc-3868e3f7ff58'::uuid, 'ひ', 'hiragana', 'hi', 'dasar', 27, 'Lengkungan lebar seperti orang tersenyum lebar ''hihi''.', 'Senyum lebar', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0e02cee4-6793-46cb-8a8a-886189eb86f8'::uuid, 'ふ', 'hiragana', 'fu', 'dasar', 28, 'Bentuknya menyerupai Gunung Fuji dengan awan di sekelilingnya.', 'Gunung Fuji', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('8edd5b04-cf53-4db0-8c07-d7d75856948f'::uuid, 'へ', 'hiragana', 'he', 'dasar', 29, 'Satu garis menanjak lalu menurun seperti bukit atau atap.', 'Atap gunung', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('cf33e5e2-e89a-445b-8f14-d13a0da5c01c'::uuid, 'ほ', 'hiragana', 'ho', 'dasar', 30, 'Mirip は tetapi punya dua garis horizontal di atas seperti topi.', 'Topi ganda', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0de7a7ac-aece-4703-8e6b-c02e280444ec'::uuid, 'ま', 'hiragana', 'ma', 'dasar', 31, 'Tiang dengan dua palang dan simpul di bawahnya seperti mama mengikat celemek.', 'Tiang kapal', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('f4fc516d-1df5-41a5-8066-229a3ec72ad7'::uuid, 'み', 'hiragana', 'mi', 'dasar', 32, 'Seperti angka 21 yang disambung satu tarikan.', 'Angka 21', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('d067b160-b06f-4c33-87ac-a7b69444d9df'::uuid, 'む', 'hiragana', 'mu', 'dasar', 33, 'Seperti wajah sapi yang bersuara ''muuu'' dengan tanduk di kanan atas.', 'Sapi bertanduk', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('6b125053-553d-4fa9-8b29-2f65e88bbb8c'::uuid, 'め', 'hiragana', 'me', 'dasar', 34, 'Mirip ぬ tetapi tanpa simpul akhir — seperti mata (''me'').', 'Mata', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('20122439-6380-4ab8-8218-d680fe232c16'::uuid, 'も', 'hiragana', 'mo', 'dasar', 35, 'Seperti kail pancing し yang diberi dua umpan agar dapat ''lebih banyak'' (more).', 'Kail dua umpan', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('80abd60c-94d1-4135-88f4-f21a98e543a7'::uuid, 'や', 'hiragana', 'ya', 'dasar', 36, 'Seperti kepala yak dengan dua tanduk kecil.', 'Tanduk yak', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('1d03b065-93a4-42fa-8dd1-99b64530eec2'::uuid, 'ゆ', 'hiragana', 'yu', 'dasar', 37, 'Lingkaran dengan ekor melintang seperti ikan berenang ke arahmu.', 'Ikan unik', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('3a56e75d-c500-4626-8c2d-a5a146f305b1'::uuid, 'よ', 'hiragana', 'yo', 'dasar', 38, 'Seperti yoyo yang menggantung di tali.', 'Yoyo', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('bc4af1b9-e306-49e9-8d21-6b9f49186274'::uuid, 'ら', 'hiragana', 'ra', 'dasar', 39, 'Seperti angka 5 dengan telinga kelinci (''rabbit'') di atasnya.', 'Kelinci duduk', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('5d498509-d69e-4abe-8d90-de2679178c44'::uuid, 'り', 'hiragana', 'ri', 'dasar', 40, 'Dua batang rumput alang-alang (''reed'') yang tumbuh berdampingan.', 'Dua daun alang-alang', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('180d8960-d819-4532-8377-26dc0fcc3d8d'::uuid, 'る', 'hiragana', 'ru', 'dasar', 41, 'Seperti angka 3 dengan simpul bulat di ujung bawahnya.', 'Rute melingkar', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c83358bd-ef1f-4243-8c06-2c85165ad7c0'::uuid, 'れ', 'hiragana', 're', 'dasar', 42, 'Mirip ね tetapi kakinya menendang keluar ke kanan.', 'Kaki menendang', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0b9d1b6e-6d0c-43a1-8f06-2cc389e177c6'::uuid, 'ろ', 'hiragana', 'ro', 'dasar', 43, 'Mirip る tetapi tanpa simpul lingkaran di ekornya.', 'Angka 3 polos', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c7190010-8552-4b43-84b9-6f3d0b167a91'::uuid, 'わ', 'hiragana', 'wa', 'dasar', 44, 'Seperti angsa putih atau tawon dengan sayap melengkung.', 'Angsa putih', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0779f2fa-11ab-4d43-8beb-f36421df8694'::uuid, 'を', 'hiragana', 'wo', 'dasar', 45, 'Huruf yang khusus dipakai sebagai partikel objek (dibaca ''o'').', 'Partikel objek', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('cf0a8c15-9320-427d-821a-50a9a3fc6eeb'::uuid, 'ん', 'hiragana', 'n', 'dasar', 46, 'Bentuknya langsung mirip huruf ''n'' miring dengan satu tarikan.', 'Huruf n sambung', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0a49515e-e8e9-4b1b-87bf-087b5637368b'::uuid, 'が', 'hiragana', 'ga', 'dakuten', 47, 'か + dakuten (゛) berubah bunyi dari K menjadi G: ga.', 'か + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('a502d8d7-e7c2-49ad-805c-203c09fc4691'::uuid, 'ぎ', 'hiragana', 'gi', 'dakuten', 48, 'き + dakuten (゛) menghasilkan bunyi gi.', 'き + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c12d6821-b376-41b3-83dc-cff5c892e508'::uuid, 'ぐ', 'hiragana', 'gu', 'dakuten', 49, 'く + dakuten (゛) menghasilkan bunyi gu.', 'く + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('7085d542-100a-4733-8f41-0633c3aeff7d'::uuid, 'げ', 'hiragana', 'ge', 'dakuten', 50, 'け + dakuten (゛) menghasilkan bunyi ge.', 'け + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('55ddc238-351d-49e4-8dad-d8c4702b7d79'::uuid, 'ご', 'hiragana', 'go', 'dakuten', 51, 'こ + dakuten (゛) menghasilkan bunyi go.', 'こ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('876103af-630f-4a35-8446-17ebeb3fbc24'::uuid, 'ざ', 'hiragana', 'za', 'dakuten', 52, 'さ + dakuten (゛) berubah bunyi dari S menjadi Z: za.', 'さ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('07c799ef-def0-45c7-854c-d33716b1cf93'::uuid, 'じ', 'hiragana', 'ji', 'dakuten', 53, 'し + dakuten (゛) menghasilkan bunyi ji (seperti ''ji'' pada jika).', 'し + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('37028e41-7f53-428f-8cdd-ecd7e9aad910'::uuid, 'ず', 'hiragana', 'zu', 'dakuten', 54, 'す + dakuten (゛) menghasilkan bunyi zu.', 'す + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('5d92e6ef-72b4-4c98-87c6-c3430d848b7e'::uuid, 'ぜ', 'hiragana', 'ze', 'dakuten', 55, 'せ + dakuten (゛) menghasilkan bunyi ze.', 'せ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0df2990f-e788-473e-862f-ea81d68d3559'::uuid, 'ぞ', 'hiragana', 'zo', 'dakuten', 56, 'そ + dakuten (゛) menghasilkan bunyi zo.', 'そ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('3bf19462-922d-4565-81d1-dcf9459dee89'::uuid, 'だ', 'hiragana', 'da', 'dakuten', 57, 'た + dakuten (゛) berubah bunyi dari T menjadi D: da.', 'た + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('a9f9f83c-14f7-49b6-8b4e-8bafa0a2e36c'::uuid, 'ぢ', 'hiragana', 'ji (di)', 'dakuten', 58, 'ち + dakuten (゛) dibaca ji (jarang dipakai, contoh: 鼻血 hanaji).', 'ち + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('9f388c69-bdba-4c04-89a6-a60515832210'::uuid, 'づ', 'hiragana', 'zu (du)', 'dakuten', 59, 'つ + dakuten (゛) dibaca zu (contoh: 続く tsuzuku).', 'つ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('e46c96ef-f974-4e45-8f92-ab272a87493a'::uuid, 'で', 'hiragana', 'de', 'dakuten', 60, 'て + dakuten (゛) menghasilkan bunyi de.', 'て + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0a35c264-6cc1-4d7f-87ef-43ee10040f3b'::uuid, 'ど', 'hiragana', 'do', 'dakuten', 61, 'と + dakuten (゛) menghasilkan bunyi do.', 'と + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('a2795a57-469f-426f-8955-4003b679057c'::uuid, 'ば', 'hiragana', 'ba', 'dakuten', 62, 'は + dakuten (゛) berubah bunyi dari H menjadi B: ba.', 'は + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('99618cbb-755b-4724-8399-0afa2da13dc8'::uuid, 'び', 'hiragana', 'bi', 'dakuten', 63, 'ひ + dakuten (゛) menghasilkan bunyi bi.', 'ひ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('bbd082b4-514a-4d19-806c-98a5e316d252'::uuid, 'ぶ', 'hiragana', 'bu', 'dakuten', 64, 'ふ + dakuten (゛) menghasilkan bunyi bu.', 'ふ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('ff50b040-18ea-4295-8f32-17746112840a'::uuid, 'べ', 'hiragana', 'be', 'dakuten', 65, 'へ + dakuten (゛) menghasilkan bunyi be.', 'へ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('aa6db80c-5c9b-4373-82bf-d644e903e06d'::uuid, 'ぼ', 'hiragana', 'bo', 'dakuten', 66, 'ほ + dakuten (゛) menghasilkan bunyi bo.', 'ほ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('6ee93033-3d30-436e-89f2-5828b2c1eeff'::uuid, 'ぱ', 'hiragana', 'pa', 'handakuten', 67, 'は + handakuten (゜) menghasilkan bunyi P: pa.', 'は + ゜', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('4b793bc7-5dd6-4eb4-8e67-6008288b227e'::uuid, 'ぴ', 'hiragana', 'pi', 'handakuten', 68, 'ひ + handakuten (゜) menghasilkan bunyi pi.', 'ひ + ゜', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('e32b7eca-dda4-41ec-8589-9040ab0883e3'::uuid, 'ぷ', 'hiragana', 'pu', 'handakuten', 69, 'ふ + handakuten (゜) menghasilkan bunyi pu.', 'ふ + ゜', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('6c28a7cf-783d-4b5d-87c3-096209524b60'::uuid, 'ぺ', 'hiragana', 'pe', 'handakuten', 70, 'へ + handakuten (゜) menghasilkan bunyi pe.', 'へ + ゜', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0a3dfe47-3569-49b8-81f8-508f58e1c6e0'::uuid, 'ぽ', 'hiragana', 'po', 'handakuten', 71, 'ほ + handakuten (゜) menghasilkan bunyi po.', 'ほ + ゜', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('85d2b43e-b43d-45c3-8d9f-b246ee0631eb'::uuid, 'きゃ', 'hiragana', 'kya', 'yoon', 72, 'Gabungan き + ゃ kecil dibaca kya.', 'き + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('b1ec33ce-6985-48bf-84b3-4bc91ab92a86'::uuid, 'きゅ', 'hiragana', 'kyu', 'yoon', 73, 'Gabungan き + ゅ kecil dibaca kyu.', 'き + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('80b61045-d6f6-4f31-86c5-5aaeeddebf32'::uuid, 'きょ', 'hiragana', 'kyo', 'yoon', 74, 'Gabungan き + ょ kecil dibaca kyo.', 'き + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('46e022d4-ccdf-46f9-85f7-0f4bb70b1a1e'::uuid, 'しゃ', 'hiragana', 'sha', 'yoon', 75, 'Gabungan し + ゃ kecil dibaca sha.', 'し + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('909b5253-f47f-4f23-829b-c1c8fb55eba1'::uuid, 'しゅ', 'hiragana', 'shu', 'yoon', 76, 'Gabungan し + ゅ kecil dibaca shu.', 'し + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('8f8c8f24-804a-4e3e-8607-a0a233900aed'::uuid, 'しょ', 'hiragana', 'sho', 'yoon', 77, 'Gabungan し + ょ kecil dibaca sho.', 'し + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('5820ec38-50da-4475-8c57-540ef4a25d1c'::uuid, 'ちゃ', 'hiragana', 'cha', 'yoon', 78, 'Gabungan ち + ゃ kecil dibaca cha.', 'ち + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('88960fbf-b1c9-4714-8aa9-06f28150b835'::uuid, 'ちゅ', 'hiragana', 'chu', 'yoon', 79, 'Gabungan ち + ゅ kecil dibaca chu.', 'ち + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c1fbd843-6096-4890-88fe-45e9e00fc414'::uuid, 'ちょ', 'hiragana', 'cho', 'yoon', 80, 'Gabungan ち + ょ kecil dibaca cho.', 'ち + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('3d2f6a45-9536-4b7b-8c49-2b8652460142'::uuid, 'にゃ', 'hiragana', 'nya', 'yoon', 81, 'Gabungan に + ゃ kecil dibaca nya.', 'に + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0e51104b-b4f5-499c-8064-10605cbbff80'::uuid, 'にゅ', 'hiragana', 'nyu', 'yoon', 82, 'Gabungan に + ゅ kecil dibaca nyu.', 'に + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('70f721fc-b3d5-47d0-8404-ae453e9544a7'::uuid, 'にょ', 'hiragana', 'nyo', 'yoon', 83, 'Gabungan に + ょ kecil dibaca nyo.', 'に + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('6c7a1498-ed52-438b-8d4e-6e49b3f4cc80'::uuid, 'ひゃ', 'hiragana', 'hya', 'yoon', 84, 'Gabungan ひ + ゃ kecil dibaca hya.', 'ひ + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('49be36a2-2b06-444f-8f94-78756cb05187'::uuid, 'ひゅ', 'hiragana', 'hyu', 'yoon', 85, 'Gabungan ひ + ゅ kecil dibaca hyu.', 'ひ + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('f4008495-2a14-4884-8afd-370affe23e84'::uuid, 'ひょ', 'hiragana', 'hyo', 'yoon', 86, 'Gabungan ひ + ょ kecil dibaca hyo.', 'ひ + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('32afa2bc-c975-48d8-830b-374eb41376ca'::uuid, 'みゃ', 'hiragana', 'mya', 'yoon', 87, 'Gabungan み + ゃ kecil dibaca mya.', 'み + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('f90bbf18-5183-42ca-8a75-626976577096'::uuid, 'みゅ', 'hiragana', 'myu', 'yoon', 88, 'Gabungan み + ゅ kecil dibaca myu.', 'み + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('d24087cd-bf89-4b31-8338-8c7ee33f943d'::uuid, 'みょ', 'hiragana', 'myo', 'yoon', 89, 'Gabungan み + ょ kecil dibaca myo.', 'み + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('4b4575d7-3428-4db8-84ce-e28a37450f4e'::uuid, 'りゃ', 'hiragana', 'rya', 'yoon', 90, 'Gabungan り + ゃ kecil dibaca rya.', 'り + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('3a02244b-728d-4bfa-800a-c06f4013dc38'::uuid, 'りゅ', 'hiragana', 'ryu', 'yoon', 91, 'Gabungan り + ゅ kecil dibaca ryu.', 'り + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('5e865842-e8ef-4cab-8493-2396240e42ba'::uuid, 'りょ', 'hiragana', 'ryo', 'yoon', 92, 'Gabungan り + ょ kecil dibaca ryo.', 'り + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('f940b9d1-a058-465e-8d49-2e6879e28712'::uuid, 'ぎゃ', 'hiragana', 'gya', 'yoon', 93, 'Gabungan ぎ + ゃ kecil dibaca gya.', 'ぎ + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('2781ddc9-354f-4529-8fa4-5619fe529211'::uuid, 'ぎゅ', 'hiragana', 'gyu', 'yoon', 94, 'Gabungan ぎ + ゅ kecil dibaca gyu.', 'ぎ + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c2f099b4-d160-4120-8a33-e42e69a59e3f'::uuid, 'ぎょ', 'hiragana', 'gyo', 'yoon', 95, 'Gabungan ぎ + ょ kecil dibaca gyo.', 'ぎ + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('f2f9e97f-6ff7-41b4-8d01-ff39433d909b'::uuid, 'じゃ', 'hiragana', 'ja', 'yoon', 96, 'Gabungan じ + ゃ kecil dibaca ja.', 'じ + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('bfeebbfe-a1c3-41aa-8827-551df6fa1d68'::uuid, 'じゅ', 'hiragana', 'ju', 'yoon', 97, 'Gabungan じ + ゅ kecil dibaca ju.', 'じ + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('dbb324f1-3528-4da2-853b-cab94d72a129'::uuid, 'じょ', 'hiragana', 'jo', 'yoon', 98, 'Gabungan じ + ょ kecil dibaca jo.', 'じ + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c50b2fec-94d1-48e5-8a69-5b44aa909c59'::uuid, 'びゃ', 'hiragana', 'bya', 'yoon', 99, 'Gabungan び + ゃ kecil dibaca bya.', 'び + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('2b9da8dc-f4ed-4b68-80aa-33c80c533e41'::uuid, 'びゅ', 'hiragana', 'byu', 'yoon', 100, 'Gabungan び + ゅ kecil dibaca byu.', 'び + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('12d91dd8-6ca3-44f8-854e-6760fe6be154'::uuid, 'びょ', 'hiragana', 'byo', 'yoon', 101, 'Gabungan び + ょ kecil dibaca byo.', 'び + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('9418e5f5-eb91-4c44-84e5-8a4b9e7dd1db'::uuid, 'ぴゃ', 'hiragana', 'pya', 'yoon', 102, 'Gabungan ぴ + ゃ kecil dibaca pya.', 'ぴ + ゃ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('53fdf244-c8eb-4718-8250-3d2fefcf79bf'::uuid, 'ぴゅ', 'hiragana', 'pyu', 'yoon', 103, 'Gabungan ぴ + ゅ kecil dibaca pyu.', 'ぴ + ゅ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('6f4c1f6b-c7b7-4655-8258-5471cba4ab6d'::uuid, 'ぴょ', 'hiragana', 'pyo', 'yoon', 104, 'Gabungan ぴ + ょ kecil dibaca pyo.', 'ぴ + ょ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('73a1f295-3c7e-439d-8212-40664059ac07'::uuid, 'ア', 'katakana', 'a', 'dasar', 105, 'Seperti kapak tajam yang menghantam ke bawah: ''A''.', 'Kapak', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('21aa5049-a60f-4e4f-8f78-555eeb77d288'::uuid, 'イ', 'katakana', 'i', 'dasar', 106, 'Seperti kuda-kuda penyangga (''easel'') untuk melukis.', 'Penyangga lukisan', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('4f9b4483-3bb1-47d7-8df7-c11e1d9a4d3f'::uuid, 'ウ', 'katakana', 'u', 'dasar', 107, 'Mirip hiragana う tetapi dengan sudut kotak tegas.', 'Huruf U bersudut', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('de281ade-fa55-4e9e-82e3-c2f2047b4a9e'::uuid, 'エ', 'katakana', 'e', 'dasar', 108, 'Bentuknya persis pintu gerbang atau huruf I besar (''elevator'').', 'Pintu lift', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('7e50df55-d7a1-43ef-8331-5db8bb5961e6'::uuid, 'オ', 'katakana', 'o', 'dasar', 109, 'Seperti penyanyi opera yang berdiri merentangkan tangan.', 'Penyanyi opera', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('b0e72985-b254-4d43-886a-fb42e52461aa'::uuid, 'カ', 'katakana', 'ka', 'dasar', 110, 'Sama persis dengan hiragana か tanpa titik di kanan.', 'Pisau tajam', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('3d14790f-7098-4f6e-859e-cfe840df83a5'::uuid, 'キ', 'katakana', 'ki', 'dasar', 111, 'Bagian atas kunci (''key'') tanpa lingkaran bawah.', 'Gigi kunci', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('b15e5790-4b2c-46a5-80d3-90cb0306d6b0'::uuid, 'ク', 'katakana', 'ku', 'dasar', 112, 'Seperti tanduk kerbau atau koki memakai topi miring.', 'Ekor komet', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('b44161fc-6a62-4b00-8b88-577222f2e580'::uuid, 'ケ', 'katakana', 'ke', 'dasar', 113, 'Terlihat seperti huruf K yang sedikit miring.', 'Huruf K', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('79742837-bffd-43fb-8f32-ad4da103ab92'::uuid, 'コ', 'katakana', 'ko', 'dasar', 114, 'Tiga sisi membentuk sudut siku-siku (''corner'').', 'Sudut kotak', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('04046bd2-d88d-4820-8780-5030034cf886'::uuid, 'サ', 'katakana', 'sa', 'dasar', 115, 'Seperti sadel atau pagar dengan kaki kiri melengkung.', 'Sadel / Pagar', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('7e5f7664-71e9-4132-8753-27ad59fea9eb'::uuid, 'シ', 'katakana', 'shi', 'dasar', 116, 'Wajah tersenyum miring dengan dua titik di sisi kiri (tarikan naik dari bawah ke atas!).', 'Senyum naik (kiri)', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('2374ba15-c991-4b53-87d1-9792085be357'::uuid, 'ス', 'katakana', 'su', 'dasar', 117, 'Seperti pemain ski meluncur cepat menuruni lereng.', 'Pemain ski', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c03280af-e48f-4eef-8611-ba8888aa6d62'::uuid, 'セ', 'katakana', 'se', 'dasar', 118, 'Versi sederhana dan bersudut dari hiragana せ.', 'Kursi bersudut', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('d2be21a5-0864-44a6-851f-75d1499cbf3a'::uuid, 'ソ', 'katakana', 'so', 'dasar', 119, 'Satu titik dan satu garis miring turun dari atas ke bawah (ingat beda arah dengan ン!).', 'Jarum turun', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('45fec23a-f115-40bf-8f88-3e525efbe112'::uuid, 'タ', 'katakana', 'ta', 'dasar', 120, 'Seperti huruf t yang miring dan tertutup di atas.', 'Taco miring', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('dec6667e-fbc2-48ef-8bf7-64ea123dc67c'::uuid, 'チ', 'katakana', 'chi', 'dasar', 121, 'Seperti pemandu sorak (''cheerleader'') dengan kedua tangan terentang.', 'Pemandu sorak', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('d8f518b1-6370-4261-8417-d89679f7dc86'::uuid, 'ツ', 'katakana', 'tsu', 'dasar', 122, 'Dua titik di atas dan tarikan turun dari atas ke bawah (bedakan dengan シ!).', 'Tetes air turun', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('2ec6578e-8a92-4357-8c53-0f2f8f00d91d'::uuid, 'テ', 'katakana', 'te', 'dasar', 123, 'Tiang telepon dengan dua garis horizontal di atas.', 'Tiang telepon', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c6979c48-5ed1-4e56-8b67-2ac055c3bce9'::uuid, 'ト', 'katakana', 'to', 'dasar', 124, 'Seperti totem kayu lurus dengan cabang kecil ke kanan.', 'Tiang totem', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('6d853519-9e94-401a-86c9-58d69112300c'::uuid, 'ナ', 'katakana', 'na', 'dasar', 125, 'Garis silang sederhana seperti pisau lipat atau tanda tambah melengkung.', 'Tanda silang', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0b59cb30-846a-408c-8c6a-f034f48d6de6'::uuid, 'ニ', 'katakana', 'ni', 'dasar', 126, 'Dua garis horizontal sejajar (= angka dua / ''ni'').', 'Angka dua (Ni)', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('a163b499-2327-4755-89a8-21fffd9e6c31'::uuid, 'ヌ', 'katakana', 'nu', 'dasar', 127, 'Seperti dua sumpit yang menyilang di atas mie.', 'Sumpit menyilang', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('d195ef04-5cb7-44d0-8162-5d8e03fd14ff'::uuid, 'ネ', 'katakana', 'ne', 'dasar', 128, 'Seperti sarang burung (''nest'') di atas cabang pohon.', 'Sarang burung', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('2d5a2bf2-c0ca-4e8d-8619-c274b19246d4'::uuid, 'ノ', 'katakana', 'no', 'dasar', 129, 'Satu garis diagonal miring yang tegas seperti garis larangan.', 'Garis miring', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0c2b42da-6ea7-4a58-8e74-2b0526ad52ea'::uuid, 'ハ', 'katakana', 'ha', 'dasar', 130, 'Dua garis miring terbuka ke bawah seperti tenda atau angka delapan Jepang (八).', 'Atap tenda', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('9800da09-08e7-47c1-880f-69199d3d0703'::uuid, 'ヒ', 'katakana', 'hi', 'dasar', 131, 'Seperti tumit sepatu (''heel'') atau lengan tertekuk.', 'Tumit sepatu', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('e5e5758f-349f-40c0-8f3e-3e06bf303422'::uuid, 'フ', 'katakana', 'fu', 'dasar', 132, 'Sudut kanan atas seperti lereng Gunung Fuji yang curam.', 'Lereng Fuji', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('1bc80dc3-28b5-4e57-827e-4f4226a13f92'::uuid, 'ヘ', 'katakana', 'he', 'dasar', 133, 'Bentuknya hampir identik dengan hiragana へ.', 'Bukit lancip', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('58e028b6-2411-40ff-89f5-550404522515'::uuid, 'ホ', 'katakana', 'ho', 'dasar', 134, 'Salib suci dengan dua penyangga kecil di bawah.', 'Salib bertopang', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('2c4e95cf-78f5-4fe2-872f-b962f6881fca'::uuid, 'マ', 'katakana', 'ma', 'dasar', 135, 'Seperti bentuk sudut paruh burung atau grafik panah ke bawah.', 'Sudut tajam', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('9c1a25b6-5928-4d81-860e-d87d39dc32a9'::uuid, 'ミ', 'katakana', 'mi', 'dasar', 136, 'Tiga garis miring sejajar seperti tiga misil.', 'Tiga misil', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('3c3cc21e-d61f-4e39-89cb-05dc70268954'::uuid, 'ム', 'katakana', 'mu', 'dasar', 137, 'Seperti otot bisep yang ditekuk (''muscle'').', 'Otot lengan', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('9b36ebee-238b-4715-8483-9e5edc65a5ff'::uuid, 'メ', 'katakana', 'me', 'dasar', 138, 'Tanda silang X seperti bekas luka di mata.', 'Tanda silang X', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('e6961a04-5f60-4c56-80e6-09b7e06c07e8'::uuid, 'モ', 'katakana', 'mo', 'dasar', 139, 'Versi lurus dan bersudut dari hiragana も.', 'Tangga bersudut', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('537f8710-4b62-4a4d-80c7-9e3a10f4be14'::uuid, 'ヤ', 'katakana', 'ya', 'dasar', 140, 'Versi sederhana dari hiragana や tanpa titik di kanan.', 'Tanduk tunggal', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('d39b27c4-6825-4af8-885c-46fcf6a528dd'::uuid, 'ユ', 'katakana', 'yu', 'dasar', 141, 'Seperti periskop kapal selam (''U-boat'') di permukaan laut.', 'Periskop', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('de548bf0-4d8e-4b06-8df3-c87d2ea4de00'::uuid, 'ヨ', 'katakana', 'yo', 'dasar', 142, 'Seperti huruf E terbalik dengan tiga rak buku.', 'Rak buku', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('618bfa07-9432-4a10-8a2a-21b0ca010cf8'::uuid, 'ラ', 'katakana', 'ra', 'dasar', 143, 'Seperti kursi santai atau rakit dengan atap di atasnya.', 'Kursi pantai', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('98bdd096-97da-4b08-8b06-85a5fae7cecd'::uuid, 'リ', 'katakana', 'ri', 'dasar', 144, 'Mirip hiragana り dengan garis lurus tegas.', 'Dua garis tegak', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('ac571a36-ff5d-4cfb-8666-cc412f2be01e'::uuid, 'ル', 'katakana', 'ru', 'dasar', 145, 'Dua akar pohon (''root'') yang berpisah ke kiri dan kanan.', 'Akar pohon', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('b17c4f6c-4c38-4cc8-8f86-f7232be6dc23'::uuid, 'レ', 'katakana', 're', 'dasar', 146, 'Sebelah kanan dari ル — tajam seperti sudut pisau silet (''razor'').', 'Sudut centang', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('e7fb92e2-3833-4c68-8da1-e3b9db12dbe5'::uuid, 'ロ', 'katakana', 'ro', 'dasar', 147, 'Kotak persegi seperti robot atau jalan memutar (''road'').', 'Kotak persegi', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c35466e6-b147-418a-8271-a0cd1d73ce36'::uuid, 'ワ', 'katakana', 'wa', 'dasar', 148, 'Seperti gelas anggur (''wine glass'') tanpa kaki.', 'Gelas miring', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c6c60c30-a032-48b5-88a8-46614eb83e80'::uuid, 'ヲ', 'katakana', 'wo', 'dasar', 149, 'Seperti ラ dengan garis tengah tambahan.', 'Partikel Katakana', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0948af61-c56a-4ec4-8331-0de438a706df'::uuid, 'ン', 'katakana', 'n', 'dasar', 150, 'Satu titik dan satu garis naik dari bawah kiri ke kanan atas (bedakan dengan ソ!).', 'Garis naik', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c28b942e-170c-4ab5-87ac-21747e2fb6e4'::uuid, 'ガ', 'katakana', 'ga', 'dakuten', 151, 'カ + dakuten (゛) berubah bunyi menjadi ga.', 'カ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('921c2153-67e4-4466-8f84-43fe57797201'::uuid, 'ギ', 'katakana', 'gi', 'dakuten', 152, 'キ + dakuten (゛) menghasilkan bunyi gi.', 'キ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('917414a1-8fad-44b1-810f-b52394c9e7b0'::uuid, 'グ', 'katakana', 'gu', 'dakuten', 153, 'ク + dakuten (゛) menghasilkan bunyi gu.', 'ク + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('9a99d0eb-97c6-4ef0-8ab3-792c4af390bd'::uuid, 'ゲ', 'katakana', 'ge', 'dakuten', 154, 'ケ + dakuten (゛) menghasilkan bunyi ge.', 'ケ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('f720916a-0fcb-4d58-86dc-096c73a212f0'::uuid, 'ゴ', 'katakana', 'go', 'dakuten', 155, 'コ + dakuten (゛) menghasilkan bunyi go.', 'コ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('418b693a-c107-4dda-8a5b-dd92f12923c0'::uuid, 'ザ', 'katakana', 'za', 'dakuten', 156, 'サ + dakuten (゛) menghasilkan bunyi za.', 'サ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('2f922035-85b9-4d03-828f-793100d9f89b'::uuid, 'ジ', 'katakana', 'ji', 'dakuten', 157, 'シ + dakuten (゛) menghasilkan bunyi ji.', 'シ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('5a2ab2e4-e48d-4337-81ee-2ab1fb6e3cab'::uuid, 'ズ', 'katakana', 'zu', 'dakuten', 158, 'ス + dakuten (゛) menghasilkan bunyi zu.', 'ス + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('bfd86215-4187-462d-8c0b-e7b2c5662400'::uuid, 'ゼ', 'katakana', 'ze', 'dakuten', 159, 'セ + dakuten (゛) menghasilkan bunyi ze.', 'セ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('efe13d25-1260-4b1c-8c9c-561f2b2323f2'::uuid, 'ゾ', 'katakana', 'zo', 'dakuten', 160, 'ソ + dakuten (゛) menghasilkan bunyi zo.', 'ソ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('bb838b6b-3cf5-4d4f-8fee-42f3818be19f'::uuid, 'ダ', 'katakana', 'da', 'dakuten', 161, 'タ + dakuten (゛) menghasilkan bunyi da.', 'タ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('e903696f-93e7-483f-8cc1-1e715c8da1f7'::uuid, 'ヂ', 'katakana', 'ji (di)', 'dakuten', 162, 'チ + dakuten (゛) dibaca ji.', 'チ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('29932b9f-eda8-404e-8a24-a86552b5ad97'::uuid, 'ヅ', 'katakana', 'zu (du)', 'dakuten', 163, 'ツ + dakuten (゛) dibaca zu.', 'ツ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('45164917-7370-466a-8994-2cf4e94e5c52'::uuid, 'デ', 'katakana', 'de', 'dakuten', 164, 'テ + dakuten (゛) menghasilkan bunyi de.', 'テ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('4de881f8-6da1-4c52-8d9f-9e0bd1f23238'::uuid, 'ド', 'katakana', 'do', 'dakuten', 165, 'ト + dakuten (゛) menghasilkan bunyi do.', 'ト + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('8a5b6e01-ccf5-4e3e-8df3-6f880a8395b6'::uuid, 'バ', 'katakana', 'ba', 'dakuten', 166, 'ハ + dakuten (゛) menghasilkan bunyi ba.', 'ハ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c5a191df-1a10-4eec-8ce8-e92214a351f1'::uuid, 'ビ', 'katakana', 'bi', 'dakuten', 167, 'ヒ + dakuten (゛) menghasilkan bunyi bi.', 'ヒ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('444f311a-4e1a-4df7-870b-50e919c351d6'::uuid, 'ブ', 'katakana', 'bu', 'dakuten', 168, 'フ + dakuten (゛) menghasilkan bunyi bu.', 'フ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('4f8fc71c-4bee-4d24-8ba9-e4e88ad9acb5'::uuid, 'ベ', 'katakana', 'be', 'dakuten', 169, 'ヘ + dakuten (゛) menghasilkan bunyi be.', 'ヘ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('8bdca4a4-a387-4f37-871d-4a24d5399ba0'::uuid, 'ボ', 'katakana', 'bo', 'dakuten', 170, 'ホ + dakuten (゛) menghasilkan bunyi bo.', 'ホ + ゛', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('3cde9e89-c217-47d8-8f7f-2455947d5260'::uuid, 'パ', 'katakana', 'pa', 'handakuten', 171, 'ハ + handakuten (゜) menghasilkan bunyi pa.', 'ハ + ゜', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('1a59ab6a-e481-4d86-8003-caa0c9147872'::uuid, 'ピ', 'katakana', 'pi', 'handakuten', 172, 'ヒ + handakuten (゜) menghasilkan bunyi pi.', 'ヒ + ゜', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('52159cd6-43f3-4b28-8863-7dfafcf93677'::uuid, 'プ', 'katakana', 'pu', 'handakuten', 173, 'フ + handakuten (゜) menghasilkan bunyi pu.', 'フ + ゜', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('5e674cf7-7a96-40a0-8c04-74cd5a451bc1'::uuid, 'ペ', 'katakana', 'pe', 'handakuten', 174, 'ヘ + handakuten (゜) menghasilkan bunyi pe.', 'ヘ + ゜', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('ece1983c-050c-4809-8b1a-dd3bed75a624'::uuid, 'ポ', 'katakana', 'po', 'handakuten', 175, 'ホ + handakuten (゜) menghasilkan bunyi po.', 'ホ + ゜', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('ac09235d-fd47-41bd-8803-51f7c25f9fb2'::uuid, 'キャ', 'katakana', 'kya', 'yoon', 176, 'Gabungan キ + ャ kecil dibaca kya.', 'キ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('8399712c-3555-4cba-833c-8a289fed224d'::uuid, 'キュ', 'katakana', 'kyu', 'yoon', 177, 'Gabungan キ + ュ kecil dibaca kyu.', 'キ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('f7f6a5d2-eefe-4e80-874b-406fd12837ae'::uuid, 'キョ', 'katakana', 'kyo', 'yoon', 178, 'Gabungan キ + ョ kecil dibaca kyo.', 'キ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('4e299598-10f7-405f-8b0e-dc995d5a6e37'::uuid, 'シャ', 'katakana', 'sha', 'yoon', 179, 'Gabungan シ + ャ kecil dibaca sha.', 'シ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('2fde6697-87aa-444b-84db-d068225f7921'::uuid, 'シュ', 'katakana', 'shu', 'yoon', 180, 'Gabungan シ + ュ kecil dibaca shu.', 'シ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('689efcdc-fbf0-4f0d-823b-e8aa62551eea'::uuid, 'ショ', 'katakana', 'sho', 'yoon', 181, 'Gabungan シ + ョ kecil dibaca sho.', 'シ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('9013bcd5-794d-44e8-8268-069526df2f20'::uuid, 'チャ', 'katakana', 'cha', 'yoon', 182, 'Gabungan チ + ャ kecil dibaca cha.', 'チ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('77869136-5eb9-431f-8ef0-17d3032ce4a5'::uuid, 'チュ', 'katakana', 'chu', 'yoon', 183, 'Gabungan チ + ュ kecil dibaca chu.', 'チ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('0f61b38e-58a5-48d7-8af5-bd5bd595aea4'::uuid, 'チョ', 'katakana', 'cho', 'yoon', 184, 'Gabungan チ + ョ kecil dibaca cho.', 'チ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('8b9c7aa2-be0c-408b-8ffd-f8d7e736de4c'::uuid, 'ニャ', 'katakana', 'nya', 'yoon', 185, 'Gabungan ニ + ャ kecil dibaca nya.', 'ニ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('07c4ec22-c667-4f37-8302-fcd212e2b5db'::uuid, 'ニュ', 'katakana', 'nyu', 'yoon', 186, 'Gabungan ニ + ュ kecil dibaca nyu.', 'ニ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('4bf1cbcd-249e-4420-8173-021afe43adcc'::uuid, 'ニョ', 'katakana', 'nyo', 'yoon', 187, 'Gabungan ニ + ョ kecil dibaca nyo.', 'ニ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('36e72502-60ad-4cf5-8d1e-abae2dcef0dc'::uuid, 'ヒャ', 'katakana', 'hya', 'yoon', 188, 'Gabungan ヒ + ャ kecil dibaca hya.', 'ヒ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('a02be420-a0a0-419d-8415-b39be4a4db8a'::uuid, 'ヒュ', 'katakana', 'hyu', 'yoon', 189, 'Gabungan ヒ + ュ kecil dibaca hyu.', 'ヒ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('b5b6e9c6-3e0e-43d6-86a8-2625d4f406c5'::uuid, 'ヒョ', 'katakana', 'hyo', 'yoon', 190, 'Gabungan ヒ + ョ kecil dibaca hyo.', 'ヒ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('1032a289-5df4-45e7-80e7-81ee8894565d'::uuid, 'ミャ', 'katakana', 'mya', 'yoon', 191, 'Gabungan ミ + ャ kecil dibaca mya.', 'ミ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('6fec864f-502b-4f58-8887-ed163570673c'::uuid, 'ミュ', 'katakana', 'myu', 'yoon', 192, 'Gabungan ミ + ュ kecil dibaca myu.', 'ミ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('37f3396f-66c4-4e94-8216-8e888fc0afc4'::uuid, 'ミョ', 'katakana', 'myo', 'yoon', 193, 'Gabungan ミ + ョ kecil dibaca myo.', 'ミ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('fef97e3a-55a0-4851-8a24-fde738709155'::uuid, 'リャ', 'katakana', 'rya', 'yoon', 194, 'Gabungan リ + ャ kecil dibaca rya.', 'リ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('70d73a3c-589d-4e30-8759-7be68fc41d83'::uuid, 'リュ', 'katakana', 'ryu', 'yoon', 195, 'Gabungan リ + ュ kecil dibaca ryu.', 'リ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('6a06dd35-c0e0-493a-8367-11f1bdca1c65'::uuid, 'リョ', 'katakana', 'ryo', 'yoon', 196, 'Gabungan リ + ョ kecil dibaca ryo.', 'リ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('2b2f131d-c904-41e3-880f-e16e8b9a32b3'::uuid, 'ギャ', 'katakana', 'gya', 'yoon', 197, 'Gabungan ギ + ャ kecil dibaca gya.', 'ギ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('cf7b20c5-fe95-4074-8106-4ab3b3d511cf'::uuid, 'ギュ', 'katakana', 'gyu', 'yoon', 198, 'Gabungan ギ + ュ kecil dibaca gyu.', 'ギ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c3230150-29d2-496e-8863-1b5c4a89f857'::uuid, 'ギョ', 'katakana', 'gyo', 'yoon', 199, 'Gabungan ギ + ョ kecil dibaca gyo.', 'ギ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('54e41772-4622-46d3-88bf-9d36b88f7bf4'::uuid, 'ジャ', 'katakana', 'ja', 'yoon', 200, 'Gabungan ジ + ャ kecil dibaca ja.', 'ジ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('b59c5350-04eb-4313-8c0b-7904c3e94efb'::uuid, 'ジュ', 'katakana', 'ju', 'yoon', 201, 'Gabungan ジ + ュ kecil dibaca ju.', 'ジ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('59e63db9-3b46-47d6-8f09-2ec4a834bd24'::uuid, 'ジョ', 'katakana', 'jo', 'yoon', 202, 'Gabungan ジ + ョ kecil dibaca jo.', 'ジ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('8affc8e3-436d-41e1-87b3-a7ff30c68bbc'::uuid, 'ビャ', 'katakana', 'bya', 'yoon', 203, 'Gabungan ビ + ャ kecil dibaca bya.', 'ビ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('1f869df5-2467-4ce9-887d-6790ae45685d'::uuid, 'ビュ', 'katakana', 'byu', 'yoon', 204, 'Gabungan ビ + ュ kecil dibaca byu.', 'ビ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('40aba912-c495-4265-8d0e-736543e742d4'::uuid, 'ビョ', 'katakana', 'byo', 'yoon', 205, 'Gabungan ビ + ョ kecil dibaca byo.', 'ビ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('c2b8906f-4b62-41cd-8cc1-18d0565dda18'::uuid, 'ピャ', 'katakana', 'pya', 'yoon', 206, 'Gabungan ピ + ャ kecil dibaca pya.', 'ピ + ャ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('bff7bcf3-8460-478c-8985-01d5895e2416'::uuid, 'ピュ', 'katakana', 'pyu', 'yoon', 207, 'Gabungan ピ + ュ kecil dibaca pyu.', 'ピ + ュ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kana (id, karakter, jenis, romaji, grup, urutan, mnemonic_text, mnemonic_hint, stroke_data, verified, placeholder)
values ('526867e2-8302-4653-8578-8b06ebebe2f8'::uuid, 'ピョ', 'katakana', 'pyo', 'yoon', 208, 'Gabungan ピ + ョ kecil dibaca pyo.', 'ピ + ョ', null, true, false)
on conflict (karakter, jenis) do update set
  romaji = excluded.romaji,
  grup = excluded.grup,
  urutan = excluded.urutan,
  mnemonic_text = excluded.mnemonic_text,
  mnemonic_hint = excluded.mnemonic_hint,
  stroke_data = excluded.stroke_data,
  verified = excluded.verified,
  placeholder = excluded.placeholder;

-- 4. VOCAB
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('18ffd9d1-69f3-4f7b-8b78-3cdcf7be54b6'::uuid, 'おはようございます', 'おはようございます', 'ohayou gozaimasu', 'Selamat pagi (sopan)', 'ungkapan', 'N5', 'Salam & Perkenalan', '[{"jp":"先生、おはようございます。","kana":"せんせい、おはようございます。","id":"Selamat pagi, Guru.","catatan":"Dipakai sejak bangun tidur hingga sekitar pukul 10.30 pagi. Kepada teman dekat cukup ''おはようございます'' -> ''おはよう''."}]'::jsonb, '19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('b45e937f-6d80-4db2-851f-66651e404ab6'::uuid, 'こんにちは', 'こんにちは', 'konnichiwa', 'Halo / Selamat siang', 'ungkapan', 'N5', 'Salam & Perkenalan', '[{"jp":"皆さん、こんにちは。","kana":"みなさん、こんにちは。","id":"Halo semuanya.","catatan":"Dipakai dari siang hari hingga menjelang matahari terbenam. Tidak biasa diucapkan kepada keluarga dekat di rumah."}]'::jsonb, '19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('b66505bc-989b-4ad9-89f6-8c89caf66fe1'::uuid, 'こんばんは', 'こんばんは', 'konbanwa', 'Selamat malam', 'ungkapan', 'N5', 'Salam & Perkenalan', '[{"jp":"こんばんは、お元気ですか。","kana":"こんばんは、おげんきですか。","id":"Selamat malam, apa kabar?","catatan":"Dipakai saat bertemu seseorang pada malam hari (setelah matahari terbenam), bukan untuk ucapan sebelum tidur."}]'::jsonb, '19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('94eb406a-c6f5-4e26-889b-503970d07776'::uuid, 'ありがとう', 'ありがとう', 'arigatou', 'Terima kasih', 'ungkapan', 'N5', 'Salam & Perkenalan', '[{"jp":"手伝ってくれてありがとう。","kana":"てつだってくれてありがとう。","id":"Terima kasih sudah membantu.","catatan":"Untuk orang yang lebih tua, guru, atau suasana resmi, tambahkan ''ございます'' menjadi ''ありがとうございます''."}]'::jsonb, '19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('726a6504-8cb8-4887-83e9-e4c0bb1eee5c'::uuid, 'すみません', 'すみません', 'sumimasen', 'Maaf / Permisi', 'ungkapan', 'N5', 'Salam & Perkenalan', '[{"jp":"すみません、駅はどこですか。","kana":"すみません、えきはどこですか。","id":"Permisi, di mana stasiun?","catatan":"Sangat serbaguna: untuk meminta maaf ringan, memanggil pelayan/orang lain, atau berterima kasih atas kerepotan."}]'::jsonb, '19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('1d1d4311-928c-4909-862f-d489088de60e'::uuid, 'ごめんなさい', 'ごめんなさい', 'gomennasai', 'Maaf (lebih personal)', 'ungkapan', 'N5', 'Salam & Perkenalan', '[{"jp":"遅れてごめんなさい。","kana":"おくれてごめんなさい。","id":"Maaf saya terlambat.","catatan":"Dipakai untuk meminta maaf kepada teman, keluarga, atau orang dekat saat berbuat salah; kurang tepat untuk atasan/bisnis."}]'::jsonb, '19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('06abb019-4c00-4560-8eb5-bec0993f50fc'::uuid, 'はじめまして', 'はじめまして', 'hajimemashite', 'Salam kenal (pertama bertemu)', 'ungkapan', 'N5', 'Salam & Perkenalan', '[{"jp":"はじめまして、アリアです。","kana":"はじめまして、アリアです。","id":"Salam kenal, saya Alya.","catatan":"Selalu diucapkan hanya pada pertemuan pertama kali sebelum memperkenalkan nama."}]'::jsonb, '19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('7261f5ef-ef4b-48c9-8850-ad189c2c24de'::uuid, 'よろしくお願いします', 'よろしくおねがいします', 'yoroshiku onegaishimasu', 'Senang berkenalan / Mohon bantuannya', 'ungkapan', 'N5', 'Salam & Perkenalan', '[{"jp":"これからよろしくお願いします。","kana":"これからよろしくおねがいします。","id":"Mulai sekarang mohon bantuannya ya.","catatan":"Biasanya menutup perkenalan diri atau mengakhiri permintaan tolong dengan sopan."}]'::jsonb, '19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('581b62f9-57ec-4e9d-83a1-9ba9c7b29962'::uuid, 'さようなら', 'さようなら', 'sayounara', 'Selamat tinggal', 'ungkapan', 'N5', 'Salam & Perkenalan', '[{"jp":"先生、さようなら。","kana":"せんせい、さようなら。","id":"Selamat tinggal, Guru.","catatan":"Bernuansa perpisahan cukup lama atau formal (misalnya murid kepada guru). Untuk berpisah sebentar dengan teman lebih sering memakai ''またね''."}]'::jsonb, '19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('863fe7e3-4ae4-4a83-8241-7a2c7a5ae27d'::uuid, 'いただきます', 'いただきます', 'itadakimasu', 'Selamat makan (sebelum makan)', 'ungkapan', 'N5', 'Salam & Perkenalan', '[{"jp":"おいしそうですね。いただきます！","kana":"おいしそうですね。いただきます！","id":"Kelihatannya enak ya. Selamat makan!","catatan":"Diucapkan sebelum menyantap makanan atau minuman sebagai ungkapan syukur kepada bahan makanan dan orang yang menyiapkan."}]'::jsonb, '19661814-031c-4fd5-8540-e5a0ebcc8446'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('8d7a7962-ae13-4fc9-8a6e-019d4ca148e6'::uuid, '私', 'わたし', 'watashi', 'Saya', 'kata ganti', 'N5', 'Salam & Perkenalan', '[{"jp":"私はインドネシア人です。","kana":"わたしはインドネシアじんです。","id":"Saya orang Indonesia."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('5583dfa4-2f61-4ab3-8c0a-10d1a64f8938'::uuid, 'あなた', 'あなた', 'anata', 'Anda / Kamu', 'kata ganti', 'N5', 'Salam & Perkenalan', '[{"jp":"あなたの名前は何ですか。","kana":"あなたのなまえはなんですか。","id":"Siapa nama Anda?"}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('b39062b1-079b-4adb-8d8d-85f16f9092ee'::uuid, '名前', 'なまえ', 'namae', 'Nama', 'kata benda', 'N5', 'Salam & Perkenalan', '[{"jp":"ここに名前を書いてください。","kana":"ここになまえをかいてください。","id":"Tolong tulis nama di sini."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('0f253747-7627-4cab-8e79-013d32d9dbb6'::uuid, '日本', 'にほん', 'nihon', 'Jepang', 'kata benda', 'N5', 'Salam & Perkenalan', '[{"jp":"日本へ行きたいです。","kana":"にほんへいきたいです。","id":"Saya ingin pergi ke Jepang."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('c58279b6-d53c-4e14-87b1-e9569d5cde61'::uuid, '今日', 'きょう', 'kyou', 'Hari ini', 'kata benda', 'N5', 'Angka & Waktu', '[{"jp":"今日はいい天気ですね。","kana":"きょうはいいてんきですね。","id":"Hari ini cuacanya cerah ya."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('f8c52d66-c8e9-46f3-8b04-faefdc951516'::uuid, '昨日', 'きのう', 'kinou', 'Kemarin', 'kata benda', 'N5', 'Angka & Waktu', '[{"jp":"昨日、本を読みました。","kana":"きのう、ほんをよみました。","id":"Kemarin saya membaca buku."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('7359b2ef-41d4-429d-8c5a-9c2be2bcd26f'::uuid, '明日', 'あした', 'ashita', 'Besok', 'kata benda', 'N5', 'Angka & Waktu', '[{"jp":"明日、学校へ行きます。","kana":"あした、がっこうへいきます。","id":"Besok saya pergi ke sekolah."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('00eefdd6-46d7-4281-8144-03ab17a7ac03'::uuid, '毎日', 'まいにち', 'mainichi', 'Setiap hari', 'kata keterangan', 'N5', 'Angka & Waktu', '[{"jp":"毎日日本語を勉強します。","kana":"まいにちにほんごをべんきょうします。","id":"Setiap hari saya belajar bahasa Jepang."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('38d11de7-2456-4039-85d2-c3e8fc85b291'::uuid, '朝', 'あさ', 'asa', 'Pagi', 'kata benda', 'N5', 'Angka & Waktu', '[{"jp":"朝早く起きます。","kana":"あさはやくおきます。","id":"Saya bangun pagi-pagi."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('de8dc191-f130-44ac-8e20-156966ecb9f4'::uuid, '夜', 'よる', 'yoru', 'Malam', 'kata benda', 'N5', 'Angka & Waktu', '[{"jp":"夜、音楽を聞きます。","kana":"よる、おんがくをききます。","id":"Pada malam hari saya mendengarkan musik."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('c722ec54-ff49-44de-8c61-e2d236e1811e'::uuid, '今', 'いま', 'ima', 'Sekarang', 'kata benda', 'N5', 'Angka & Waktu', '[{"jp":"今、何時ですか。","kana":"いま、なんじですか。","id":"Sekarang jam berapa?"}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('c1aa5763-89c9-4b64-809a-6a83bf969e61'::uuid, '時間', 'じかん', 'jikan', 'Waktu / Durasi', 'kata benda', 'N5', 'Angka & Waktu', '[{"jp":"時間がありません。","kana":"じかんがありません。","id":"Tidak ada waktu."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('a2144c49-7f4b-4afc-839b-68a840f40bdb'::uuid, '日曜日', 'にちようび', 'nichiyoubi', 'Hari Minggu', 'kata benda', 'N5', 'Angka & Waktu', '[{"jp":"日曜日に友達と会います。","kana":"にちようびにともだちとあいます。","id":"Hari Minggu saya bertemu teman."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('3d1608e2-db51-49bf-82b0-89ed6379def4'::uuid, '水曜日', 'すいようび', 'suiyoubi', 'Hari Rabu', 'kata benda', 'N5', 'Angka & Waktu', '[{"jp":"水曜日にテストがあります。","kana":"すいようびにテストがあります。","id":"Hari Rabu ada ujian."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('598b82bd-e988-4532-880e-c051600e18a6'::uuid, '家族', 'かぞく', 'kazoku', 'Keluarga', 'kata benda', 'N5', 'Keluarga & Orang', '[{"jp":"家族は四人です。","kana":"かぞくはよにんです。","id":"Keluarga saya berempat."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('ef0d928f-288b-423f-86cc-47ca0c9f5525'::uuid, '父', 'ちち', 'chichi', 'Ayah (sendiri)', 'kata benda', 'N5', 'Keluarga & Orang', '[{"jp":"父は会社員です。","kana":"ちちはかいしゃいんです。","id":"Ayah saya karyawan perusahaan."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('7588ca2f-ce7e-457b-8801-51fc9f89fb3c'::uuid, '母', 'はは', 'haha', 'Ibu (sendiri)', 'kata benda', 'N5', 'Keluarga & Orang', '[{"jp":"母は料理が上手です。","kana":"はははりょうりがじょうずです。","id":"Ibu saya pandai memasak."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('5aad5073-71c3-45c9-8582-88cd1fc218e5'::uuid, '先生', 'せんせい', 'sensei', 'Guru / Pengajar', 'kata benda', 'N5', 'Keluarga & Orang', '[{"jp":"山本先生は親切です。","kana":"やまもとせんせいはしんせつです。","id":"Guru Yamamoto baik hati."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('f485f9d4-1691-4a04-857c-b97ec11f1c9b'::uuid, '学生', 'がくせい', 'gakusei', 'Pelajar / Mahasiswa', 'kata benda', 'N5', 'Keluarga & Orang', '[{"jp":"私は大学の学生です。","kana":"わたしはだいがくのがくせいです。","id":"Saya mahasiswa universitas."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('6528b58b-6710-43a8-8070-398e0ec9a7eb'::uuid, '友達', 'ともだち', 'tomodachi', 'Teman', 'kata benda', 'N5', 'Keluarga & Orang', '[{"jp":"友達と映画を見ます。","kana":"ともだちとえいがをみます。","id":"Saya menonton film bersama teman."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('175439f8-7684-47c3-817f-34cd0d95a3c8'::uuid, '人', 'ひと', 'hito', 'Orang', 'kata benda', 'N5', 'Keluarga & Orang', '[{"jp":"あの人は誰ですか。","kana":"あのひとはだれですか。","id":"Siapa orang itu?"}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('8794739e-7116-4eb3-81cf-a87366efed45'::uuid, '子供', 'こども', 'kodomo', 'Anak-anak', 'kata benda', 'N5', 'Keluarga & Orang', '[{"jp":"公園で子供が遊んでいます。","kana":"こうえんでこどもがあそんでいます。","id":"Anak-anak sedang bermain di taman."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('a4c6df65-9bc3-4218-8978-aa74f59124a5'::uuid, '男', 'おとこ', 'otoko', 'Laki-laki', 'kata benda', 'N5', 'Keluarga & Orang', '[{"jp":"男の子が走っています。","kana":"おとこのこがはしっています。","id":"Anak laki-laki sedang berlari."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('7ad00bd2-981a-49c3-8e9b-bcf0f6f78757'::uuid, '女', 'おんな', 'onna', 'Perempuan', 'kata benda', 'N5', 'Keluarga & Orang', '[{"jp":"女の人が本を読んでいます。","kana":"おんなのひとがほんをよんでいます。","id":"Seorang perempuan sedang membaca buku."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('c402fda2-290c-44d2-8108-93e7c6f636f9'::uuid, '食べ物', 'たべもの', 'tabemono', 'Makanan', 'kata benda', 'N5', 'Makanan & Minuman', '[{"jp":"日本の食べ物が好きです。","kana":"にほんのたべものがすきです。","id":"Saya suka makanan Jepang."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('278f0f82-f5f1-4e40-8d46-3a5490e43975'::uuid, '飲み物', 'のみもの', 'nomimono', 'Minuman', 'kata benda', 'N5', 'Makanan & Minuman', '[{"jp":"冷たい飲み物をください。","kana":"つめたいのみものをください。","id":"Tolong beri saya minuman dingin."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('0229954e-e00a-4ecc-8846-119dfa1e8e5f'::uuid, '水', 'みず', 'mizu', 'Air', 'kata benda', 'N5', 'Makanan & Minuman', '[{"jp":"水を飲んでもいいですか。","kana":"みずをのんでもいいですか。","id":"Bolehkah saya minum air?"}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('50a3e2d5-5188-4962-8703-037757c20f37'::uuid, 'お茶', 'おちゃ', 'ocha', 'Teh (Jepang)', 'kata benda', 'N5', 'Makanan & Minuman', '[{"jp":"熱いお茶を飲みます。","kana":"あついおちゃをのみます。","id":"Saya minum teh panas."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('bd3b6fd8-86fb-4cb8-83ff-c73ae459f800'::uuid, 'ご飯', 'ごはん', 'gohan', 'Nasi / Makanan', 'kata benda', 'N5', 'Makanan & Minuman', '[{"jp":"朝ごはんを食べましたか。","kana":"あさごはんをたべましたか。","id":"Apakah sudah makan sarapan?"}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('89b0bd66-37d1-4c92-84f4-f0293abbccb8'::uuid, 'パン', 'パン', 'pan', 'Roti', 'kata benda', 'N5', 'Makanan & Minuman', '[{"jp":"朝はパンを食べます。","kana":"あさはパンをたべます。","id":"Pagi hari saya makan roti."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('5de4d213-ea67-46cc-8798-ff281be4605e'::uuid, '魚', 'さかな', 'sakana', 'Ikan', 'kata benda', 'N5', 'Makanan & Minuman', '[{"jp":"川で魚を見ました。","kana":"かわでさかなをみました。","id":"Saya melihat ikan di sungai."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('bb32e0e3-bfbd-41d6-846a-f40b22549beb'::uuid, '肉', 'にく', 'niku', 'Daging', 'kata benda', 'N5', 'Makanan & Minuman', '[{"jp":"鶏肉をよく食べます。","kana":"とりにくをよくたべます。","id":"Saya sering makan daging ayam."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('627791f6-b90c-48ca-844c-9f2736a7366e'::uuid, '野菜', 'やさい', 'yasai', 'Sayuran', 'kata benda', 'N5', 'Makanan & Minuman', '[{"jp":"新鮮な野菜を買います。","kana":"しんせんなやさいをかいます。","id":"Saya membeli sayuran segar."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('48714a23-a3ad-42dc-8493-1a3f2c0043de'::uuid, 'りんご', 'りんご', 'ringo', 'Apel', 'kata benda', 'N5', 'Makanan & Minuman', '[{"jp":"りんごを三つ買いました。","kana":"りんごをみっつかいました。","id":"Saya membeli tiga buah apel."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('42f984cd-1108-4380-8e50-5959d2506967'::uuid, '学校', 'がっこう', 'gakkou', 'Sekolah', 'kata benda', 'N5', 'Tempat & Transportasi', '[{"jp":"学校は八時に始まります。","kana":"がっこうははちじにはじまります。","id":"Sekolah mulai pukul delapan."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('a7192fe4-2860-4666-8f9b-ab8ee1e73de0'::uuid, '駅', 'えき', 'eki', 'Stasiun', 'kata benda', 'N5', 'Tempat & Transportasi', '[{"jp":"駅の前で待ちます。","kana":"えきのまえでまちます。","id":"Saya menunggu di depan stasiun."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('b1ea1196-9e3d-4b2c-8916-e8bcb36d3cf1'::uuid, '家', 'いえ', 'ie', 'Rumah', 'kata benda', 'N5', 'Tempat & Transportasi', '[{"jp":"六時に家へ帰ります。","kana":"ろくじにいえへかえります。","id":"Pukul enam saya pulang ke rumah."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('dc176905-b6ab-43a8-8021-e4ef488a5388'::uuid, '店', 'みせ', 'mise', 'Toko', 'kata benda', 'N5', 'Tempat & Transportasi', '[{"jp":"この店はとても安いです。","kana":"このみせはとてもやすいです。","id":"Toko ini sangat murah."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('8c1a504f-0b4f-4dd6-8ff0-2717d3bbea33'::uuid, '病院', 'びょういん', 'byouin', 'Rumah sakit', 'kata benda', 'N5', 'Tempat & Transportasi', '[{"jp":"風邪なので病院へ行きます。","kana":"かぜなのでびょういんへいきます。","id":"Karena masuk angin, saya pergi ke rumah sakit."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('fa04b5e8-cade-4cca-87dd-b6ae7723526b'::uuid, '図書館', 'としょかん', 'toshokan', 'Perpustakaan', 'kata benda', 'N5', 'Tempat & Transportasi', '[{"jp":"図書館で本を借ります。","kana":"としょかんでほんをかります。","id":"Saya meminjam buku di perpustakaan."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('839c4dbc-1db1-4e9a-8fe4-6050c1f07b28'::uuid, '電車', 'でんしゃ', 'densha', 'Kereta listrik', 'kata benda', 'N5', 'Tempat & Transportasi', '[{"jp":"毎日電車で大学へ行きます。","kana":"まいにちでんしゃでだいがくへいきます。","id":"Setiap hari saya pergi ke kampus naik kereta."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('b03521fe-2190-4bca-88c5-bf0d1c5e82b6'::uuid, 'バス', 'バス', 'basu', 'Bus', 'kata benda', 'N5', 'Tempat & Transportasi', '[{"jp":"バスに乗って帰ります。","kana":"バスにのってかえります。","id":"Saya pulang naik bus."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('bf13eda6-838b-4042-82e9-5e7b1e0024ac'::uuid, '自転車', 'じてんしゃ', 'jitensha', 'Sepeda', 'kata benda', 'N5', 'Tempat & Transportasi', '[{"jp":"自転車で公園へ行きます。","kana":"じてんしゃでこうえんへいきます。","id":"Saya pergi ke taman naik sepeda."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('ad958179-127c-4454-850f-f515030eb637'::uuid, '銀行', 'ぎんこう', 'ginkou', 'Bank', 'kata benda', 'N5', 'Tempat & Transportasi', '[{"jp":"郵便局の隣に銀行があります。","kana":"ゆうびんきょくのとなりにぎんこうがあります。","id":"Di sebelah kantor pos ada bank."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('5224df8a-a65a-4cae-8399-bb900c0f3f6c'::uuid, '食べる', 'たべる', 'taberu', 'Makan', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"ここで食べてもいいですか。","kana":"ここでたべてもいいですか。","id":"Bolehkah saya makan di sini?"}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('ed810e4e-16cd-4408-840b-1e91c1277af9'::uuid, '飲む', 'のむ', 'nomu', 'Minum', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"コーヒーを飲みませんか。","kana":"コーヒーをのみませんか。","id":"Maukah minum kopi?"}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('2458191d-ea2a-4518-8ed0-db8d62a18b5f'::uuid, '行く', 'いく', 'iku', 'Pergi', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"京都へ行きます。","kana":"きょうとへいきます。","id":"Saya pergi ke Kyoto."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('44f6c650-0bbd-4017-88cc-86fe91bc2fd9'::uuid, '来る', 'くる', 'kuru', 'Datang', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"来週、友達が日本へ来ます。","kana":"らいしゅう、ともだちがにほんへきます。","id":"Minggu depan teman saya datang ke Jepang."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('6577eba8-639d-450a-826a-1bf1eff477bd'::uuid, '帰る', 'かえる', 'kaeru', 'Pulang', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"もうすぐ家へ帰ります。","kana":"もうすぐいえへかえります。","id":"Sebentar lagi saya pulang ke rumah."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('edc12718-c3c1-449f-8487-ca0997fcd195'::uuid, '見る', 'みる', 'miru', 'Melihat / Menonton', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"きれいな花を見ます。","kana":"きれいなはなをみます。","id":"Saya melihat bunga yang indah."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('dccd6c8f-ddcb-4089-807f-28f1b96260fd'::uuid, '聞く', 'きく', 'kiku', 'Mendengar / Bertanya', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"先生に質問を聞きます。","kana":"せんせいにしつもんをききます。","id":"Saya bertanya kepada guru."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('74d0a412-b019-472e-8ffa-6cb84e1e71b4'::uuid, '読む', 'よむ', 'yomu', 'Membaca', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"毎晩、本を読みます。","kana":"まいばん、ほんをよみます。","id":"Setiap malam saya membaca buku."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('89475ed9-a8af-4bed-81d5-1380730f96bd'::uuid, '書く', 'かく', 'kaku', 'Menulis', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"ひらがなで手紙を書きます。","kana":"ひらがなでてがみをかきます。","id":"Saya menulis surat dengan hiragana."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('32a97cc9-2772-4301-8fcb-cd69a084b547'::uuid, '話す', 'はなす', 'hanasu', 'Berbicara', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"ゆっくり話してください。","kana":"ゆっくりはなしてください。","id":"Tolong berbicara pelan-pelan."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('4cb1e154-6ef1-4253-8178-f0888e93674d'::uuid, '買う', 'かう', 'kau', 'Membeli', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"デパートで靴を買います。","kana":"デパートでくつをかいます。","id":"Saya membeli sepatu di department store."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('2ff636c2-1e0d-4123-8ec4-3c5229544ebe'::uuid, '勉強する', 'べんきょうする', 'benkyou suru', 'Belajar', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"一緒に勉強しましょう。","kana":"いっしょにべんきょうしましょう。","id":"Ayo belajar bersama."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('8cb22a18-33a3-4872-82d8-07d136fa3e49'::uuid, '起きる', 'おきる', 'okiru', 'Bangun tidur', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"今朝は六時に起きました。","kana":"けさはろくじにおきました。","id":"Pagi ini saya bangun pukul enam."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('99226202-04c3-4551-8c73-cee19e6433b8'::uuid, '寝る', 'ねる', 'neru', 'Tidur', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"十一時に寝ます。","kana":"じゅういちじにねます。","id":"Saya tidur pukul sebelas."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('09b12919-4012-4a86-8efa-7308f39e0231'::uuid, '待つ', 'まつ', 'matsu', 'Menunggu', 'kata kerja', 'N5', 'Kata Kerja Sehari-hari', '[{"jp":"少し待ってください。","kana":"すこしまってください。","id":"Tolong tunggu sebentar."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('2480cd41-c781-409c-8cab-1eb104bb65a7'::uuid, '大きい', 'おおきい', 'ookii', 'Besar', 'kata sifat-i', 'N5', 'Kata Sifat', '[{"jp":"とても大きい山ですね。","kana":"とてもおおきいやまですね。","id":"Gunung yang sangat besar ya."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('6dde7655-c2c0-4e13-8809-8f561755dc49'::uuid, '小さい', 'ちいさい', 'chiisai', 'Kecil', 'kata sifat-i', 'N5', 'Kata Sifat', '[{"jp":"小さい犬がいます。","kana":"ちいさいいぬがいます。","id":"Ada anjing kecil."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('9657a950-8a5c-4a14-8d32-d3c93fd28bfc'::uuid, '新しい', 'あたらしい', 'atarashii', 'Baru', 'kata sifat-i', 'N5', 'Kata Sifat', '[{"jp":"新しい辞書を買いました。","kana":"あたらしいじしょをかいました。","id":"Saya membeli kamus baru."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('cd8ba1c3-3f91-48f8-8169-d6d4e80369fa'::uuid, '古い', 'ふるい', 'furui', 'Tua / Lama (benda)', 'kata sifat-i', 'N5', 'Kata Sifat', '[{"jp":"京都には古いお寺が多いです。","kana":"きょうとにはふるいおてらがおおいです。","id":"Di Kyoto banyak kuil Buddha yang tua."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('848de7e2-3f76-4d84-8b78-b01dbc70fe19'::uuid, '高い', 'たかい', 'takai', 'Tinggi / Mahal', 'kata sifat-i', 'N5', 'Kata Sifat', '[{"jp":"富士山は日本で一番高い山です。","kana":"ふじさんはにほんでいちばんたかいやまです。","id":"Gunung Fuji adalah gunung tertinggi di Jepang."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('18d4a273-483c-44b9-8747-a41410cd77fd'::uuid, '安い', 'やすい', 'yasui', 'Murah', 'kata sifat-i', 'N5', 'Kata Sifat', '[{"jp":"このパンは安くておいしいです。","kana":"このパンはやすくておいしいです。","id":"Roti ini murah dan enak."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('207091b6-c9ea-46d5-8ecb-1fadc2b6e8e1'::uuid, 'おいしい', 'おいしい', 'oishii', 'Enak / Lezat', 'kata sifat-i', 'N5', 'Kata Sifat', '[{"jp":"このラーメンはおいしいですね。","kana":"このラーメンはおいしいですね。","id":"Ramen ini enak ya."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('d47427d4-4c87-44ba-82a8-c4836a97b30c'::uuid, '楽しい', 'たのしい', 'tanoshii', 'Menyenangkan', 'kata sifat-i', 'N5', 'Kata Sifat', '[{"jp":"楽しい一日でした。","kana":"たのしいいちにちでした。","id":"Sungguh hari yang menyenangkan."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('30915e0a-3b1d-47b7-8f5a-92c949691ecc'::uuid, '静か', 'しずか', 'shizuka', 'Tenang / Sunyi', 'kata sifat-na', 'N5', 'Kata Sifat', '[{"jp":"朝はとても静かです。","kana":"あさはとてもしずかです。","id":"Pagi hari sangat tenang."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('07982264-f67b-448d-81e6-5476ff81ed53'::uuid, 'きれい', 'きれい', 'kirei', 'Cantik / Bersih', 'kata sifat-na', 'N5', 'Kata Sifat', '[{"jp":"川の水はとてもきれいです。","kana":"かわのみずはとてもきれいです。","id":"Air sungai sangat bersih."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('0554f8f1-6739-4c48-8aa6-ee33c3e4c1c1'::uuid, '山', 'やま', 'yama', 'Gunung', 'kata benda', 'N5', 'Alam & Cuaca', '[{"jp":"週末に山へ登ります。","kana":"しゅうまつにやまへのぼります。","id":"Akhir pekan saya mendaki gunung."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('e6c768f7-1e85-491a-8e77-2c9402159e4f'::uuid, '川', 'かわ', 'kawa', 'Sungai', 'kata benda', 'N5', 'Alam & Cuaca', '[{"jp":"きれいな川ですね。","kana":"きれいなかわですね。","id":"Sungai yang jernih ya."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('55dc9884-44aa-412a-8249-36f243c4851e'::uuid, '花', 'はな', 'hana', 'Bunga', 'kata benda', 'N5', 'Alam & Cuaca', '[{"jp":"春に桜の花が咲きます。","kana":"はるにさくらのはながさきます。","id":"Di musim semi bunga sakura mekar."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('f8200129-351d-45b9-8958-0f4052c3af41'::uuid, '天気', 'てんき', 'tenki', 'Cuaca', 'kata benda', 'N5', 'Alam & Cuaca', '[{"jp":"明日の天気は晴れです。","kana":"あしたのてんきははれです。","id":"Cuaca besok cerah."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.vocab (id, kata, kana_reading, romaji, arti_id, jenis_kata, level_code, tema, contoh_kalimat, module_id, verified, placeholder)
values ('e8b6ff46-d2a3-4255-8995-d3ee67a709da'::uuid, '雨', 'あめ', 'ame', 'Hujan', 'kata benda', 'N5', 'Alam & Cuaca', '[{"jp":"雨が降っています。","kana":"あめがふっています。","id":"Sedang turun hujan."}]'::jsonb, '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, true, false)
on conflict (id) do update set
  kata = excluded.kata,
  kana_reading = excluded.kana_reading,
  romaji = excluded.romaji,
  arti_id = excluded.arti_id,
  jenis_kata = excluded.jenis_kata,
  level_code = excluded.level_code,
  tema = excluded.tema,
  contoh_kalimat = excluded.contoh_kalimat,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;

-- 5. KANJI
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('0fe7a65a-a902-4672-8bad-eb890b483150'::uuid, '一', 'Satu', '{"イチ","イツ"}'::text[], '{"ひと","ひと.つ"}'::text[], 1, '一 (Satu)', 'N5', '[{"kata":"一つ","baca":"ひとつ","arti":"Satu buah"},{"kata":"一日","baca":"ついたち / いちにち","arti":"Tanggal 1 / Satu hari"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('f5f2f257-3fda-41e4-8a57-acab4d0dda42'::uuid, '二', 'Dua', '{"ニ"}'::text[], '{"ふた","ふた.つ"}'::text[], 2, '二 (Dua)', 'N5', '[{"kata":"二つ","baca":"ふたつ","arti":"Dua buah"},{"kata":"二月","baca":"にがつ","arti":"Bulan Februari"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('8ccd6231-831c-4492-8d13-30fd61560c9f'::uuid, '三', 'Tiga', '{"サン"}'::text[], '{"み","み.つ","みっ.つ"}'::text[], 3, '一 (Satu)', 'N5', '[{"kata":"三つ","baca":"みっつ","arti":"Tiga buah"},{"kata":"三月","baca":"さんがつ","arti":"Bulan Maret"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('aeec15a5-c8dd-4a7f-8e42-3fe3ca3b33be'::uuid, '四', 'Empat', '{"シ"}'::text[], '{"よ","よ.つ","よっ.つ","よん"}'::text[], 5, '囗 (Kotak)', 'N5', '[{"kata":"四月","baca":"しがつ","arti":"Bulan April"},{"kata":"四日","baca":"よっか","arti":"Tanggal 4"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('dd67135d-cc5b-421a-81c5-c4cedf8daee8'::uuid, '五', 'Lima', '{"ゴ"}'::text[], '{"いつ","いつ.つ"}'::text[], 4, '二 (Dua)', 'N5', '[{"kata":"五つ","baca":"いつつ","arti":"Lima buah"},{"kata":"五月","baca":"ごがつ","arti":"Bulan Mei"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('f2e5389f-0c5a-463c-8531-23ad4b7eace4'::uuid, '六', 'Enam', '{"ロク"}'::text[], '{"む","む.つ","むっ.つ"}'::text[], 4, '八 (Delapan)', 'N5', '[{"kata":"六つ","baca":"むっつ","arti":"Enam buah"},{"kata":"六月","baca":"ろくがつ","arti":"Bulan Juni"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('c52359e1-c170-42b6-84b0-2cf0caffe4db'::uuid, '七', 'Tujuh', '{"シチ"}'::text[], '{"なな","なな.つ"}'::text[], 2, '一 (Satu)', 'N5', '[{"kata":"七つ","baca":"ななつ","arti":"Tujuh buah"},{"kata":"七月","baca":"しちがつ","arti":"Bulan Juli"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('2244d392-daa6-4381-8dc4-6cc1fdbf15f5'::uuid, '八', 'Delapan', '{"ハチ"}'::text[], '{"や","や.つ","やっ.つ"}'::text[], 2, '八 (Delapan)', 'N5', '[{"kata":"八つ","baca":"やっつ","arti":"Delapan buah"},{"kata":"八月","baca":"はちがつ","arti":"Bulan Agustus"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('91d87bdc-e54e-445b-856b-02d940bca42b'::uuid, '九', 'Sembilan', '{"キュウ","ク"}'::text[], '{"ここの","ここの.つ"}'::text[], 2, '乙 (Kail)', 'N5', '[{"kata":"九つ","baca":"ここのつ","arti":"Sembilan buah"},{"kata":"九月","baca":"くがつ","arti":"Bulan September"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('6c812300-1198-41b6-834c-e5239f834d01'::uuid, '十', 'Sepuluh', '{"ジュウ"}'::text[], '{"とお","と"}'::text[], 2, '十 (Sepuluh)', 'N5', '[{"kata":"十月","baca":"じゅうがつ","arti":"Bulan Oktober"},{"kata":"十分","baca":"じゅっぷん","arti":"Sepuluh menit"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('ac9236ad-9f98-4842-8e48-6e58507476cc'::uuid, '日', 'Matahari, Hari', '{"ニチ","ジツ"}'::text[], '{"ひ","-び","-か"}'::text[], 4, '日 (Matahari)', 'N5', '[{"kata":"日本","baca":"にほん","arti":"Jepang"},{"kata":"日曜日","baca":"にちようび","arti":"Hari Minggu"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('9a841bbb-c07d-4ef0-8fb4-062427505c6b'::uuid, '月', 'Bulan', '{"ゲツ","ガツ"}'::text[], '{"つき"}'::text[], 4, '月 (Bulan)', 'N5', '[{"kata":"月曜日","baca":"げつようび","arti":"Hari Senin"},{"kata":"今月","baca":"こんげつ","arti":"Bulan ini"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('722499ed-0090-4ebf-87d2-1da3f1bd363b'::uuid, '火', 'Api', '{"カ"}'::text[], '{"ひ"}'::text[], 4, '火 (Api)', 'N5', '[{"kata":"火曜日","baca":"かようび","arti":"Hari Selasa"},{"kata":"花火","baca":"はなび","arti":"Kembang api"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('fc4f0c96-a42f-4992-8695-6aaf87e5a9f3'::uuid, '水', 'Air', '{"スイ"}'::text[], '{"みず"}'::text[], 4, '水 (Air)', 'N5', '[{"kata":"水曜日","baca":"すいようび","arti":"Hari Rabu"},{"kata":"水道","baca":"すいどう","arti":"Saluran air"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('355ee2cd-65d6-4db8-8140-2c52231b9735'::uuid, '木', 'Pohon, Kayu', '{"ボク","モク"}'::text[], '{"き","こ"}'::text[], 4, '木 (Pohon)', 'N5', '[{"kata":"木曜日","baca":"もくようび","arti":"Hari Kamis"},{"kata":"大木","baca":"たいぼく","arti":"Pohon besar"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('7ad3bc7f-18b0-4a38-8819-31f16d66635d'::uuid, '金', 'Emas, Uang', '{"キン","コン"}'::text[], '{"かね"}'::text[], 8, '金 (Logam)', 'N5', '[{"kata":"金曜日","baca":"きんようび","arti":"Hari Jumat"},{"kata":"お金","baca":"おかね","arti":"Uang"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('51b42262-f164-4a0d-85db-7270d420c362'::uuid, '土', 'Tanah', '{"ド","ト"}'::text[], '{"つち"}'::text[], 3, '土 (Tanah)', 'N5', '[{"kata":"土曜日","baca":"どようび","arti":"Hari Sabtu"},{"kata":"土地","baca":"とち","arti":"Tanah / Lahan"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('de330e24-a132-4ecb-8db7-aba9751d759d'::uuid, '山', 'Gunung', '{"サン"}'::text[], '{"やま"}'::text[], 3, '山 (Gunung)', 'N5', '[{"kata":"富士山","baca":"ふじさん","arti":"Gunung Fuji"},{"kata":"火山","baca":"かざん","arti":"Gunung berapi"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('68ae24c2-8487-45d1-8584-57b37049c45b'::uuid, '川', 'Sungai', '{"セン"}'::text[], '{"かわ"}'::text[], 3, '川 (Sungai)', 'N5', '[{"kata":"山川","baca":"やまかわ","arti":"Gunung dan sungai"},{"kata":"小川","baca":"おがわ","arti":"Sungai kecil"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('57fbfbc7-497e-4c06-8a70-98e7fe2f82e0'::uuid, '田', 'Sawah', '{"デン"}'::text[], '{"た"}'::text[], 5, '田 (Sawah)', 'N5', '[{"kata":"田んぼ","baca":"たんぼ","arti":"Persawahan"},{"kata":"水田","baca":"すいでん","arti":"Sawah beririgasi"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('67f7295e-a410-4ab1-8242-b44321919e26'::uuid, '人', 'Orang, Manusia', '{"ジン","ニン"}'::text[], '{"ひと"}'::text[], 2, '人 (Orang)', 'N5', '[{"kata":"日本人","baca":"にほんじん","arti":"Orang Jepang"},{"kata":"一人","baca":"ひとり","arti":"Satu orang"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('fa9b27eb-03d0-4a49-8e03-517fea9172ae'::uuid, '口', 'Mulut, Pintu Masuk', '{"コウ","ク"}'::text[], '{"くち"}'::text[], 3, '口 (Mulut)', 'N5', '[{"kata":"入口","baca":"いりぐち","arti":"Pintu masuk"},{"kata":"出口","baca":"でぐち","arti":"Pintu keluar"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('dc65e318-b1b1-4a29-8522-d30553b81b23'::uuid, '目', 'Mata', '{"モク"}'::text[], '{"め"}'::text[], 5, '目 (Mata)', 'N5', '[{"kata":"目的","baca":"もくてき","arti":"Tujuan"},{"kata":"一番目","baca":"いちばんめ","arti":"Urutan pertama"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('5989f80d-c5fd-4d20-8f17-337a515d78d4'::uuid, '耳', 'Telinga', '{"ジ"}'::text[], '{"みみ"}'::text[], 6, '耳 (Telinga)', 'N5', '[{"kata":"耳鼻科","baca":"じびか","arti":"Poli THT"},{"kata":"早耳","baca":"はやみみ","arti":"Cepat mendengar kabar"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('1bb50313-6659-45c1-851f-8669ca7373a4'::uuid, '手', 'Tangan', '{"シュ"}'::text[], '{"て"}'::text[], 4, '手 (Tangan)', 'N5', '[{"kata":"手紙","baca":"てがみ","arti":"Surat"},{"kata":"上手","baca":"じょうず","arti":"Mahir / Pandai"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('a14442d8-1a2b-471a-8c68-8848e5921873'::uuid, '足', 'Kaki, Cukup', '{"ソク"}'::text[], '{"あし","た.りる"}'::text[], 7, '足 (Kaki)', 'N5', '[{"kata":"一足","baca":"いっそく","arti":"Sepasang sepatu"},{"kata":"足りる","baca":"たりる","arti":"Cukup"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('6c00e717-873c-4cda-82b5-38dc9846994f'::uuid, '学', 'Belajar, Ilmu Pengetahuan', '{"ガク"}'::text[], '{"まな.ぶ"}'::text[], 8, '子 (Anak)', 'N5', '[{"kata":"学生","baca":"がくせい","arti":"Pelajar"},{"kata":"大学","baca":"だいがく","arti":"Universitas"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('449e3eea-7856-43ed-84f7-b86747efb590'::uuid, '校', 'Sekolah', '{"コウ"}'::text[], '{}'::text[], 10, '木 (Pohon)', 'N5', '[{"kata":"学校","baca":"がっこう","arti":"Sekolah"},{"kata":"高校","baca":"こうこう","arti":"SMA"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('20a2d83d-c899-427e-8ef4-93326a956f1e'::uuid, '先', 'Sebelum, Depan', '{"セン"}'::text[], '{"さき"}'::text[], 6, '儿 (Kaki)', 'N5', '[{"kata":"先生","baca":"せんせい","arti":"Guru"},{"kata":"先週","baca":"せんしゅう","arti":"Minggu lalu"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('2333f1f4-d5f0-42a6-8bd3-e76fcadbe3b5'::uuid, '生', 'Hidup, Lahir', '{"セイ","ショウ"}'::text[], '{"い.きる","う.まれる"}'::text[], 5, '生 (Hidup)', 'N5', '[{"kata":"生活","baca":"せいかつ","arti":"Kehidupan"},{"kata":"誕生日","baca":"たんじょうび","arti":"Hari ulang tahun"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('3d171355-1e32-4bd6-8250-3119cfa11857'::uuid, '年', 'Tahun', '{"ネン"}'::text[], '{"とし"}'::text[], 6, '干 (Kering)', 'N5', '[{"kata":"今年","baca":"ことし","arti":"Tahun ini"},{"kata":"来年","baca":"らいねん","arti":"Tahun depan"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('f287f929-3664-4878-8178-6d6f07f5e78f'::uuid, '時', 'Waktu, Jam', '{"ジ"}'::text[], '{"とき"}'::text[], 10, '日 (Matahari)', 'N5', '[{"kata":"時間","baca":"じかん","arti":"Waktu"},{"kata":"時計","baca":"とけい","arti":"Jam tangan/dinding"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('b0acef47-9938-4cd8-8d9e-5b96a7528237'::uuid, '本', 'Buku, Asal, Utama', '{"ホン"}'::text[], '{"もと"}'::text[], 5, '木 (Pohon)', 'N5', '[{"kata":"日本語","baca":"にほんご","arti":"Bahasa Jepang"},{"kata":"本屋","baca":"ほんや","arti":"Toko buku"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('48ac8ed6-15ac-4f06-8082-2bbdc47465e4'::uuid, '語', 'Bahasa, Kata', '{"ゴ"}'::text[], '{"かた.る"}'::text[], 14, '言 (Kata)', 'N5', '[{"kata":"英語","baca":"えいご","arti":"Bahasa Inggris"},{"kata":"インドネシア語","baca":"インドネシアご","arti":"Bahasa Indonesia"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('442633a9-bd67-4d6b-8316-704c49c1aadf'::uuid, '食', 'Makan, Makanan', '{"ショク"}'::text[], '{"た.べる","く.う"}'::text[], 9, '食 (Makan)', 'N5', '[{"kata":"食べ物","baca":"たべもの","arti":"Makanan"},{"kata":"食堂","baca":"しょくどう","arti":"Kantin"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('751a554e-2adb-4c96-8473-f5a54168ab66'::uuid, '飲', 'Minum', '{"イン"}'::text[], '{"の.む"}'::text[], 12, '食 (Makan)', 'N5', '[{"kata":"飲み物","baca":"のみもの","arti":"Minuman"},{"kata":"飲食店","baca":"いんしょくてん","arti":"Restoran"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('7a5d5bfb-19c9-4c61-8682-647bcc32cdda'::uuid, '行', 'Pergi, Berjalan', '{"コウ","ギョウ"}'::text[], '{"い.く","ゆ.く"}'::text[], 6, '行 (Berjalan)', 'N5', '[{"kata":"旅行","baca":"りょこう","arti":"Wisata"},{"kata":"銀行","baca":"ぎんこう","arti":"Bank"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('8f00b16e-7d03-4f74-8ccc-624647c4737c'::uuid, '来', 'Datang', '{"ライ"}'::text[], '{"く.る"}'::text[], 7, '木 (Pohon)', 'N5', '[{"kata":"来週","baca":"らいしゅう","arti":"Minggu depan"},{"kata":"将来","baca":"しょうらい","arti":"Masa depan"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('dc70c691-a329-478e-8418-a77394aa0418'::uuid, '見', 'Melihat, Memandang', '{"ケン"}'::text[], '{"み.る"}'::text[], 7, '見 (Melihat)', 'N5', '[{"kata":"見学","baca":"けんがく","arti":"Studi banding"},{"kata":"花見","baca":"はなみ","arti":"Melihat bunga sakura"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('56310c47-73e3-42b4-8a91-ac50bc3e4564'::uuid, '花', 'Bunga', '{"カ"}'::text[], '{"はな"}'::text[], 7, '艹 (Tanaman)', 'N5', '[{"kata":"花見","baca":"はなみ","arti":"Melihat bunga sakura"},{"kata":"花屋","baca":"はなや","arti":"Toko bunga"}]'::jsonb, true, false)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('aa16d38c-5042-4255-848c-b4556c81e77e'::uuid, '神', 'Dewa, Roh Suci', '{"シン","ジン"}'::text[], '{"かみ"}'::text[], 9, '示 (Altar)', 'N4', '[{"kata":"神社","baca":"じんじゃ","arti":"Kuil Shinto"}]'::jsonb, true, true)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('13bd3ee1-6252-4b28-83e4-5fdd18a28556'::uuid, '社', 'Kuil, Perusahaan, Masyarakat', '{"シャ"}'::text[], '{"やしろ"}'::text[], 7, '示 (Altar)', 'N4', '[{"kata":"会社","baca":"かいしゃ","arti":"Perusahaan"}]'::jsonb, true, true)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('0abff55a-9a41-472e-8d30-3a3d5db5d9d6'::uuid, '鳥', 'Burung', '{"チョウ"}'::text[], '{"とり"}'::text[], 11, '鳥 (Burung)', 'N4', '[{"kata":"鳥居","baca":"とりい","arti":"Gerbang Kuil"}]'::jsonb, true, true)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('e00c4ab7-2d52-443e-83b9-a36475214623'::uuid, '風', 'Angin, Gaya', '{"フウ"}'::text[], '{"かぜ"}'::text[], 9, '風 (Angin)', 'N4', '[{"kata":"和風","baca":"わふう","arti":"Bergaya Jepang"}]'::jsonb, true, true)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('3e928e84-6b6d-4249-8c8c-d8f7366dcf07'::uuid, '桜', 'Bunga Sakura', '{"オウ"}'::text[], '{"さくら"}'::text[], 10, '木 (Pohon)', 'N3', '[{"kata":"夜桜","baca":"よざくら","arti":"Sakura di malam hari"}]'::jsonb, true, true)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.kanji (id, karakter, arti_id, onyomi, kunyomi, jumlah_coretan, radikal, level_code, jukugo, verified, placeholder)
values ('a20357e2-829e-4234-858e-86b7028c4a23'::uuid, '夢', 'Mimpi, Cita-cita', '{"ム"}'::text[], '{"ゆめ"}'::text[], 13, '夕 (Senja)', 'N3', '[{"kata":"夢中","baca":"むちゅう","arti":"Terpukau / Fokus"}]'::jsonb, true, true)
on conflict (karakter) do update set
  arti_id = excluded.arti_id,
  onyomi = excluded.onyomi,
  kunyomi = excluded.kunyomi,
  jumlah_coretan = excluded.jumlah_coretan,
  radikal = excluded.radikal,
  level_code = excluded.level_code,
  jukugo = excluded.jukugo,
  verified = excluded.verified,
  placeholder = excluded.placeholder;

-- 6. GRAMMAR
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('e2fc69dc-e89f-4b57-864c-ed942c130f89'::uuid, 'Kalimat Pernyataan Sopan (～は～です)', '[Subjek] は [Kata Benda / Kata Sifat] です', 'Pola paling dasar untuk memperkenalkan diri atau menjelaskan identitas suatu benda secara sopan. Partikel は dibaca ''wa''.', '[{"jp":"私は学生です。","kana":"わたしはがくせいです。","id":"Saya adalah pelajar."},{"jp":"こちらは田中さんです。","kana":"こちらはたなかさんです。","id":"Ini adalah saudara Tanaka."}]'::jsonb, 'Beda dengan partikel が: は menandai topik pembicaraan umum, sedangkan が menekankan subjek baru atau jawaban spesifik.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('40e31ce6-14bf-4652-8eba-391559e9399d'::uuid, 'Kalimat Negatif Sopan (～じゃありません)', '[Subjek] は [Kata Benda] じゃありません / ではありません', 'Bentuk penyangkalan sopan untuk kata benda. ''じゃありません'' dipakai dalam percakapan sehari-hari, sedangkan ''ではありません'' lebih formal.', '[{"jp":"私は先生じゃありません。","kana":"わたしはせんせいじゃありません。","id":"Saya bukan guru."}]'::jsonb, 'Jangan gunakan ～じゃありません untuk kata kerja bentuk-ます; kata kerja memakai ～ません.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('4dd99056-a3ee-4fed-897b-ee1790d38b0f'::uuid, 'Kalimat Tanya (～か)', '[Kalimat Sopan] + か', 'Menambahkan partikel か di akhir kalimat sopan mengubahnya menjadi kalimat tanya tanpa perlu mengubah susunan kata.', '[{"jp":"お名前は何ですか。","kana":"おなまえはなんですか。","id":"Siapa nama Anda?"}]'::jsonb, 'Dalam tulisan sopan Jepang, tanda titik (。) atau tanda tanya (？) boleh digunakan di akhir か.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('4ee4a650-ec06-4bb2-80ae-9a8bd3cb7ecb'::uuid, 'Kata Tunjuk Benda (これ・それ・あれ)', 'これ / それ / あれ は [Kata Benda] です', 'これ (dekat pembicara), それ (dekat lawan bicara), あれ (jauh dari keduanya).', '[{"jp":"これは日本語の本です。","kana":"これはにほんごのほんです。","id":"Ini adalah buku bahasa Jepang."}]'::jsonb, 'これ/それ/あれ berdiri sendiri sebagai kata ganti, sedangkan この/その/あの harus diikuti kata benda (mis. この本).', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('ae03fc41-2995-4ed9-836e-1a56c0df02e3'::uuid, 'Kepemilikan & Keterangan (～の～)', '[Kata Benda A] の [Kata Benda B]', 'Partikel の menghubungkan dua kata benda untuk menyatakan kepemilikan, asal, atau kategori.', '[{"jp":"私のカバン","kana":"わたしのかばん","id":"Tas milik saya"},{"jp":"日本の車","kana":"にほんのくるま","id":"Mobil buatan Jepang"}]'::jsonb, 'Urutannya terbalik dari bahasa Indonesia: pemilik/penjelas selalu berada sebelum の.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('196ed897-36cf-4cb5-8f1e-24d6b2065e8c'::uuid, 'Keberadaan Benda & Makhluk (あります・います)', '[Tempat] に [Benda] が あります / [Makhluk] が います', 'あります digunakan untuk benda mati/tumbuhan/acara, sedangkan います digunakan untuk manusia dan hewan.', '[{"jp":"京都に有名な神社があります。","kana":"きょうとにゆうめいなじんじゃがあります。","id":"Di Kyoto ada kuil Shinto yang terkenal."},{"jp":"庭に猫がいます。","kana":"にわにねこがいます。","id":"Di halaman ada kucing."}]'::jsonb, 'Tempat keberadaan memakai partikel に, bukan で (で dipakai untuk lokasi berlangsungnya aksi).', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('b410ddf6-b865-45f4-896b-d5c9b4ba3447'::uuid, 'Arah Pergerakan (～へ・～に行きます)', '[Tempat] へ / に 行きます・来ます・帰ります', 'Menyatakan tujuan perpindahan tempat dengan kata kerja pergi, datang, atau pulang. Partikel へ dibaca ''e''.', '[{"jp":"明日、学校へ行きます。","kana":"あした、がっこうへいきます。","id":"Besok saya pergi ke sekolah."}]'::jsonb, 'へ menekankan arah menuju tempat, sedangkan に sedikit lebih menekankan titik tujuan akhirnya; keduanya sering bisa saling menggantikan.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('b1ceb329-32d6-43e3-8e4b-800fc35753e0'::uuid, 'Objek Langsung Kata Kerja (～を～ます)', '[Objek] を [Kata Kerja Transitive]', 'Partikel を (dibaca ''o'') menandai objek yang dikenai tindakan secara langsung.', '[{"jp":"朝ごはんを食べます。","kana":"あさごはんをたべます。","id":"Saya makan sarapan."}]'::jsonb, 'を hampir tidak pernah dipakai sebagai kata pertama kalimat; selalu menempel di belakang objek.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('2c707b6e-5236-45c8-8e66-8596a6d1079d'::uuid, 'Ajakan Sopan (～ませんか・～ましょう)', '[Akar Kata Kerja] + ませんか / ましょう', '～ませんか mengajak dengan halus sambil memberi ruang menolak; ～ましょう mengajak lebih langsung (''Ayo...'').', '[{"jp":"一緒にお茶を飲みませんか。","kana":"いっしょにおちゃをのみませんか。","id":"Maukah minum teh bersama?"}]'::jsonb, 'Gunakan ～ませんか saat pertama kali menawarkan kepada orang lain, dan balas dengan ～ましょう untuk menyetujui.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('e95da002-f5bc-496f-807b-b1dd5de1185a'::uuid, 'Kata Sifat い dan な', '[Kata Sifat-い] + Kata Benda / [Kata Sifat-な] な + Kata Benda', 'Kata sifat い langsung menempel sebelum kata benda; kata sifat な wajib menyelipkan な sebelum kata benda.', '[{"jp":"高い山","kana":"たかいやま","id":"Gunung yang tinggi"},{"jp":"静かな神社","kana":"しずかなじんじゃ","id":"Kuil yang tenang"}]'::jsonb, 'Hati-hati pada きれい (bersih/indah) dan 有名 (terkenal): meski berakhiran bunyi ''i'', keduanya termasuk kata sifat な.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('c3f94f97-1e76-40a5-8891-862fef3a8bd7'::uuid, 'Menyatakan Keinginan (～たいです)', '[Akar Kata Kerja-ます] + たいです', 'Menyatakan keinginan pembicara (''ingin melakukan...'').', '[{"jp":"日本へ行きたいです。","kana":"にほんへいきたいです。","id":"Saya ingin pergi ke Jepang."}]'::jsonb, '～たいです hanya untuk keinginan diri sendiri atau pertanyaan langsung; untuk orang ketiga gunakan ～たがっています.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('b9ced8e0-45b6-437a-886a-64c6b06a8280'::uuid, 'Permintaan Sopan (～てください)', '[Kata Kerja Bentuk-て] + ください', 'Digunakan untuk meminta orang lain melakukan sesuatu dengan sopan (''Tolong...'').', '[{"jp":"ここに名前を書いてください。","kana":"ここになまえをかいてください。","id":"Tolong tulis nama di sini."}]'::jsonb, 'Untuk meminta agar TIDAK melakukan sesuatu, gunakan bentuk-ない + でください.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('c030d98d-27ab-4f90-8547-8d598d8c9457'::uuid, 'Meminta & Memberi Izin (～てもいいですか)', '[Kata Kerja Bentuk-て] + もいいですか', 'Menanyakan atau memberi izin secara sopan (''Bolehkah saya...?'').', '[{"jp":"ここで食べてもいいですか。","kana":"ここでたべてもいいですか。","id":"Bolehkah saya makan di sini?"}]'::jsonb, 'Pasangannya adalah ～てはいけません untuk menyatakan larangan.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('5a72dc63-9690-48a4-8a84-0c1ed74d1663'::uuid, 'Menyatakan Larangan (～てはいけません)', '[Kata Kerja Bentuk-て] + はいけません', 'Menyatakan hal yang tidak diperbolehkan atau aturan (''Tidak boleh...'').', '[{"jp":"神社の中で写真を撮ってはいけません。","kana":"じんじゃのなかでしゃしんをとってはいけません。","id":"Tidak boleh mengambil foto di dalam kuil."}]'::jsonb, 'Jika ingin menolak permintaan izin secara lebih halus kepada atasan/tamu, sering dipakai ～ちょっと… alih-alih ～てはいけません langsung.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.grammar (id, judul, pola, penjelasan, contoh, perbandingan, level_code, module_id, verified, placeholder)
values ('a6ee13f9-9a09-4fda-8b67-4023297aa684'::uuid, 'Sedang Berlangsung / Kondisi (～ています)', '[Kata Kerja Bentuk-て] + います', 'Menyatakan aksi yang sedang berlangsung saat ini atau kondisi/pekerjaan yang menetap.', '[{"jp":"今、日本語を勉強しています。","kana":"いま、にほんごをべんきょうしています。","id":"Sekarang saya sedang belajar bahasa Jepang."}]'::jsonb, 'Berbeda dengan bentuk-ます yang menyatakan kebiasaan atau masa depan, ～ています fokus pada proses yang sedang berjalan.', 'N5', '7d5f21a5-454d-4564-8847-cddfa390144f'::uuid, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  pola = excluded.pola,
  penjelasan = excluded.penjelasan,
  contoh = excluded.contoh,
  perbandingan = excluded.perbandingan,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  verified = excluded.verified,
  placeholder = excluded.placeholder;

-- 7. READING TEXTS
insert into public.reading_texts (id, judul, level_code, module_id, isi, terjemahan, catatan, urutan, verified, placeholder)
values ('4b1f4c0f-d291-4e39-8697-ca44ee8bfca4'::uuid, 'Petualangan di Kuil Fushimi — Bagian 1', 'N5', '6d134bf5-457f-4c9b-8f09-200d2458134b'::uuid, '[{"teks":"日","baca":"に","ref_type":"kanji","ref_id":"日"},{"teks":"本","baca":"ほん","ref_type":"kanji","ref_id":"本"},{"teks":"の"},{"teks":"京都","baca":"きょうと"},{"teks":"に"},{"teks":"有名","baca":"ゆうめい"},{"teks":"な"},{"teks":"神","baca":"じん","ref_type":"kanji","ref_id":"神"},{"teks":"社","baca":"じゃ","ref_type":"kanji","ref_id":"社"},{"teks":"があります。"}]'::jsonb, 'Di Kyoto, Jepang, terdapat sebuah kuil Shinto yang terkenal.', 'Pola [Tempat] に [Benda] があります digunakan untuk menyatakan keberadaan benda mati/bangunan.', 1, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  isi = excluded.isi,
  terjemahan = excluded.terjemahan,
  catatan = excluded.catatan,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.reading_texts (id, judul, level_code, module_id, isi, terjemahan, catatan, urutan, verified, placeholder)
values ('8c3ee99c-8f94-43c2-8e24-2768e2027b00'::uuid, 'Petualangan di Kuil Fushimi — Bagian 2', 'N5', '6d134bf5-457f-4c9b-8f09-200d2458134b'::uuid, '[{"teks":"赤","baca":"あか"},{"teks":"い"},{"teks":"鳥","baca":"とり","ref_type":"kanji","ref_id":"鳥"},{"teks":"居","baca":"い"},{"teks":"が"},{"teks":"山","baca":"やま","ref_type":"kanji","ref_id":"山"},{"teks":"の"},{"teks":"上","baca":"うえ"},{"teks":"まで"},{"teks":"続","baca":"つづ"},{"teks":"いています。"}]'::jsonb, 'Gerbang Torii berwarna merah berderet hingga ke atas gunung.', 'Partikel まで berarti ''sampai / hingga''.', 2, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  isi = excluded.isi,
  terjemahan = excluded.terjemahan,
  catatan = excluded.catatan,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.reading_texts (id, judul, level_code, module_id, isi, terjemahan, catatan, urutan, verified, placeholder)
values ('cb2f74d3-8851-4195-8bea-46169eb00cb8'::uuid, 'Petualangan di Kuil Fushimi — Bagian 3', 'N5', '6d134bf5-457f-4c9b-8f09-200d2458134b'::uuid, '[{"teks":"朝","baca":"あさ"},{"teks":"早","baca":"はや"},{"teks":"く"},{"teks":"行","baca":"い","ref_type":"kanji","ref_id":"行"},{"teks":"くと、とても"},{"teks":"静","baca":"しず"},{"teks":"かで"},{"teks":"気持","baca":"きも"},{"teks":"ちがいいです。"}]'::jsonb, 'Jika pergi pagi-pagi sekali, suasananya sangat tenang dan nyaman.', 'Bentuk kamus kata kerja + と menyatakan konsekuensi alami (''kalau melakukan A, maka B'').', 3, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  isi = excluded.isi,
  terjemahan = excluded.terjemahan,
  catatan = excluded.catatan,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.reading_texts (id, judul, level_code, module_id, isi, terjemahan, catatan, urutan, verified, placeholder)
values ('61f18f48-367a-4610-8d72-f6240f237430'::uuid, 'Petualangan di Kuil Fushimi — Bagian 4', 'N5', '6d134bf5-457f-4c9b-8f09-200d2458134b'::uuid, '[{"teks":"水","baca":"みず","ref_type":"kanji","ref_id":"水"},{"teks":"で"},{"teks":"手","baca":"て","ref_type":"kanji","ref_id":"手"},{"teks":"を"},{"teks":"洗","baca":"あら"},{"teks":"ってから、"},{"teks":"神","baca":"かみ","ref_type":"kanji","ref_id":"神"},{"teks":"さまにお"},{"teks":"祈","baca":"いの"},{"teks":"りします。"}]'::jsonb, 'Setelah mencuci tangan dengan air, kita berdoa kepada Dewa.', 'Kata kerja bentuk-て + から berarti ''setelah melakukan...''', 4, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  isi = excluded.isi,
  terjemahan = excluded.terjemahan,
  catatan = excluded.catatan,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.reading_texts (id, judul, level_code, module_id, isi, terjemahan, catatan, urutan, verified, placeholder)
values ('9cd1d508-edef-420b-81f7-b6d25ab8b4ac'::uuid, 'Petualangan di Kuil Fushimi — Bagian 5', 'N5', '6d134bf5-457f-4c9b-8f09-200d2458134b'::uuid, '[{"teks":"きれいな"},{"teks":"花","baca":"はな","ref_type":"kanji","ref_id":"花"},{"teks":"と"},{"teks":"風","baca":"かぜ","ref_type":"kanji","ref_id":"風"},{"teks":"を"},{"teks":"見","baca":"み","ref_type":"kanji","ref_id":"見"},{"teks":"て、"},{"teks":"楽","baca":"たの"},{"teks":"しい"},{"teks":"一","baca":"いち","ref_type":"kanji","ref_id":"一"},{"teks":"日","baca":"にち","ref_type":"kanji","ref_id":"日"},{"teks":"でした。"}]'::jsonb, 'Melihat bunga indah dan angin sepoi-sepoi, sungguh hari yang menyenangkan.', 'Selesai membaca Tadoku Kuil Fushimi!', 5, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  isi = excluded.isi,
  terjemahan = excluded.terjemahan,
  catatan = excluded.catatan,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.reading_texts (id, judul, level_code, module_id, isi, terjemahan, catatan, urutan, verified, placeholder)
values ('6ff50637-c1ac-42de-8356-328e9ba8b9cf'::uuid, 'Pagi Hari di Kampus Tokyo', 'N5', '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, '[{"teks":"毎朝","baca":"まいあさ"},{"teks":"七","baca":"しち","ref_type":"kanji","ref_id":"七"},{"teks":"時","baca":"じ","ref_type":"kanji","ref_id":"時"},{"teks":"に起きます。"},{"teks":"パンと"},{"teks":"水","baca":"みず","ref_type":"kanji","ref_id":"水"},{"teks":"を"},{"teks":"飲","baca":"の","ref_type":"kanji","ref_id":"飲"},{"teks":"んでから、"},{"teks":"学","baca":"がく","ref_type":"kanji","ref_id":"学"},{"teks":"校","baca":"こう","ref_type":"kanji","ref_id":"校"},{"teks":"へ"},{"teks":"行","baca":"い","ref_type":"kanji","ref_id":"行"},{"teks":"きます。"}]'::jsonb, 'Setiap pagi saya bangun pukul tujuh. Setelah makan roti dan minum air, saya pergi ke sekolah.', 'Bacaan pendek N5 melatih urutan waktu dengan ～てから.', 1, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  isi = excluded.isi,
  terjemahan = excluded.terjemahan,
  catatan = excluded.catatan,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.reading_texts (id, judul, level_code, module_id, isi, terjemahan, catatan, urutan, verified, placeholder)
values ('61a27a81-d1dc-4a66-8e6e-33844992cfbb'::uuid, 'Belanja Buah di Toko Dekat Stasiun', 'N5', '4a3dbe21-0815-4aee-8526-3fb7dcb56d61'::uuid, '[{"teks":"駅の近くに小さなお店があります。"},{"teks":"今日","baca":"きょう"},{"teks":"は"},{"teks":"りんごを"},{"teks":"三","baca":"みっ","ref_type":"kanji","ref_id":"三"},{"teks":"つ買いました。とてもおいしかったです。"}]'::jsonb, 'Di dekat stasiun ada toko kecil. Hari ini saya membeli tiga buah apel. Rasanya sangat enak.', 'Kata bantu bilangan umum ～つ (ひとつ, ふたつ, みっつ...) sering dipakai untuk buah dan benda bulat.', 2, true, false)
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  isi = excluded.isi,
  terjemahan = excluded.terjemahan,
  catatan = excluded.catatan,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.reading_texts (id, judul, level_code, module_id, isi, terjemahan, catatan, urutan, verified, placeholder)
values ('8c5c6260-4697-47b9-8cfa-d9a84a7f9947'::uuid, 'Nuansa Musim Semi di Jepang (Contoh N3)', 'N3', 'ecc97ea6-30a4-40f0-8752-802fb25e3673'::uuid, '[{"teks":"桜","baca":"さくら","ref_type":"kanji","ref_id":"桜"},{"teks":"の"},{"teks":"花","baca":"はな","ref_type":"kanji","ref_id":"花"},{"teks":"びらが"},{"teks":"風","baca":"かぜ","ref_type":"kanji","ref_id":"風"},{"teks":"に舞っています。"},{"teks":"夢","baca":"ゆめ","ref_type":"kanji","ref_id":"夢"},{"teks":"のように美しい景色です。"}]'::jsonb, 'Kelopak bunga sakura menari-nari tertiup angin. Pemandangan yang indah bagaikan mimpi.', 'Contoh bacaan N3 dari prototipe.', 1, true, true)
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  isi = excluded.isi,
  terjemahan = excluded.terjemahan,
  catatan = excluded.catatan,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.reading_texts (id, judul, level_code, module_id, isi, terjemahan, catatan, urutan, verified, placeholder)
values ('8a966a5f-278e-42ff-865d-8dea9333ff4e'::uuid, 'Konsistensi dalam Belajar Bahasa (Contoh N1)', 'N1', 'a016feff-2d6a-4a3d-8c60-ba18f173d52f'::uuid, '[{"teks":"語","baca":"ご","ref_type":"kanji","ref_id":"語"},{"teks":"学","baca":"がく","ref_type":"kanji","ref_id":"学"},{"teks":"の習得には、継続こそが不可欠である。"}]'::jsonb, 'Dalam penguasaan bahasa, konsistensi adalah hal yang mutlak diperlukan.', 'Contoh bacaan N1 dari prototipe.', 1, true, true)
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  module_id = excluded.module_id,
  isi = excluded.isi,
  terjemahan = excluded.terjemahan,
  catatan = excluded.catatan,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;

-- 8. EXAM SETS & QUESTIONS
insert into public.exam_sets (id, judul, level_code, deskripsi, durasi_menit, verified, placeholder)
values ('660017b8-545b-4233-84cb-18602496886a'::uuid, 'Simulasi Mini JLPT N5', 'N5', 'Latihan simulasi singkat mencakup tiga bagian utama JLPT N5: Moji/Goi (Kosakata & Kanji), Bunpou/Dokkai (Tata Bahasa & Membaca), serta Choukai (Mendengarkan via suara native).', 10, true, true)
on conflict (id) do update set
  judul = excluded.judul,
  level_code = excluded.level_code,
  deskripsi = excluded.deskripsi,
  durasi_menit = excluded.durasi_menit,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.questions (id, exam_set_id, section, soal, pilihan, jawaban_benar, penjelasan, audio_text, urutan, verified, placeholder)
values ('fdb3906d-9494-42a0-8c2c-684ecadad557'::uuid, '660017b8-545b-4233-84cb-18602496886a'::uuid, 'moji_goi', 'Apa cara baca Hiragana yang tepat untuk Kanji 「山」 dalam kalimat 「富士山に登ります」?', '["かわ","やま / さん","うみ","はな"]'::jsonb, 1, 'Kanji 山 dibaca やま (kunyomi) saat berdiri sendiri dan さん (onyomi) pada nama 富士山 (Fujisan).', null, 1, true, true)
on conflict (id) do update set
  exam_set_id = excluded.exam_set_id,
  section = excluded.section,
  soal = excluded.soal,
  pilihan = excluded.pilihan,
  jawaban_benar = excluded.jawaban_benar,
  penjelasan = excluded.penjelasan,
  audio_text = excluded.audio_text,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.questions (id, exam_set_id, section, soal, pilihan, jawaban_benar, penjelasan, audio_text, urutan, verified, placeholder)
values ('a8f9f7d3-3790-4fe7-8b85-89a89abcc4e1'::uuid, '660017b8-545b-4233-84cb-18602496886a'::uuid, 'moji_goi', 'Pilih arti yang tepat untuk kata 「食べ物 (たべもの)」:', '["Minuman","Makanan","Tempat makan","Sekolah"]'::jsonb, 1, '食べ物 menggabungkan akar kata 食べる (makan) dan 物 (benda) sehingga berarti makanan.', null, 2, true, true)
on conflict (id) do update set
  exam_set_id = excluded.exam_set_id,
  section = excluded.section,
  soal = excluded.soal,
  pilihan = excluded.pilihan,
  jawaban_benar = excluded.jawaban_benar,
  penjelasan = excluded.penjelasan,
  audio_text = excluded.audio_text,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.questions (id, exam_set_id, section, soal, pilihan, jawaban_benar, penjelasan, audio_text, urutan, verified, placeholder)
values ('6397b29c-4eac-488f-83fa-8ddc06f24cf2'::uuid, '660017b8-545b-4233-84cb-18602496886a'::uuid, 'moji_goi', 'Hari apakah 「水曜日 (すいようび)」?', '["Senin","Selasa","Rabu","Kamis"]'::jsonb, 2, '水曜日 berasal dari unsur air (水) yang merupakan hari Rabu.', null, 3, true, true)
on conflict (id) do update set
  exam_set_id = excluded.exam_set_id,
  section = excluded.section,
  soal = excluded.soal,
  pilihan = excluded.pilihan,
  jawaban_benar = excluded.jawaban_benar,
  penjelasan = excluded.penjelasan,
  audio_text = excluded.audio_text,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.questions (id, exam_set_id, section, soal, pilihan, jawaban_benar, penjelasan, audio_text, urutan, verified, placeholder)
values ('89ee4601-9f65-4831-89cb-62334b919ea6'::uuid, '660017b8-545b-4233-84cb-18602496886a'::uuid, 'bunpou_dokkai', 'Lengkapi kalimat: 「ここ＿＿＿写真を撮ってはいけません。」', '["を","で","へ","が"]'::jsonb, 1, 'Partikel で menandai tempat berlangsungnya suatu aksi (mengambil foto di sini).', null, 4, true, true)
on conflict (id) do update set
  exam_set_id = excluded.exam_set_id,
  section = excluded.section,
  soal = excluded.soal,
  pilihan = excluded.pilihan,
  jawaban_benar = excluded.jawaban_benar,
  penjelasan = excluded.penjelasan,
  audio_text = excluded.audio_text,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.questions (id, exam_set_id, section, soal, pilihan, jawaban_benar, penjelasan, audio_text, urutan, verified, placeholder)
values ('4a7f6d8a-04b6-421d-854a-662f3ef3c7c7'::uuid, '660017b8-545b-4233-84cb-18602496886a'::uuid, 'bunpou_dokkai', 'Pilih kalimat sopan untuk meminta izin minum air:', '["水を飲んではいけません。","水を飲んでもいいですか。","水を飲みましたか。","水を飲みません。"]'::jsonb, 1, 'Pola [Bentuk-て] + もいいですか dipakai untuk meminta izin dengan sopan.', null, 5, true, true)
on conflict (id) do update set
  exam_set_id = excluded.exam_set_id,
  section = excluded.section,
  soal = excluded.soal,
  pilihan = excluded.pilihan,
  jawaban_benar = excluded.jawaban_benar,
  penjelasan = excluded.penjelasan,
  audio_text = excluded.audio_text,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.questions (id, exam_set_id, section, soal, pilihan, jawaban_benar, penjelasan, audio_text, urutan, verified, placeholder)
values ('ccd2fa99-b8ad-4cf6-8d85-b5103d264c4a'::uuid, '660017b8-545b-4233-84cb-18602496886a'::uuid, 'bunpou_dokkai', 'Bacalah kalimat singkat: 「朝早く行くと、静かできもちがいいです。」 Apa maksud kalimat tersebut?', '["Kalau pergi malam hari, sangat ramai.","Kalau pergi pagi-pagi sekali, tenang dan nyaman.","Kemarin pagi saya tidak jadi pergi.","Besok pagi saya ingin pulang."]'::jsonb, 1, '朝早く = pagi-pagi sekali, 静か = tenang, 気持ちがいい = terasa nyaman.', null, 6, true, true)
on conflict (id) do update set
  exam_set_id = excluded.exam_set_id,
  section = excluded.section,
  soal = excluded.soal,
  pilihan = excluded.pilihan,
  jawaban_benar = excluded.jawaban_benar,
  penjelasan = excluded.penjelasan,
  audio_text = excluded.audio_text,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.questions (id, exam_set_id, section, soal, pilihan, jawaban_benar, penjelasan, audio_text, urutan, verified, placeholder)
values ('cbf666d7-6a31-4e8f-8a04-5763f20b5728'::uuid, '660017b8-545b-4233-84cb-18602496886a'::uuid, 'choukai', 'Dengarkan audio. Kapan pembicara pergi ke sekolah?', '["Kemarin","Hari ini","Besok","Minggu depan"]'::jsonb, 2, 'Dalam rekaman disebutkan 「あした、がっこうへいきます」 yang berarti ''Besok saya pergi ke sekolah''.', 'あした、がっこうへいきます。', 7, true, true)
on conflict (id) do update set
  exam_set_id = excluded.exam_set_id,
  section = excluded.section,
  soal = excluded.soal,
  pilihan = excluded.pilihan,
  jawaban_benar = excluded.jawaban_benar,
  penjelasan = excluded.penjelasan,
  audio_text = excluded.audio_text,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.questions (id, exam_set_id, section, soal, pilihan, jawaban_benar, penjelasan, audio_text, urutan, verified, placeholder)
values ('9270f3ab-b386-42b7-869d-f419ab26569b'::uuid, '660017b8-545b-4233-84cb-18602496886a'::uuid, 'choukai', 'Dengarkan audio. Apa yang diminum oleh pembicara?', '["Kopi","Teh hijau","Air putih","Susu"]'::jsonb, 2, 'Audio menyebutkan 「みずをのみます」 (minum air).', 'みずをのみます。', 8, true, true)
on conflict (id) do update set
  exam_set_id = excluded.exam_set_id,
  section = excluded.section,
  soal = excluded.soal,
  pilihan = excluded.pilihan,
  jawaban_benar = excluded.jawaban_benar,
  penjelasan = excluded.penjelasan,
  audio_text = excluded.audio_text,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;
insert into public.questions (id, exam_set_id, section, soal, pilihan, jawaban_benar, penjelasan, audio_text, urutan, verified, placeholder)
values ('b156bc63-1383-4249-823b-3d17d50e30ca'::uuid, '660017b8-545b-4233-84cb-18602496886a'::uuid, 'choukai', 'Dengarkan audio. Apakah boleh mengambil foto?', '["Ya, boleh","Tidak boleh","Hanya di luar gedung","Harus membayar"]'::jsonb, 1, 'Audio mengatakan 「ここでしゃしんをとってはいけません」 (Tidak boleh mengambil foto di sini).', 'ここでしゃしんをとってはいけません。', 9, true, true)
on conflict (id) do update set
  exam_set_id = excluded.exam_set_id,
  section = excluded.section,
  soal = excluded.soal,
  pilihan = excluded.pilihan,
  jawaban_benar = excluded.jawaban_benar,
  penjelasan = excluded.penjelasan,
  audio_text = excluded.audio_text,
  urutan = excluded.urutan,
  verified = excluded.verified,
  placeholder = excluded.placeholder;

commit;
