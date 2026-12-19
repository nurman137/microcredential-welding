// Data modul FW1: badge, pangkat, glosarium, kuis
export const BADGES_FW1 = {
  anatomi: { ico: '🦴', name: 'Anatomi Fillet', desc: 'Membuka semua bagian penampang di Lab Penampang.' },
  penampang: { ico: '🧪', name: 'Lab Penampang', desc: 'Menyelesaikan 5 tantangan Lab Penampang.' },
  sambungan: { ico: '🔩', name: 'Kenal Sambungan', desc: 'Menyortir jenis sambungan dengan maksimal 2 salah.' },
  konverter: { ico: '🔄', name: 'Konverter a↔z', desc: 'Benar ≥ 80% di ronde a↔z.' },
  h1: { ico: '🎗️', name: 'Lulus Hari 1', desc: 'Skor kuis Hari 1 ≥ 80.' },
  simbol: { ico: '✍️', name: 'Penerjemah Simbol', desc: 'Benar ≥ 80% di ronde baca simbol.' },
  presisi: { ico: '📐', name: 'Tangan Presisi', desc: 'Minimal 5 dari 6 ronde range ukur tanpa salah langkah.' },
  h2: { ico: '🎗️', name: 'Lulus Hari 2', desc: 'Skor kuis Hari 2 ≥ 80.' },
  katalog: { ico: '📚', name: 'Katalog Lengkap', desc: 'Membuka semua kartu katalog cacat fillet.' },
  pemburu: { ico: '🔍', name: 'Pemburu Cacat', desc: 'Benar ≥ 80% di ronde tebak cacat.' },
  hakim: { ico: '⚖️', name: 'Hakim Fillet', desc: 'Semua keputusan benar di 3 coupon 3D untuk satu acuan.' },
  reporter: { ico: '🗂️', name: 'Laporan VT', desc: 'Mencetak/menyimpan laporan inspeksi visual.' },
  arena100: { ico: '💯', name: 'Sempurna di Arena', desc: 'Satu sesi Arena fillet dengan akurasi 100% (min. 10 keputusan).' },
  arenapro: { ico: '🎲', name: 'Arena Pro', desc: 'Skor satu sesi Arena ≥ 2500.' },
  final: { ico: '🎖️', name: 'Fillet Inspector', desc: 'Skor kuis akhir FW1 ≥ 80.' },
};
export const RANKS_FW1 = [[0, 'Trainee', '🔰'], [400, 'Fillet Spotter', '🔍'], [900, 'Fillet Inspector', '🎖️'], [1500, 'Senior Fillet Inspector', '🏅'], [2400, 'Fillet Master', '👑']];

export const GLOSS_FW1 = {
  toe: ['Toe', 'weld toe', 'Garis pertemuan muka las dengan permukaan logam induk. Tempat undercut & overlap muncul.'],
  root: ['Root', 'weld root', 'Titik terdalam sambungan, tempat dua plat bertemu. Tidak terlihat dari luar pada fillet.'],
  leg: ['Leg / kaki (z)', 'leg length', 'Jarak dari root ke toe di sepanjang permukaan plat. AWS memakai ukuran kaki sebagai ukuran fillet.'],
  throat: ['Throat / leher (a)', 'throat thickness', 'Jarak terpendek dari root ke muka (teoretis: ke garis toe–toe). ISO memakai a sebagai ukuran fillet. Kekuatan fillet dihitung dari throat.'],
  face: ['Face / muka las', 'weld face', 'Permukaan luar las yang terlihat: rata, cembung, atau cekung.'],
  convex: ['Konveksitas', 'convexity', 'Tinggi gembungan muka las di atas garis lurus toe–toe.'],
  concave: ['Konkavitas', 'concavity', 'Kedalaman cekungan muka las di bawah garis toe–toe. Las cekung berisiko throat kurang.'],
  inter: ['Intermittent', 'las putus-putus', 'Las yang dibuat per segmen dengan jarak tertentu, bukan menerus.'],
  pitch: ['Pitch', '', 'Jarak pusat segmen ke pusat segmen berikutnya pada las intermittent (cara AWS).'],
  fusion: ['Fusion line', 'garis fusi', 'Batas antara logam las dan logam induk yang ikut mencair.'],
  haz: ['HAZ', 'heat affected zone', 'Daerah logam induk yang tidak mencair tapi struktur mikronya berubah karena panas las.'],
  vt: ['VT', 'Visual Testing', 'Inspeksi visual: metode NDT paling dasar dan paling banyak dipakai.'],
  lux: ['lx (lux)', 'Satuan iluminasi', 'Ukuran terang cahaya yang jatuh ke permukaan. Diukur pakai lux meter.'],
  ncr: ['NCR', 'Non-Conformance Report', 'Laporan ketidaksesuaian: mencatat temuan yang tidak memenuhi syarat dan tindak lanjutnya.'],
};

