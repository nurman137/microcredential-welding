// Data modul FR · Fractures and Different Kinds of Fractures
export const BADGES_FR = {
  tarik: { ico: '🧲', name: 'Uji Tarik Virtual', desc: 'Menarik ketiga spesimen sampai patah.' },
  charpy: { ico: '🔨', name: 'Penguji Charpy', desc: 'Menguji Charpy di minimal 5 suhu berbeda.' },
  transisi: { ico: '❄️', name: 'Paham Transisi', desc: 'Menemukan suhu transisi kedua baja.' },
  baca: { ico: '🔎', name: 'Pembaca Patahan', desc: 'Benar ≥ 80% di ronde baca permukaan patahan.' },
  asal: { ico: '🎯', name: 'Pencari Titik Awal', desc: 'Menemukan titik awal patahan di minimal 4 dari 5 spesimen.' },
  urutan: { ico: '🧾', name: 'Investigator', desc: 'Menyusun langkah investigasi kegagalan dengan benar.' },
  final: { ico: '🎖️', name: 'Fracture Reader', desc: 'Skor kuis akhir FR ≥ 80.' },
};
export const RANKS_FR = [[0, 'Trainee', '🔰'], [200, 'Fracture Spotter', '🔍'], [450, 'Fracture Reader', '🎖️'], [750, 'Fracture Analyst', '🏅'], [1100, 'Fracture Master', '👑']];

export const GLOSS_FR = {
  duktil: ['Patah ulet', 'ductile fracture', 'Patah setelah deformasi plastis besar: ada necking, permukaan kusam berserat, bibir geser 45°.'],
  getas: ['Patah getas', 'brittle fracture', 'Patah cepat dengan deformasi kecil: permukaan datar, berkilau/kristalin, ada pola chevron.'],
  fatigue: ['Fatigue', 'kelelahan', 'Retak tumbuh sedikit demi sedikit akibat beban berulang, walau tegangannya di bawah kekuatan luluh.'],
  beach: ['Beach marks', 'garis pantai', 'Garis melengkung pada permukaan patah fatigue yang menandai posisi ujung retak pada waktu berbeda.'],
  chevron: ['Chevron', 'pola V', 'Pola berbentuk huruf V pada patah getas; ujung V menunjuk ke titik awal patahan.'],
  ratchet: ['Ratchet marks', '', 'Tangga kecil di tepi permukaan fatigue: tanda ada beberapa titik awal.'],
  charpy: ['Uji Charpy', 'impact test', 'Spesimen bertakik dipukul bandul; energi yang diserap (J) menunjukkan ketangguhan.'],
  dbtt: ['Suhu transisi', 'DBTT', 'Suhu di mana baja berubah dari ulet ke getas. Di bawahnya energi impak turun drastis.'],
  necking: ['Necking', 'pengecilan penampang', 'Penyempitan setempat sebelum spesimen ulet patah.'],
  scc: ['SCC', 'stress corrosion cracking', 'Retak akibat kombinasi tegangan tarik + lingkungan korosif tertentu.'],
  creep: ['Creep', 'mulur', 'Deformasi perlahan di suhu tinggi di bawah beban tetap, berujung patah.'],
};

// urutan langkah investigasi kegagalan
export const STEPS = [
  'Amankan lokasi & pastikan aman (K3)',
  'Foto & catat kondisi apa adanya sebelum menyentuh apa pun',
  'Lindungi permukaan patahan: jangan disatukan, digosok, atau disentuh; cegah karat',
  'Kumpulkan data: gambar, WPS, sertifikat material, riwayat operasi & beban',
  'Ambil/potong sampel dengan aman (jauh dari permukaan patahan)',
  'Pemeriksaan lab: fraktografi, makro/mikro, kekerasan, komposisi',
  'Tentukan mode patah & akar penyebab',
  'Rekomendasi & laporan',
];

const q = (q_, o, a, why) => ({ q: q_, o, a, why });
export const RONDE_BACA = []; // diisi generator di patah.js

export const QUIZ_FINAL = [
  q('Ciri patah ulet (ductile)…', ['Datar & berkilau', 'Ada necking, kusam berserat, bibir geser 45°', 'Ada beach marks', 'Tanpa deformasi'], 1, ''),
  q('Ciri patah getas (brittle)…', ['Necking besar', 'Datar, kristalin berkilau, pola chevron, deformasi kecil', 'Cup & cone', 'Bibir geser lebar'], 1, ''),
  q('Ujung pola chevron menunjuk ke…', ['Akhir patahan', 'Titik awal patahan', 'Arah gravitasi', 'Tidak berarti apa-apa'], 1, ''),
  q('Beach marks adalah tanda khas…', ['Patah getas', 'Fatigue', 'Patah ulet', 'Korosi seragam'], 1, ''),
  q('Pada patah fatigue, zona patah akhir (final overload) yang KECIL menunjukkan…', ['Tegangan nominal rendah (retak tumbuh lama sebelum patah)', 'Tegangan sangat tinggi', 'Material getas', 'Tidak ada arti'], 0, 'Zona akhir besar → tegangan tinggi.'),
  q('Uji Charpy mengukur…', ['Kekerasan', 'Energi yang diserap saat patah (ketangguhan)', 'Kekuatan tarik', 'Tebal'], 1, ''),
  q('Di bawah suhu transisi, baja karbon cenderung…', ['Lebih ulet', 'Getas, energi impak rendah', 'Tidak berubah', 'Meleleh'], 1, ''),
  q('Kapal Liberty yang patah terbelah saat PD II terutama karena…', ['Korosi', 'Patah getas baja di suhu rendah + konsentrasi tegangan pada sambungan las', 'Creep', 'Kebakaran'], 1, ''),
  q('Ratchet marks di tepi permukaan fatigue menunjukkan…', ['Satu titik awal', 'Beberapa titik awal', 'Patah getas', 'Patah ulet'], 1, ''),
  q('Saat menemukan komponen patah di lapangan, inspektur sebaiknya…', ['Menyatukan kedua bagian untuk dicek pas', 'Memotret & melindungi permukaan patahan tanpa menyentuh/menyatukan', 'Membersihkan dengan sikat kawat', 'Langsung mengelasnya'], 1, 'Permukaan patahan adalah bukti; jangan dirusak.'),
  q('Patah ulet pada uji tarik baja menghasilkan bentuk…', ['Datar', 'Cup & cone', 'Spiral', 'Bertangga'], 1, ''),
  q('Fatigue pada sambungan las sering dimulai dari…', ['Tengah pelat', 'Toe las / ujung las (konsentrasi tegangan)', 'Cat', 'Baut'], 1, ''),
  q('Spesifikasi menyebut "Charpy 27 J pada −20 °C" untuk logam las. Artinya…', ['Uji tarik di −20 °C', 'Rata-rata energi impak di −20 °C minimal 27 J (sesuai ketentuan)', 'Kekerasan 27 HV', 'Las boleh dipakai di bawah −20 °C tanpa syarat'], 1, ''),
  q('SCC (stress corrosion cracking) butuh…', ['Tegangan tarik + material rentan + lingkungan korosif tertentu', 'Suhu sangat tinggi saja', 'Beban berulang saja', 'Pengelasan saja'], 0, ''),
  q('Heat input yang terlalu tinggi dapat menurunkan ketangguhan HAZ karena…', ['Butir jadi kasar', 'Butir jadi halus', 'Hidrogen hilang', 'Tidak berpengaruh'], 0, 'Itulah kenapa WPS membatasi heat input bila ada syarat impak.'),
];
