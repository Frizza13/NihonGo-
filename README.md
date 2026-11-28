# NihonGo!

Platform belajar bahasa Jepang interaktif dari nol (Hiragana & Katakana) hingga mahir (JLPT N5–N1) untuk penutur bahasa Indonesia. Tanpa XP, tanpa nyawa/hearts, dan tanpa papan peringkat — fokus pada pemahaman, kenyamanan membaca, dan efisiensi hafalan.

## Menjalankan Secara Lokal

1. Salin `.env.example` menjadi `.env.local` dan isi kredensial Supabase Anda (`VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`). Jika tidak diisi, aplikasi tetap berjalan penuh dalam **Mode Tamu** menggunakan IndexedDB lokal.
2. Instal dependensi & jalankan server pengembangan:
   ```bash
   npm install
   npm run dev
   ```
3. Validasi & buat ulang `supabase/seed/seed.sql` dari file JSON di `src/data/seed/`:
   ```bash
   npm run seed
   ```
4. Bangun data JSON urutan goresan KanjiVG di `src/data/strokes/`:
   ```bash
   npm run build:strokes
   ```
5. Jalankan unit test & build produksi:
   ```bash
   npm test
   npm run build
   ```

## Sumber Data & Lisensi

Kurikulum awal pada `src/data/seed/` disusun dan dikurasi mandiri dalam bahasa Indonesia dengan mengacu pada standar JLPT serta sumber daya terbuka berikut sebagai referensi struktur:

- **JMdict / EDICT** — Electronic Dictionary Research and Development Group (EDRDG). Lisensi: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0).
- **KANJIDIC2** — Electronic Dictionary Research and Development Group (EDRDG). Lisensi: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0).
- **KanjiVG** — Ulrich Apel (diambil via `@madcat/kanjivg`). Lisensi: Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0). Data goresan huruf kana dan kanji diturunkan ke `src/data/strokes/` di bawah lisensi yang sama.
- **Ilustrasi Mnemonic Kana** — Ilustrasi vektor SVG orisinal NihonGo!.