const q = (q_, o, a, why) => ({ q: q_, o, a, why });

export const QUIZ_H1 = [
  q('Bagian las fillet yang dipakai untuk menghitung kekuatan las adalah…', ['Kaki (leg)', 'Throat (leher)', 'Toe', 'Lebar muka'], 1, 'Beban fillet harus melewati bidang leher, penampang terkecil logam las. Luas efektif = throat × panjang las.'),
  q('"Toe" pada las fillet adalah…', ['Titik terdalam sambungan', 'Garis pertemuan muka las dengan permukaan plat', 'Ujung elektroda', 'Bagian tengah muka las'], 1, 'Ada dua toe. Di toe-lah undercut dan overlap biasanya ditemukan.'),
  q('Gambar ISO menulis <b>a5</b> untuk fillet sama kaki. Ukuran kakinya sekitar…', ['3,5 mm', '5 mm', '7,1 mm', '10 mm'], 2, 'z = a × √2 = 5 × 1,414 ≈ 7,1 mm.'),
  q('Gambar AWS menulis fillet <b>8 mm</b>. Artinya…', ['Throat 8 mm', 'Ukuran kaki 8 mm', 'Panjang las 8 mm', 'Lebar muka 8 mm'], 1, 'AWS menyatakan ukuran fillet sebagai ukuran kaki (leg size). Throat-nya ≈ 8 × 0,707 ≈ 5,7 mm.'),
  q('Fillet dengan kaki z₁ = 10 mm dan z₂ = 6 mm. Ukuran fillet yang dilaporkan adalah…', ['10 mm', '8 mm (rata-rata)', '6 mm (kaki terkecil)', '16 mm'], 2, 'Ukuran fillet ditentukan oleh segitiga terbesar yang muat di penampang, jadi dibatasi kaki terkecil.'),
  q('Las fillet bermuka <b>cekung</b>. Kakinya terlihat 10 mm. Yang benar…', ['Pasti fillet 10 mm', 'Throat bisa lebih tipis dari 0,707 × 10; harus diukur throat-nya', 'Cekung selalu ditolak', 'Cekung tidak perlu diukur'], 1, 'Pada muka cekung, kaki bisa menipu. Ukur dengan sisi throat fillet gauge.'),
  q('Dua plat ditumpuk lalu ujung plat atas dilas ke plat bawah. Ini sambungan…', ['T-joint', 'Butt joint', 'Lap joint', 'Edge joint'], 2, 'Lap joint: plat bertumpuk. Kaki vertikal fillet dibatasi tebal plat atas.'),
  q('Fillet sama kaki z = 10 mm, muka rata. Lebar mukanya (toe ke toe) sekitar…', ['7,1 mm', '10 mm', '14,1 mm', '20 mm'], 2, 'b = z × √2 ≈ 14,1 mm. Lebar muka dipakai di rumus batas konveksitas.'),
  q('Root yang tidak menyatu pada fillet umumnya…', ['Langsung terlihat saat VT', 'Tidak terlihat saat VT; dicek dengan makro etsa atau fillet break test', 'Selalu terlihat sebagai undercut', 'Hanya terlihat dengan lux meter'], 1, 'VT hanya melihat permukaan. Cacat di root fillet perlu uji makro/break atau UT.'),
  q('Penetrasi yang melewati root (deep penetration) dalam sistem ISO ditulis dengan simbol…', ['z', 'a', 's', 'b'], 2, 's = throat termasuk penetrasi. Hanya boleh dipakai bila prosedur membuktikan penetrasinya.'),
];

