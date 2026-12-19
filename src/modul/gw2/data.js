// Data modul GW2: badge, pangkat, glosarium, kuis
export const BADGES_GW2 = {
  sambungan: { ico: '🔩', name: 'Kenal Sambungan Pipa', desc: 'Menyortir jenis sambungan pipa dengan maksimal 2 salah.' },
  posisi: { ico: '🧭', name: 'Paham Posisi Pipa', desc: 'Benar ≥ 80% di ronde kualifikasi posisi pipa.' },
  jam: { ico: '🕓', name: 'Pembaca Jam', desc: 'Benar ≥ 80% di ronde posisi jam.' },
  h1: { ico: '🎗️', name: 'Lulus Hari 1', desc: 'Skor kuis Hari 1 ≥ 80.' },
  hilo: { ico: '🔄', name: 'Master Hi-lo', desc: 'Semua ronde putar pipa benar.' },
  borescope: { ico: '🔦', name: 'Mata Borescope', desc: 'Menemukan & menamai benar semua cacat root di 3 ronde borescope.' },
  h2: { ico: '🎗️', name: 'Lulus Hari 2', desc: 'Skor kuis Hari 2 ≥ 80.' },
  katalog: { ico: '📚', name: 'Katalog Pipa', desc: 'Membuka semua kartu katalog cacat pipa.' },
  hakim: { ico: '⚖️', name: 'Hakim Girth Weld', desc: 'Semua keputusan benar di 3 coupon pipa untuk satu acuan.' },
  reporter: { ico: '🗂️', name: 'Laporan VT', desc: 'Mencetak/menyimpan laporan inspeksi visual.' },
  arena100: { ico: '💯', name: 'Sempurna di Arena', desc: 'Satu sesi Arena pipa dengan akurasi 100% (min. 10 keputusan).' },
  arenapro: { ico: '🎲', name: 'Arena Pro', desc: 'Skor satu sesi Arena ≥ 2500.' },
  final: { ico: '🎖️', name: 'Pipe Inspector', desc: 'Skor kuis akhir GW2 ≥ 80.' },
};
export const RANKS_GW2 = [[0, 'Trainee', '🔰'], [400, 'Pipe Spotter', '🔍'], [900, 'Pipe Inspector', '🎖️'], [1500, 'Senior Pipe Inspector', '🏅'], [2400, 'Pipe Master', '👑']];

export const GLOSS_GW2 = {
  nps: ['NPS', 'Nominal Pipe Size', 'Ukuran nominal pipa (inci). Untuk NPS ≥ 14, OD = NPS × 25,4 mm; di bawahnya OD punya nilai tabel sendiri.'],
  sch: ['Schedule', 'Sch', 'Kode tebal dinding pipa (Sch 40, 80, 160 …). NPS sama + schedule beda = OD sama, tebal beda.'],
  girth: ['Girth weld', 'las melingkar', 'Las butt melingkar yang menyambung dua pipa.'],
  tw: ['Tw', 'tebal dinding nominal', 'Tebal dinding pipa yang dipakai di rumus kriteria (B31.3).'],
  hilo: ['Hi-lo', 'internal misalignment', 'Beda tinggi permukaan DALAM dua pipa di root. Diukur dengan hi-lo gauge.'],
  land: ['Land', 'root face', 'Bagian tegak di ujung bevel pipa (umumnya ±1,6 mm).'],
  purge: ['Purging', 'gas pelindung dalam', 'Mengalirkan gas inert (argon) di dalam pipa supaya root tidak teroksidasi (wajib untuk stainless).'],
  sugar: ['Sugaring', 'oksidasi root', 'Root stainless yang hitam berkerak karena purging kurang. Biasanya ditolak.'],
  bscope: ['Borescope', 'videoskop', 'Kamera kecil berlampu untuk melihat root dari dalam pipa.'],
  clamp: ['Line-up clamp', 'klem penyelaras', 'Alat untuk menyelaraskan dua ujung pipa saat fit-up (internal atau eksternal).'],
  socket: ['Socket weld', '', 'Pipa dimasukkan ke soket fitting lalu dilas fillet. Ujung pipa diberi celah ±1,5 mm dari dasar soket sebelum dilas.'],
  vt: ['VT', 'Visual Testing', 'Inspeksi visual: metode NDT paling dasar dan paling banyak dipakai.'],
};

const q = (q_, o, a, why) => ({ q: q_, o, a, why });

