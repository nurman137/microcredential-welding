// Data modul KOR · Introduction to Corrosion + Praktikum Laju Korosi
export const BADGES_KOR = {
  sel: { ico: '🔋', name: 'Pemutus Sel', desc: 'Menghentikan korosi dengan memutus tiap unsur sel korosi.' },
  galvanik: { ico: '⚡', name: 'Pasangan Galvanik', desc: 'Mencoba minimal 6 pasangan logam di deret galvanik.' },
  jenis: { ico: '🧫', name: 'Kenal Jenis Korosi', desc: 'Benar ≥ 80% di ronde jenis korosi.' },
  h1: { ico: '🎗️', name: 'Lulus Hari 1', desc: 'Skor kuis Hari 1 ≥ 80.' },
  hunt: { ico: '🔦', name: 'Pemburu Titik Korosi', desc: 'Menemukan semua titik rawan korosi di struktur.' },
  dft: { ico: '🎨', name: 'Inspektur Cat', desc: 'Benar di minimal 4 dari 5 area pengukuran DFT.' },
  h2: { ico: '🎗️', name: 'Lulus Hari 2', desc: 'Skor kuis Hari 2 ≥ 80.' },
  prosedur: { ico: '🧪', name: 'Prosedur Praktikum', desc: 'Menyusun langkah praktikum laju korosi dengan benar.' },
  laju: { ico: '📉', name: 'Penghitung Laju', desc: 'Menghitung laju korosi minimal 3 coupon di lembar data.' },
  final: { ico: '🎖️', name: 'Corrosion Aware', desc: 'Skor kuis praktikum ≥ 80.' },
};
export const RANKS_KOR = [[0, 'Trainee', '🔰'], [300, 'Rust Spotter', '🔍'], [700, 'Corrosion Inspector', '🎖️'], [1200, 'Senior Corrosion Inspector', '🏅'], [1800, 'Corrosion Master', '👑']];

export const GLOSS_KOR = {
  anoda: ['Anoda', '', 'Daerah logam yang larut/terkorosi (melepas elektron).'],
  katoda: ['Katoda', '', 'Daerah tempat reaksi reduksi (menerima elektron); tidak terkorosi.'],
  elektrolit: ['Elektrolit', '', 'Cairan penghantar ion: air laut, air hujan, embun, tanah lembap.'],
  galv: ['Korosi galvanik', '', 'Korosi yang dipercepat karena dua logam berbeda terhubung dalam elektrolit.'],
  pitting: ['Pitting', 'korosi sumuran', 'Lubang kecil yang dalam; berbahaya karena sulit terlihat dan cepat menembus.'],
  crevice: ['Crevice', 'korosi celah', 'Korosi di celah sempit tempat air terperangkap (di bawah gasket, sambungan lap, las intermittent).'],
  ig: ['Intergranular', '', 'Korosi di batas butir; contohnya HAZ stainless yang tersensitisasi.'],
  cp: ['Proteksi katodik', 'cathodic protection', 'Menjadikan struktur sebagai katoda: dengan anoda korban (zinc/aluminium) atau arus paksa (ICCP).'],
  dft: ['DFT', 'dry film thickness', 'Tebal lapisan cat kering, diukur dengan gauge (µm).'],
  sa25: ['Sa 2½', '', 'Tingkat kebersihan blasting "sangat menyeluruh" menurut ISO 8501-1.'],
  mpy: ['mm/tahun', 'laju korosi', 'Kedalaman logam yang hilang per tahun. 1 mpy = 0,0254 mm/tahun.'],
};

// deret galvanik di air laut (perkiraan, V vs SCE) – nilai ilustrasi
export const GALV = [
  ['Magnesium', -1.6], ['Seng (zinc)', -1.03], ['Paduan aluminium', -0.85], ['Baja karbon', -0.65], ['Besi tuang', -0.64],
  ['Stainless 304 (aktif)', -0.5], ['Kuningan', -0.33], ['Tembaga', -0.34], ['Bronze', -0.3], ['Cu-Ni 90/10', -0.25],
  ['Stainless 316 (pasif)', -0.05], ['Titanium', 0.0], ['Grafit', 0.25],
];

