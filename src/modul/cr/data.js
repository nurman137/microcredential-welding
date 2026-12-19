// Data modul CR · Cracking Phenomena in Welded Joints
export const BADGES_CR = {
  peta: { ico: '🗺️', name: 'Peta Retak', desc: 'Membuka semua lokasi di peta retak.' },
  panas: { ico: '🔥', name: 'Anti Retak Panas', desc: 'Menemukan bentuk bead yang aman di lab bentuk bead.' },
  segitiga: { ico: '🔺', name: 'Pemutus Segitiga', desc: 'Mematikan risiko retak dingin dengan memutus tiap sisi segitiga.' },
  ce: { ico: '🧮', name: 'Hitung CE', desc: 'Menghitung CE untuk minimal 4 material.' },
  hidrogen: { ico: '💧', name: 'Pemburu Hidrogen', desc: 'Menyortir sumber hidrogen dengan maksimal 2 salah.' },
  detektif: { ico: '🕵️', name: 'Detektif Retak', desc: 'Menyelesaikan minimal 5 kasus retak dengan benar.' },
  final: { ico: '🎖️', name: 'Crack Hunter', desc: 'Skor kuis akhir CR ≥ 80.' },
};
export const RANKS_CR = [[0, 'Trainee', '🔰'], [200, 'Crack Spotter', '🔍'], [450, 'Crack Hunter', '🎖️'], [750, 'Crack Analyst', '🏅'], [1100, 'Crack Master', '👑']];

export const GLOSS_CR = {
  hot: ['Retak panas', 'hot / solidification crack', 'Retak yang terjadi saat logam las masih membeku (suhu tinggi), umumnya di garis tengah las.'],
  cold: ['Retak dingin', 'cold / hydrogen-induced crack', 'Retak yang muncul setelah las dingin (bisa berjam-jam kemudian) karena hidrogen, struktur keras, dan tegangan.'],
  haz: ['HAZ', 'heat affected zone', 'Daerah logam induk yang struktur mikronya berubah karena panas las.'],
  ce: ['CE', 'carbon equivalent', 'Angka yang merangkum pengaruh unsur paduan terhadap kekerasan (hardenability). CE tinggi → lebih rawan retak dingin.'],
  lamellar: ['Lamellar tearing', '', 'Robekan bertingkat di pelat, sejajar permukaan, akibat tegangan arah ketebalan & inklusi pipih.'],
  reheat: ['Reheat cracking', 'stress relief cracking', 'Retak di HAZ butir kasar saat pemanasan ulang (PWHT) pada baja paduan tertentu.'],
  liq: ['Liquation crack', '', 'Retak di HAZ dekat fusion line karena batas butir sempat mencair sebagian.'],
  restraint: ['Restraint', 'kekangan', 'Seberapa kuat sambungan "dikunci" sehingga tidak bebas menyusut. Kekangan tinggi = tegangan tinggi.'],
  preheat: ['Preheat', 'pemanasan awal', 'Memanaskan daerah las sebelum mengelas untuk memperlambat pendinginan & membantu hidrogen keluar.'],
  dht: ['Post heating', 'dehydrogenation', 'Menahan suhu (mis. 200–300 °C) setelah las supaya hidrogen keluar sebelum las dingin.'],
  mt: ['MT / PT', 'magnetic particle / penetrant testing', 'NDT untuk retak permukaan yang lebih kecil dari kemampuan mata.'],
};

// ---------- peta lokasi retak ----------
export const PETA = {
  center: ['Retak garis tengah (solidifikasi)', 'Retak panas. Memanjang tepat di tengah las, tempat dua front butir kolumnar bertemu terakhir kali.', 'Bead sempit & dalam, S/P tinggi, kekangan tinggi.'],
  crater: ['Crater crack', 'Retak bintang di kawah ujung las. Retak panas kecil saat kawah membeku.', 'Busur dimatikan mendadak tanpa mengisi kawah.'],
  trans: ['Retak melintang', 'Tegak lurus arah las, di logam las atau HAZ. Sering retak hidrogen pada las kekuatan tinggi.', 'Hidrogen tinggi, logam las keras, tegangan memanjang.'],
  underbead: ['Underbead crack (HAZ)', 'Retak dingin di HAZ di bawah bead, sejajar fusion line. Sering tidak terlihat dari permukaan!', 'Hidrogen + HAZ keras (CE tinggi, pendinginan cepat) + tegangan.'],
  toe: ['Toe crack', 'Retak di toe, merambat ke logam induk. Bisa retak dingin atau retak fatigue saat beban siklik.', 'Konsentrasi tegangan di toe (sudut tajam, undercut), HAZ keras.'],
  root: ['Root crack', 'Retak dari root, merambat ke logam las/HAZ. Sering di root pass yang tipis.', 'Root pass terlalu kecil menahan tegangan susut, hidrogen, celah besar.'],
  lamellar: ['Lamellar tearing', 'Robekan bertangga di pelat di bawah fillet/T-joint, sejajar permukaan pelat.', 'Tegangan arah ketebalan + inklusi pipih (MnS) di pelat.'],
  reheat: ['Reheat crack', 'Di HAZ butir kasar, muncul saat PWHT pada baja Cr-Mo-V tertentu.', 'Komposisi material + PWHT + konsentrasi tegangan.'],
};