export const QUIZ_H2 = [
  q('Simbol AWS: segitiga fillet berada <b>di bawah</b> garis referensi. Las ada di…', ['Sisi panah', 'Sisi lain', 'Kedua sisi', 'Tidak ada las'], 0, 'AWS A2.4: bawah garis = sisi panah, atas garis = sisi lain.'),
  q('Simbol ISO 2553 (sistem A): segitiga menempel di <b>garis putus-putus</b>. Las ada di…', ['Sisi panah', 'Sisi lain', 'Kedua sisi', 'Di lapangan'], 1, 'Garis utuh = sisi panah, garis putus-putus (identification line) = sisi lain.'),
  q('AWS menulis <b>50-150</b> di kanan simbol fillet. Artinya…', ['Panjang 50, celah 150', 'Panjang segmen 50 mm, pitch 150 mm (pusat ke pusat)', 'Ukuran 50 mm, panjang 150 mm', 'Ada 50 segmen'], 1, 'Format AWS: panjang-pitch. Pitch diukur dari pusat segmen ke pusat segmen berikutnya.'),
  q('ISO menulis <b>4 × 50 (100)</b>. Artinya…', ['4 mm × 50 mm, pitch 100', '4 segmen @ 50 mm, celah 100 mm antar segmen', 'Ukuran a4, panjang 50, total 100', 'Segmen 100 mm'], 1, 'Format ISO: n × l (e). e adalah jarak celah antar segmen, BUKAN pusat ke pusat.'),
  q('Lingkaran kecil di pertemuan garis panah dan garis referensi artinya…', ['Las titik', 'Las keliling penuh (all-around)', 'Las di lapangan', 'Gerinda rata'], 1, 'Lingkaran = all-around, misalnya keliling pipa yang menembus plat.'),
  q('Bendera kecil di pertemuan garis panah dan garis referensi artinya…', ['Las di lapangan / lokasi pemasangan', 'Las wajib di-NDT', 'Las diperiksa klien', 'Las sementara'], 0, 'Field weld: dikerjakan di lokasi pemasangan, bukan di bengkel.'),
  q('Menurut ISO 17637, iluminasi minimum permukaan untuk inspeksi visual adalah…', ['50 lx', '150 lx', '350 lx', '2000 lx'], 2, 'Minimum 350 lx, disarankan 500 lx. Mata ≤ 600 mm dari permukaan, sudut pandang ≥ 30°.'),
  q('Profil fillet <b>cembung</b>. Sisi fillet gauge yang dipakai…', ['Sisi throat', 'Sisi kaki (leg)', 'Bridge cam saja', 'Tidak perlu gauge'], 1, 'Cembung/rata → ukur kaki. Cekung → ukur throat.'),
  q('Saat mengukur sisi kaki, bilah gauge 8 mm meninggalkan celah sebelum toe. Artinya…', ['Kaki las > 8 mm', 'Kaki las < 8 mm, coba bilah lebih kecil', 'Gauge rusak', 'Las pasti diterima'], 1, 'Ujung bilah melewati toe → bilah kepanjangan → kaki lebih kecil dari 8 mm.'),
  q('Sebelum dipakai, alat ukur (gauge) inspektur harus…', ['Dicat ulang', 'Dalam kondisi baik dan terkontrol/terkalibrasi sesuai sistem mutu', 'Dipinjam dari welder', 'Diganti setiap hari'], 1, 'Hasil ukur dari alat yang aus atau tidak terkontrol tidak bisa dipertanggungjawabkan.'),
];