// jenis korosi: skenario → jenis
export const JENIS = ['Korosi seragam', 'Korosi galvanik', 'Pitting', 'Korosi celah (crevice)', 'Intergranular', 'Stress corrosion cracking', 'Erosi-korosi', 'MIC (mikroba)'];
export const SKENARIO = [
  ['Pelat dek tanpa cat berkarat merata di seluruh permukaan.', 0],
  ['Baut stainless pada pelat aluminium di kapal: aluminium di sekitar baut habis termakan.', 1],
  ['Pipa stainless di air laut tampak mulus, tapi ada lubang-lubang kecil yang dalam dan tiba-tiba bocor.', 2],
  ['Di bawah gasket flange dan di celah sambungan lap, ditemukan karat parah sementara bagian lain baik.', 3],
  ['HAZ las stainless 304 yang tidak dipilih "L" terkorosi di sepanjang batas butir setelah beberapa bulan di lingkungan asam.', 4],
  ['Tangki stainless berisi air panas berklorida retak bercabang di daerah las yang bertegangan sisa tinggi.', 5],
  ['Siku pipa setelah pompa menipis di bagian luar belokan, permukaannya berpola aliran halus.', 6],
  ['Dasar tangki ballast berlumpur ditemukan lubang-lubang dengan endapan hitam berbau telur busuk (H₂S).', 7],
  ['Ujung las intermittent stiffener di tangki ballast berkarat di celah antar segmen.', 3],
  ['Pelat lambung baja dekat propeler bronze terkorosi lebih cepat bila anoda zinc sudah habis.', 1],
];

// titik rawan korosi pada struktur (hunt)
export const HUNT = {
  crevice: ['Celah las intermittent', 'Air & lumpur terperangkap di antara segmen las → korosi celah. Di tangki, las sering diwajibkan menerus/seal weld.'],
  trap: ['Jebakan air', 'Profil menghadap ke atas tanpa lubang drain menampung air. Desain & drain hole mencegahnya.'],
  galv: ['Kontak logam berbeda', 'Baut stainless di pelat aluminium/baja tanpa isolasi → aluminium/baja menjadi anoda.'],
  splash: ['Splash zone', 'Daerah basah-kering bergantian di garis air: korosi paling agresif di struktur laut.'],
  edge: ['Tepi tajam & las kasar', 'Cat menipis di tepi tajam, spatter & undercut. Tepi dibulatkan & las dirapikan sebelum painting.'],
  spatter: ['Spatter di bawah cat', 'Spatter yang dicat menjadi titik awal kegagalan cat dan korosi. Wajib dibersihkan sebelum blasting/painting.'],
};

