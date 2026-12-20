// Data modul WEAR · Introduction to Wear and Protective Layers
export const BADGES_WEAR = {
  mekanisme: { ico: '⚙️', name: 'Kenal Mekanisme Aus', desc: 'Benar ≥ 80% di ronde mekanisme aus.' },
  archard: { ico: '📐', name: 'Hitung Archard', desc: 'Membandingkan minimal 4 material di kalkulator keausan.' },
  pilih: { ico: '🛡️', name: 'Pemilih Lapisan', desc: 'Benar ≥ 80% di ronde memilih lapisan pelindung.' },
  dilusi: { ico: '🧪', name: 'Paham Dilusi', desc: 'Menemukan jumlah lapisan minimum yang mencapai target kekerasan.' },
  temuan: { ico: '🔍', name: 'Inspektur Hardfacing', desc: 'Benar ≥ 80% di ronde temuan hardfacing.' },
  final: { ico: '🎖️', name: 'Wear Fighter', desc: 'Skor kuis akhir WEAR ≥ 80.' },
};
export const RANKS_WEAR = [[0, 'Trainee', '🔰'], [200, 'Wear Spotter', '🔍'], [450, 'Wear Fighter', '🎖️'], [750, 'Surface Engineer Jr.', '🏅'], [1100, 'Wear Master', '👑']];

export const GLOSS_WEAR = {
  tribo: ['Tribologi', '', 'Ilmu tentang gesekan, keausan, dan pelumasan antar permukaan yang bergerak.'],
  abrasi: ['Abrasi', '', 'Keausan karena partikel/permukaan keras menggores permukaan yang lebih lunak.'],
  adhesi: ['Adhesi', 'galling', 'Keausan karena dua logam saling "menempel" lalu robek saat bergeser.'],
  erosi: ['Erosi', '', 'Keausan oleh tumbukan partikel atau aliran cepat.'],
  kavitasi: ['Kavitasi', '', 'Gelembung uap yang pecah di dekat permukaan (propeler, pompa) dan mencabik logam.'],
  hardfacing: ['Hardfacing', '', 'Melapisi permukaan dengan logam las yang keras supaya tahan aus.'],
  overlay: ['Weld overlay / cladding', '', 'Lapisan las logam lain (mis. stainless, paduan nikel) untuk tahan korosi atau aus.'],
  dilusi: ['Dilusi', '', 'Persentase logam induk yang ikut mencair dan bercampur dengan logam las.'],
  buffer: ['Buffer layer', 'lapisan penyangga', 'Lapisan antara yang ulet di antara logam induk dan hardfacing yang getas.'],
  check: ['Check crack', 'relief crack', 'Retak melintang halus pada hardfacing kromium karbida; sering diizinkan spesifikasi karena melepas tegangan.'],
  hvof: ['HVOF', 'thermal spray', 'Penyemprotan termal kecepatan tinggi untuk lapisan karbida tipis & padat.'],
  hrc: ['HRC / HV', 'skala kekerasan', 'Rockwell C dan Vickers: angka kekerasan permukaan.'],
};

// skenario → mekanisme aus
export const MEK = ['Abrasi', 'Adhesi (galling)', 'Erosi partikel', 'Kavitasi', 'Kelelahan permukaan (pitting/spalling)', 'Fretting', 'Aus korosif'];
export const MEK_KASUS = [
  ['Bucket ekskavator yang menggali pasir & batu makin tipis bagian ujungnya.', 0],
  ['Chute konveyor batubara tergerus di tempat material jatuh & meluncur.', 0],
  ['Poros & bushing tanpa pelumas, permukaannya sobek dan ada logam berpindah.', 1],
  ['Pipa pompa keruk (dredger) aus di belokan oleh lumpur berpasir yang mengalir cepat.', 2],
  ['Daun propeler kapal berlubang-lubang seperti spons di sisi tekanan rendah.', 3],
  ['Permukaan rel/roda gigi berlubang kecil dan mengelupas setelah jutaan putaran.', 4],
  ['Sambungan baut/pas-paksaan yang bergetar halus menghasilkan serbuk coklat kemerahan.', 5],
  ['Pompa air laut: logam aus lebih cepat karena lapisan korosi terus digosok lepas.', 6],
  ['Impeler pompa air dengan tekanan isap rendah rusak berlubang di sisi isap.', 3],
  ['Pelat dasar hopper tongkang yang menampung batu tergerus dan tergores.', 0],
];

// skenario → solusi lapisan
export const SOL = ['Hardfacing kromium karbida (las)', 'Weld overlay stainless / paduan nikel', 'Thermal spray HVOF (karbida tungsten)', 'Pengerasan permukaan (induksi / nitriding)', 'Pelat tahan aus Q&T (mis. 400–500 HB)'];
export const SOL_KASUS = [
  ['Gigi bucket ekskavator, abrasi berat, boleh dilas di bengkel.', 0],
  ['Dinding dalam bejana proses yang korosif, butuh lapisan ±3 mm tahan korosi di atas baja karbon.', 1],
  ['Batang piston hidrolik presisi: lapisan tipis sangat keras, toleransi dimensi ketat.', 2],
  ['Poros roda gigi yang butuh permukaan keras tapi inti tetap ulet, produksi massal.', 3],
  ['Liner bak truk tambang berukuran besar, mudah diganti per lembar.', 4],
  ['Sudu kipas industri yang tererosi debu, lapisan tipis agar tidak mengubah balans.', 2],
  ['Permukaan dudukan katup (valve seat) di pipa minyak yang korosif & tergores.', 1],
  ['Hammer crusher batu kapur, tumbukan + abrasi, dibangun ulang dengan las.', 0],
];

