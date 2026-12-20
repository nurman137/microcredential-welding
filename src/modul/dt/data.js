// Data modul DT · Destructive Testing of Materials and Welded Joints
export const BADGES_DT = {
  vickers: { ico: '🔬', name: 'Pembaca Vickers', desc: 'Mengukur diagonal indentasi Vickers dengan error ≤ 2% di minimal 4 dari 5 jejak.' },
  traverse: { ico: '📈', name: 'Survei Kekerasan', desc: 'Benar di minimal 3 dari 4 survei kekerasan las.' },
  hq: { ico: '🎗️', name: 'Lulus Kekerasan', desc: 'Skor kuis kekerasan ≥ 80.' },
  mandrel: { ico: '🌀', name: 'Pilih Mandrel', desc: 'Memilih jenis spesimen & diameter mandrel yang benar di 4 dari 5 kasus.' },
  tekuk: { ico: '🔨', name: 'Hakim Bend Test', desc: 'Benar ≥ 7 dari 8 spesimen bend test.' },
  bq: { ico: '🎗️', name: 'Lulus Tekuk', desc: 'Skor kuis bend test ≥ 80.' },
  prep: { ico: '🧪', name: 'Prosedur Makro', desc: 'Menyusun langkah persiapan makro dengan benar.' },
  makro: { ico: '🔎', name: 'Pembaca Makro', desc: 'Benar ≥ 80% di ronde makro butt.' },
  final: { ico: '🎖️', name: 'DT Inspector', desc: 'Skor kuis akhir DT ≥ 80.' },
};
export const RANKS_DT = [[0, 'Trainee', '🔰'], [300, 'Lab Assistant', '🔍'], [700, 'DT Inspector', '🎖️'], [1200, 'Senior DT Inspector', '🏅'], [1800, 'Lab Master', '👑']];

export const GLOSS_DT = {
  hv: ['HV', 'Vickers', 'Kekerasan Vickers: indentor intan piramida; HV = 1,8544 × F / d² (F dalam kgf, d diagonal rata-rata dalam mm).'],
  hv10: ['HV10', '', 'Vickers dengan beban 10 kgf, umum untuk survei kekerasan las.'],
  hb: ['HB', 'Brinell', 'Kekerasan Brinell: bola ditekan, diameter jejak diukur. Untuk material kasar/besar.'],
  hrc: ['HRC', 'Rockwell C', 'Kekerasan Rockwell skala C: dibaca langsung dari mesin, untuk material keras.'],
  traverse: ['Hardness traverse', 'survei kekerasan', 'Deretan indentasi melintasi logam induk–HAZ–logam las–HAZ–logam induk pada penampang las.'],
  face: ['Face bend', '', 'Uji tekuk dengan muka las (cap) di sisi luar (tertarik).'],
  root: ['Root bend', '', 'Uji tekuk dengan root di sisi luar (tertarik).'],
  side: ['Side bend', '', 'Uji tekuk penampang melintang tebal las; untuk pelat tebal.'],
  mandrel: ['Mandrel / former', '', 'Penekan berdiameter tertentu (mis. 4t) yang menekuk spesimen.'],
  makro: ['Makro etsa', 'macro examination', 'Penampang las dipoles & dietsa untuk melihat penetrasi, pass, HAZ, cacat dalam.'],
  pqr: ['PQR', 'Procedure Qualification Record', 'Rekaman uji kualifikasi prosedur: parameter aktual + hasil uji (tarik, tekuk, makro, kekerasan, impak).'],
};