// ---------- sortir sumber hidrogen ----------
export const H_BINS = [
  { k: 'ya', label: 'Sumber hidrogen', emoji: '💧' },
  { k: 'tidak', label: 'Bukan sumber hidrogen', emoji: '🚫' },
];
export const H_ITEMS = [
  { t: 'Elektroda low hydrogen ditinggal di udara terbuka semalaman', k: 'ya', why: 'Lapisan fluks menyerap uap air.' },
  { t: 'Karat & cat di kampuh', k: 'ya', why: 'Karat mengandung air terikat; cat mengandung senyawa organik.' },
  { t: 'Oli / gemuk di permukaan pelat', k: 'ya', why: 'Hidrokarbon terurai di busur → hidrogen.' },
  { t: 'Embun / pelat basah karena hujan', k: 'ya', why: 'Air langsung terurai di busur.' },
  { t: 'Elektroda selulosa (mis. E6010)', k: 'ya', why: 'Fluks selulosa sengaja menghasilkan gas yang kaya hidrogen; dipakai di pipeline dengan prosedur khusus.' },
  { t: 'Gas pelindung lembap / selang bocor', k: 'ya', why: 'Uap air masuk ke area busur.' },
  { t: 'Elektroda low hydrogen dari oven 120 °C', k: 'tidak', why: 'Penyimpanan yang benar menjaga hidrogen difusi tetap rendah.' },
  { t: 'Preheat sesuai WPS', k: 'tidak', why: 'Preheat justru membantu hidrogen keluar.' },
  { t: 'Argon kering untuk GTAW', k: 'tidak', why: 'Gas inert kering, bukan sumber hidrogen.' },
  { t: 'Kampuh digerinda sampai logam bersih', k: 'tidak', why: 'Menghilangkan sumber kontaminan.' },
];

// ---------- material untuk kalkulator CE (nilai tipikal/contoh, bukan sertifikat) ----------
export const MATS = {
  s275: { name: 'Baja struktur S275 / A36 (contoh)', C: 0.17, Mn: 0.9, Cr: 0.05, Mo: 0.01, V: 0, Ni: 0.05, Cu: 0.1 },
  ah36: { name: 'Baja kapal AH36 (contoh)', C: 0.15, Mn: 1.35, Cr: 0.05, Mo: 0.01, V: 0.03, Ni: 0.05, Cu: 0.1 },
  s355: { name: 'Baja S355 (contoh)', C: 0.2, Mn: 1.5, Cr: 0.1, Mo: 0.02, V: 0.02, Ni: 0.1, Cu: 0.15 },
  q690: { name: 'Baja Q&T kekuatan tinggi S690 (contoh)', C: 0.16, Mn: 1.2, Cr: 0.5, Mo: 0.4, V: 0.05, Ni: 0.6, Cu: 0.1 },
  c4140: { name: 'Baja paduan 4140 (contoh)', C: 0.4, Mn: 0.85, Cr: 1.0, Mo: 0.2, V: 0, Ni: 0.1, Cu: 0.1 },
  p11: { name: 'Pipa Cr-Mo P11 (contoh)', C: 0.12, Mn: 0.45, Cr: 1.25, Mo: 0.55, V: 0, Ni: 0.1, Cu: 0.1 },
};

