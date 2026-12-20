// Data modul TD · Terms and Definitions (review asesmen)
export const BADGES_TD = {
  flash: { ico: '🧠', name: 'Kamus Berjalan', desc: 'Menandai semua kartu istilah sebagai hafal.' },
  pairs: { ico: '🧩', name: 'Pasangan Istilah', desc: 'Menyelesaikan permainan pasangan istilah dalam ≤ 14 langkah.' },
  proses: { ico: '🔢', name: 'Nomor Proses', desc: 'Menyelesaikan permainan pasangan nomor proses dalam ≤ 12 langkah.' },
  posisi: { ico: '🧭', name: 'Posisi Las', desc: 'Benar ≥ 80% di ronde posisi las ISO ↔ AWS.' },
  bagian: { ico: '🦴', name: 'Nama Bagian', desc: 'Benar ≥ 80% di ronde nama bagian las.' },
  final: { ico: '🎖️', name: 'Siap Asesmen TD', desc: 'Skor simulasi asesmen TD ≥ 80.' },
};
export const RANKS_TD = [[0, 'Trainee', '🔰'], [150, 'Word Spotter', '🔍'], [350, 'Term Master', '🎖️'], [600, 'Senior Term Master', '🏅'], [900, 'Welding Dictionary', '👑']];
export const GLOSS_TD = {
  weld: ['Weld', 'las', 'Penyatuan logam hasil pengelasan (logamnya).'],
  joint: ['Joint', 'sambungan', 'Pertemuan dua komponen yang akan/sudah dilas (geometrinya).'],
  haz: ['HAZ', 'heat affected zone', 'Logam induk yang tidak mencair tapi struktur mikronya berubah karena panas.'],
};

export const FLASH = [
  { f: 'Joint vs weld', b: '<b>Joint</b> = pertemuan komponen (butt, T, lap, corner, edge). <b>Weld</b> = logam las yang menyatukan (butt weld, fillet weld, plug, spot).', tag: 'Dasar' },
  { f: 'Butt joint + fillet weld?', b: 'Jenis sambungan dan jenis las berbeda hal. Contoh: T-joint bisa dilas fillet ATAU butt (groove penetrasi penuh).', tag: 'Dasar' },
  { f: 'Weld metal', b: 'Logam yang mencair & membeku: campuran logam pengisi dan logam induk yang ikut mencair.', tag: 'Daerah las' },
  { f: 'HAZ', b: 'Heat affected zone: logam induk yang tidak mencair tetapi struktur mikronya berubah.', tag: 'Daerah las' },
  { f: 'Fusion line', b: 'Batas antara logam las dan logam induk.', tag: 'Daerah las' },
  { f: 'Toe', b: 'Pertemuan muka las dengan permukaan logam induk.', tag: 'Bagian las' },
  { f: 'Root', b: 'Bagian las yang paling jauh dari permukaan tempat pengelasan dimulai (sisi akar).', tag: 'Bagian las' },
  { f: 'Leg (z) & throat (a)', b: 'Kaki fillet = jarak root ke toe; throat = tinggi segitiga terbesar di dalam penampang (kekuatan).', tag: 'Bagian las' },
  { f: 'Reinforcement', b: 'Logam las di atas permukaan pelat (face/cap) atau menonjol di sisi root.', tag: 'Bagian las' },
  { f: 'Run / pass / layer', b: 'Run/pass = satu kali jalan las. Layer = lapisan yang bisa terdiri dari beberapa run berdampingan.', tag: 'Proses' },
  { f: 'Heat input', b: 'Energi per satuan panjang las: (V × I × 60)/(1000 × kecepatan mm/menit) kJ/mm, dikali efisiensi bila standar memintanya.', tag: 'Proses' },
  { f: 'Preheat / interpass', b: 'Preheat = suhu minimum sebelum mulai las. Interpass = suhu di antara pass (sering ada batas min & maks).', tag: 'Proses' },
  { f: 'PWHT', b: 'Post weld heat treatment: pemanasan terkontrol setelah las untuk mengurangi tegangan sisa / memperbaiki sifat.', tag: 'Proses' },
  { f: 'Dilusi', b: 'Persentase logam induk di dalam logam las.', tag: 'Proses' },
  { f: 'WPS / PQR / WPQ', b: 'WPS = resep las. PQR = bukti uji resep. WPQ = bukti welder lulus uji.', tag: 'Dokumen' },
  { f: 'ITP', b: 'Inspection and Test Plan: daftar tahap inspeksi & titiknya (hold, witness, review).', tag: 'Dokumen' },
  { f: 'NCR', b: 'Non-Conformance Report: laporan ketidaksesuaian dan tindak lanjutnya.', tag: 'Dokumen' },
  { f: 'VT / PT / MT / UT / RT', b: 'Visual, Penetrant, Magnetic particle, Ultrasonic, Radiographic testing.', tag: 'NDT' },
  { f: 'Imperfection vs defect', b: 'Imperfection = penyimpangan dari kondisi ideal. Defect = imperfection yang melewati batas penerimaan (ditolak).', tag: 'Dasar' },
];
export const PAIRS = [
  ['Toe', 'Pertemuan muka las & logam induk'], ['Root', 'Sisi akar las'], ['HAZ', 'Logam induk berubah struktur karena panas'], ['Fusion line', 'Batas logam las & logam induk'],
  ['Throat (a)', 'Tinggi segitiga terbesar di penampang fillet'], ['Leg (z)', 'Jarak root ke toe fillet'], ['Interpass', 'Suhu di antara pass'], ['PWHT', 'Perlakuan panas setelah las'],
  ['WPS', 'Resep prosedur las'], ['PQR', 'Bukti uji prosedur'], ['WPQ', 'Bukti kualifikasi welder'], ['Dilusi', '% logam induk di logam las'],
];
export const PROC = [
  ['111', 'SMAW / MMA'], ['135', 'GMAW-MAG (kawat padat)'], ['136', 'FCAW (gas, kawat berinti fluks)'], ['141', 'GTAW / TIG'], ['121', 'SAW (satu kawat)'], ['131', 'GMAW-MIG (gas inert)'], ['311', 'Las oksi-asetilen'], ['15', 'Plasma arc welding'],
];
// posisi: [ISO, AWS, keterangan]
export const POS = [
  ['PA', '1G / 1F', 'datar'], ['PB', '2F', 'fillet horizontal-vertikal'], ['PC', '2G', 'groove horizontal (pelat tegak)'], ['PD', '4F', 'fillet overhead'], ['PE', '4G', 'groove overhead'], ['PF', '3G / 3F naik', 'vertikal naik'], ['PG', '3G / 3F turun', 'vertikal turun'],
];