export const MAKRO_STEPS = [
  'Tandai & potong spesimen melintang las (pendinginan cukup, jangan sampai panas berlebih)',
  'Ratakan permukaan dengan gerinda/milling',
  'Amplas bertahap kasar → halus (mis. 80 → 1200)',
  'Bersihkan & keringkan (hilangkan minyak/debu)',
  'Etsa dengan larutan sesuai prosedur (mis. nital) sampai pola las tampak',
  'Bilas, netralkan, keringkan segera',
  'Foto dengan skala/penggaris, beri identitas spesimen',
  'Periksa & laporkan: penetrasi, fusi, pass, HAZ, cacat; bandingkan kriteria',
];
export const TEKUK_STEPS = [
  'Potong spesimen dari coupon sesuai posisi yang ditentukan standar',
  'Ratakan reinforcement cap & root sampai rata dengan permukaan pelat',
  'Bulatkan tepi spesimen (radius kecil) & hilangkan goresan melintang',
  'Beri identitas & tandai sisi yang akan tertarik (face/root)',
  'Pasang di mesin tekuk dengan mandrel & jarak tumpuan yang benar',
  'Tekuk sampai sudut yang disyaratkan (mis. 180°)',
  'Periksa permukaan cembung, ukur setiap bukaan/retak',
  'Laporkan lulus/gagal dengan foto',
];

