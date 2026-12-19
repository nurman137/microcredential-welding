// Data modul GW1: badge, pangkat, glosarium, kuis
export const BADGES_GW1 = {
  kampuh: { ico: '✂️', name: 'Kenal Kampuh', desc: 'Menyortir jenis kampuh dengan maksimal 2 salah.' },
  anatomi: { ico: '🦴', name: 'Anatomi Groove', desc: 'Membuka semua bagian di Lab Anatomi Groove.' },
  simbol: { ico: '✍️', name: 'Pembaca Simbol Groove', desc: 'Benar ≥ 80% di ronde simbol groove.' },
  h1: { ico: '🎗️', name: 'Lulus Hari 1', desc: 'Skor kuis Hari 1 ≥ 80.' },
  fitup: { ico: '📐', name: 'Penjaga Fit-up', desc: 'Minimal 5 dari 6 sambungan dinilai sempurna di stasiun fit-up.' },
  selama: { ico: '🔥', name: 'Pengawas Proses', desc: 'Benar ≥ 80% di ronde "selama pengelasan".' },
  h2: { ico: '🎗️', name: 'Lulus Hari 2', desc: 'Skor kuis Hari 2 ≥ 80.' },
  katalog: { ico: '📚', name: 'Katalog Lengkap', desc: 'Membuka semua kartu katalog cacat butt.' },
  pemburu: { ico: '🔍', name: 'Pemburu Cacat Butt', desc: 'Benar ≥ 80% di ronde tebak cacat.' },
  hakim: { ico: '⚖️', name: 'Hakim Groove', desc: 'Semua keputusan benar di 3 coupon butt untuk satu acuan.' },
  reporter: { ico: '🗂️', name: 'Laporan VT', desc: 'Mencetak/menyimpan laporan inspeksi visual.' },
  arena100: { ico: '💯', name: 'Sempurna di Arena', desc: 'Satu sesi Arena butt dengan akurasi 100% (min. 10 keputusan).' },
  arenapro: { ico: '🎲', name: 'Arena Pro', desc: 'Skor satu sesi Arena ≥ 2500.' },
  final: { ico: '🎖️', name: 'Groove Inspector', desc: 'Skor kuis akhir GW1 ≥ 80.' },
};
export const RANKS_GW1 = [[0, 'Trainee', '🔰'], [400, 'Groove Spotter', '🔍'], [900, 'Groove Inspector', '🎖️'], [1500, 'Senior Groove Inspector', '🏅'], [2400, 'Groove Master', '👑']];

export const GLOSS_GW1 = {
  groove: ['Groove / kampuh', 'groove weld', 'Las yang mengisi alur (kampuh) di antara dua pelat yang sebidang atau bersudut.'],
  cjp: ['CJP', 'Complete Joint Penetration', 'Las menembus & menyatu penuh di seluruh tebal sambungan.'],
  pjp: ['PJP', 'Partial Joint Penetration', 'Las hanya sebagian tebal; ukuran las (throat efektif) ditentukan di gambar.'],
  rootface: ['Root face (land)', '', 'Bagian tegak di ujung bevel yang tidak dimiringkan.'],
  gap: ['Root opening / gap', 'celah root', 'Jarak antar pelat di sisi root saat fit-up.'],
  bevel: ['Bevel', '', 'Kemiringan ujung pelat. Sudut groove V = 2 × sudut bevel.'],
  hilo: ['Hi-lo', 'misalignment', 'Beda tinggi permukaan dua pelat yang disambung.'],
  reinf: ['Reinforcement', 'logam las berlebih', 'Logam las di atas permukaan pelat (cap) atau menonjol di sisi root.'],
  gouge: ['Back gouging', '', 'Membuang logam di sisi belakang root (gerinda/arc-air) sampai logam sehat sebelum las sisi kedua.'],
  tab: ['Run-on / run-off tab', 'end tab', 'Pelat tambahan di ujung sambungan supaya awal & akhir las berada di luar benda kerja, lalu dipotong.'],
  backing: ['Backing', '', 'Penahan di sisi root (strip baja, keramik, gas) supaya root terbentuk baik.'],
  vt: ['VT', 'Visual Testing', 'Inspeksi visual: metode NDT paling dasar dan paling banyak dipakai.'],
  ncr: ['NCR', 'Non-Conformance Report', 'Laporan ketidaksesuaian dan tindak lanjutnya.'],
};

