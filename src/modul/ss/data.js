// Data modul SS · Stainless and Heat Resistant Steels
export const BADGES_SS = {
  keluarga: { ico: '🧬', name: 'Kenal Keluarga', desc: 'Menyortir grade stainless ke keluarganya dengan maksimal 2 salah.' },
  schaeffler: { ico: '🗺️', name: 'Pembaca Schaeffler', desc: 'Mencoba minimal 3 kombinasi logam induk & filler.' },
  dissimilar: { ico: '🔗', name: 'Las Beda Logam', desc: 'Menemukan filler yang aman untuk baja karbon + 304.' },
  masalah: { ico: '⚠️', name: 'Anti Masalah Stainless', desc: 'Benar ≥ 80% di ronde masalah las stainless.' },
  tint: { ico: '🌈', name: 'Pembaca Heat Tint', desc: 'Benar ≥ 80% di ronde heat tint.' },
  crmo: { ico: '♨️', name: 'Paham Cr-Mo', desc: 'Benar ≥ 80% di ronde baja tahan panas.' },
  final: { ico: '🎖️', name: 'Stainless Inspector', desc: 'Skor kuis akhir SS ≥ 80.' },
};
export const RANKS_SS = [[0, 'Trainee', '🔰'], [200, 'Stainless Spotter', '🔍'], [450, 'Stainless Inspector', '🎖️'], [750, 'Senior Stainless Inspector', '🏅'], [1100, 'Stainless Master', '👑']];

export const GLOSS_SS = {
  pasif: ['Lapisan pasif', '', 'Lapisan oksida kromium sangat tipis yang melindungi stainless. Butuh Cr ≥ ±10,5%.'],
  aust: ['Austenitik', '', 'Stainless berstruktur austenit (mis. 304, 316): ulet, non-magnetis, mudah dilas.'],
  ferit: ['Feritik', '', 'Stainless berstruktur ferit (mis. 430): magnetis, butir bisa kasar saat dilas.'],
  mart: ['Martensitik', '', 'Stainless yang bisa dikeraskan (mis. 410, 420): perlu preheat & PWHT.'],
  duplex: ['Duplex', '', 'Campuran austenit + ferit ±50/50 (mis. 2205): kuat & tahan SCC; heat input harus terkontrol.'],
  fn: ['FN', 'ferrite number', 'Ukuran kadar ferit di logam las austenitik. Sedikit ferit (mis. 3–10 FN) mencegah retak panas.'],
  sens: ['Sensitisasi', '', 'Karbida krom terbentuk di batas butir saat HAZ berada di ±450–850 °C, sehingga daerah sekitar batas butir miskin Cr dan rawan korosi intergranular.'],
  lgrade: ['Grade L', '', 'Karbon rendah (≤ 0,03%), mis. 304L/316L: mengurangi risiko sensitisasi.'],
  sigma: ['Fasa sigma', '', 'Fasa keras & getas yang bisa terbentuk bila stainless/duplex terlalu lama di suhu tinggi.'],
  tint: ['Heat tint', '', 'Lapisan oksida berwarna di sekitar las stainless; makin gelap makin tebal & makin menurunkan ketahanan korosi.'],
  pmi: ['PMI', 'positive material identification', 'Verifikasi jenis paduan di lapangan (mis. XRF) untuk mencegah material tertukar.'],
  crmo: ['Baja Cr-Mo', '', 'Baja tahan panas (mis. P11, P22, P91) untuk pipa uap/boiler; butuh preheat & PWHT.'],
};

