// Data modul FW2: badge, pangkat, glosarium, kuis
export const BADGES_FW2 = {
  anatomi: { ico: '🚢', name: 'Anatomi Blok', desc: 'Membuka semua bagian di gambar elevasi floor.' },
  intermit: { ico: '📏', name: 'Penjaga Pitch', desc: 'Benar semua di minimal 4 dari 5 ronde cek intermittent.' },
  distorsi: { ico: '🌀', name: 'Anti Distorsi', desc: 'Benar ≥ 80% di ronde urutan las & distorsi.' },
  h1: { ico: '🎗️', name: 'Lulus Hari 1', desc: 'Skor kuis Hari 1 ≥ 80.' },
  patahan: { ico: '🔨', name: 'Pembaca Patahan', desc: 'Benar ≥ 7 dari 8 spesimen fillet break test.' },
  makro: { ico: '🔬', name: 'Mata Makro', desc: 'Benar ≥ 80% di ronde baca makro etsa.' },
  h2: { ico: '🎗️', name: 'Lulus Hari 2', desc: 'Skor kuis Hari 2 ≥ 80.' },
  welder: { ico: '🪪', name: 'Cek Kualifikasi', desc: 'Benar ≥ 80% di ronde "welder ini boleh?"' },
  patroli: { ico: '🔦', name: 'Patroli Panel', desc: 'Menemukan semua temuan di panel P-21 tanpa petunjuk.' },
  ncr: { ico: '📨', name: 'NCR Tepat', desc: 'Semua keputusan & disposisi NCR panel P-21 benar.' },
  final: { ico: '🎖️', name: 'Fillet Inspector 2', desc: 'Skor kuis akhir FW2 ≥ 80.' },
};
export const RANKS_FW2 = [[0, 'Trainee', '🔰'], [350, 'Fillet Spotter', '🔍'], [800, 'Fillet Inspector', '🎖️'], [1400, 'Senior Fillet Inspector', '🏅'], [2200, 'Fillet Master', '👑']];

export const GLOSS_FW2 = {
  stiff: ['Stiffener / longitudinal', 'penegar', 'Profil (flat bar, angle, bulb) yang dilas ke pelat untuk menambah kekakuan. Las fillet-nya paling banyak di kapal.'],
  floor: ['Floor', 'wrang', 'Pelat melintang di dasar ganda, memotong longitudinal lewat slot.'],
  collar: ['Collar plate', '', 'Pelat penutup slot tempat longitudinal menembus floor/web.'],
  scallop: ['Scallop', 'lubang potong', 'Potongan setengah lingkaran agar las tidak saling bertabrakan dan memberi ruang las menerus.'],
  snipe: ['Snipe end', 'ujung miring', 'Ujung stiffener yang dipotong miring. Titik awal retak fatigue bila las ujungnya buruk.'],
  inter: ['Intermittent', 'las putus-putus', 'Las yang dibuat per segmen dengan jarak tertentu, bukan menerus.'],
  chain: ['Chain', 'berhadapan', 'Intermittent dua sisi dengan segmen saling berhadapan.'],
  stag: ['Staggered', 'selang-seling', 'Intermittent dua sisi dengan segmen berselang-seling.'],
  pitch: ['Pitch', '', 'Jarak pusat ke pusat segmen intermittent (cara AWS).'],
  wrap: ['Wrap-around / end return', 'las keliling ujung', 'Las yang dilanjutkan memutari ujung stiffener/bracket agar ujungnya tertutup.'],
  macro: ['Makro etsa', 'macro examination', 'Potongan melintang las yang digosok halus lalu dietsa supaya logam las, fusion line, dan HAZ terlihat.'],
  break: ['Fillet break test', 'uji patah', 'Spesimen fillet ditekuk sampai patah supaya permukaan patahannya (root, fusi, pori) bisa diperiksa.'],
  wpq: ['WPQ', 'Welder Performance Qualification', 'Bukti welder lulus uji untuk proses, material, tebal, dan posisi tertentu.'],
  ncr: ['NCR', 'Non-Conformance Report', 'Laporan ketidaksesuaian: mencatat temuan yang tidak memenuhi syarat dan tindak lanjutnya.'],
  dispo: ['Disposisi', '', 'Keputusan tindak lanjut NCR: repair, rework, atau use-as-is (perlu persetujuan berwenang).'],
};