const q = (q_, o, a, why) => ({ q: q_, o, a, why });

export const SELAMA = [
  q('Sebelum las sisi kedua kampuh X, root sisi pertama harus…', ['Langsung dilas', 'Di-back gouging sampai logam sehat, lalu diperiksa (VT, PT/MT bila diminta)', 'Dicat', 'Didinginkan dengan air'], 1, 'Back gouging membuang root yang mungkin tidak menyatu/berslag.'),
  q('Alur hasil back gouging berbentuk sempit & dalam dengan sisa slag. Kamu…', ['Lanjut las', 'Minta gerinda dirapikan (profil U yang bisa dilas) & dibersihkan, lalu cek ulang', 'Abaikan', 'Isi dengan dempul'], 1, 'Alur gouging harus cukup lebar untuk dilas dan bersih.'),
  q('Preheat 75 °C diminta WPS. Cara cek yang umum…', ['Dirasa dengan tangan', 'Temperature indicating crayon / termometer kontak di jarak tertentu dari kampuh', 'Ditanya ke welder', 'Tidak perlu'], 1, 'Ukur pada jarak yang ditentukan prosedur, sebelum busur dinyalakan.'),
  q('Interpass temperature melewati batas maksimum WPS. Langkah…', ['Lanjut saja', 'Tunggu sampai turun ke rentang WPS sebelum pass berikutnya', 'Siram air', 'Naikkan arus'], 1, 'Interpass terlalu tinggi bisa menurunkan ketangguhan & memperlebar HAZ.'),
  q('Slag di antara pass tidak dibersihkan. Risiko…', ['Tidak ada', 'Inklusi slag & lack of fusion di dalam las', 'Las lebih kuat', 'Warna lebih bagus'], 1, 'Pembersihan antar pass wajib, terutama SMAW/FCAW.'),
  q('Fungsi run-on/run-off tab pada butt pelat…', ['Hiasan', 'Memindahkan awal & akhir las (yang rawan cacat) ke luar sambungan', 'Menambah kekuatan', 'Tempat welder istirahat'], 1, 'Setelah selesai, tab dipotong dan ujungnya dirapikan.'),
  q('Tack weld di kampuh retak. Yang benar…', ['Dilas di atasnya', 'Tack yang retak dibuang, lalu di-tack ulang oleh welder terkualifikasi sesuai WPS', 'Biarkan', 'Tambah tack di sebelahnya'], 1, 'Tack ikut menjadi bagian las akhir.'),
  q('Backing keramik dipakai di sisi root. Setelah las…', ['Dibiarkan menempel', 'Dilepas, lalu root diperiksa visual', 'Dicat', 'Digerinda bersama las'], 1, 'Backing keramik bukan bagian sambungan; root di baliknya harus dicek.'),
  q('Pelat butt terlihat "melipat" (distorsi sudut) setelah las satu sisi. Pencegahan umum…', ['Las lebih cepat saja', 'Pre-setting (pelat diberi sudut awal berlawanan), urutan las seimbang, jig/strongback', 'Tambah reinforcement', 'Tidak bisa dicegah'], 1, 'Distorsi sudut bisa dikompensasi sejak fit-up.'),
  q('Welder mengubah arus jauh di atas rentang WPS "biar cepat". Inspektur…', ['Diam', 'Hentikan & ingatkan: parameter harus dalam rentang WPS; catat bila perlu', 'Ikut membantu', 'Laporkan ke HRD'], 1, 'Parameter di luar WPS = pekerjaan tidak sesuai prosedur.'),
];