// sortir grade ke keluarga
export const FAM_BINS = [
  { k: 'a', label: 'Austenitik', emoji: '🟢' }, { k: 'f', label: 'Feritik', emoji: '🔵' }, { k: 'm', label: 'Martensitik', emoji: '🔴' }, { k: 'd', label: 'Duplex', emoji: '🟣' },
];
export const FAM_ITEMS = [
  { t: '<b>304 / 304L</b><small>18Cr-8Ni, paling umum</small>', k: 'a', why: '304: austenitik serbaguna. L = karbon rendah.' },
  { t: '<b>316L</b><small>+Mo, tahan klorida lebih baik</small>', k: 'a', why: 'Mo menaikkan ketahanan pitting.' },
  { t: '<b>310</b><small>25Cr-20Ni, tahan panas</small>', k: 'a', why: 'Austenitik penuh, untuk suhu tinggi.' },
  { t: '<b>321 / 347</b><small>distabilkan Ti / Nb</small>', k: 'a', why: 'Ti/Nb mengikat karbon → tahan sensitisasi.' },
  { t: '<b>430</b><small>17Cr, magnetis</small>', k: 'f', why: 'Feritik: magnetis, untuk peralatan dapur, trim.' },
  { t: '<b>409</b><small>11Cr, knalpot</small>', k: 'f', why: 'Feritik ekonomis untuk sistem gas buang.' },
  { t: '<b>410</b><small>12Cr, bisa dikeraskan</small>', k: 'm', why: 'Martensitik: katup, pompa, turbin.' },
  { t: '<b>420</b><small>C lebih tinggi, pisau</small>', k: 'm', why: 'Martensitik keras untuk alat potong.' },
  { t: '<b>2205</b><small>22Cr-5Ni-3Mo-N</small>', k: 'd', why: 'Duplex: kuat & tahan SCC, populer di offshore.' },
  { t: '<b>2507</b><small>super duplex</small>', k: 'd', why: 'Super duplex: ketahanan korosi lebih tinggi.' },
];

// komposisi tipikal (contoh) untuk diagram Schaeffler
export const ALLOYS = {
  cs: { name: 'Baja karbon (S355)', C: 0.18, Mn: 1.4, Si: 0.3, Cr: 0.05, Ni: 0.05, Mo: 0, Nb: 0 },
  s304: { name: 'Stainless 304', C: 0.05, Mn: 1.5, Si: 0.5, Cr: 18.3, Ni: 8.5, Mo: 0, Nb: 0 },
  s316: { name: 'Stainless 316L', C: 0.02, Mn: 1.4, Si: 0.5, Cr: 17, Ni: 11, Mo: 2.1, Nb: 0 },
  s410: { name: 'Stainless 410', C: 0.12, Mn: 0.6, Si: 0.4, Cr: 12.5, Ni: 0.3, Mo: 0, Nb: 0 },
  d2205: { name: 'Duplex 2205', C: 0.02, Mn: 1.5, Si: 0.5, Cr: 22.5, Ni: 5.5, Mo: 3.1, Nb: 0 },
  f308: { name: 'Filler 308L', C: 0.02, Mn: 1.8, Si: 0.8, Cr: 20, Ni: 10, Mo: 0, Nb: 0 },
  f309: { name: 'Filler 309L', C: 0.02, Mn: 1.8, Si: 0.8, Cr: 23.5, Ni: 13, Mo: 0, Nb: 0 },
  f316: { name: 'Filler 316L', C: 0.02, Mn: 1.6, Si: 0.8, Cr: 18.5, Ni: 12, Mo: 2.5, Nb: 0 },
  f310: { name: 'Filler 310', C: 0.1, Mn: 1.8, Si: 0.4, Cr: 26, Ni: 21, Mo: 0, Nb: 0 },
  f2209: { name: 'Filler 2209', C: 0.02, Mn: 1.5, Si: 0.5, Cr: 22.8, Ni: 8.8, Mo: 3.1, Nb: 0 },
  fer70: { name: 'Filler ER70S-6 (baja karbon)', C: 0.08, Mn: 1.5, Si: 0.9, Cr: 0, Ni: 0, Mo: 0, Nb: 0 },
};

