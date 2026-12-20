// Data modul MAT · Materials and Welding Consumable Inspection (review asesmen)
export const BADGES_MAT = {
  flash: { ico: '🧠', name: 'Hafal Istilah', desc: 'Menandai semua kartu hafalan MAT.' },
  pairs: { ico: '🧩', name: 'Pasangan Kode', desc: 'Menyelesaikan permainan pasangan dalam ≤ 14 langkah.' },
  elektroda: { ico: '🔤', name: 'Pembaca Klasifikasi', desc: 'Benar ≥ 80% di ronde klasifikasi consumable.' },
  sertifikat: { ico: '📄', name: 'Pembaca Mill Certificate', desc: 'Benar ≥ 80% di ronde mill certificate.' },
  simpan: { ico: '🔥', name: 'Penjaga Oven', desc: 'Benar ≥ 80% di ronde penyimpanan consumable.' },
  final: { ico: '🎖️', name: 'Siap Asesmen MAT', desc: 'Skor simulasi asesmen MAT ≥ 80.' },
};
export const RANKS_MAT = [[0, 'Trainee', '🔰'], [150, 'Material Spotter', '🔍'], [350, 'Material Inspector', '🎖️'], [600, 'Senior Material Inspector', '🏅'], [900, 'Material Master', '👑']];
export const GLOSS_MAT = {
  mtc: ['Mill certificate', 'MTC', 'Sertifikat dari pabrik baja berisi komposisi kimia, sifat mekanik, nomor heat, dan standar.'],
  heat: ['Heat number', 'nomor lebur', 'Nomor identitas peleburan baja; menghubungkan pelat/pipa dengan sertifikatnya.'],
  en10204: ['EN 10204', '', 'Standar jenis dokumen inspeksi: 2.1, 2.2, 3.1, 3.2 (3.2 disahkan juga oleh pihak independen/pembeli).'],
  lamination: ['Laminasi', '', 'Cacat berlapis di dalam pelat, sejajar permukaan, dari proses rolling. Terlihat di tepi potongan atau dengan UT.'],
  lowh: ['Low hydrogen', '', 'Consumable berhidrogen difusi rendah (mis. E7018) untuk mengurangi risiko retak dingin.'],
  redry: ['Redrying', 'pengeringan ulang', 'Memanggang ulang elektroda yang lembap pada suhu & waktu sesuai pabrik.'],
  quiver: ['Portable oven', 'quiver', 'Tabung pemanas elektroda yang dibawa welder ke lokasi kerja.'],
};