// ---------- kasus detektif ----------
export const KASUS = [
  { clue: 'Butt pelat 40 mm baja S355, dilas SMAW di pagi hari setelah hujan. Elektroda diambil dari kotak terbuka. Inspeksi VT hari itu: OK. Dua hari kemudian MT menemukan retak di HAZ, sejajar fusion line, di bawah permukaan bead.',
    type: ['Retak dingin / hidrogen (underbead)', 'Retak panas solidifikasi', 'Lamellar tearing', 'Crater crack'], a1: 0,
    cause: ['Hidrogen (elektroda lembap, pelat basah) + HAZ keras pelat tebal tanpa preheat', 'Sulfur tinggi di logam las', 'Busur dimatikan mendadak', 'Inklusi MnS di pelat'], a2: 0,
    fix: ['Elektroda dari oven, pelat dikeringkan/preheat sesuai WPS, inspeksi akhir ditunda (mis. 48 jam) untuk baja yang rawan', 'Perkecil arus saja', 'Ganti cat', 'Las lebih cepat'], a3: 0 },
  { clue: 'Las SAW satu lintasan pada pelat 20 mm, arus tinggi, bead sangat dalam dan sempit. Retak lurus tepat di tengah las, terlihat begitu slag dibersihkan.',
    type: ['Retak panas / solidifikasi garis tengah', 'Retak hidrogen tertunda', 'Lamellar tearing', 'Reheat crack'], a1: 0,
    cause: ['Rasio kedalaman:lebar bead terlalu besar + kekangan', 'Elektroda lembap', 'PWHT', 'Pelat terlalu tipis'], a2: 0,
    fix: ['Ubah parameter supaya bead lebih lebar & dangkal (arus/tegangan/kecepatan), tambah jumlah lintasan, cek kadar S/P', 'Tunda inspeksi 48 jam', 'Tambah preheat saja', 'Ganti gas'], a3: 0 },
  { clue: 'Sambungan T cruciform pelat 50 mm. Setelah fillet besar dilas, UT menemukan indikasi bertangga di pelat tengah, sejajar permukaan, di bawah kaki las.',
    type: ['Lamellar tearing', 'Retak garis tengah', 'Crater crack', 'Undercut'], a1: 0,
    cause: ['Tegangan arah ketebalan + inklusi pipih di pelat', 'Busur dimatikan mendadak', 'Elektroda selulosa', 'Kawat kotor'], a2: 0,
    fix: ['Pakai pelat kualitas Z (mis. Z25/Z35), buttering, ubah desain agar beban arah ketebalan berkurang', 'Perbesar fillet', 'Las lebih cepat', 'Tidak ada pencegahan'], a3: 0 },
  { clue: 'Las FCAW sambungan girder selesai. Pada setiap ujung lintasan terlihat retak kecil berbentuk bintang di kawah.',
    type: ['Crater crack', 'Lamellar tearing', 'Reheat crack', 'Underbead crack'], a1: 0,
    cause: ['Kawah tidak diisi saat busur dimatikan', 'Pelat terlalu tebal', 'PWHT', 'Hi-lo'], a2: 0,
    fix: ['Isi kawah / teknik back-step di akhir, pakai crater fill di mesin, gerinda kawah sebelum melanjutkan', 'Naikkan preheat 300 °C', 'Ganti material', 'Abaikan karena kecil'], a3: 0 },
  { clue: 'Pipa Cr-Mo dilas lalu PWHT. Setelah PWHT, MT menemukan retak halus di HAZ butir kasar dekat toe.',
    type: ['Reheat / stress relief crack', 'Retak garis tengah', 'Lamellar tearing', 'Crater crack'], a1: 0,
    cause: ['Komposisi baja Cr-Mo(-V) + siklus PWHT + konsentrasi tegangan di toe', 'Elektroda selulosa', 'Busur dimatikan mendadak', 'Inklusi MnS'], a2: 0,
    fix: ['Ikuti prosedur PWHT (laju panas), haluskan profil toe, pilih material & consumable sesuai, ikuti WPS yang terkualifikasi', 'Tidak usah PWHT', 'Las lebih cepat', 'Cat anti karat'], a3: 0 },
  { clue: 'Bracket di dek kapal sudah 3 tahun dipakai. Ditemukan retak dari toe fillet di ujung bracket, permukaan retak menunjukkan garis-garis seperti pantai.',
    type: ['Retak fatigue dari toe', 'Retak panas', 'Crater crack', 'Underbead crack saat fabrikasi'], a1: 0,
    cause: ['Beban siklik + konsentrasi tegangan di toe ujung bracket', 'Sulfur tinggi', 'Elektroda lembap 3 tahun lalu', 'PWHT'], a2: 0,
    fix: ['Perbaiki detail desain (ujung bracket diruncingkan/soft toe), haluskan toe (grinding), cegah undercut', 'Cat ulang', 'Tambah fillet di atasnya tanpa membuang retak', 'Abaikan'], a3: 0 },
  { clue: 'Root pass tipis pada pelat 25 mm dengan kekangan tinggi (dijepit jig). Retak memanjang di root pass muncul sebelum lintasan berikutnya.',
    type: ['Root crack', 'Lamellar tearing', 'Reheat crack', 'Spatter'], a1: 0,
    cause: ['Root pass terlalu kecil menahan tegangan susut di sambungan yang terkekang', 'PWHT', 'Inklusi MnS', 'Kawat terlalu besar'], a2: 0,
    fix: ['Root pass cukup tebal, celah sesuai WPS, preheat bila perlu, kurangi kekangan; buang retak sebelum melanjutkan', 'Las di atasnya supaya tertutup', 'Ganti cat', 'Percepat las'], a3: 0 },
];