export const SELAMA = [
  q('Pipa stainless dilas TIG tanpa purging. Hasil root yang paling mungkin…', ['Root mengilap', 'Root teroksidasi hitam berkerak (sugaring)', 'Root lebih kuat', 'Tidak berpengaruh'], 1, 'Purging argon melindungi sisi dalam dari oksigen.'),
  q('Tack weld root pipa sebaiknya…', ['Dibiarkan kasar', 'Ujungnya digerinda menipis (feathered) supaya root menyatu mulus', 'Dibuat sangat tebal', 'Tidak perlu'], 1, 'Tack yang menyatu jelek menjadi titik IP/lack of fusion.'),
  q('Internal line-up clamp pada pipeline biasanya baru boleh dilepas…', ['Kapan saja', 'Setelah root pass selesai (atau sesuai prosedur, mis. persentase tertentu)', 'Sebelum las', 'Setelah coating'], 1, 'Melepas terlalu cepat bisa membuat root retak karena pipa bergerak. Ikuti prosedur.'),
  q('Las pipa posisi 5G: arah pengelasan umum dengan SMAW selulosa di pipeline…', ['Selalu naik', 'Bisa turun (downhill) sesuai WPS', 'Tidak boleh 5G', 'Diputar'], 1, 'Pipeline sering downhill dengan elektroda selulosa; plant piping umumnya uphill. WPS yang menentukan.'),
  q('Start-stop (tie-in) di posisi 6 jam terlihat menggunung. Kamu…', ['Biarkan', 'Periksa profil & fusi; minta dirapikan bila tidak memenuhi', 'Langsung reject semua las', 'Cat'], 1, 'Tie-in adalah titik rawan cacat. Periksa dengan teliti.'),
  q('Preheat pipa diukur…', ['Hanya di satu titik', 'Di sekeliling sambungan pada jarak yang ditentukan, sebelum las', 'Setelah las', 'Tidak perlu'], 1, ''),
  q('Ujung pipa dipotong dengan gas lalu langsung dilas tanpa digerinda. Risiko…', ['Tidak ada', 'Kerak oksida & bevel tidak rata → lack of fusion, porositas', 'Las lebih cepat', 'Lebih kuat'], 1, 'Bevel harus bersih & sesuai sudut/land.'),
  q('Angin kencang saat las GMAW/FCAW di lapangan tanpa pelindung…', ['Tidak masalah', 'Gas pelindung terbang → porositas; pasang windshield/tenda', 'Las lebih cepat dingin, bagus', 'Tambah arus'], 1, ''),
];

export const QUIZ_H1 = [
  q('Pipa NPS 6 Sch 40 dan NPS 6 Sch 80 memiliki…', ['OD sama, tebal beda', 'OD beda, tebal sama', 'Semua sama', 'Semua beda'], 0, 'Schedule mengubah tebal (ke dalam), OD tetap.'),
  q('OD pipa NPS 6 adalah…', ['152,4 mm', '168,3 mm', '160 mm', '150 mm'], 1, 'Di bawah NPS 14, OD tidak sama dengan NPS × 25,4. Pakai tabel (ASME B36.10).'),
  q('Posisi uji pipa 6G artinya…', ['Pipa diputar', 'Sumbu pipa miring ±45°, pipa tidak diputar', 'Sumbu tegak', 'Sumbu mendatar diputar'], 1, '6G mencakup semua posisi.'),
  q('Welder lulus 2G pipa (sumbu tegak). Ringkasan ASME IX: posisi groove yang dicakup…', ['F dan H', 'Semua', 'V dan O', 'F saja'], 0, '2G → F & H. Butuh 5G atau 6G untuk vertikal & overhead.'),
  q('Posisi 5G: sumbu pipa…', ['Tegak, diam', 'Mendatar, diam (welder mengelilingi pipa)', 'Mendatar, diputar', 'Miring 45°'], 1, 'Satu las 5G melewati posisi datar, vertikal, dan overhead.'),
  q('Lokasi temuan di girth weld paling umum dinyatakan dengan…', ['"Bagian bawah"', 'Posisi jam (dilihat ke arah aliran) atau jarak dari titik 12', 'Warna', 'Nomor welder'], 1, 'Sepakati arah pandang (mis. searah aliran) dan titik nol di 12.'),
  q('Pipa OD 168 mm, temuan di jam 3 (searah jarum jam dari 12). Jarak keliling dari titik 12 sekitar…', ['132 mm', '264 mm', '42 mm', '528 mm'], 0, 'π × 168 × 3/12 ≈ 132 mm.'),
  q('Socket weld: sebelum dilas, ujung pipa…', ['Ditekan sampai mentok dasar soket', 'Ditarik mundur ±1,5 mm dari dasar soket (gap)', 'Dibevel 37,5°', 'Dicat'], 1, 'Gap mencegah retak akibat ekspansi termal saat las (cek kode/WPS).'),
  q('Las pada flange slip-on termasuk…', ['Butt groove', 'Fillet (dan biasanya fillet di bagian dalam juga)', 'Plug', 'Spot'], 1, 'Weld neck flange = butt girth; slip-on = fillet.'),
  q('Mengapa root las pipa sulit diperiksa visual?', ['Warnanya gelap', 'Root ada di dalam pipa: perlu cermin/borescope, atau RT bila tidak terjangkau', 'Root selalu bagus', 'Tidak perlu diperiksa'], 1, ''),
];