const q = (q_, o, a, why) => ({ q: q_, o, a, why });
export const MASALAH = [
  q('HAZ las 304 (bukan L) terkorosi di batas butir setelah dipakai di larutan asam. Penyebab…', ['Sensitisasi (karbida krom di batas butir)', 'Hidrogen', 'Kurang arus', 'Spatter'], 0, 'Pakai 304L/316L, grade stabil (321/347), atau kontrol heat input & interpass.'),
  q('Las 310 (austenitik penuh) retak di garis tengah saat membeku. Penyebab utama…', ['Tidak ada ferit sehingga rawan retak panas', 'Preheat kurang', 'Hidrogen', 'Kawat lembap'], 0, 'Sedikit ferit (±3–10 FN) mengikat S/P dan mencegah retak panas; logam penuh austenit perlu kontrol ketat.'),
  q('Stainless dan baja karbon digerinda dengan batu gerinda yang sama. Beberapa minggu kemudian ada bintik karat di stainless. Penyebab…', ['Kontaminasi besi dari alat bersama', 'Sensitisasi', 'Fasa sigma', 'Kavitasi'], 0, 'Gunakan alat khusus stainless (sikat SS, batu gerinda bebas besi), lalu pickling/passivasi bila perlu.'),
  q('Pelat stainless tipis melengkung lebih parah dari baja karbon setelah dilas. Kenapa?', ['Muai panas lebih besar & konduktivitas lebih rendah', 'Lebih lunak', 'Kurang Cr', 'Elektroda salah'], 0, 'Gunakan heat input rendah, jig, urutan las, tack lebih rapat.'),
  q('Root pipa stainless TIG berwarna hitam berkerak. Penyebab…', ['Purging argon tidak memadai', 'Arus terlalu rendah', 'Material salah', 'Hidrogen'], 0, ''),
  q('Duplex 2205 dilas dengan heat input sangat rendah & pendinginan cepat. Risikonya…', ['Ferit terlalu tinggi, ketangguhan & ketahanan korosi turun', 'Austenit 100%', 'Tidak ada', 'Sigma pasti terbentuk'], 0, 'Duplex butuh rentang heat input yang terkontrol: terlalu rendah → ferit tinggi; terlalu tinggi / terlalu lama panas → fasa sigma.'),
  q('Las 410 (martensitik) tanpa preheat & PWHT retak setelah dingin. Penyebab…', ['Martensit keras + hidrogen + tegangan (retak dingin)', 'Sensitisasi', 'Sigma', 'Retak panas'], 0, 'Martensitik perlu preheat, kontrol hidrogen, dan PWHT sesuai WPS.'),
  q('Baja karbon disambung ke 304 dengan filler 308L. Hasil yang mungkin…', ['Logam las terdilusi baja karbon bisa membentuk martensit (retak)', 'Selalu aman', 'Las jadi duplex', 'Tidak bisa dilas'], 0, 'Untuk sambungan beda logam CS–304, filler 309L umum dipakai agar tetap austenit + sedikit ferit setelah dilusi.'),
];
export const TINT = [
  ['Perak/terang, tanpa warna', true], ['Kuning muda (straw)', true], ['Kuning keemasan', null], ['Coklat kemerahan', false], ['Biru / ungu', false], ['Abu-abu kusam / hitam berkerak', false],
];
export const CRMO = [
  q('Baja P91 (9Cr-1Mo-V) umumnya membutuhkan…', ['Tanpa preheat, tanpa PWHT', 'Preheat ±200 °C & PWHT ±750 °C sesuai WPS, plus cek kekerasan', 'Hanya cat', 'Didinginkan cepat dengan air'], 1, 'Angka contoh; ikuti WPS & kode (mis. ASME B31.1/B31.3).'),
  q('Mengapa baja Cr-Mo dipakai di pipa uap/boiler?', ['Murah', 'Kekuatan pada suhu tinggi & tahan creep', 'Tidak berkarat sama sekali', 'Ringan'], 1, ''),
  q('Setelah PWHT pipa P22, inspektur sering memeriksa…', ['Warna cat', 'Rekaman suhu-waktu PWHT & kekerasan las/HAZ', 'Berat pipa', 'Panjang kabel'], 1, 'Kekerasan terlalu tinggi = PWHT tidak efektif → rawan retak.'),
  q('Elektroda untuk Cr-Mo harus…', ['Sembarang E6013', 'Komposisi sesuai (mis. E8018-B2 untuk 1¼Cr-½Mo) & low hydrogen dari oven', 'Selulosa', 'Stainless 308'], 1, ''),
  q('Preheat Cr-Mo dihentikan mendadak sebelum PWHT pada P91. Risiko…', ['Tidak ada', 'Retak dingin; banyak prosedur mensyaratkan suhu dijaga/post-heat sampai PWHT', 'Las jadi lunak', 'Fasa sigma'], 1, ''),
  q('PMI di proyek pipa Cr-Mo/stainless bertujuan…', ['Mengukur tebal', 'Memastikan material & filler tidak tertukar (komposisi benar)', 'Mengukur kekerasan', 'Mengukur DFT'], 1, ''),
];