const q = (q_, o, a, why) => ({ q: q_, o, a, why });
export const QUIZ_HARD = [
  q('Rumus Vickers: HV = 1,8544 × F / d². Jika d bertambah, HV…', ['Naik', 'Turun', 'Tetap', 'Nol'], 1, 'Jejak lebih besar = material lebih lunak.'),
  q('Survei kekerasan las biasanya melewati…', ['Logam induk saja', 'Logam induk – HAZ – logam las – HAZ – logam induk', 'Logam las saja', 'Cat'], 1, ''),
  q('Daerah yang paling sering mencapai kekerasan tertinggi pada baja karbon-mangan…', ['Logam induk jauh dari las', 'HAZ butir kasar dekat fusion line', 'Cap', 'Permukaan cat'], 1, ''),
  q('Kekerasan HAZ terlalu tinggi berarti risiko…', ['Lebih tahan retak', 'Retak dingin / retak di lingkungan H₂S', 'Lebih ulet', 'Tidak ada'], 1, ''),
  q('Spasi indentasi di HAZ dibuat lebih rapat karena…', ['Lebih mudah', 'HAZ sempit & kekerasannya berubah cepat', 'Mesin meminta', 'Tidak ada alasan'], 1, ''),
  q('HV10 artinya…', ['Vickers dengan beban 10 kgf', '10 indentasi', 'Kekerasan 10', 'Brinell 10 mm'], 0, ''),
  q('Permukaan untuk uji Vickers harus…', ['Kasar agar tidak licin', 'Rata, halus, bersih (dipoles)', 'Dicat', 'Berkarat'], 1, 'Diagonal jejak sulit dibaca pada permukaan kasar.'),
  q('Jejak Vickers terlalu dekat tepi spesimen atau jejak lain…', ['Lebih akurat', 'Hasil bisa salah; ada jarak minimum sesuai standar', 'Tidak masalah', 'Wajib'], 1, ''),
];
export const QUIZ_BEND = [
  q('Pada face bend, sisi yang tertarik (di luar) adalah…', ['Root', 'Muka las (cap)', 'Sisi pelat', 'Tidak ada'], 1, ''),
  q('Side bend biasanya dipakai untuk…', ['Pelat sangat tipis', 'Pelat tebal (penampang melintang seluruh tebal las)', 'Pipa kecil saja', 'Las fillet'], 1, ''),
  q('Kenapa reinforcement diratakan sebelum uji tekuk?', ['Supaya cantik', 'Supaya tegangan tidak terkonsentrasi di tepi reinforcement', 'Mengurangi berat', 'Tidak perlu'], 1, ''),
  q('Kriteria umum (ringkasan ASME IX / ISO): bukaan di permukaan cembung…', ['Boleh berapa pun', 'Tidak boleh > 3 mm (satu indikasi)', 'Boleh 10 mm', 'Tidak diperiksa'], 1, 'Cek standar & edisi; retak sudut (corner crack) punya ketentuan khusus.'),
  q('Diameter mandrel untuk baja karbon umumnya…', ['1t', 'Sekitar 4t (sesuai standar & material)', '20t', 'Bebas'], 1, ''),
  q('Spesimen tekuk patah di logam las dan permukaan patahannya memperlihatkan slag. Kesimpulan…', ['Lulus', 'Gagal: ada cacat (inklusi slag / lack of fusion)', 'Ulang tanpa catatan', 'Mesin salah'], 1, ''),
  q('Uji tekuk terutama mengungkap…', ['Kekerasan', 'Keuletan & cacat fusi/inklusi pada las', 'Kekuatan tarik pasti', 'Tebal cat'], 1, ''),
  q('Tepi spesimen tekuk dibulatkan karena…', ['Estetika', 'Goresan/tepi tajam bisa memicu retak palsu', 'Supaya ringan', 'Wajib dicat'], 1, ''),
];
export const QUIZ_FINAL = [
  q('Tiga uji di modul DT ini (kekerasan, tekuk, makro) termasuk…', ['NDT', 'Uji merusak (destructive)', 'Uji visual saja', 'Uji tekanan'], 1, ''),
  q('Hasil uji kualifikasi prosedur las dicatat di…', ['WPS', 'PQR', 'NCR', 'ITP'], 1, ''),
  q('Makro etsa memperlihatkan…', ['Kekuatan tarik', 'Penetrasi, fusi, jumlah pass, HAZ, cacat dalam', 'Kekerasan pasti', 'Komposisi kimia'], 1, ''),
  q('Larutan etsa nital adalah…', ['Air garam', 'Asam nitrat dalam alkohol', 'Oli', 'Cat'], 1, ''),
  q('HV = 1,8544 × 10 / (0,30)² ≈ …', ['206 HV', '61 HV', '618 HV', '2,06 HV'], 0, '18,544 / 0,09 ≈ 206 HV10.'),
  q('Batas kekerasan HAZ untuk layanan H₂S (sour service) umumnya lebih rendah karena…', ['Formalitas', 'Material keras rawan retak tegangan sulfida', 'H₂S melunakkan baja', 'Tidak ada alasan'], 1, 'Contoh: ±250 HV10 (cek ISO 15156/NACE & spesifikasi).'),
  q('Spesimen root bend retak 2 mm di permukaan cembung. Menurut kriteria "maks 3 mm"…', ['Gagal', 'Lulus', 'Tidak dinilai', 'Ulang'], 1, ''),
  q('Spesimen root bend dengan bukaan 4 mm…', ['Lulus', 'Gagal', 'Tidak dinilai', 'Lulus bila di tepi'], 1, ''),
  q('Mandrel terlalu kecil untuk material/tebal tertentu menyebabkan…', ['Uji lebih ringan', 'Regangan berlebih → spesimen bisa gagal meski las baik', 'Tidak berpengaruh', 'Spesimen lebih kuat'], 1, ''),
  q('Mengapa makro perlu skala/penggaris di foto?', ['Hiasan', 'Supaya dimensi (kaki, penetrasi) bisa diukur & dilaporkan', 'Wajib merek', 'Tidak perlu'], 1, ''),
  q('Satu hasil uji kekerasan di HAZ melewati batas. Keputusan untuk PQR…', ['Diabaikan', 'Gagal/dievaluasi sesuai standar; prosedur perlu diperbaiki (mis. preheat, heat input)', 'Rata-rata saja', 'Ganti mesin'], 1, ''),
  q('Spesimen makro sebaiknya diambil…', ['Dari mana saja', 'Melintang las, di lokasi yang ditentukan standar (hindari awal/akhir las)', 'Dari logam induk', 'Dari cat'], 1, ''),
  q('Fungsi inspektur VT terhadap uji merusak…', ['Tidak ada', 'Menyaksikan (witness), memastikan identitas & prosedur benar, membaca laporan', 'Mengoperasikan semua mesin sendiri', 'Membuang spesimen'], 1, ''),
  q('Retak pada sudut spesimen tekuk (corner crack) yang bukan dari cacat las biasanya…', ['Selalu gagal', 'Tidak dinilai kecuali berasal dari cacat (slag, lack of fusion) – cek standar', 'Selalu lulus', 'Diukur ×2'], 1, ''),
  q('Kekerasan logam las jauh lebih rendah dari logam induk dapat berarti…', ['Undermatching / heat input tinggi; cek apakah kekuatan memenuhi', 'Las sempurna', 'Tidak penting', 'Pasti retak'], 0, ''),
];