export const QUIZ_H2 = [
  q('Sudut bevel standar ujung pipa (ASME B16.25) umumnya…', ['30°', '37,5°', '45°', '60°'], 1, 'Bevel 37,5° ± 2,5° dengan land ±1,6 mm (cek standar/WPS).'),
  q('Hi-lo diukur di sisi…', ['Luar pipa saja', 'Dalam pipa (root), dengan hi-lo gauge', 'Tidak perlu diukur', 'Di flange'], 1, 'Yang berpengaruh pada root adalah misalignment internal.'),
  q('Dua pipa sedikit lonjong (ovality). Cara mengurangi hi-lo tanpa permesinan…', ['Las lebih panjang', 'Memutar salah satu pipa sampai sumbu panjang & pendeknya cocok', 'Menambah arus', 'Tidak bisa'], 1, 'Itulah yang kamu latih di simulasi putar pipa.'),
  q('Tebal dinding dua pipa berbeda jauh. Penyelesaian umum…', ['Dilas langsung', 'Pipa yang lebih tebal dibuat taper (mis. 1:4 / sudut maks ±30°) sesuai kode', 'Ditambal', 'Diganti flange'], 1, 'Transisi halus mencegah konsentrasi tegangan (cek ASME B31.3 / B16.25).'),
  q('Alat untuk melihat root dari dalam pipa kecil yang panjang…', ['Lup', 'Borescope / videoskop', 'Senter biasa', 'Lux meter'], 1, ''),
  q('Root las pipa terlihat cekung di posisi 6 jam (bagian bawah). Kemungkinan…', ['Root concavity / suck-back', 'Excess penetration', 'Spatter', 'Arc strike'], 0, 'Di posisi overhead (6 jam) logam cair cenderung tertarik ke atas → root cekung.'),
  q('Tonjolan root seperti "es menggantung" (icicles) di dalam pipa…', ['Normal', 'Excess penetration: bisa ditolak & mengganggu aliran/pigging', 'Root cekung', 'Undercut'], 1, ''),
  q('Root stainless berwarna hitam & berkerak (sugaring)…', ['Biasanya diterima', 'Biasanya ditolak: tanda purging tidak memadai, ketahanan korosi turun', 'Tanda las bagus', 'Tidak diatur'], 1, 'Spesifikasi sering memakai kartu warna (heat tint) untuk batas yang diterima.'),
  q('Purging diukur cukup bila…', ['Sudah 1 menit', 'Kadar oksigen di dalam pipa di bawah batas prosedur (diukur oxygen analyzer)', 'Warna gas biru', 'Welder merasa cukup'], 1, ''),
  q('Inspeksi root pipa NPS 2 yang panjang tidak bisa dilihat dengan cermin. Pilihan…', ['Lewati saja', 'Borescope, atau RT sesuai ITP', 'Potong pipa', 'Tanya welder'], 1, ''),
];