export const FLASH = [
  { f: 'EN 10204 3.1', b: 'Sertifikat inspeksi berisi hasil uji aktual material, disahkan oleh perwakilan inspeksi pabrik yang independen dari bagian produksi.', tag: 'Sertifikat' },
  { f: 'EN 10204 3.2', b: 'Seperti 3.1, tetapi juga disahkan oleh inspektur pembeli atau pihak ketiga (mis. badan klas).', tag: 'Sertifikat' },
  { f: 'EN 10204 2.2', b: 'Laporan uji berdasarkan inspeksi non-spesifik (hasil uji tipikal, bukan dari lot yang dikirim).', tag: 'Sertifikat' },
  { f: 'Heat number', b: 'Identitas peleburan. Harus cocok antara penandaan di material dan mill certificate. Bila material dipotong, nomor dipindahkan (transfer marking).', tag: 'Material' },
  { f: 'S355J2+N', b: 'Baja struktur EN 10025-2: Re min 355 MPa (tebal tipis), Charpy 27 J pada −20 °C (J2), kondisi normalized (+N).', tag: 'Material' },
  { f: 'AH36', b: 'Baja kapal kekuatan tinggi (rules klas): Re min 355 MPa, impak pada 0 °C (grade A).', tag: 'Material' },
  { f: 'A106 Gr. B', b: 'Pipa baja karbon seamless untuk suhu tinggi (ASTM).', tag: 'Material' },
  { f: 'Laminasi', b: 'Cacat berlapis di dalam pelat. Dicek pada tepi potongan & dengan UT, terutama pelat yang dibebani arah ketebalan.', tag: 'Material' },
  { f: 'E7018', b: 'Elektroda SMAW: 70 ksi, semua posisi (1), low hydrogen kalium + serbuk besi (8), AC/DCEP.', tag: 'Consumable' },
  { f: 'E6010', b: 'Elektroda SMAW selulosa natrium, 60 ksi, semua posisi, DCEP; penetrasi dalam (pipeline root).', tag: 'Consumable' },
  { f: 'ER70S-6', b: 'Kawat padat GMAW/GTAW (ER), 70 ksi, solid (S), komposisi 6 (Mn & Si deoksidator lebih tinggi).', tag: 'Consumable' },
  { f: 'E71T-1C', b: 'Kawat FCAW: 70 ksi, semua posisi (1), tubular (T), jenis 1, gas CO₂ (C). M = gas campuran.', tag: 'Consumable' },
  { f: 'H4 / H8 / H16', b: 'Kadar hidrogen difusi maksimum (ml per 100 g logam las). Makin kecil makin baik.', tag: 'Consumable' },
  { f: 'Holding oven', b: 'Oven penyimpanan elektroda low hydrogen setelah kemasan dibuka (suhu sesuai pabrik).', tag: 'Penyimpanan' },
  { f: 'Redrying', b: 'Pengeringan ulang elektroda lembap pada suhu tinggi (mis. ±350 °C untuk beberapa jenis) sesuai data pabrik; jumlah redry dibatasi.', tag: 'Penyimpanan' },
  { f: 'Flux SAW', b: 'Disimpan kering; fluks lembap dikeringkan sesuai pabrik. Fluks bekas disaring dari kerak & logam.', tag: 'Penyimpanan' },
];
export const PAIRS = [
  ['E70xx: "70"', 'Kuat tarik minimum 70 ksi'], ['E7018: "1"', 'Semua posisi'], ['E7018: "8"', 'Low hydrogen + serbuk besi'], ['ER70S-6: "S"', 'Kawat padat (solid)'],
  ['E71T-1C: "T"', 'Kawat berinti fluks (tubular)'], ['E71T-1C: "C"', 'Gas pelindung CO₂'], ['E7018-1: "-1"', 'Ketangguhan impak lebih baik'], ['H4', 'Hidrogen difusi ≤ 4 ml/100 g'],
  ['EN 10204 3.1', 'Hasil uji aktual, disahkan inspeksi pabrik'], ['EN 10204 3.2', '3.1 + disahkan pihak pembeli/ketiga'], ['Heat number', 'Identitas peleburan baja'], ['J2 (S355J2)', 'Charpy 27 J pada −20 °C'],
];