export const QUIZ_H1 = [
  q('Single V dengan sudut groove 60°. Sudut bevel tiap pelat…', ['60°', '30°', '45°', '120°'], 1, 'Sudut groove = 2 × sudut bevel.'),
  q('Fungsi utama root face (land)…', ['Hiasan', 'Menahan root supaya tidak jebol (burn-through)', 'Mempercepat las', 'Tempat simbol'], 1, 'Root face terlalu tebal → tidak tembus; terlalu tipis → jebol.'),
  q('Celah root terlalu sempit cenderung menyebabkan…', ['Burn-through', 'Root tidak tembus', 'Reinforcement berlebih', 'Spatter'], 1, 'Logam las tidak bisa mencapai/menembus root.'),
  q('CJP artinya…', ['Las hanya di permukaan', 'Penetrasi & fusi penuh di seluruh tebal sambungan', 'Las sudut', 'Las titik'], 1, 'Complete Joint Penetration.'),
  q('Pelat 25 mm lebih sering memakai kampuh X dibanding V karena…', ['Lebih mudah dibuat', 'Logam las lebih sedikit & distorsi lebih seimbang', 'Tidak perlu back gouging', 'Lebih cantik'], 1, 'Tapi kampuh X perlu akses dua sisi dan back gouging.'),
  q('Simbol groove AWS berada <b>di atas</b> garis referensi. Kampuh ada di…', ['Sisi panah', 'Sisi lain', 'Kedua sisi', 'Lapangan'], 1, 'AWS: bawah = sisi panah, atas = sisi lain.'),
  q('Pada simbol groove AWS, angka <b>di dalam</b> simbol V adalah…', ['Sudut groove', 'Celah root', 'Tebal pelat', 'Panjang las'], 1, 'Sudut ditulis di luar simbol.'),
  q('Simbol single bevel: panah harus menunjuk…', ['Pelat yang tidak dibevel', 'Pelat yang dibevel', 'Bebas', 'Ke welder'], 1, 'Untuk bevel/J, panah menunjuk anggota yang dipersiapkan (dibevel).'),
  q('Logam las per meter paling besar dipengaruhi…', ['Warna elektroda', 'Sudut groove, tebal pelat, dan celah', 'Merek mesin', 'Panjang kabel'], 1, 'Luas groove naik cepat dengan sudut & tebal.'),
  q('Reinforcement cap diukur…', ['Dari root', 'Dari permukaan pelat di sebelahnya sampai titik tertinggi muka las', 'Dari tengah pelat', 'Tidak perlu'], 1, 'Pakai welding gauge / bridge cam.'),
];

export const QUIZ_H2 = [
  q('Hold point "fit-up" di ITP artinya…', ['Boleh lanjut kapan saja', 'Welder tidak boleh mulai sebelum fit-up diperiksa & dilepas inspektur', 'Hanya dicatat', 'Klien diundang tapi tidak wajib'], 1, 'Hold = berhenti sampai release.'),
  q('Alat yang tepat untuk mengukur celah root…', ['Bevel protractor', 'Taper gauge / feeler', 'Lux meter', 'Termometer'], 1, 'Taper gauge diselipkan ke celah, baca skalanya.'),
  q('Hi-lo 1,6 mm pada pelat 10 mm, acuan AWS (≤ 10% t, maks 3 mm)…', ['OK', 'Melebihi 1,0 mm → perbaiki fit-up sebelum dilas', 'OK bila dilas pelan', 'Tidak diatur'], 1, 'Lebih murah diperbaiki saat fit-up daripada setelah dilas.'),
  q('Sudut groove terukur 48°, WPS 55–70°. Keputusan…', ['Lanjut', 'Tahan: perbaiki bevel sampai dalam rentang WPS', 'Tambah arus', 'Ganti welder'], 1, 'Sudut terlalu kecil menyulitkan fusi dinding & root.'),
  q('Tujuan back gouging…', ['Mempercantik', 'Membuang root sisi pertama sampai logam sehat sebelum las sisi kedua', 'Mengurangi biaya', 'Mempercepat pendinginan'], 1, ''),
  q('Run-on/run-off tab dipotong setelah las. Ujung sambungan lalu…', ['Dibiarkan kasar', 'Dirapikan & diperiksa (VT, bila perlu PT/MT)', 'Dicat langsung', 'Dilas lagi'], 1, ''),
  q('Preheat diukur…', ['Setelah las selesai', 'Sebelum mulai las, pada jarak yang ditentukan dari kampuh', 'Hanya di tengah pelat', 'Tidak perlu'], 1, ''),
  q('Slag tertinggal di antara pass bisa menjadi…', ['Undercut', 'Inklusi slag', 'Spatter', 'Arc strike'], 1, ''),
  q('Root pass sudah dilas dari satu sisi dengan backing keramik. Yang diperiksa setelah backing dilepas…', ['Tidak ada', 'Profil root: penetrasi berlebih, cekung, tidak tembus, retak', 'Warna cat', 'Panjang kabel'], 1, ''),
  q('Welder memakai elektroda dari kotak terbuka di lantai (low hydrogen). Kamu…', ['Biarkan', 'Ingatkan: elektroda low hydrogen harus dari oven/holding sesuai ketentuan', 'Pakai juga', 'Catat besok'], 1, 'Elektroda lembap → porositas & retak hidrogen.'),
];