export const QUIZ_FINAL = [
  q('Undercut 0,9 mm, Tw 7,1 mm, ASME B31.3 Normal Fluid (≤ min(1 mm, Tw/4))…', ['Accept', 'Reject', 'Tidak diatur', 'Accept hanya di 12 jam'], 0, 'Batas = 1 mm.'),
  q('Undercut 0,9 mm, t 7,1 mm, API 1104 (> min(0,8 mm; 12,5% t) ditolak)…', ['Accept', 'Reject', 'Tidak diatur', 'Accept bila < 50 mm'], 1, 'Batas dalam = 0,8 mm.'),
  q('Crown/reinforcement 2,0 mm, API 1104 (workmanship ≤ 1,6 mm)…', ['Accept', 'Reject (cek spesifikasi)', 'Tidak diatur', 'Accept di 6 jam'], 1, ''),
  q('Reinforcement 2,8 mm, Tw 7,1 mm, B31.3 (6–13 mm → ≤ 3 mm)…', ['Accept', 'Reject', 'Tidak diatur', 'Tergantung'], 0, ''),
  q('Internal protrusion 3,2 mm, Tw 6 mm, B31.3 (Tw ≤ 6 → ≤ 1,5 mm)…', ['Accept', 'Reject', 'Tidak diatur', 'Accept bila pendek'], 1, ''),
  q('Crater crack 3 mm, API 1104 (crater/star crack ≤ 4 mm diterima)…', ['Accept', 'Reject', 'Tidak diatur', 'Selalu repair'], 0, 'B31.3 menolak semua crack.'),
  q('IP 0,6 mm sepanjang 30 mm, API 1104 (satu indikasi ≤ 25 mm)…', ['Accept', 'Reject', 'Tidak diatur', 'Accept di root'], 1, ''),
  q('IP 0,6 mm sepanjang 30 mm, Tw 7,1, B31.3 (≤ min(1, 0,2Tw), kumulatif ≤ 38 mm/150 mm)…', ['Accept', 'Reject', 'Tidak diatur', 'Accept hanya di 12 jam'], 0, 'Satu cacat yang sama, keputusan beda per acuan!'),
  q('Retak melintang di cap, acuan mana pun…', ['Accept bila kecil', 'Reject', 'Tergantung posisi jam', 'Cukup digerinda'], 1, ''),
  q('Welder lulus 5G pipa. Pekerjaan pipa posisi 2G (sumbu tegak)…', ['Boleh (5G → F, V, O)', 'Tidak boleh: 2G (horizontal) tidak dicakup 5G', 'Boleh bila diawasi', 'Selalu boleh'], 1, 'Ringkasan ASME IX: 5G → F, V, O. 2G + 5G atau 6G → semua posisi.'),
  q('Laporan VT girth weld sebaiknya mencantumkan lokasi temuan sebagai…', ['"Di bawah"', 'Posisi jam / jarak dari titik 12 + arah pandang + sisi (cap/root)', 'Nama welder', 'Nomor kotak'], 1, ''),
  q('Sebelum las, hi-lo internal terukur 2,4 mm, WPS ≤ 1,6 mm. Langkah terbaik…', ['Las saja', 'Putar pipa / atur ulang fit-up; bila tetap lewat, permesinan/taper atau ganti pipa', 'Tambah reinforcement', 'Abaikan'], 1, ''),
  q('Root cekung 0,8 mm, cap 1,6 mm, Tw 8,2 (B31.3: tebal total ≥ Tw)…', ['Accept (cap menutupi cekung)', 'Reject', 'Tidak diatur', 'Selalu repair'], 0, ''),
  q('Mengapa acuan proyek pipa harus jelas sebelum inspeksi (B31.3 vs API 1104 vs ISO)?', ['Formalitas', 'Batas cacat yang sama bisa diterima di satu acuan dan ditolak di acuan lain', 'Supaya laporan panjang', 'Tidak penting'], 1, ''),
  q('Pori permukaan Ø 1,5 mm, pipa s = 6 mm, ISO 5817 level C (d ≤ 0,2s, maks 2)…', ['Accept', 'Reject (batas 1,2 mm)', 'Tidak diatur', 'Accept bila hanya satu'], 1, ''),
];

// tabel pipa ringkas (ASME B36.10M) – cek tabel resmi
export const PIPES = {
  '2': { od: 60.3, s40: 3.91, s80: 5.54, s160: 8.74 },
  '3': { od: 88.9, s40: 5.49, s80: 7.62, s160: 11.13 },
  '4': { od: 114.3, s40: 6.02, s80: 8.56, s160: 13.49 },
  '6': { od: 168.3, s40: 7.11, s80: 10.97, s160: 18.26 },
  '8': { od: 219.1, s40: 8.18, s80: 12.7, s160: 23.01 },
  '10': { od: 273.1, s40: 9.27, s80: 15.09, s160: 28.58 },
  '12': { od: 323.9, s40: 10.31, s80: 17.48, s160: 33.32 },
};