// klasifikasi consumable: [kode, pertanyaan, jawaban, opsi salah...]
export const KLAS = [
  ['E7018', 'Angka "70" berarti…', 'Kuat tarik minimum 70 ksi (±490 MPa)', 'Diameter 7,0 mm', 'Arus 70 A', 'Posisi 70°'],
  ['E7018', 'Angka "1" (digit ke-3) berarti…', 'Dapat dipakai semua posisi', 'Hanya datar', 'Tipe 1', 'Lapisan 1'],
  ['E7018', 'Angka "8" (digit ke-4) berarti…', 'Low hydrogen kalium + serbuk besi, AC/DCEP', 'Selulosa', 'Rutil', 'Kuat tarik 80 ksi'],
  ['E6013', 'Jenis selaput E6013…', 'Rutil kalium, AC/DC', 'Low hydrogen', 'Selulosa natrium', 'Basa'],
  ['E6010', 'E6010 terkenal karena…', 'Selulosa: penetrasi dalam, untuk root pipeline (DCEP)', 'Low hydrogen', 'Hanya posisi datar', 'Untuk stainless'],
  ['E7024', 'Digit "2" pada E7024 berarti…', 'Hanya datar & fillet horizontal', 'Semua posisi', 'Vertikal turun', 'Overhead saja'],
  ['ER70S-6', '"ER" berarti…', 'Electrode / Rod (bisa elektroda GMAW atau batang filler GTAW)', 'Elektroda rutil', 'Easy Repair', 'Elektroda root'],
  ['ER70S-6', '"S" berarti…', 'Kawat padat (solid)', 'Stainless', 'Selulosa', 'Spesial'],
  ['E71T-1C', '"1" sesudah 7 berarti…', 'Semua posisi (0 = datar & horizontal)', 'Tipe gas 1', 'Satu lapis', 'Diameter 1 mm'],
  ['E71T-1C', '"C" di akhir berarti…', 'Gas pelindung CO₂ 100%', 'Karbon tinggi', 'Kualitas C', 'Coated'],
  ['E7018-1 H4R', '"H4" berarti…', 'Hidrogen difusi maks 4 ml/100 g', 'Kekerasan 4', 'Panas 400 °C', 'Heat number 4'],
  ['E7018-1 H4R', '"R" berarti…', 'Tahan penyerapan kelembapan (moisture resistant)', 'Rutil', 'Root', 'Repair'],
  ['E8018-B2', '"B2" berarti…', 'Komposisi paduan Cr-Mo (±1¼Cr-½Mo)', 'Posisi B2', 'Basa tipe 2', 'Batch 2'],
];

// penyimpanan consumable
const q = (q_, o, a, why) => ({ q: q_, o, a, why });
export const SIMPAN = [
  q('Kemasan E7018 yang belum dibuka tapi kardusnya basah & penyok…', ['Langsung dipakai', 'Pisahkan, periksa kondisi elektroda & kemasan kedap; ikuti prosedur (bisa redry atau tolak)', 'Dikeringkan di matahari', 'Dipakai untuk tack'], 1, ''),
  q('E7018 dari kemasan terbuka sebaiknya disimpan di…', ['Rak terbuka', 'Holding oven pada suhu sesuai pabrik, lalu quiver di lapangan', 'Kotak kayu', 'Kulkas'], 1, ''),
  q('Elektroda terjatuh ke genangan air…', ['Dikeringkan & dipakai', 'Dibuang/diberi tanda tidak boleh dipakai', 'Dipakai untuk root', 'Dijemur'], 1, 'Elektroda yang basah oleh air tidak cukup hanya dikeringkan; umumnya dibuang (cek prosedur).'),
  q('Batas redrying elektroda low hydrogen…', ['Tak terbatas', 'Dibatasi jumlahnya sesuai pabrik/prosedur (mis. 1–2 kali)', 'Wajib 5 kali', 'Tidak boleh sama sekali'], 1, ''),
  q('Kawat GMAW yang permukaannya berkarat…', ['Dipakai saja', 'Tidak dipakai: karat → porositas & masalah pengumpanan', 'Dilumasi oli', 'Diamplas di mesin'], 1, ''),
  q('Fluks SAW yang terkontaminasi kerak dan logam…', ['Dipakai lagi tanpa perlakuan', 'Disaring & dikeringkan sesuai prosedur; tidak dicampur sembarangan', 'Dibuang ke saluran', 'Dicampur pasir'], 1, ''),
  q('Inspektur memeriksa consumable sebelum dipakai, yaitu…', ['Merek saja', 'Klasifikasi sesuai WPS, nomor batch & sertifikat, kondisi kemasan, penyimpanan', 'Warna kardus', 'Harga'], 1, ''),
  q('Gas pelindung untuk E71T-1C seharusnya…', ['Argon murni', 'CO₂ (sesuai huruf C) dan sesuai WPS', 'Oksigen', 'Nitrogen'], 1, ''),
];