const q = (q_, o, a, why) => ({ q: q_, o, a, why });

export const DISTORSI = [
  q('Stiffener dua sisi dilas penuh di sisi A dulu, baru sisi B. Risiko utamanya…', ['Las lebih kuat', 'Stiffener miring (distorsi sudut) ke arah sisi A', 'Tidak ada pengaruh', 'Pori berkurang'], 1, 'Penyusutan las sisi A menarik stiffener. Seimbangkan: las bergantian kiri–kanan, atau dua welder bersamaan.'),
  q('Teknik "backstep" artinya…', ['Mengelas mundur per segmen pendek berlawanan arah maju keseluruhan', 'Mengelas dari belakang kapal', 'Mengulang las yang cacat', 'Las tanpa tack'], 0, 'Tiap segmen pendek dilas berlawanan arah kemajuan; panas & susut lebih merata.'),
  q('Panel pelat besar dengan banyak stiffener sebaiknya dilas mulai dari…', ['Tepi luar menuju tengah', 'Tengah menuju luar', 'Acak', 'Yang paling dekat welder'], 1, 'Dari tengah ke luar membiarkan susut "lari" ke tepi yang bebas, mengurangi tegangan terkunci.'),
  q('Fillet dibuat lebih besar dari gambar "biar aman". Efeknya pada distorsi…', ['Distorsi turun', 'Distorsi & tegangan sisa naik karena logam las lebih banyak', 'Tidak ada', 'Hanya warna berubah'], 1, 'Volume las naik kira-kira dengan kuadrat ukuran kaki. Oversize = susut lebih besar.'),
  q('Tack weld di stiffener retak sebelum dilas penuh. Yang benar…', ['Dilas saja di atasnya', 'Tack yang retak dibuang/digerinda lalu di-tack ulang sesuai prosedur', 'Dibiarkan', 'Cat dulu'], 1, 'Retak di tack bisa terbawa ke las akhir. Tack juga bagian dari las dan harus memenuhi syarat.'),
  q('Fungsi utama urutan las (welding sequence) yang ditetapkan…', ['Mempercepat kerja saja', 'Mengendalikan distorsi & tegangan sisa supaya dimensi blok sesuai', 'Mengurangi jumlah welder', 'Formalitas'], 1, 'Urutan las direncanakan engineer; inspektur memverifikasi dijalankan.'),
  q('Las intermittent staggered dipilih dibanding chain biasanya karena…', ['Lebih cantik', 'Panas dan susut lebih tersebar di kedua sisi, distorsi lebih kecil', 'Lebih cepat dicat', 'Tidak perlu diukur'], 1, 'Segmen yang berselang-seling membagi masukan panas ke kedua sisi secara bergantian.'),
  q('Stiffener terlihat melengkung setelah dilas. Siapa yang memutuskan perlu straightening/perbaikan?', ['Inspektur sendiri tanpa acuan', 'Berdasarkan toleransi dimensi di spesifikasi/standar galangan; inspektur melaporkan hasil ukur', 'Welder', 'Tidak perlu'], 1, 'Inspektur mengukur dan membandingkan dengan toleransi; penyimpangan → NCR.'),
];