const q = (q_, o, a, why) => ({ q: q_, o, a, why });
export const QUIZ_H1 = [
  q('Empat unsur yang harus ada agar korosi elektrokimia terjadi…', ['Anoda, katoda, elektrolit, jalur logam (penghantar elektron)', 'Api, udara, bahan bakar, panas', 'Asam, basa, garam, air', 'Besi, karbon, mangan, silikon'], 0, 'Putus satu unsur → korosi berhenti.'),
  q('Bagian yang terkorosi dalam sel korosi adalah…', ['Katoda', 'Anoda', 'Elektrolit', 'Semua'], 1, ''),
  q('Baja karbon dihubungkan dengan tembaga di air laut. Yang terkorosi lebih cepat…', ['Tembaga', 'Baja karbon', 'Keduanya sama', 'Tidak ada'], 1, 'Baja lebih anodik (lebih negatif) di deret galvanik.'),
  q('Kombinasi luas yang paling buruk pada pasangan galvanik…', ['Anoda besar, katoda kecil', 'Anoda kecil, katoda besar', 'Sama besar', 'Tidak berpengaruh'], 1, 'Arus terkonsentrasi di anoda kecil → cepat habis (mis. paku baja di pelat tembaga).'),
  q('Pitting berbahaya karena…', ['Mudah terlihat', 'Kecil di permukaan tapi dalam dan bisa menembus tiba-tiba', 'Selalu merata', 'Hanya di aluminium'], 1, ''),
  q('Anoda zinc dipasang pada lambung kapal karena zinc…', ['Lebih mulia dari baja', 'Lebih anodik dari baja sehingga dikorbankan', 'Lebih ringan', 'Lebih murah dari cat'], 1, ''),
  q('Korosi celah sering ditemukan pada…', ['Permukaan terbuka yang mudah kering', 'Celah sempit: bawah gasket, sambungan lap, las intermittent', 'Udara kering', 'Pelat yang dicat sempurna'], 1, ''),
  q('Air laut menjadi elektrolit yang agresif karena…', ['Berwarna biru', 'Mengandung ion klorida & oksigen terlarut, konduktif', 'Dingin', 'Asin saja tidak berpengaruh'], 1, ''),
  q('Stainless steel tahan korosi karena…', ['Dilapisi cat', 'Membentuk lapisan pasif oksida kromium yang tipis', 'Tidak mengandung besi', 'Lebih tebal'], 1, 'Lapisan pasif bisa rusak oleh klorida, heat tint, kontaminasi besi.'),
  q('Erosi-korosi paling mungkin terjadi pada…', ['Pelat dek kering', 'Belokan pipa dengan aliran cepat/berpasir', 'Tangki kosong', 'Baut kering'], 1, ''),
];
export const QUIZ_H2 = [
  q('Mengapa spatter harus dibersihkan sebelum painting?', ['Supaya cantik saja', 'Cat di atas spatter tipis & mudah lepas → titik awal korosi', 'Spatter menambah kekuatan', 'Tidak perlu'], 1, ''),
  q('Heat tint (warna pelangi/gelap) pada las stainless…', ['Tidak berpengaruh', 'Mengurangi ketahanan korosi; dibersihkan (pickling/brushing) sesuai spesifikasi', 'Tanda las kuat', 'Wajib dibiarkan'], 1, ''),
  q('HAZ stainless 304 bisa terkorosi intergranular karena…', ['Sensitisasi: karbida krom terbentuk di batas butir sehingga daerah sekitarnya miskin krom', 'Terlalu dingin', 'Terlalu banyak nikel', 'Cat'], 0, 'Dicegah dengan grade L (karbon rendah), stabil (321/347), atau heat input terkontrol. Dibahas di modul SS.'),
  q('Logam las yang lebih anodik dari logam induk dapat menyebabkan…', ['Korosi preferensial di las', 'Las lebih awet', 'Tidak ada pengaruh', 'Pitting di logam induk saja'], 0, 'Pemilihan consumable harus memperhatikan kecocokan elektrokimia.'),
  q('Tingkat kebersihan blasting Sa 2½ (ISO 8501-1) artinya…', ['Dibersihkan dengan sikat tangan', 'Blasting sangat menyeluruh, hanya tersisa noda tipis', 'Tidak dibersihkan', 'Dicuci air'], 1, ''),
  q('Prinsip umum penerimaan DFT (mis. ISO 19840)…', ['Satu titik saja cukup', 'Rata-rata ≥ tebal nominal & tidak ada titik di bawah batas minimum (mis. 80% nominal)', 'Semakin tebal selalu lebih baik tanpa batas', 'Tidak perlu diukur'], 1, 'Detail tergantung standar & spesifikasi cat proyek.'),
  q('Proteksi katodik arus paksa (ICCP) memakai…', ['Anoda zinc yang dikorbankan', 'Sumber listrik DC + anoda inert', 'Cat saja', 'Las tambahan'], 1, ''),
  q('Desain yang membantu mencegah korosi…', ['Banyak celah & sudut tajam', 'Hindari celah/jebakan air, beri drain hole, las menerus di daerah basah, tepi dibulatkan', 'Las intermittent di tangki ballast', 'Baut logam berbeda tanpa isolasi'], 1, ''),
  q('Splash zone pada struktur offshore paling korosif karena…', ['Selalu kering', 'Basah-kering bergantian, oksigen melimpah, gelombang merusak cat', 'Tidak ada oksigen', 'Dingin'], 1, ''),
  q('Peran inspektur las terkait korosi…', ['Tidak ada', 'Memastikan las rapi (tanpa spatter, undercut, celah), heat tint ditangani, persiapan permukaan sesuai, dan mencatat temuan', 'Mengganti anoda', 'Mengecat ulang'], 1, ''),
];
export const QUIZ_PRAK = [
  q('Metode laju korosi di praktikum ini mengukur…', ['Perubahan warna', 'Kehilangan berat coupon selama waktu paparan', 'Kekerasan', 'Tebal cat'], 1, ''),
  q('Rumus laju korosi (mm/tahun) = 8,76 × 10⁴ × W / (A × T × D). Satuan W, A, T, D…', ['W kg, A m², T hari, D kg/m³', 'W gram, A cm², T jam, D g/cm³', 'W mg, A mm², T menit, D g/L', 'Bebas'], 1, 'Ringkasan ASTM G1/G31; cek satuan sebelum menghitung.'),
  q('Mengapa produk korosi harus dibersihkan sebelum penimbangan akhir?', ['Supaya bersih saja', 'Karat yang menempel menambah/mengacaukan massa sehingga kehilangan berat salah', 'Tidak perlu', 'Supaya lebih ringan'], 1, ''),
  q('Luas permukaan coupon pelat 50 × 25 × 3 mm (tanpa lubang) sekitar…', ['12,5 cm²', '29,5 cm²', '3,75 cm²', '50 cm²'], 1, '2(5×2,5) + 2(5×0,3) + 2(2,5×0,3) = 25 + 3 + 1,5 = 29,5 cm².'),
  q('Waktu paparan dicatat dalam…', ['Hari tanpa jam', 'Jam (dari celup sampai angkat)', 'Menit saja', 'Tidak perlu'], 1, ''),
  q('Timbangan yang tepat untuk praktikum ini…', ['Timbangan dapur 1 g', 'Timbangan analitik (mis. 0,1 mg)', 'Timbangan badan', 'Penggaris'], 1, 'Kehilangan berat sering hanya beberapa miligram.'),
  q('Coupon baja (D 7,86 g/cm³) kehilangan 0,050 g, luas 29,5 cm², 168 jam. Laju korosi sekitar…', ['0,011 mm/th', '0,112 mm/th', '1,12 mm/th', '11 mm/th'], 1, '87600 × 0,05 / (29,5 × 168 × 7,86) ≈ 0,112 mm/tahun.'),
  q('Sebelum dicelup, coupon…', ['Langsung dicelup', 'Diukur dimensi, dibersihkan/dihilangkan lemaknya, dikeringkan, ditimbang, diberi kode', 'Dicat', 'Dilas'], 1, ''),
  q('Dua coupon dari material sama memberi hasil sangat berbeda. Yang perlu dicek pertama…', ['Warna wadah', 'Kesalahan prosedur: pembersihan, penimbangan, luas, waktu, posisi coupon/kontak', 'Merek timbangan', 'Tidak perlu dicek'], 1, ''),
  q('K3 saat praktikum larutan korosif…', ['Tidak perlu APD', 'Sarung tangan, kacamata, jas lab, ventilasi, buang limbah sesuai aturan', 'Cukup masker kain', 'Mencium larutan untuk mengecek'], 1, ''),
];

export const PRAK_STEPS = [
  'Siapkan & beri kode coupon, ukur dimensi (p, l, t) dengan jangka sorong',
  'Bersihkan permukaan (amplas, hilangkan lemak), keringkan',
  'Timbang massa awal (W₀) dengan timbangan analitik',
  'Celup coupon ke larutan uji (mis. NaCl 3,5%), catat tanggal & jam',
  'Amati & foto berkala; jaga coupon tidak saling menyentuh',
  'Angkat setelah waktu uji, catat jam',
  'Bersihkan produk korosi sesuai prosedur, bilas, keringkan',
  'Timbang massa akhir (W₁), hitung laju korosi, susun laporan',
];
export const DENS = { 'Baja karbon': 7.86, 'Stainless 304': 7.94, Aluminium: 2.70, Tembaga: 8.94, 'Seng (galvanis)': 7.13 };