export const QUIZ_FINAL = [
  q('Overlap pada fillet, acuan AWS D1.1…', ['Diterima bila < 2 mm', 'Tidak diterima (profil tidak dapat diterima)', 'Diterima di beban statis', 'Tergantung warna'], 1, 'AWS memasukkan overlap ke profil yang tidak dapat diterima.'),
  q('Retak memanjang 3 mm di muka fillet, acuan ISO 5817 level D…', ['Diterima, level D longgar', 'Ditolak, retak tidak diizinkan di semua level', 'Diterima bila < 5 mm', 'Cukup digerinda tanpa laporan'], 1, 'Crack (100) tidak diizinkan di semua level. Yang boleh di D hanya crater crack (104).'),
  q('Cara mendeteksi root tidak menyatu pada fillet…', ['Lux meter', 'Makro etsa atau fillet break test', 'Hanya melihat muka las', 'Mengukur kaki'], 1, 'Cacat di root fillet tidak terlihat saat VT.'),
  q('Penyebab paling umum undercut…', ['Arus terlalu rendah', 'Arus/tegangan terlalu tinggi atau sudut elektroda salah', 'Plat terlalu tebal', 'Elektroda terlalu kering'], 1, 'Panas berlebih di toe + sudut salah → logam induk termakan tanpa terisi.'),
  q('Penyebab paling umum porositas…', ['Elektroda lembap, gas pelindung terganggu angin, permukaan kotor', 'Arus terlalu tinggi saja', 'Plat terlalu tipis', 'Gauge rusak'], 0, 'Sumber gas: uap air, kontaminan, atau perlindungan gas yang hilang.'),
  q('Undercut 0,8 mm pada web 10 mm, acuan <b>AWS D1.1 statis</b>…', ['Accept (≤ 1 mm)', 'Reject', 'Tidak diatur', 'Accept hanya bila panjang < 10 mm'], 0, 'AWS statis: ≤ 1 mm untuk material < 25 mm.'),
  q('Undercut 0,8 mm pada web 10 mm, acuan <b>ISO 5817 level C</b>…', ['Accept', 'Reject (batas 0,1t, maks 0,5 mm)', 'Tidak diatur', 'Accept bila dicat'], 1, 'ISO C: h ≤ 0,1·t, maksimum 0,5 mm → 0,8 mm ditolak.'),
  q('Fillet gambar 8 mm, terukur 6,5 mm sepanjang 12,5% panjang las. Acuan AWS statis…', ['Accept, kurang 1,5 mm masih dalam batas 3 mm', 'Reject, karena bagian undersize lebih dari 10% panjang las', 'Accept, karena hanya sebagian', 'Tidak perlu dicek'], 1, 'AWS: underrun boleh sampai batas tertentu ASALKAN ≤ 10% panjang las.'),
  q('Spatter di sekitar las. Siapa yang menentukan boleh/tidaknya?', ['Selalu ditolak', 'Selalu diterima', 'Spesifikasi proyek (mis. sebelum painting harus bersih)', 'Welder'], 2, 'Code umumnya tidak memberi angka spatter; spesifikasi proyek yang mengatur.'),
  q('Ditemukan arc strike di plat. Menurut AWS…', ['Dibiarkan saja', 'Harus ditangani: digerinda halus lalu diperiksa (mis. retak)', 'Dicat supaya tidak kelihatan', 'Hanya dicatat'], 1, 'Arc strike bisa menyebabkan titik keras atau retak mikro.'),
  q('Fillet dibuat jauh lebih besar dari gambar. Pernyataan yang benar…', ['Selalu lebih baik', 'Bisa bermasalah: distorsi, tegangan sisa, biaya; ISO 5817 membatasi throat berlebih di level B & C', 'Tidak pernah dicek', 'Wajib reject'], 1, 'Makin besar bukan berarti makin baik.'),
  q('Laporan VT fillet minimal memuat…', ['Nama welder saja', 'Identitas benda uji/WPS/welder, acuan, lokasi, jenis & ukuran temuan, keputusan, tanda tangan inspektur', 'Foto saja', 'Harga material'], 1, 'Laporan harus bisa ditelusuri dan dipertanggungjawabkan.'),
  q('Satu temuan di sambungan ditolak, temuan lain diterima. Status sambungan…', ['Accept', 'Reject: NCR, repair sesuai prosedur, lalu inspeksi ulang', 'Setengah accept', 'Diserahkan ke welder'], 1, 'Satu temuan reject = sambungan reject sampai diperbaiki & diperiksa ulang.'),
  q('Fillet dengan lebar muka 12 mm, konveksitas 2,5 mm. Acuan AWS…', ['Accept (W 8–25 mm → maks 3 mm)', 'Reject', 'Tidak diatur', 'Accept hanya di beban siklik'], 0, 'AWS: lebar muka antara 8 dan 25 mm → konveksitas maksimum 3 mm.'),
  q('Fillet a = 5 mm, satu pori permukaan Ø 1,2 mm. Acuan ISO 5817 level C…', ['Accept', 'Reject (batas 0,2a = 1,0 mm)', 'Tidak diatur', 'Accept bila hanya satu'], 1, 'ISO C: d ≤ 0,2·a, maks 2 mm → 1,0 mm. Pori 1,2 mm ditolak.'),
];