const q = (q_, o, a, why) => ({ q: q_, o, a, why });
export const QUIZ_FINAL = [
  q('Retak lurus di garis tengah las yang muncul saat las membeku termasuk…', ['Retak dingin', 'Retak panas / solidifikasi', 'Lamellar tearing', 'Reheat crack'], 1, ''),
  q('Tiga faktor utama retak dingin (hidrogen) adalah…', ['Arus, tegangan, kecepatan', 'Hidrogen, struktur mikro rentan (keras), tegangan tarik', 'Sulfur, fosfor, karbon', 'Angin, hujan, debu'], 1, 'Hilangkan satu sisi segitiga → risiko turun drastis.'),
  q('Mengapa inspeksi akhir baja tertentu ditunda (mis. 48 jam) setelah las?', ['Supaya welder istirahat', 'Retak hidrogen bisa muncul tertunda setelah las dingin', 'Supaya cat kering', 'Tidak ada alasan'], 1, 'AWS D1.1 misalnya mensyaratkan ≥ 48 jam untuk baja tertentu (A514/A517). Cek edisi & spesifikasi.'),
  q('CE (IIW) = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15. CE tinggi berarti…', ['Lebih mudah dilas tanpa preheat', 'Lebih rawan HAZ keras & retak dingin; biasanya perlu preheat / hidrogen rendah', 'Lebih tahan korosi', 'Tidak berpengaruh'], 1, ''),
  q('Bentuk bead yang paling rawan retak panas…', ['Lebar & dangkal', 'Sempit & dalam (rasio kedalaman:lebar besar)', 'Cembung sedikit', 'Rata'], 1, ''),
  q('Lamellar tearing paling sering terjadi pada…', ['Butt pelat tipis', 'Sambungan T/cruciform pelat tebal dengan beban arah ketebalan', 'Las titik', 'Pipa kecil'], 1, ''),
  q('Pencegahan lamellar tearing…', ['Pelat kualitas Z (through-thickness), buttering, desain yang mengurangi beban arah ketebalan', 'Fillet lebih besar', 'Las lebih cepat', 'Elektroda selulosa'], 0, ''),
  q('Crater crack dicegah dengan…', ['Mengisi kawah sebelum busur dimatikan', 'Menambah arus', 'Preheat 300 °C', 'Mengganti material'], 0, ''),
  q('Underbead crack sulit ditemukan saat VT karena…', ['Warnanya merah', 'Letaknya di HAZ di bawah bead, sering tidak muncul ke permukaan', 'Terlalu besar', 'Hanya ada di pipa'], 1, 'Perlu MT/UT. VT mencegah lewat kontrol hidrogen & preheat.'),
  q('Ditemukan retak di las. Langkah yang benar…', ['Dilas di atasnya supaya tertutup', 'Laporkan (NCR), buang retak sampai hilang (konfirmasi MT/PT), repair sesuai prosedur, inspeksi ulang, cari penyebab', 'Gerinda tipis lalu cat', 'Biarkan bila pendek'], 1, ''),
  q('Fungsi preheat dalam mencegah retak dingin…', ['Membuat las lebih cantik', 'Memperlambat pendinginan (HAZ tidak terlalu keras) & membantu hidrogen keluar', 'Menambah hidrogen', 'Mengurangi arus'], 1, ''),
  q('Elektroda low hydrogen yang lewat batas waktu paparan…', ['Tetap dipakai', 'Dikeringkan ulang (redry) sesuai ketentuan pabrik/kode atau dibuang', 'Dicelup air', 'Dipakai untuk tack saja'], 1, ''),
  q('Retak fatigue di kapal sering mulai dari…', ['Tengah pelat tanpa las', 'Toe las di ujung bracket/stiffener (konsentrasi tegangan)', 'Cat', 'Baut'], 1, ''),
  q('Reheat cracking terutama terkait dengan…', ['PWHT pada baja paduan Cr-Mo-V tertentu', 'Las aluminium', 'Spatter', 'Hujan'], 0, ''),
  q('Inspektur VT dapat MENCEGAH retak dingin dengan memastikan…', ['Warna cat benar', 'Penyimpanan consumable, preheat/interpass, kebersihan kampuh, dan waktu tunda inspeksi sesuai prosedur', 'Welder bekerja cepat', 'Tidak ada yang bisa dilakukan'], 1, ''),
];