const q = (q_, o, a, why) => ({ q: q_, o, a, why });
export const QUIZ_FINAL = [
  q('Perbedaan "joint" dan "weld"…', ['Sama saja', 'Joint = pertemuan komponen; weld = logam yang menyatukannya', 'Weld = sambungan baut', 'Joint = logam las'], 1, ''),
  q('Daerah logam induk yang berubah struktur karena panas tetapi tidak mencair…', ['Weld metal', 'HAZ', 'Fusion line', 'Reinforcement'], 1, ''),
  q('Nomor proses ISO 4063 untuk SMAW…', ['111', '135', '141', '121'], 0, ''),
  q('Nomor proses 141 adalah…', ['MAG', 'TIG / GTAW', 'SAW', 'FCAW'], 1, ''),
  q('Posisi ISO PB setara dengan…', ['1G', '2F (fillet horizontal-vertikal)', '4G', '3G'], 1, ''),
  q('Posisi ISO PF adalah…', ['Vertikal naik', 'Vertikal turun', 'Overhead', 'Datar'], 0, ''),
  q('Imperfection menjadi defect bila…', ['Selalu', 'Melewati batas penerimaan acuan', 'Terlihat dengan mata', 'Ditemukan welder'], 1, ''),
  q('Heat input dihitung dari…', ['Tebal pelat saja', 'Tegangan, arus, kecepatan las (dan efisiensi bila diminta)', 'Diameter elektroda saja', 'Suhu ruangan'], 1, ''),
  q('Interpass temperature adalah…', ['Suhu sebelum las pertama', 'Suhu sambungan di antara pass', 'Suhu PWHT', 'Suhu oven elektroda'], 1, ''),
  q('Dokumen yang membuktikan welder lulus uji…', ['WPS', 'PQR', 'WPQ', 'ITP'], 2, ''),
  q('Dokumen yang membuktikan resep las sudah diuji…', ['WPS', 'PQR', 'NCR', 'MTC'], 1, ''),
  q('Toe adalah…', ['Akar las', 'Pertemuan muka las dengan logam induk', 'Batas fusi', 'Tebal las'], 1, ''),
  q('"Layer" berbeda dari "run" karena…', ['Sama', 'Satu layer bisa terdiri dari beberapa run berdampingan', 'Layer = satu elektroda', 'Run = lapisan cat'], 1, ''),
  q('MT adalah…', ['Magnetic particle testing', 'Macro test', 'Mechanical test', 'Metal transfer'], 0, ''),
  q('Dilusi 30% berarti…', ['30% logam las berasal dari logam induk yang mencair', '30% elektroda terbuang', 'Las 30% lebih kuat', 'Arus turun 30%'], 0, ''),
];