export const QUIZ_H1 = [
  q('Las fillet antara longitudinal dan pelat dasar di kapal paling sering berupa…', ['Butt groove', 'Fillet menerus atau intermittent dua sisi', 'Plug weld', 'Las titik'], 1, 'Longitudinal dilas fillet ke pelat, menerus atau intermittent sesuai gambar & rules kelas.'),
  q('Gambar minta intermittent <b>75-150</b> (AWS). Jarak pusat-ke-pusat dua segmen terukur 190 mm. Temuan…', ['OK', 'Pitch terlalu besar → tidak sesuai gambar', 'Segmen terlalu panjang', 'Tidak perlu dicatat'], 1, 'Pitch maksimum 150 mm. 190 mm berarti ada bagian yang tidak dilas sesuai rencana.'),
  q('Fungsi scallop di floor pada pertemuan dengan pelat dasar…', ['Hiasan', 'Memberi jalan las menerus & mencegah las saling bertabrakan', 'Tempat baut', 'Mengurangi berat saja'], 1, 'Scallop mencegah persilangan las dan memudahkan las menerus di bawahnya.'),
  q('Mengapa ujung stiffener (snipe/end) mendapat perhatian khusus?', ['Paling mudah dilas', 'Konsentrasi tegangan: awal retak fatigue bila las ujung/wrap-around buruk', 'Tidak pernah diperiksa', 'Karena dicat duluan'], 1, 'Banyak retak di kapal dimulai di ujung stiffener/bracket.'),
  q('Segmen intermittent di ujung stiffener biasanya…', ['Boleh tidak ada', 'Wajib ada (sesuai gambar/rules kelas), sering dengan las memutar ujung', 'Hanya di satu sisi', 'Diganti baut'], 1, 'Ujung harus terikat. Cek ketentuan rules kelas & gambar proyek.'),
  q('Collar plate dipakai untuk…', ['Menutup slot tempat longitudinal menembus floor/web', 'Menambah lantai', 'Mengganti bracket', 'Pelindung cat'], 0, 'Collar plate dilas fillet ke floor dan ke longitudinal.'),
  q('Urutan las dua sisi yang mengurangi distorsi…', ['Satu sisi selesai dulu', 'Bergantian / simetris kedua sisi', 'Acak', 'Tergantung cuaca'], 1, 'Penyusutan seimbang di kedua sisi.'),
  q('Las intermittent "chain" artinya…', ['Segmen berselang-seling', 'Segmen kedua sisi saling berhadapan', 'Las menerus', 'Las rantai jangkar'], 1, 'Chain = berhadapan; staggered = selang-seling.'),
  q('Saat patroli stiffener 12 m, cara paling efisien mencatat lokasi temuan…', ['"Di tengah-tengah"', 'Jarak dari titik acuan (frame/ujung) + sisi + nomor stiffener', 'Foto saja tanpa keterangan', 'Diingat'], 1, 'Lokasi harus bisa ditemukan lagi oleh orang lain untuk repair & inspeksi ulang.'),
  q('Fillet oversize di seluruh stiffener (gambar z5, terukur z7)…', ['Selalu lebih baik', 'Dicatat: menambah berat, distorsi, biaya; dibandingkan dengan toleransi/spesifikasi', 'Langsung reject', 'Tidak perlu diukur'], 1, 'Laporkan hasil ukur dan bandingkan dengan ketentuan; jangan diam karena "lebih besar".'),
];

