export interface MnemonicVisualSpec {
  caption: string;
  /** Original vector elements rendered over the faint kana silhouette in 120x120 viewBox */
  svgShapes: string;
}

/**
 * 92 Original visual mnemonic scenes (46 Hiragana + 46 Katakana)
 * designed exclusively for NihonGo! in the Washi / Torii / Persimmon palette.
 */
export const KANA_MNEMONIC_VISUALS: Record<string, MnemonicVisualSpec> = {
  // === 46 HIRAGANA ===
  あ: { caption: 'Apel bertangkai di dahan', svgShapes: '<circle cx="62" cy="72" r="24" fill="#E0532C" opacity="0.24"/><path d="M60 22c6-6 14-6 18 0-6 4-12 4-18 0z" fill="#F27427"/><path d="M58 22v14" stroke="#C83E2B" stroke-width="3" stroke-linecap="round"/>' },
  い: { caption: 'Dua ikan berenang sejajar', svgShapes: '<path d="M34 38c0 18 4 30 12 40" stroke="#C83E2B" stroke-width="4" stroke-linecap="round"/><path d="M76 42c6 10 8 22 6 32" stroke="#F27427" stroke-width="4" stroke-linecap="round"/><circle cx="38" cy="48" r="3" fill="#2A1D18"/><circle cx="78" cy="52" r="3" fill="#2A1D18"/>' },
  う: { caption: 'Ular melengkung menghadap kiri', svgShapes: '<path d="M46 28l18 6M38 50c24-10 38 6 28 28-6 12-16 18-24 20" stroke="#E0532C" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="44" cy="48" r="3.5" fill="#C83E2B"/>' },
  え: { caption: 'Elang menari di udara', svgShapes: '<path d="M44 26l18 4M32 46h48l-32 42c16-14 34-10 40 6" stroke="#C83E2B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="46" cy="40" r="4" fill="#F27427"/>' },
  お: { caption: 'Pemain golf mengayunkan stik', svgShapes: '<circle cx="84" cy="36" r="5" fill="#F27427"/><path d="M36 44h32M52 24v62c-16 4-24-4-20-14 6-14 40-20 48 2 4 10-4 18-14 16" stroke="#C83E2B" stroke-width="3.5" stroke-linecap="round" fill="none"/>' },

  か: { caption: 'Bilah pedang membelah kayu', svgShapes: '<path d="M30 48c20-6 30 0 28 24-2 12-8 16-14 14" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M52 28l-16 58" stroke="#E0532C" stroke-width="4" stroke-linecap="round"/><path d="M76 36l12 16" stroke="#F27427" stroke-width="4.5" stroke-linecap="round"/>' },
  き: { caption: 'Kunci antik bergigi dua', svgShapes: '<path d="M36 40h42M34 56h46M54 24l12 42" stroke="#C83E2B" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="82" r="14" stroke="#F27427" stroke-width="3.5" stroke-dasharray="60 20" fill="none"/>' },
  く: { caption: 'Paruh burung terbuka ke kanan', svgShapes: '<path d="M76 24L40 60l38 36" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="62" cy="48" r="3.5" fill="#F27427"/>' },
  け: { caption: 'Tong kayu berbilah dua', svgShapes: '<path d="M36 28c-4 22-4 44 0 64M58 46h28M74 26v64" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/><rect x="34" y="34" width="42" height="52" rx="8" fill="#F27427" opacity="0.12"/>' },
  こ: { caption: 'Dua ikan koi berhadapan', svgShapes: '<path d="M36 38c14-4 28-4 42 2M34 78c14 8 34 8 48 2" stroke="#E0532C" stroke-width="4.5" stroke-linecap="round" fill="none"/><circle cx="72" cy="39" r="3" fill="#C83E2B"/><circle cx="40" cy="80" r="3" fill="#C83E2B"/>' },

  さ: { caption: 'Wajah samurai bertopi miring', svgShapes: '<path d="M32 44h52M54 24l14 42" stroke="#C83E2B" stroke-width="4" stroke-linecap="round"/><path d="M38 78c10 10 26 12 38 6" stroke="#F27427" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  し: { caption: 'Kail pancing melengkung ke atas', svgShapes: '<path d="M44 24v48c0 16 24 20 42-2" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/><circle cx="86" cy="70" r="4" fill="#F27427"/>' },
  す: { caption: 'Ayunan bertali simpul melingkar', svgShapes: '<path d="M28 38h64M64 22v44" stroke="#C83E2B" stroke-width="4" stroke-linecap="round"/><circle cx="56" cy="60" r="10" stroke="#F27427" stroke-width="3.5" fill="none"/>' },
  せ: { caption: 'Kursi santai dari samping', svgShapes: '<path d="M28 50h64M72 30v28M44 28v54c0 8 8 10 34 8" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  そ: { caption: 'Jahitan zig-zag mesin jahit', svgShapes: '<path d="M38 30h34L36 56h48c-18 6-26 22-8 34" stroke="#E0532C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },

  た: { caption: 'Huruf T dan A berdampingan', svgShapes: '<path d="M26 42h30M42 24l-12 66" stroke="#C83E2B" stroke-width="4" stroke-linecap="round"/><path d="M62 52h24M62 78c8 6 18 6 26 4" stroke="#F27427" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  ち: { caption: 'Angka lima berpenutup miring', svgShapes: '<path d="M30 40h46M50 24l-8 40c16-8 36-4 36 12 0 12-14 18-32 16" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  つ: { caption: 'Ombak tsunami menggulung tinggi', svgShapes: '<path d="M24 52c26-18 64-16 64 12 0 18-20 26-44 26" stroke="#E0532C" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M30 44c18-10 38-10 50 0" stroke="#F27427" stroke-width="2" stroke-dasharray="4 4" fill="none"/>' },
  て: { caption: 'Pegangan tangan melengkung', svgShapes: '<path d="M28 36c20-4 42-6 58-4-26 12-30 48 2 56" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
  と: { caption: 'Pusaran angin tornado kecil', svgShapes: '<path d="M48 24l8 30M82 40c-22 10-38 22-38 34 0 10 14 14 38 10" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/>' },

  な: { caption: 'Salib dan simpul pita di kanan', svgShapes: '<path d="M26 42h30M42 24l-10 42" stroke="#C83E2B" stroke-width="4" stroke-linecap="round"/><circle cx="76" cy="36" r="4" fill="#F27427"/><path d="M70 54v26c-6 8-18 6-18-2 0-8 14-8 28 2" stroke="#E0532C" stroke-width="3.5" stroke-linecap="round" fill="none"/>' },
  に: { caption: 'Jarum tegak dan dua benang sejajar', svgShapes: '<path d="M36 26c-4 22-4 44 0 64" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round"/><path d="M56 42h28M56 76c10 6 20 6 30 2" stroke="#F27427" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  ぬ: { caption: 'Mie melingkar di atas dua sumpit', svgShapes: '<path d="M38 28c0 22 6 42 16 56M64 26c-8 28-22 48-34 52" stroke="#C83E2B" stroke-width="3.5" stroke-linecap="round"/><circle cx="76" cy="76" r="9" stroke="#F27427" stroke-width="3.5" fill="none"/>' },
  ね: { caption: 'Kucing meringkuk dengan ekor simpul', svgShapes: '<path d="M40 24v68M26 44h24l-24 28c18-16 48-24 54 0 2 10-8 16-14 12" stroke="#C83E2B" stroke-width="3.8" stroke-linecap="round" fill="none"/><circle cx="64" cy="46" r="4" fill="#F27427"/>' },
  の: { caption: 'Spiral tunggal melingkar penuh', svgShapes: '<path d="M62 36c-12 18-20 34-26 38-8 6-12-4-10-16 4-22 28-32 48-20 14 8 18 32-2 48" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },

  は: { caption: 'Huruf H bersimpul di kaki kanan', svgShapes: '<path d="M34 28c-4 22-4 44 0 64M54 44h30M72 26v48" stroke="#C83E2B" stroke-width="4" stroke-linecap="round"/><circle cx="66" cy="78" r="9" stroke="#F27427" stroke-width="3.5" fill="none"/>' },
  ひ: { caption: 'Senyum lebar ceria', svgShapes: '<path d="M26 38l18-6c-12 24-10 52 14 54 22 2 28-26 22-52l14 14" stroke="#E0532C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  ふ: { caption: 'Puncak Gunung Fuji & tiga awan', svgShapes: '<path d="M56 26l6 8M44 54c18-4 24 10 14 28" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="32" cy="70" r="5" fill="#F27427"/><circle cx="86" cy="70" r="5" fill="#F27427"/>' },
  へ: { caption: 'Puncak bukit landai', svgShapes: '<path d="M22 68l28-24 48 34" stroke="#C83E2B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="78" cy="36" r="8" fill="#F27427" opacity="0.45"/>' },
  ほ: { caption: 'Rumah bertopi dua garis', svgShapes: '<path d="M32 28c-4 22-4 44 0 64M54 34h30M54 52h30M72 34v40" stroke="#C83E2B" stroke-width="3.8" stroke-linecap="round"/><circle cx="66" cy="78" r="8" stroke="#F27427" stroke-width="3.5" fill="none"/>' },

  ま: { caption: 'Tiang kapal berpalang dua', svgShapes: '<path d="M32 40h54M34 58h50M62 24v52" stroke="#C83E2B" stroke-width="4" stroke-linecap="round"/><circle cx="54" cy="78" r="9" stroke="#F27427" stroke-width="3.5" fill="none"/>' },
  み: { caption: 'Angka dua dan satu bersambung', svgShapes: '<path d="M32 34h26L40 76c-10 4-16-4-12-12 6-10 38-6 58 6" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M80 48c-2 16-8 30-16 42" stroke="#F27427" stroke-width="4" stroke-linecap="round"/>' },
  む: { caption: 'Sapi bertanduk di kanan atas', svgShapes: '<path d="M30 42h36M48 24v40" stroke="#C83E2B" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="64" r="9" stroke="#E0532C" stroke-width="3.5" fill="none"/><circle cx="84" cy="40" r="5" fill="#F27427"/>' },
  め: { caption: 'Sepasang bulu mata & bola mata', svgShapes: '<path d="M36 30c0 22 6 42 16 56M64 28c-8 26-22 46-34 50 18-16 48-18 54 2 2 10-8 16-16 14" stroke="#C83E2B" stroke-width="3.8" stroke-linecap="round" fill="none"/>' },
  も: { caption: 'Kail pancing dengan dua umpan', svgShapes: '<path d="M54 24c-10 36-8 62 14 64 14 2 20-8 16-18" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M32 42h38M32 58h36" stroke="#F27427" stroke-width="4" stroke-linecap="round"/>' },

  や: { caption: 'Tanduk yak yang gagah', svgShapes: '<path d="M26 56c24-18 58-22 62-2 2 10-8 16-18 14M66 24l6 14M40 32l24 58" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  ゆ: { caption: 'Ikan berenang melingkar di kolam', svgShapes: '<path d="M34 32c-4 22-4 40 2 54 12-26 42-38 52-18 6 12-4 26-24 26M58 24c4 22 4 46-4 68" stroke="#E0532C" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  よ: { caption: 'Yoyo tergantung di ujung tali', svgShapes: '<path d="M58 40h24M56 24v52" stroke="#C83E2B" stroke-width="4" stroke-linecap="round"/><circle cx="48" cy="76" r="12" stroke="#F27427" stroke-width="4" fill="#F27427" fill-opacity="0.18"/>' },

  ら: { caption: 'Kelinci duduk bertelinga tegak', svgShapes: '<path d="M46 24l16 8M44 42l-6 26c14-10 36-8 38 8 2 12-12 18-28 16" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  り: { caption: 'Dua helai daun alang-alang', svgShapes: '<path d="M40 30c-4 18-2 32 4 42M72 26c6 26 2 50-14 66" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
  る: { caption: 'Angka tiga dengan simpul tali', svgShapes: '<path d="M36 30h34L44 56c20-8 40 2 38 18-2 12-16 18-28 14" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="52" cy="82" r="7" stroke="#F27427" stroke-width="3.5" fill="none"/>' },
  れ: { caption: 'Penari dengan satu kaki menendang', svgShapes: '<path d="M42 24v68M26 44h24l-24 28c18-16 34-26 38-4-2 16 4 22 18 14" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  ろ: { caption: 'Angka tiga polos tanpa simpul', svgShapes: '<path d="M36 30h34L42 58c20-10 42 0 40 18-2 14-18 20-34 18" stroke="#E0532C" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },

  わ: { caption: 'Angsa putih melengkungkan leher', svgShapes: '<path d="M42 24v68M26 44h24l-24 28c18-16 50-24 56 0 4 12-6 22-22 22" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  を: { caption: 'Orang melompati palang rendah', svgShapes: '<path d="M30 38h44M52 24l-14 34c16-10 34-4 36 12M78 52c-24 8-34 20-30 30 4 8 18 10 36 6" stroke="#C83E2B" stroke-width="3.8" stroke-linecap="round" fill="none"/>' },
  ん: { caption: 'Huruf n dengan ekor naik', svgShapes: '<path d="M52 26L30 84c10-18 22-24 28-14 4 8 6 18 14 18 8 0 14-8 18-18" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },

  // === 46 KATAKANA ===
  ア: { caption: 'Kepala kapak tajam', svgShapes: '<path d="M28 32h60L62 56M58 48c0 18-8 32-24 42" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  イ: { caption: 'Penyangga papan lukis miring', svgShapes: '<path d="M72 24L26 62M58 44v46" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round"/>' },
  ウ: { caption: 'Wadah sudut tajam bertutup', svgShapes: '<path d="M58 22v14M32 36v20M32 38h52c-2 24-12 40-34 52" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" fill="none"/>' },
  エ: { caption: 'Pintu lift simetris', svgShapes: '<path d="M32 36h56M60 36v48M26 84h68" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round"/>' },
  オ: { caption: 'Penyanyi opera merentangkan tangan', svgShapes: '<path d="M26 44h66M64 24v66M64 46L30 80" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round"/>' },

  カ: { caption: 'Bilah pedang Katakana tegas', svgShapes: '<path d="M28 44h54c-2 24-6 38-14 42-4 2-10-2-14-6M54 24c-2 26-10 46-26 62" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" fill="none"/>' },
  キ: { caption: 'Gigi kunci bersusun dua', svgShapes: '<path d="M32 42h48M28 62h58M54 24l12 64" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round"/>' },
  ク: { caption: 'Ekor komet meluncur miring', svgShapes: '<path d="M52 24L28 56M46 36h36c-6 26-22 44-46 56" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" fill="none"/>' },
  ケ: { caption: 'Huruf K beratap miring', svgShapes: '<path d="M46 24L28 58M38 44h50M64 44c-4 22-14 38-28 48" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" fill="none"/>' },
  コ: { caption: 'Sudut kotak siku-siku', svgShapes: '<path d="M32 36h52v46H32" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },

  サ: { caption: 'Sadel kuda dengan dua kaki', svgShapes: '<path d="M26 46h68M44 30v32M72 26v30c0 16-8 28-24 36" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" fill="none"/>' },
  シ: { caption: 'Senyum miring naik ke kanan', svgShapes: '<circle cx="34" cy="34" r="4" fill="#F27427"/><circle cx="28" cy="54" r="4" fill="#F27427"/><path d="M34 84c26-12 42-28 54-46" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
  ス: { caption: 'Pemain ski meluncur cepat', svgShapes: '<path d="M34 32h44L30 84M58 60l28 24" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  セ: { caption: 'Kursi bersudut tegas', svgShapes: '<path d="M26 52l60-14-14 20M44 26v48c0 8 8 12 36 10" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" fill="none"/>' },
  ソ: { caption: 'Jarum dan benang turun ke kiri', svgShapes: '<circle cx="34" cy="36" r="4.5" fill="#F27427"/><path d="M80 34c-10 26-26 44-44 54" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },

  タ: { caption: 'Taco miring tertutup garis', svgShapes: '<path d="M52 24L28 56M46 36h34c-6 26-22 44-46 56M42 54l22 14" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  チ: { caption: 'Pemandu sorak merentangkan tangan', svgShapes: '<path d="M76 26L34 38M26 58h68M60 34v24c0 16-8 26-24 34" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" fill="none"/>' },
  ツ: { caption: 'Tiga tetes hujan turun', svgShapes: '<circle cx="30" cy="36" r="4" fill="#F27427"/><circle cx="54" cy="32" r="4" fill="#F27427"/><path d="M84 36c-8 26-24 44-44 54" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
  テ: { caption: 'Tiang telepon dua palang', svgShapes: '<path d="M36 32h46M26 52h68M60 52c0 16-6 28-18 38" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" fill="none"/>' },
  ト: { caption: 'Tiang totem dengan cabang kanan', svgShapes: '<path d="M52 24v66M52 50l28 14" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round"/>' },

  ナ: { caption: 'Tanda silang pisau lipat', svgShapes: '<path d="M26 48h68M60 24c0 28-6 48-24 64" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
  ニ: { caption: 'Dua garis sejajar angka dua', svgShapes: '<path d="M34 44h48M26 78h68" stroke="#C83E2B" stroke-width="5" stroke-linecap="round"/>' },
  ヌ: { caption: 'Dua sumpit menyilang', svgShapes: '<path d="M34 34h46c-8 24-26 44-50 56M42 50l34 26" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" fill="none"/>' },
  ネ: { caption: 'Sarang burung di ujung dahan', svgShapes: '<path d="M54 22l6 10M30 42h44L26 74M56 54v36M62 64l24 14" stroke="#C83E2B" stroke-width="4" stroke-linecap="round" fill="none"/>' },
  ノ: { caption: 'Garis diagonal tegas', svgShapes: '<path d="M74 28c-8 26-24 46-46 60" stroke="#C83E2B" stroke-width="5" stroke-linecap="round" fill="none"/>' },

  ハ: { caption: 'Atap tenda terbuka ke bawah', svgShapes: '<path d="M44 36L26 80M72 36l18 44" stroke="#C83E2B" stroke-width="4.8" stroke-linecap="round"/>' },
  ヒ: { caption: 'Tumit sepatu melengkung', svgShapes: '<path d="M78 40L38 56M36 28v46c0 10 8 14 44 12" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
  フ: { caption: 'Lereng curam Gunung Fuji', svgShapes: '<path d="M30 34h54c-8 26-22 44-46 56" stroke="#C83E2B" stroke-width="4.8" stroke-linecap="round" fill="none"/>' },
  ヘ: { caption: 'Puncak bukit bersudut tajam', svgShapes: '<path d="M22 68l28-24 48 34" stroke="#C83E2B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  ホ: { caption: 'Salib dengan dua penyangga', svgShapes: '<path d="M28 42h64M60 24v66M38 58l-14 22M80 58l14 22" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round"/>' },

  マ: { caption: 'Sudut paruh burung tajam', svgShapes: '<path d="M28 36h58L58 64M46 58l26 24" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  ミ: { caption: 'Tiga garis miring sejajar', svgShapes: '<path d="M40 30l34 10M36 52l38 10M34 74l44 14" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round"/>' },
  ム: { caption: 'Otot lengan ditekuk kuat', svgShapes: '<path d="M58 26L30 78h50M72 58l16 26" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  メ: { caption: 'Tanda silang X tegas', svgShapes: '<path d="M74 28L34 86M38 46l36 28" stroke="#C83E2B" stroke-width="4.8" stroke-linecap="round"/>' },
  モ: { caption: 'Tangga bersudut tiga tingkat', svgShapes: '<path d="M34 34h46M26 56h68M54 34v44c0 8 8 10 28 8" stroke="#C83E2B" stroke-width="4.2" stroke-linecap="round" fill="none"/>' },

  ヤ: { caption: 'Tanduk tunggal menghadap kanan', svgShapes: '<path d="M26 50l58-14-16 24M44 26l22 64" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  ユ: { caption: 'Periskop kapal selam', svgShapes: '<path d="M36 38h40l-8 42M24 80h70" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  ヨ: { caption: 'Rak buku tiga tingkat', svgShapes: '<path d="M32 34h52v48H32M34 58h48" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },

  ラ: { caption: 'Kursi santai berpayung', svgShapes: '<path d="M38 30h38M28 50h58c-6 20-20 34-44 42" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
  リ: { caption: 'Dua garis tegak alang-alang', svgShapes: '<path d="M40 30v32M74 26v38c0 14-8 24-22 30" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
  ル: { caption: 'Dua akar pohon menyebar', svgShapes: '<path d="M40 32c0 24-4 40-18 52M64 26v58l28-24" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  レ: { caption: 'Tanda centang tajam', svgShapes: '<path d="M36 30v54l52-28" stroke="#C83E2B" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' },
  ロ: { caption: 'Kotak persegi sempurna', svgShapes: '<rect x="30" y="34" width="58" height="46" stroke="#C83E2B" stroke-width="4.5" fill="none"/>' },

  ワ: { caption: 'Gelas tinggi tanpa kaki', svgShapes: '<path d="M30 34v22M30 36h56c-2 24-14 40-36 52" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
  ヲ: { caption: 'Dua garis atas & lengkung bawah', svgShapes: '<path d="M32 32h50M30 52h52c-6 18-20 30-42 38" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
  ン: { caption: 'Satu titik & garis naik ke kanan', svgShapes: '<circle cx="34" cy="36" r="4.5" fill="#F27427"/><path d="M32 82c26-14 44-30 56-48" stroke="#C83E2B" stroke-width="4.5" stroke-linecap="round" fill="none"/>' },
};