export const QUIZ_FINAL = [
  q('Heat number pada pelat tidak cocok dengan mill certificate. Langkah…', ['Pakai saja', 'Tahan material, laporkan (NCR), minta klarifikasi/sertifikat yang benar', 'Ganti nomor dengan cat', 'Abaikan bila grade sama'], 1, ''),
  q('Sertifikat EN 10204 3.2 berbeda dari 3.1 karena…', ['Lebih murah', 'Juga disahkan inspektur pembeli/pihak ketiga', 'Tidak ada hasil uji', 'Hanya untuk aluminium'], 1, ''),
  q('Laminasi pelat paling mudah terlihat…', ['Di tengah permukaan cat', 'Di tepi potongan (bevel) atau dengan UT', 'Dengan magnet', 'Tidak bisa dilihat'], 1, ''),
  q('Saat pelat dipotong, identitas material…', ['Hilang tidak apa-apa', 'Dipindahkan (transfer marking) ke potongan sebelum dipotong', 'Ditulis di laporan saja', 'Tidak perlu'], 1, ''),
  q('E7018: "70" =', ['70 ksi kuat tarik minimum', '70 A', '7,0 mm', '70% Fe'], 0, ''),
  q('E7018: posisi pengelasan…', ['Datar saja', 'Semua posisi', 'Vertikal turun saja', 'Horizontal saja'], 1, ''),
  q('Kenapa E7018 harus dari oven?', ['Supaya hangat di tangan', 'Selaput low hydrogen menyerap uap air → hidrogen → retak dingin & porositas', 'Supaya busur stabil saja', 'Tidak perlu'], 1, ''),
  q('ER70S-6 dipakai untuk…', ['SMAW', 'GMAW/GTAW (kawat/batang padat)', 'SAW fluks', 'Brazing'], 1, ''),
  q('Mill certificate S355J2: Charpy 3 spesimen 40, 35, 24 J di −20 °C (syarat latihan: rata-rata ≥ 27 J, tiap nilai ≥ 19 J). Hasilnya…', ['Memenuhi: rata-rata 33 J, minimum 24 J', 'Gagal karena 24 J < 27 J', 'Tidak bisa dihitung', 'Hanya nilai tertinggi yang dipakai'], 0, 'Syarat rata-rata & nilai individu dicek terpisah. Angka syarat mengikuti standar material.'),
  q('Yang dicek pada mill certificate…', ['Logo saja', 'Standar & grade, heat no., dimensi, komposisi, sifat mekanik, impak, jenis sertifikat, tanda tangan', 'Harga', 'Warna'], 1, ''),
  q('Kawat FCAW E71T-1M memakai gas…', ['CO₂ 100%', 'Campuran (mis. Ar/CO₂)', 'Tanpa gas', 'Oksigen'], 1, ''),
  q('Mengapa nomor batch consumable dicatat?', ['Formalitas', 'Ketertelusuran: bisa dicocokkan dengan sertifikat & dilacak bila ada masalah', 'Untuk diskon', 'Tidak perlu'], 1, ''),
  q('Elektroda selulosa (E6010) tidak boleh dipanggang seperti E7018 karena…', ['Akan meleleh', 'Perlu kadar air tertentu agar busur bekerja; pemanggangan berlebihan merusaknya (ikuti pabrik)', 'Mahal', 'Tidak ada alasan'], 1, ''),
  q('Material diterima tanpa mill certificate. Inspektur…', ['Terima', 'Tahan/karantina sampai sertifikat diterima atau verifikasi (mis. PMI/uji) dilakukan sesuai prosedur', 'Langsung potong', 'Kembalikan tanpa catatan'], 1, ''),
  q('Toleransi tebal pelat dicek dengan…', ['Mistar biasa saja', 'Jangka sorong/mikrometer/UT thickness gauge pada beberapa titik', 'Lux meter', 'Magnet'], 1, ''),
];