export const QUIZ_H2 = [
  q('Tujuan utama fillet weld break test adalah memeriksa…', ['Warna las', 'Fusi di root & cacat dalam (pori, inklusi) yang tidak terlihat dari luar', 'Kekerasan', 'Ketebalan cat'], 1, 'Patahan membuka bidang las supaya root & fusinya terlihat.'),
  q('Pada break test (ringkasan AWS D1.1, cek edisi), indikasi tunggal terbesar yang masih diterima…', ['≤ 2,4 mm (3/32 in)', '≤ 6 mm', '≤ 10 mm', 'Tidak dibatasi'], 0, 'Pori/inklusi tunggal maksimum ±2,4 mm; jumlah dimensi terbesar ≤ 10 mm per 150 mm.'),
  q('Permukaan patahan menunjukkan las tidak sampai ke root. Hasilnya…', ['Lulus bila pori sedikit', 'Gagal: fusi lengkap sampai root wajib', 'Lulus bila panjang < 10 mm', 'Ulang tanpa catatan'], 1, 'Fusi ke root adalah syarat utama.'),
  q('Spesimen break test tertekuk rata tanpa patah. Artinya…', ['Gagal', 'Lulus (menurut ringkasan AWS)', 'Harus dipatahkan dengan palu lagi', 'Tidak sah'], 1, 'Tertekuk rata tanpa patah menunjukkan las ulet dan menyatu; dianggap lulus (cek edisi).'),
  q('Langkah makro etsa yang benar…', ['Potong → etsa → selesai', 'Potong melintang → gerinda/amplas bertahap → poles → etsa → bilas & keringkan → amati/foto', 'Cat → etsa', 'Las ulang → etsa'], 1, 'Permukaan harus halus dulu supaya hasil etsa jelas.'),
  q('Etsa makro baja karbon umumnya memakai…', ['Air garam', 'Larutan asam encer seperti nital (sesuai prosedur lab)', 'Oli', 'Cat semprot'], 1, 'Nital (asam nitrat dalam alkohol) umum dipakai. Ikuti prosedur & K3 lab.'),
  q('Dari makro, hal yang TIDAK bisa diketahui…', ['Penetrasi', 'Jumlah pass', 'Ukuran kaki aktual', 'Kekuatan tarik pasti dalam MPa'], 3, 'Makro menunjukkan geometri & fusi. Kekuatan tarik perlu uji tarik.'),
  q('Garis gelap tipis di antara logam las dan web, tidak menyatu, pada makro. Temuan…', ['Lack of fusion', 'HAZ normal', 'Pass kedua', 'Bekas gerinda'], 0, 'Celah tak menyatu di sisi dinding = lack of fusion (401).'),
  q('APD minimal saat membuat larutan etsa…', ['Tidak perlu', 'Sarung tangan tahan bahan kimia, kacamata/face shield, ruang berventilasi', 'Helm las saja', 'Sepatu biasa'], 1, 'Bahan kimia korosif & mudah terbakar (alkohol). Ikuti MSDS.'),
  q('Makro fillet memperlihatkan HAZ yang lebar sekali dibanding contoh lain. Kemungkinan penyebab…', ['Heat input tinggi', 'Kawat terlalu kecil', 'Plat terlalu dingin', 'Etsa terlalu lama saja'], 0, 'Heat input tinggi melebarkan HAZ. Bandingkan dengan parameter WPS.'),
];