// temuan inspeksi hardfacing
export const TEMUAN = [
  ['Check crack melintang halus dan teratur pada lapisan kromium karbida, tidak masuk ke logam induk; spesifikasi mengizinkan.', true, 'Check/relief crack adalah ciri normal kromium karbida (getas) dan melepas tegangan. Diterima bila spesifikasi mengizinkan & tidak masuk ke logam induk (cek PT di tepi).'],
  ['Retak dari hardfacing merambat masuk ke logam induk, terlihat dengan PT setelah lapisan digerinda sedikit.', false, 'Retak ke logam induk tidak boleh: bisa merambat & mematahkan komponen. Perlu buffer layer, preheat, prosedur yang benar.'],
  ['Lapisan terkelupas (spalling) di satu area setelah uji tekan ringan.', false, 'Delaminasi/spalling = ikatan buruk. Ditolak dan diperbaiki.'],
  ['Kekerasan rata-rata lapisan pertama 42 HRC, spesifikasi ≥ 55 HRC di permukaan akhir; hanya 1 lapis yang dilas.', false, 'Lapisan pertama terdilusi logam induk → kurang keras. Tambah lapisan sesuai prosedur.'],
  ['Tebal lapisan terukur 6–7 mm, spesifikasi 5 ± 2 mm, kekerasan 58 HRC.', true, 'Tebal dalam toleransi & kekerasan memenuhi.'],
  ['Hardfacing pada baja karbon tinggi (C 0,5%) dilas tanpa preheat; muncul retak di HAZ setelah dingin.', false, 'Baja berkarbon tinggi rawan retak dingin di HAZ; preheat & buffer layer diperlukan sesuai WPS.'],
  ['Weld overlay stainless: uji PT bersih, tebal ≥ minimum, komposisi permukaan (Cr) memenuhi setelah 2 lapis.', true, 'Overlay memenuhi syarat tebal, PT, dan kimia permukaan.'],
  ['Weld overlay stainless 1 lapis, kadar Cr permukaan jauh di bawah spesifikasi karena dilusi tinggi.', false, 'Dilusi menurunkan kadar paduan. Tambah lapisan atau pakai proses dilusi rendah.'],
];

const q = (q_, o, a, why) => ({ q: q_, o, a, why });
export const QUIZ_FINAL = [
  q('Bucket ekskavator penggali batu paling banyak mengalami…', ['Kavitasi', 'Abrasi', 'Fretting', 'Adhesi'], 1, ''),
  q('Propeler kapal berlubang seperti spons di sisi tekanan rendah. Mekanismenya…', ['Abrasi', 'Kavitasi', 'Korosi seragam', 'Adhesi'], 1, ''),
  q('Menurut persamaan Archard (V = K·F·s/H), menggandakan kekerasan…', ['Menggandakan keausan', 'Kira-kira mengurangi volume aus setengahnya', 'Tidak berpengaruh', 'Menghilangkan keausan'], 1, 'Penyederhanaan: kekerasan bukan satu-satunya faktor, tapi sangat berpengaruh.'),
  q('Dilusi pada hardfacing adalah…', ['Pengenceran cat', 'Bagian logam induk yang bercampur ke logam las', 'Tebal lapisan', 'Kecepatan las'], 1, ''),
  q('Kenapa lapisan hardfacing pertama sering kurang keras?', ['Elektroda salah', 'Terdilusi logam induk yang lebih lunak', 'Terlalu tebal', 'Terlalu dingin'], 1, ''),
  q('Proses yang dilusinya paling rendah di antara berikut…', ['SAW', 'SMAW', 'PTA (plasma transferred arc)', 'FCAW'], 2, ''),
  q('Check crack pada hardfacing kromium karbida…', ['Selalu ditolak', 'Sering diizinkan spesifikasi bila halus, melintang, dan tidak masuk logam induk', 'Tanda las kuat', 'Tidak perlu diperiksa'], 1, ''),
  q('Fungsi buffer layer…', ['Menambah kekerasan', 'Lapisan ulet di antara logam induk & hardfacing agar retak tidak merambat ke logam induk', 'Mempercepat las', 'Hiasan'], 1, ''),
  q('Weld overlay stainless pada bejana bertujuan utama…', ['Tahan korosi', 'Menambah berat', 'Mengurangi biaya cat saja', 'Isolasi panas'], 0, ''),
  q('Inspeksi hardfacing biasanya meliputi…', ['Warna saja', 'VT, PT (retak ke logam induk), kekerasan, tebal lapisan, ikatan/spalling', 'Uji tarik saja', 'Tidak perlu inspeksi'], 1, ''),
  q('Thermal spray HVOF dipilih untuk…', ['Lapisan sangat tebal 20 mm', 'Lapisan tipis keras & padat dengan sedikit panas ke komponen', 'Menyambung pelat', 'Mengelas pipa'], 1, ''),
  q('Hardfacing pada baja C 0,5% tanpa preheat berisiko…', ['Tidak ada', 'Retak dingin di HAZ', 'Kavitasi', 'Spatter'], 1, ''),
  q('Fretting ditandai…', ['Lubang seperti spons', 'Serbuk oksida kemerahan di sambungan yang bergetar halus', 'Goresan panjang', 'Retak cabang'], 1, ''),
  q('Pelat tahan aus Q&T (mis. 450 HB) saat dilas perlu…', ['Tidak ada perhatian khusus', 'Mengikuti prosedur pabrik: preheat/heat input terbatas agar HAZ tidak melunak/retak', 'Dipanaskan sampai merah', 'Dilas tanpa WPS'], 1, ''),
  q('Mengapa memilih lapisan pelindung tergantung mekanisme aus?', ['Formalitas', 'Lapisan yang tahan abrasi belum tentu tahan tumbukan, kavitasi, atau korosi', 'Semua lapisan sama', 'Hanya soal harga'], 1, ''),
];