export const QUIZ_FINAL = [
  q('Reinforcement 2,5 mm pada butt, acuan AWS (≤ 3 mm)…', ['Accept', 'Reject', 'Tidak diatur', 'Tergantung warna'], 0, 'AWS profil: reinforcement ≤ 3 mm.'),
  q('Underfill 0,5 mm pendek, acuan AWS…', ['Accept', 'Reject: groove kurang terisi termasuk profil tidak dapat diterima', 'Accept bila pendek', 'Tidak diatur'], 1, ''),
  q('Hi-lo 1,0 mm pada pelat 12 mm, acuan AWS…', ['Accept (batas 1,2 mm)', 'Reject', 'Tidak diatur', 'Accept hanya bila dicat'], 0, '10% × 12 = 1,2 mm.'),
  q('Undercut 0,5 mm, butt tegak lurus tegangan tarik pada anggota utama, AWS beban siklik…', ['Accept', 'Reject (batas 0,25 mm)', 'Tidak diatur', 'Accept bila < 10 mm'], 1, ''),
  q('Satu pori permukaan pada butt CJP tegak lurus tegangan tarik, AWS…', ['Accept', 'Reject: tidak boleh ada porositas terlihat', 'Accept bila < 1 mm', 'Tidak diatur'], 1, ''),
  q('Crater crack 2 mm, acuan ISO 5817 level D…', ['Reject', 'Accept (hanya level D)', 'Tidak diatur', 'Selalu repair'], 1, 'Crater crack (104) boleh di D; tidak boleh di B & C.'),
  q('Retak memanjang 5 mm di tengah las, ISO 5817 level D…', ['Accept', 'Reject (retak tidak boleh di semua level)', 'Accept bila pendek', 'Tidak diatur'], 1, ''),
  q('Root tidak tembus pada sambungan CJP, AWS…', ['Accept', 'Reject: CJP wajib tembus & menyatu penuh', 'Tidak diatur', 'Accept bila < 25 mm'], 1, ''),
  q('Penetrasi berlebih 3,6 mm, lebar root 5 mm, ISO 5817 level B (h ≤ 1 + 0,2b, maks 3)…', ['Accept', 'Reject (batas 2 mm)', 'Tidak diatur', 'Accept bila dicat'], 1, '1 + 0,2 × 5 = 2 mm.'),
  q('Lack of fusion di dinding groove umumnya terdeteksi dengan…', ['VT saja', 'UT atau RT', 'Lux meter', 'Penggaris'], 1, 'VT mencegahnya lewat kontrol proses.'),
  q('Burn-through ditemukan. Disposisi umum…', ['Use-as-is', 'Repair sesuai prosedur lalu inspeksi ulang', 'Dicat', 'Dibiarkan'], 1, ''),
  q('Mengapa hi-lo sebaiknya dicek saat fit-up?', ['Formalitas', 'Memperbaikinya sebelum dilas jauh lebih mudah & murah', 'Tidak bisa diukur setelah las', 'Supaya welder senang'], 1, ''),
  q('Laporan VT butt memuat…', ['Nama welder saja', 'Identitas sambungan/WPS/welder, acuan, lokasi, jenis & ukuran temuan (muka & root), keputusan, tanda tangan', 'Foto saja', 'Harga'], 1, ''),
  q('Satu temuan reject pada sambungan. Status…', ['Accept', 'Reject → NCR → repair → inspeksi ulang', 'Setengah', 'Tunda'], 1, ''),
  q('Reinforcement 3,4 mm, lebar muka 16 mm, ISO 5817 level C (h ≤ 1 + 0,15b, maks 7)…', ['Accept (batas 3,4 mm)', 'Reject', 'Tidak diatur', 'Accept hanya di D'], 0, '1 + 0,15 × 16 = 3,4 mm → tepat di batas, diterima. AWS (≤ 3 mm) justru menolak!'),
];