export const QUIZ_FINAL = [
  q('Welder lulus uji fillet posisi <b>2F</b> (AWS). Ia boleh mengelas fillet posisi…', ['Semua posisi', '1F dan 2F', '2F saja', '3F dan 4F'], 1, 'Ringkasan AWS D1.1 (pelat, fillet): 2F mencakup 1F & 2F. Cek tabel edisi yang dipakai.'),
  q('Welder lulus <b>3F</b>. Pekerjaan berikutnya fillet di atas kepala (4F). Boleh?', ['Boleh', 'Tidak: 3F mencakup 1F, 2F, 3F saja', 'Boleh bila diawasi', 'Boleh bila fillet kecil'], 1, 'Butuh kualifikasi 4F (atau 3F + 4F).'),
  q('Padanan posisi ISO untuk 4F (overhead fillet) adalah…', ['PA', 'PB', 'PD', 'PF'], 2, 'PA = datar, PB = horizontal (2F), PD = overhead (4F), PF = vertikal naik (3F naik).'),
  q('Uji fillet welder (ISO 9606-1) biasanya dinilai dengan…', ['Visual saja', 'Visual + uji patah (fracture) atau makro', 'Uji tarik saja', 'Hanya wawancara'], 1, 'Spesimen fillet: VT lalu fracture test atau makro (cek standar).'),
  q('Welder tidak mengelas dengan proses itu selama lebih dari 6 bulan. Umumnya…', ['Kualifikasi tetap berlaku selamanya', 'Kualifikasi perlu dikonfirmasi/diuji ulang sesuai standar', 'Hanya ganti kartu', 'Tidak ada aturan'], 1, 'AWS & ISO punya ketentuan kontinuitas ±6 bulan. Cek edisi.'),
  q('Saat patroli, segmen intermittent hilang satu di tengah stiffener. Disposisi NCR yang tepat…', ['Use-as-is', 'Repair: tambahkan segmen sesuai gambar & WPS, lalu inspeksi ulang', 'Gerinda', 'Cat saja'], 1, 'Kekurangan las diperbaiki dengan menambah las.'),
  q('Overlap di toe sepanjang 40 mm. Disposisi yang umum…', ['Rework: gerinda sampai profil memenuhi, cek MT/PT bila perlu', 'Use-as-is', 'Las ulang seluruh stiffener', 'Abaikan'], 0, 'Overlap biasanya dihilangkan dengan gerinda; bila meninggalkan undercut/cacat, perbaiki sesuai prosedur.'),
  q('Retak di ujung stiffener (snipe). Langkah yang benar…', ['Gerinda tipis lalu cat', 'NCR → buang retak sampai hilang (cek MT/PT) → las ulang sesuai prosedur → inspeksi ulang', 'Use-as-is', 'Tunggu retak memanjang'], 1, 'Retak selalu reject dan harus dihilangkan seluruhnya.'),
  q('Disposisi "use-as-is" boleh dipakai bila…', ['Inspektur setuju sendiri', 'Ada persetujuan resmi pihak berwenang (engineer/klien/kelas) dan terdokumentasi', 'Welder minta', 'Kejar target'], 1, 'Use-as-is = konsesi, bukan keputusan inspektur pribadi.'),
  q('Setelah repair, laporan inspeksi ulang harus…', ['Tidak perlu', 'Menyebut nomor NCR, hasil inspeksi ulang, dan status (closed bila memenuhi)', 'Cukup lisan', 'Ditulis welder'], 1, 'Jejak dokumen NCR → repair → inspeksi ulang harus utuh.'),
  q('Fillet break test: 3 pori Ø 2 mm dan 1 inklusi 3 mm dalam 150 mm. Hasil (ringkasan AWS)…', ['Lulus', 'Gagal: ada indikasi > 2,4 mm', 'Lulus karena jumlah 9 mm < 10 mm', 'Tidak bisa dinilai'], 1, 'Satu syarat gagal (indikasi tunggal > 2,4 mm) sudah cukup untuk gagal.'),
  q('Makro menunjukkan kaki 6 dan 6 mm, tetapi root tidak menyatu 1,5 mm. Throat efektif…', ['Tetap 4,2 mm', 'Berkurang karena root tidak menyatu', 'Bertambah', 'Tidak relevan'], 1, 'Bagian yang tidak menyatu tidak menahan beban.'),
  q('Mengapa lokasi temuan dicatat dengan nomor stiffener, sisi, dan jarak dari frame?', ['Formalitas', 'Supaya temuan bisa ditemukan lagi untuk repair & inspeksi ulang', 'Supaya laporan panjang', 'Untuk welder saja'], 1, 'Traceability.'),
  q('Stiffener dilas penuh sisi kiri lalu kanan, hasilnya miring melebihi toleransi. Ini temuan…', ['Bukan urusan inspektur', 'Dimensi/distorsi: diukur, dibandingkan toleransi, NCR bila lewat', 'Cacat permukaan las', 'Selalu diterima'], 1, 'Inspektur juga memeriksa dimensi & distorsi.'),
  q('Welder W-15 lulus 2F, ditugaskan mengelas bracket vertikal (3F). Kamu…', ['Diam', 'Hentikan/laporkan: welder belum terkualifikasi untuk 3F', 'Izinkan bila welder senior', 'Tanda tangan WPQ baru sendiri'], 1, 'Verifikasi kualifikasi welder adalah tugas inspektur sebelum las dimulai.'),
];