export const QUIZ_FINAL = [
  q('Stainless steel tahan karat karena…', ['Mengandung nikel saja', 'Cr ≥ ±10,5% membentuk lapisan pasif', 'Dilapisi seng', 'Karbon tinggi'], 1, ''),
  q('Stainless austenitik (304) umumnya…', ['Sangat magnetis', 'Non-magnetis (bisa sedikit magnetis setelah cold work)', 'Bisa dikeraskan dengan quenching', 'Getas'], 1, 'Uji magnet membantu, tapi PMI lebih pasti.'),
  q('Huruf L pada 316L berarti…', ['Large', 'Karbon rendah (low carbon) untuk mengurangi sensitisasi', 'Light', 'Lead'], 1, ''),
  q('Ferit sedikit (±3–10 FN) di logam las austenitik berguna untuk…', ['Menambah magnet', 'Mencegah retak panas', 'Menambah sensitisasi', 'Mengurangi kekuatan'], 1, ''),
  q('Diagram Schaeffler memperkirakan struktur logam las dari…', ['Warna las', 'Cr ekuivalen & Ni ekuivalen (termasuk dilusi)', 'Arus las', 'Tebal pelat'], 1, ''),
  q('Filler yang umum untuk menyambung baja karbon ke 304…', ['308L', '309L', 'ER70S-6', '410'], 1, ''),
  q('Heat tint gelap (biru/hitam) pada las stainless…', ['Diterima selalu', 'Menurunkan ketahanan korosi; dibersihkan/pickling sesuai spesifikasi', 'Tanda las kuat', 'Tidak perlu diperiksa'], 1, ''),
  q('Alat gerinda untuk stainless sebaiknya…', ['Bebas dipakai bergantian dengan baja karbon', 'Khusus stainless untuk mencegah kontaminasi besi', 'Tidak penting', 'Dari kayu'], 1, ''),
  q('Fasa sigma terbentuk bila…', ['Stainless/duplex terlalu lama di suhu tinggi (±600–950 °C)', 'Didinginkan cepat', 'Dicat', 'Ditekuk dingin'], 0, ''),
  q('Martensitik 410 saat dilas perlu…', ['Tidak ada perhatian', 'Preheat, hidrogen rendah, PWHT', 'Pendinginan air', 'Filler baja karbon'], 1, ''),
  q('Kenapa duplex perlu batas heat input atas & bawah?', ['Formalitas', 'Terlalu rendah → ferit berlebih; terlalu tinggi → fasa sigma/intermetalik', 'Hanya biaya', 'Supaya cepat'], 1, ''),
  q('Baja P91 untuk pipa uap butuh…', ['Tanpa perlakuan', 'Preheat, PWHT, cek kekerasan sesuai WPS', 'Hanya cat', 'Las tanpa WPS'], 1, ''),
  q('PMI dengan XRF di lapangan digunakan untuk…', ['Mengukur tebal cat', 'Memastikan material/filler sesuai grade', 'Mengukur kekerasan', 'Mengukur kelembapan'], 1, ''),
  q('Purging pada las pipa stainless bertujuan…', ['Mendinginkan las', 'Melindungi root dari oksidasi', 'Menambah penetrasi', 'Mengurangi spatter'], 1, ''),
  q('Stainless melengkung lebih banyak dari baja karbon saat dilas karena…', ['Muai panas lebih besar, konduktivitas lebih rendah', 'Lebih keras', 'Lebih tebal', 'Ada nikel'], 0, ''),
];
