/**
 * MataLas · Pembuat kuis Google Forms untuk Google Classroom
 * ---------------------------------------------------------
 * Cara pakai (sekali saja):
 *  1. Buka https://script.google.com  →  Proyek baru.
 *  2. Hapus isi Code.gs, tempel SELURUH isi file ini, lalu Simpan (Ctrl+S).
 *  3. Pilih fungsi "buatSemuaKuis" di toolbar, klik Jalankan, lalu izinkan akses (Forms & Drive).
 *  4. Bila muncul pesan "Waktu hampir habis", klik Jalankan lagi: script melanjutkan dari kuis berikutnya.
 *  5. Semua kuis ada di folder Google Drive "MataLas · Kuis Paket 3". Jalankan "daftarLink" untuk melihat semua link.
 * Lalu di Classroom: Tugas Kelas → Buat → Tugas → lampirkan Google Form dari Drive → aktifkan "Impor nilai".
 *
 * Soal-soal ini adalah kuis LATIHAN dari modul MataLas (bukan soal asesmen resmi). Semua kuis dibuat di akun Anda sendiri.
 * Fungsi lain: buatSatuKuis("FW1-A") untuk satu kuis; resetProgres() untuk mengulang dari awal (kuis lama tidak dihapus).
 */
const FOLDER = 'MataLas · Kuis Paket 3';
const DATA = [
{
"code": "FW1-1",
"title": "FW1 · Hari 1 · Kenalan Sama Fillet",
"teacher": "Pak HB",
"qs": [
{
"q": "Bagian las fillet yang dipakai untuk menghitung kekuatan las adalah…",
"o": [
"Kaki (leg)",
"Throat (leher)",
"Toe",
"Lebar muka"
],
"a": 1,
"why": "Beban fillet harus melewati bidang leher, penampang terkecil logam las. Luas efektif = throat × panjang las."
},
{
"q": "\"Toe\" pada las fillet adalah…",
"o": [
"Titik terdalam sambungan",
"Garis pertemuan muka las dengan permukaan plat",
"Ujung elektroda",
"Bagian tengah muka las"
],
"a": 1,
"why": "Ada dua toe. Di toe-lah undercut dan overlap biasanya ditemukan."
},
{
"q": "Gambar ISO menulis a5 untuk fillet sama kaki. Ukuran kakinya sekitar…",
"o": [
"3,5 mm",
"5 mm",
"7,1 mm",
"10 mm"
],
"a": 2,
"why": "z = a × √2 = 5 × 1,414 ≈ 7,1 mm."
},
{
"q": "Gambar AWS menulis fillet 8 mm. Artinya…",
"o": [
"Throat 8 mm",
"Ukuran kaki 8 mm",
"Panjang las 8 mm",
"Lebar muka 8 mm"
],
"a": 1,
"why": "AWS menyatakan ukuran fillet sebagai ukuran kaki (leg size). Throat-nya ≈ 8 × 0,707 ≈ 5,7 mm."
},
{
"q": "Fillet dengan kaki z₁ = 10 mm dan z₂ = 6 mm. Ukuran fillet yang dilaporkan adalah…",
"o": [
"10 mm",
"8 mm (rata-rata)",
"6 mm (kaki terkecil)",
"16 mm"
],
"a": 2,
"why": "Ukuran fillet ditentukan oleh segitiga terbesar yang muat di penampang, jadi dibatasi kaki terkecil."
},
{
"q": "Las fillet bermuka cekung. Kakinya terlihat 10 mm. Yang benar…",
"o": [
"Pasti fillet 10 mm",
"Throat bisa lebih tipis dari 0,707 × 10; harus diukur throat-nya",
"Cekung selalu ditolak",
"Cekung tidak perlu diukur"
],
"a": 1,
"why": "Pada muka cekung, kaki bisa menipu. Ukur dengan sisi throat fillet gauge."
},
{
"q": "Dua plat ditumpuk lalu ujung plat atas dilas ke plat bawah. Ini sambungan…",
"o": [
"T-joint",
"Butt joint",
"Lap joint",
"Edge joint"
],
"a": 2,
"why": "Lap joint: plat bertumpuk. Kaki vertikal fillet dibatasi tebal plat atas."
},
{
"q": "Fillet sama kaki z = 10 mm, muka rata. Lebar mukanya (toe ke toe) sekitar…",
"o": [
"7,1 mm",
"10 mm",
"14,1 mm",
"20 mm"
],
"a": 2,
"why": "b = z × √2 ≈ 14,1 mm. Lebar muka dipakai di rumus batas konveksitas."
},
{
"q": "Root yang tidak menyatu pada fillet umumnya…",
"o": [
"Langsung terlihat saat VT",
"Tidak terlihat saat VT; dicek dengan makro etsa atau fillet break test",
"Selalu terlihat sebagai undercut",
"Hanya terlihat dengan lux meter"
],
"a": 1,
"why": "VT hanya melihat permukaan. Cacat di root fillet perlu uji makro/break atau UT."
},
{
"q": "Penetrasi yang melewati root (deep penetration) dalam sistem ISO ditulis dengan simbol…",
"o": [
"z",
"a",
"s",
"b"
],
"a": 2,
"why": "s = throat termasuk penetrasi. Hanya boleh dipakai bila prosedur membuktikan penetrasinya."
}
]
},
{
"code": "FW1-2",
"title": "FW1 · Hari 2 · Simbol & Ukur",
"teacher": "Pak HB",
"qs": [
{
"q": "Simbol AWS: segitiga fillet berada di bawah garis referensi. Las ada di…",
"o": [
"Sisi panah",
"Sisi lain",
"Kedua sisi",
"Tidak ada las"
],
"a": 0,
"why": "AWS A2.4: bawah garis = sisi panah, atas garis = sisi lain."
},
{
"q": "Simbol ISO 2553 (sistem A): segitiga menempel di garis putus-putus. Las ada di…",
"o": [
"Sisi panah",
"Sisi lain",
"Kedua sisi",
"Di lapangan"
],
"a": 1,
"why": "Garis utuh = sisi panah, garis putus-putus (identification line) = sisi lain."
},
{
"q": "AWS menulis 50-150 di kanan simbol fillet. Artinya…",
"o": [
"Panjang 50, celah 150",
"Panjang segmen 50 mm, pitch 150 mm (pusat ke pusat)",
"Ukuran 50 mm, panjang 150 mm",
"Ada 50 segmen"
],
"a": 1,
"why": "Format AWS: panjang-pitch. Pitch diukur dari pusat segmen ke pusat segmen berikutnya."
},
{
"q": "ISO menulis 4 × 50 (100). Artinya…",
"o": [
"4 mm × 50 mm, pitch 100",
"4 segmen @ 50 mm, celah 100 mm antar segmen",
"Ukuran a4, panjang 50, total 100",
"Segmen 100 mm"
],
"a": 1,
"why": "Format ISO: n × l (e). e adalah jarak celah antar segmen, BUKAN pusat ke pusat."
},
{
"q": "Lingkaran kecil di pertemuan garis panah dan garis referensi artinya…",
"o": [
"Las titik",
"Las keliling penuh (all-around)",
"Las di lapangan",
"Gerinda rata"
],
"a": 1,
"why": "Lingkaran = all-around, misalnya keliling pipa yang menembus plat."
},
{
"q": "Bendera kecil di pertemuan garis panah dan garis referensi artinya…",
"o": [
"Las di lapangan / lokasi pemasangan",
"Las wajib di-NDT",
"Las diperiksa klien",
"Las sementara"
],
"a": 0,
"why": "Field weld: dikerjakan di lokasi pemasangan, bukan di bengkel."
},
{
"q": "Menurut ISO 17637, iluminasi minimum permukaan untuk inspeksi visual adalah…",
"o": [
"50 lx",
"150 lx",
"350 lx",
"2000 lx"
],
"a": 2,
"why": "Minimum 350 lx, disarankan 500 lx. Mata ≤ 600 mm dari permukaan, sudut pandang ≥ 30°."
},
{
"q": "Profil fillet cembung. Sisi fillet gauge yang dipakai…",
"o": [
"Sisi throat",
"Sisi kaki (leg)",
"Bridge cam saja",
"Tidak perlu gauge"
],
"a": 1,
"why": "Cembung/rata → ukur kaki. Cekung → ukur throat."
},
{
"q": "Saat mengukur sisi kaki, bilah gauge 8 mm meninggalkan celah sebelum toe. Artinya…",
"o": [
"Kaki las > 8 mm",
"Kaki las < 8 mm, coba bilah lebih kecil",
"Gauge rusak",
"Las pasti diterima"
],
"a": 1,
"why": "Ujung bilah melewati toe → bilah kepanjangan → kaki lebih kecil dari 8 mm."
},
{
"q": "Sebelum dipakai, alat ukur (gauge) inspektur harus…",
"o": [
"Dicat ulang",
"Dalam kondisi baik dan terkontrol/terkalibrasi sesuai sistem mutu",
"Dipinjam dari welder",
"Diganti setiap hari"
],
"a": 1,
"why": "Hasil ukur dari alat yang aus atau tidak terkontrol tidak bisa dipertanggungjawabkan."
}
]
},
{
"code": "FW1-A",
"title": "FW1 · Kuis Akhir",
"teacher": "Pak HB",
"qs": [
{
"q": "Overlap pada fillet, acuan AWS D1.1…",
"o": [
"Diterima bila < 2 mm",
"Tidak diterima (profil tidak dapat diterima)",
"Diterima di beban statis",
"Tergantung warna"
],
"a": 1,
"why": "AWS memasukkan overlap ke profil yang tidak dapat diterima."
},
{
"q": "Retak memanjang 3 mm di muka fillet, acuan ISO 5817 level D…",
"o": [
"Diterima, level D longgar",
"Ditolak, retak tidak diizinkan di semua level",
"Diterima bila < 5 mm",
"Cukup digerinda tanpa laporan"
],
"a": 1,
"why": "Crack (100) tidak diizinkan di semua level. Yang boleh di D hanya crater crack (104)."
},
{
"q": "Cara mendeteksi root tidak menyatu pada fillet…",
"o": [
"Lux meter",
"Makro etsa atau fillet break test",
"Hanya melihat muka las",
"Mengukur kaki"
],
"a": 1,
"why": "Cacat di root fillet tidak terlihat saat VT."
},
{
"q": "Penyebab paling umum undercut…",
"o": [
"Arus terlalu rendah",
"Arus/tegangan terlalu tinggi atau sudut elektroda salah",
"Plat terlalu tebal",
"Elektroda terlalu kering"
],
"a": 1,
"why": "Panas berlebih di toe + sudut salah → logam induk termakan tanpa terisi."
},
{
"q": "Penyebab paling umum porositas…",
"o": [
"Elektroda lembap, gas pelindung terganggu angin, permukaan kotor",
"Arus terlalu tinggi saja",
"Plat terlalu tipis",
"Gauge rusak"
],
"a": 0,
"why": "Sumber gas: uap air, kontaminan, atau perlindungan gas yang hilang."
},
{
"q": "Undercut 0,8 mm pada web 10 mm, acuan AWS D1.1 statis…",
"o": [
"Accept (≤ 1 mm)",
"Reject",
"Tidak diatur",
"Accept hanya bila panjang < 10 mm"
],
"a": 0,
"why": "AWS statis: ≤ 1 mm untuk material < 25 mm."
},
{
"q": "Undercut 0,8 mm pada web 10 mm, acuan ISO 5817 level C…",
"o": [
"Accept",
"Reject (batas 0,1t, maks 0,5 mm)",
"Tidak diatur",
"Accept bila dicat"
],
"a": 1,
"why": "ISO C: h ≤ 0,1·t, maksimum 0,5 mm → 0,8 mm ditolak."
},
{
"q": "Fillet gambar 8 mm, terukur 6,5 mm sepanjang 12,5% panjang las. Acuan AWS statis…",
"o": [
"Accept, kurang 1,5 mm masih dalam batas 3 mm",
"Reject, karena bagian undersize lebih dari 10% panjang las",
"Accept, karena hanya sebagian",
"Tidak perlu dicek"
],
"a": 1,
"why": "AWS: underrun boleh sampai batas tertentu ASALKAN ≤ 10% panjang las."
},
{
"q": "Spatter di sekitar las. Siapa yang menentukan boleh/tidaknya?",
"o": [
"Selalu ditolak",
"Selalu diterima",
"Spesifikasi proyek (mis. sebelum painting harus bersih)",
"Welder"
],
"a": 2,
"why": "Code umumnya tidak memberi angka spatter; spesifikasi proyek yang mengatur."
},
{
"q": "Ditemukan arc strike di plat. Menurut AWS…",
"o": [
"Dibiarkan saja",
"Harus ditangani: digerinda halus lalu diperiksa (mis. retak)",
"Dicat supaya tidak kelihatan",
"Hanya dicatat"
],
"a": 1,
"why": "Arc strike bisa menyebabkan titik keras atau retak mikro."
},
{
"q": "Fillet dibuat jauh lebih besar dari gambar. Pernyataan yang benar…",
"o": [
"Selalu lebih baik",
"Bisa bermasalah: distorsi, tegangan sisa, biaya; ISO 5817 membatasi throat berlebih di level B & C",
"Tidak pernah dicek",
"Wajib reject"
],
"a": 1,
"why": "Makin besar bukan berarti makin baik."
},
{
"q": "Laporan VT fillet minimal memuat…",
"o": [
"Nama welder saja",
"Identitas benda uji/WPS/welder, acuan, lokasi, jenis & ukuran temuan, keputusan, tanda tangan inspektur",
"Foto saja",
"Harga material"
],
"a": 1,
"why": "Laporan harus bisa ditelusuri dan dipertanggungjawabkan."
},
{
"q": "Satu temuan di sambungan ditolak, temuan lain diterima. Status sambungan…",
"o": [
"Accept",
"Reject: NCR, repair sesuai prosedur, lalu inspeksi ulang",
"Setengah accept",
"Diserahkan ke welder"
],
"a": 1,
"why": "Satu temuan reject = sambungan reject sampai diperbaiki & diperiksa ulang."
},
{
"q": "Fillet dengan lebar muka 12 mm, konveksitas 2,5 mm. Acuan AWS…",
"o": [
"Accept (W 8–25 mm → maks 3 mm)",
"Reject",
"Tidak diatur",
"Accept hanya di beban siklik"
],
"a": 0,
"why": "AWS: lebar muka antara 8 dan 25 mm → konveksitas maksimum 3 mm."
},
{
"q": "Fillet a = 5 mm, satu pori permukaan Ø 1,2 mm. Acuan ISO 5817 level C…",
"o": [
"Accept",
"Reject (batas 0,2a = 1,0 mm)",
"Tidak diatur",
"Accept bila hanya satu"
],
"a": 1,
"why": "ISO C: d ≤ 0,2·a, maks 2 mm → 1,0 mm. Pori 1,2 mm ditolak."
}
]
},
{
"code": "FW2-1",
"title": "FW2 · Hari 1 · Fillet di Struktur Kapal",
"teacher": "Pak Fajar",
"qs": [
{
"q": "Las fillet antara longitudinal dan pelat dasar di kapal paling sering berupa…",
"o": [
"Butt groove",
"Fillet menerus atau intermittent dua sisi",
"Plug weld",
"Las titik"
],
"a": 1,
"why": "Longitudinal dilas fillet ke pelat, menerus atau intermittent sesuai gambar & rules kelas."
},
{
"q": "Gambar minta intermittent 75-150 (AWS). Jarak pusat-ke-pusat dua segmen terukur 190 mm. Temuan…",
"o": [
"OK",
"Pitch terlalu besar → tidak sesuai gambar",
"Segmen terlalu panjang",
"Tidak perlu dicatat"
],
"a": 1,
"why": "Pitch maksimum 150 mm. 190 mm berarti ada bagian yang tidak dilas sesuai rencana."
},
{
"q": "Fungsi scallop di floor pada pertemuan dengan pelat dasar…",
"o": [
"Hiasan",
"Memberi jalan las menerus & mencegah las saling bertabrakan",
"Tempat baut",
"Mengurangi berat saja"
],
"a": 1,
"why": "Scallop mencegah persilangan las dan memudahkan las menerus di bawahnya."
},
{
"q": "Mengapa ujung stiffener (snipe/end) mendapat perhatian khusus?",
"o": [
"Paling mudah dilas",
"Konsentrasi tegangan: awal retak fatigue bila las ujung/wrap-around buruk",
"Tidak pernah diperiksa",
"Karena dicat duluan"
],
"a": 1,
"why": "Banyak retak di kapal dimulai di ujung stiffener/bracket."
},
{
"q": "Segmen intermittent di ujung stiffener biasanya…",
"o": [
"Boleh tidak ada",
"Wajib ada (sesuai gambar/rules kelas), sering dengan las memutar ujung",
"Hanya di satu sisi",
"Diganti baut"
],
"a": 1,
"why": "Ujung harus terikat. Cek ketentuan rules kelas & gambar proyek."
},
{
"q": "Collar plate dipakai untuk…",
"o": [
"Menutup slot tempat longitudinal menembus floor/web",
"Menambah lantai",
"Mengganti bracket",
"Pelindung cat"
],
"a": 0,
"why": "Collar plate dilas fillet ke floor dan ke longitudinal."
},
{
"q": "Urutan las dua sisi yang mengurangi distorsi…",
"o": [
"Satu sisi selesai dulu",
"Bergantian / simetris kedua sisi",
"Acak",
"Tergantung cuaca"
],
"a": 1,
"why": "Penyusutan seimbang di kedua sisi."
},
{
"q": "Las intermittent \"chain\" artinya…",
"o": [
"Segmen berselang-seling",
"Segmen kedua sisi saling berhadapan",
"Las menerus",
"Las rantai jangkar"
],
"a": 1,
"why": "Chain = berhadapan; staggered = selang-seling."
},
{
"q": "Saat patroli stiffener 12 m, cara paling efisien mencatat lokasi temuan…",
"o": [
"\"Di tengah-tengah\"",
"Jarak dari titik acuan (frame/ujung) + sisi + nomor stiffener",
"Foto saja tanpa keterangan",
"Diingat"
],
"a": 1,
"why": "Lokasi harus bisa ditemukan lagi oleh orang lain untuk repair & inspeksi ulang."
},
{
"q": "Fillet oversize di seluruh stiffener (gambar z5, terukur z7)…",
"o": [
"Selalu lebih baik",
"Dicatat: menambah berat, distorsi, biaya; dibandingkan dengan toleransi/spesifikasi",
"Langsung reject",
"Tidak perlu diukur"
],
"a": 1,
"why": "Laporkan hasil ukur dan bandingkan dengan ketentuan; jangan diam karena \"lebih besar\"."
}
]
},
{
"code": "FW2-2",
"title": "FW2 · Hari 2 · Bongkar Fillet",
"teacher": "Pak Fajar",
"qs": [
{
"q": "Tujuan utama fillet weld break test adalah memeriksa…",
"o": [
"Warna las",
"Fusi di root & cacat dalam (pori, inklusi) yang tidak terlihat dari luar",
"Kekerasan",
"Ketebalan cat"
],
"a": 1,
"why": "Patahan membuka bidang las supaya root & fusinya terlihat."
},
{
"q": "Pada break test (ringkasan AWS D1.1, cek edisi), indikasi tunggal terbesar yang masih diterima…",
"o": [
"≤ 2,4 mm (3/32 in)",
"≤ 6 mm",
"≤ 10 mm",
"Tidak dibatasi"
],
"a": 0,
"why": "Pori/inklusi tunggal maksimum ±2,4 mm; jumlah dimensi terbesar ≤ 10 mm per 150 mm."
},
{
"q": "Permukaan patahan menunjukkan las tidak sampai ke root. Hasilnya…",
"o": [
"Lulus bila pori sedikit",
"Gagal: fusi lengkap sampai root wajib",
"Lulus bila panjang < 10 mm",
"Ulang tanpa catatan"
],
"a": 1,
"why": "Fusi ke root adalah syarat utama."
},
{
"q": "Spesimen break test tertekuk rata tanpa patah. Artinya…",
"o": [
"Gagal",
"Lulus (menurut ringkasan AWS)",
"Harus dipatahkan dengan palu lagi",
"Tidak sah"
],
"a": 1,
"why": "Tertekuk rata tanpa patah menunjukkan las ulet dan menyatu; dianggap lulus (cek edisi)."
},
{
"q": "Langkah makro etsa yang benar…",
"o": [
"Potong → etsa → selesai",
"Potong melintang → gerinda/amplas bertahap → poles → etsa → bilas & keringkan → amati/foto",
"Cat → etsa",
"Las ulang → etsa"
],
"a": 1,
"why": "Permukaan harus halus dulu supaya hasil etsa jelas."
},
{
"q": "Etsa makro baja karbon umumnya memakai…",
"o": [
"Air garam",
"Larutan asam encer seperti nital (sesuai prosedur lab)",
"Oli",
"Cat semprot"
],
"a": 1,
"why": "Nital (asam nitrat dalam alkohol) umum dipakai. Ikuti prosedur & K3 lab."
},
{
"q": "Dari makro, hal yang TIDAK bisa diketahui…",
"o": [
"Penetrasi",
"Jumlah pass",
"Ukuran kaki aktual",
"Kekuatan tarik pasti dalam MPa"
],
"a": 3,
"why": "Makro menunjukkan geometri & fusi. Kekuatan tarik perlu uji tarik."
},
{
"q": "Garis gelap tipis di antara logam las dan web, tidak menyatu, pada makro. Temuan…",
"o": [
"Lack of fusion",
"HAZ normal",
"Pass kedua",
"Bekas gerinda"
],
"a": 0,
"why": "Celah tak menyatu di sisi dinding = lack of fusion (401)."
},
{
"q": "APD minimal saat membuat larutan etsa…",
"o": [
"Tidak perlu",
"Sarung tangan tahan bahan kimia, kacamata/face shield, ruang berventilasi",
"Helm las saja",
"Sepatu biasa"
],
"a": 1,
"why": "Bahan kimia korosif & mudah terbakar (alkohol). Ikuti MSDS."
},
{
"q": "Makro fillet memperlihatkan HAZ yang lebar sekali dibanding contoh lain. Kemungkinan penyebab…",
"o": [
"Heat input tinggi",
"Kawat terlalu kecil",
"Plat terlalu dingin",
"Etsa terlalu lama saja"
],
"a": 0,
"why": "Heat input tinggi melebarkan HAZ. Bandingkan dengan parameter WPS."
}
]
},
{
"code": "FW2-A",
"title": "FW2 · Kuis Akhir",
"teacher": "Pak Fajar",
"qs": [
{
"q": "Welder lulus uji fillet posisi 2F (AWS). Ia boleh mengelas fillet posisi…",
"o": [
"Semua posisi",
"1F dan 2F",
"2F saja",
"3F dan 4F"
],
"a": 1,
"why": "Ringkasan AWS D1.1 (pelat, fillet): 2F mencakup 1F & 2F. Cek tabel edisi yang dipakai."
},
{
"q": "Welder lulus 3F. Pekerjaan berikutnya fillet di atas kepala (4F). Boleh?",
"o": [
"Boleh",
"Tidak: 3F mencakup 1F, 2F, 3F saja",
"Boleh bila diawasi",
"Boleh bila fillet kecil"
],
"a": 1,
"why": "Butuh kualifikasi 4F (atau 3F + 4F)."
},
{
"q": "Padanan posisi ISO untuk 4F (overhead fillet) adalah…",
"o": [
"PA",
"PB",
"PD",
"PF"
],
"a": 2,
"why": "PA = datar, PB = horizontal (2F), PD = overhead (4F), PF = vertikal naik (3F naik)."
},
{
"q": "Uji fillet welder (ISO 9606-1) biasanya dinilai dengan…",
"o": [
"Visual saja",
"Visual + uji patah (fracture) atau makro",
"Uji tarik saja",
"Hanya wawancara"
],
"a": 1,
"why": "Spesimen fillet: VT lalu fracture test atau makro (cek standar)."
},
{
"q": "Welder tidak mengelas dengan proses itu selama lebih dari 6 bulan. Umumnya…",
"o": [
"Kualifikasi tetap berlaku selamanya",
"Kualifikasi perlu dikonfirmasi/diuji ulang sesuai standar",
"Hanya ganti kartu",
"Tidak ada aturan"
],
"a": 1,
"why": "AWS & ISO punya ketentuan kontinuitas ±6 bulan. Cek edisi."
},
{
"q": "Saat patroli, segmen intermittent hilang satu di tengah stiffener. Disposisi NCR yang tepat…",
"o": [
"Use-as-is",
"Repair: tambahkan segmen sesuai gambar & WPS, lalu inspeksi ulang",
"Gerinda",
"Cat saja"
],
"a": 1,
"why": "Kekurangan las diperbaiki dengan menambah las."
},
{
"q": "Overlap di toe sepanjang 40 mm. Disposisi yang umum…",
"o": [
"Rework: gerinda sampai profil memenuhi, cek MT/PT bila perlu",
"Use-as-is",
"Las ulang seluruh stiffener",
"Abaikan"
],
"a": 0,
"why": "Overlap biasanya dihilangkan dengan gerinda; bila meninggalkan undercut/cacat, perbaiki sesuai prosedur."
},
{
"q": "Retak di ujung stiffener (snipe). Langkah yang benar…",
"o": [
"Gerinda tipis lalu cat",
"NCR → buang retak sampai hilang (cek MT/PT) → las ulang sesuai prosedur → inspeksi ulang",
"Use-as-is",
"Tunggu retak memanjang"
],
"a": 1,
"why": "Retak selalu reject dan harus dihilangkan seluruhnya."
},
{
"q": "Disposisi \"use-as-is\" boleh dipakai bila…",
"o": [
"Inspektur setuju sendiri",
"Ada persetujuan resmi pihak berwenang (engineer/klien/kelas) dan terdokumentasi",
"Welder minta",
"Kejar target"
],
"a": 1,
"why": "Use-as-is = konsesi, bukan keputusan inspektur pribadi."
},
{
"q": "Setelah repair, laporan inspeksi ulang harus…",
"o": [
"Tidak perlu",
"Menyebut nomor NCR, hasil inspeksi ulang, dan status (closed bila memenuhi)",
"Cukup lisan",
"Ditulis welder"
],
"a": 1,
"why": "Jejak dokumen NCR → repair → inspeksi ulang harus utuh."
},
{
"q": "Fillet break test: 3 pori Ø 2 mm dan 1 inklusi 3 mm dalam 150 mm. Hasil (ringkasan AWS)…",
"o": [
"Lulus",
"Gagal: ada indikasi > 2,4 mm",
"Lulus karena jumlah 9 mm < 10 mm",
"Tidak bisa dinilai"
],
"a": 1,
"why": "Satu syarat gagal (indikasi tunggal > 2,4 mm) sudah cukup untuk gagal."
},
{
"q": "Makro menunjukkan kaki 6 dan 6 mm, tetapi root tidak menyatu 1,5 mm. Throat efektif…",
"o": [
"Tetap 4,2 mm",
"Berkurang karena root tidak menyatu",
"Bertambah",
"Tidak relevan"
],
"a": 1,
"why": "Bagian yang tidak menyatu tidak menahan beban."
},
{
"q": "Mengapa lokasi temuan dicatat dengan nomor stiffener, sisi, dan jarak dari frame?",
"o": [
"Formalitas",
"Supaya temuan bisa ditemukan lagi untuk repair & inspeksi ulang",
"Supaya laporan panjang",
"Untuk welder saja"
],
"a": 1,
"why": "Traceability."
},
{
"q": "Stiffener dilas penuh sisi kiri lalu kanan, hasilnya miring melebihi toleransi. Ini temuan…",
"o": [
"Bukan urusan inspektur",
"Dimensi/distorsi: diukur, dibandingkan toleransi, NCR bila lewat",
"Cacat permukaan las",
"Selalu diterima"
],
"a": 1,
"why": "Inspektur juga memeriksa dimensi & distorsi."
},
{
"q": "Welder W-15 lulus 2F, ditugaskan mengelas bracket vertikal (3F). Kamu…",
"o": [
"Diam",
"Hentikan/laporkan: welder belum terkualifikasi untuk 3F",
"Izinkan bila welder senior",
"Tanda tangan WPQ baru sendiri"
],
"a": 1,
"why": "Verifikasi kualifikasi welder adalah tugas inspektur sebelum las dimulai."
}
]
},
{
"code": "GW1-1",
"title": "GW1 · Hari 1 · Anatomi Groove",
"teacher": "Pak Asrafi",
"qs": [
{
"q": "Single V dengan sudut groove 60°. Sudut bevel tiap pelat…",
"o": [
"60°",
"30°",
"45°",
"120°"
],
"a": 1,
"why": "Sudut groove = 2 × sudut bevel."
},
{
"q": "Fungsi utama root face (land)…",
"o": [
"Hiasan",
"Menahan root supaya tidak jebol (burn-through)",
"Mempercepat las",
"Tempat simbol"
],
"a": 1,
"why": "Root face terlalu tebal → tidak tembus; terlalu tipis → jebol."
},
{
"q": "Celah root terlalu sempit cenderung menyebabkan…",
"o": [
"Burn-through",
"Root tidak tembus",
"Reinforcement berlebih",
"Spatter"
],
"a": 1,
"why": "Logam las tidak bisa mencapai/menembus root."
},
{
"q": "CJP artinya…",
"o": [
"Las hanya di permukaan",
"Penetrasi & fusi penuh di seluruh tebal sambungan",
"Las sudut",
"Las titik"
],
"a": 1,
"why": "Complete Joint Penetration."
},
{
"q": "Pelat 25 mm lebih sering memakai kampuh X dibanding V karena…",
"o": [
"Lebih mudah dibuat",
"Logam las lebih sedikit & distorsi lebih seimbang",
"Tidak perlu back gouging",
"Lebih cantik"
],
"a": 1,
"why": "Tapi kampuh X perlu akses dua sisi dan back gouging."
},
{
"q": "Simbol groove AWS berada di atas garis referensi. Kampuh ada di…",
"o": [
"Sisi panah",
"Sisi lain",
"Kedua sisi",
"Lapangan"
],
"a": 1,
"why": "AWS: bawah = sisi panah, atas = sisi lain."
},
{
"q": "Pada simbol groove AWS, angka di dalam simbol V adalah…",
"o": [
"Sudut groove",
"Celah root",
"Tebal pelat",
"Panjang las"
],
"a": 1,
"why": "Sudut ditulis di luar simbol."
},
{
"q": "Simbol single bevel: panah harus menunjuk…",
"o": [
"Pelat yang tidak dibevel",
"Pelat yang dibevel",
"Bebas",
"Ke welder"
],
"a": 1,
"why": "Untuk bevel/J, panah menunjuk anggota yang dipersiapkan (dibevel)."
},
{
"q": "Logam las per meter paling besar dipengaruhi…",
"o": [
"Warna elektroda",
"Sudut groove, tebal pelat, dan celah",
"Merek mesin",
"Panjang kabel"
],
"a": 1,
"why": "Luas groove naik cepat dengan sudut & tebal."
},
{
"q": "Reinforcement cap diukur…",
"o": [
"Dari root",
"Dari permukaan pelat di sebelahnya sampai titik tertinggi muka las",
"Dari tengah pelat",
"Tidak perlu"
],
"a": 1,
"why": "Pakai welding gauge / bridge cam."
}
]
},
{
"code": "GW1-2",
"title": "GW1 · Hari 2 · Fit-up & Selama Las",
"teacher": "Pak Asrafi",
"qs": [
{
"q": "Hold point \"fit-up\" di ITP artinya…",
"o": [
"Boleh lanjut kapan saja",
"Welder tidak boleh mulai sebelum fit-up diperiksa & dilepas inspektur",
"Hanya dicatat",
"Klien diundang tapi tidak wajib"
],
"a": 1,
"why": "Hold = berhenti sampai release."
},
{
"q": "Alat yang tepat untuk mengukur celah root…",
"o": [
"Bevel protractor",
"Taper gauge / feeler",
"Lux meter",
"Termometer"
],
"a": 1,
"why": "Taper gauge diselipkan ke celah, baca skalanya."
},
{
"q": "Hi-lo 1,6 mm pada pelat 10 mm, acuan AWS (≤ 10% t, maks 3 mm)…",
"o": [
"OK",
"Melebihi 1,0 mm → perbaiki fit-up sebelum dilas",
"OK bila dilas pelan",
"Tidak diatur"
],
"a": 1,
"why": "Lebih murah diperbaiki saat fit-up daripada setelah dilas."
},
{
"q": "Sudut groove terukur 48°, WPS 55–70°. Keputusan…",
"o": [
"Lanjut",
"Tahan: perbaiki bevel sampai dalam rentang WPS",
"Tambah arus",
"Ganti welder"
],
"a": 1,
"why": "Sudut terlalu kecil menyulitkan fusi dinding & root."
},
{
"q": "Tujuan back gouging…",
"o": [
"Mempercantik",
"Membuang root sisi pertama sampai logam sehat sebelum las sisi kedua",
"Mengurangi biaya",
"Mempercepat pendinginan"
],
"a": 1,
"why": ""
},
{
"q": "Run-on/run-off tab dipotong setelah las. Ujung sambungan lalu…",
"o": [
"Dibiarkan kasar",
"Dirapikan & diperiksa (VT, bila perlu PT/MT)",
"Dicat langsung",
"Dilas lagi"
],
"a": 1,
"why": ""
},
{
"q": "Preheat diukur…",
"o": [
"Setelah las selesai",
"Sebelum mulai las, pada jarak yang ditentukan dari kampuh",
"Hanya di tengah pelat",
"Tidak perlu"
],
"a": 1,
"why": ""
},
{
"q": "Slag tertinggal di antara pass bisa menjadi…",
"o": [
"Undercut",
"Inklusi slag",
"Spatter",
"Arc strike"
],
"a": 1,
"why": ""
},
{
"q": "Root pass sudah dilas dari satu sisi dengan backing keramik. Yang diperiksa setelah backing dilepas…",
"o": [
"Tidak ada",
"Profil root: penetrasi berlebih, cekung, tidak tembus, retak",
"Warna cat",
"Panjang kabel"
],
"a": 1,
"why": ""
},
{
"q": "Welder memakai elektroda dari kotak terbuka di lantai (low hydrogen). Kamu…",
"o": [
"Biarkan",
"Ingatkan: elektroda low hydrogen harus dari oven/holding sesuai ketentuan",
"Pakai juga",
"Catat besok"
],
"a": 1,
"why": "Elektroda lembap → porositas & retak hidrogen."
}
]
},
{
"code": "GW1-A",
"title": "GW1 · Kuis Akhir",
"teacher": "Pak Asrafi",
"qs": [
{
"q": "Reinforcement 2,5 mm pada butt, acuan AWS (≤ 3 mm)…",
"o": [
"Accept",
"Reject",
"Tidak diatur",
"Tergantung warna"
],
"a": 0,
"why": "AWS profil: reinforcement ≤ 3 mm."
},
{
"q": "Underfill 0,5 mm pendek, acuan AWS…",
"o": [
"Accept",
"Reject: groove kurang terisi termasuk profil tidak dapat diterima",
"Accept bila pendek",
"Tidak diatur"
],
"a": 1,
"why": ""
},
{
"q": "Hi-lo 1,0 mm pada pelat 12 mm, acuan AWS…",
"o": [
"Accept (batas 1,2 mm)",
"Reject",
"Tidak diatur",
"Accept hanya bila dicat"
],
"a": 0,
"why": "10% × 12 = 1,2 mm."
},
{
"q": "Undercut 0,5 mm, butt tegak lurus tegangan tarik pada anggota utama, AWS beban siklik…",
"o": [
"Accept",
"Reject (batas 0,25 mm)",
"Tidak diatur",
"Accept bila < 10 mm"
],
"a": 1,
"why": ""
},
{
"q": "Satu pori permukaan pada butt CJP tegak lurus tegangan tarik, AWS…",
"o": [
"Accept",
"Reject: tidak boleh ada porositas terlihat",
"Accept bila < 1 mm",
"Tidak diatur"
],
"a": 1,
"why": ""
},
{
"q": "Crater crack 2 mm, acuan ISO 5817 level D…",
"o": [
"Reject",
"Accept (hanya level D)",
"Tidak diatur",
"Selalu repair"
],
"a": 1,
"why": "Crater crack (104) boleh di D; tidak boleh di B & C."
},
{
"q": "Retak memanjang 5 mm di tengah las, ISO 5817 level D…",
"o": [
"Accept",
"Reject (retak tidak boleh di semua level)",
"Accept bila pendek",
"Tidak diatur"
],
"a": 1,
"why": ""
},
{
"q": "Root tidak tembus pada sambungan CJP, AWS…",
"o": [
"Accept",
"Reject: CJP wajib tembus & menyatu penuh",
"Tidak diatur",
"Accept bila < 25 mm"
],
"a": 1,
"why": ""
},
{
"q": "Penetrasi berlebih 3,6 mm, lebar root 5 mm, ISO 5817 level B (h ≤ 1 + 0,2b, maks 3)…",
"o": [
"Accept",
"Reject (batas 2 mm)",
"Tidak diatur",
"Accept bila dicat"
],
"a": 1,
"why": "1 + 0,2 × 5 = 2 mm."
},
{
"q": "Lack of fusion di dinding groove umumnya terdeteksi dengan…",
"o": [
"VT saja",
"UT atau RT",
"Lux meter",
"Penggaris"
],
"a": 1,
"why": "VT mencegahnya lewat kontrol proses."
},
{
"q": "Burn-through ditemukan. Disposisi umum…",
"o": [
"Use-as-is",
"Repair sesuai prosedur lalu inspeksi ulang",
"Dicat",
"Dibiarkan"
],
"a": 1,
"why": ""
},
{
"q": "Mengapa hi-lo sebaiknya dicek saat fit-up?",
"o": [
"Formalitas",
"Memperbaikinya sebelum dilas jauh lebih mudah & murah",
"Tidak bisa diukur setelah las",
"Supaya welder senang"
],
"a": 1,
"why": ""
},
{
"q": "Laporan VT butt memuat…",
"o": [
"Nama welder saja",
"Identitas sambungan/WPS/welder, acuan, lokasi, jenis & ukuran temuan (muka & root), keputusan, tanda tangan",
"Foto saja",
"Harga"
],
"a": 1,
"why": ""
},
{
"q": "Satu temuan reject pada sambungan. Status…",
"o": [
"Accept",
"Reject → NCR → repair → inspeksi ulang",
"Setengah",
"Tunda"
],
"a": 1,
"why": ""
},
{
"q": "Reinforcement 3,4 mm, lebar muka 16 mm, ISO 5817 level C (h ≤ 1 + 0,15b, maks 7)…",
"o": [
"Accept (batas 3,4 mm)",
"Reject",
"Tidak diatur",
"Accept hanya di D"
],
"a": 0,
"why": "1 + 0,15 × 16 = 3,4 mm → tepat di batas, diterima. AWS (≤ 3 mm) justru menolak!"
}
]
},
{
"code": "GW2-1",
"title": "GW2 · Hari 1 · Pipa 101 & Posisi",
"teacher": "Pak Chandra",
"qs": [
{
"q": "Pipa NPS 6 Sch 40 dan NPS 6 Sch 80 memiliki…",
"o": [
"OD sama, tebal beda",
"OD beda, tebal sama",
"Semua sama",
"Semua beda"
],
"a": 0,
"why": "Schedule mengubah tebal (ke dalam), OD tetap."
},
{
"q": "OD pipa NPS 6 adalah…",
"o": [
"152,4 mm",
"168,3 mm",
"160 mm",
"150 mm"
],
"a": 1,
"why": "Di bawah NPS 14, OD tidak sama dengan NPS × 25,4. Pakai tabel (ASME B36.10)."
},
{
"q": "Posisi uji pipa 6G artinya…",
"o": [
"Pipa diputar",
"Sumbu pipa miring ±45°, pipa tidak diputar",
"Sumbu tegak",
"Sumbu mendatar diputar"
],
"a": 1,
"why": "6G mencakup semua posisi."
},
{
"q": "Welder lulus 2G pipa (sumbu tegak). Ringkasan ASME IX: posisi groove yang dicakup…",
"o": [
"F dan H",
"Semua",
"V dan O",
"F saja"
],
"a": 0,
"why": "2G → F & H. Butuh 5G atau 6G untuk vertikal & overhead."
},
{
"q": "Posisi 5G: sumbu pipa…",
"o": [
"Tegak, diam",
"Mendatar, diam (welder mengelilingi pipa)",
"Mendatar, diputar",
"Miring 45°"
],
"a": 1,
"why": "Satu las 5G melewati posisi datar, vertikal, dan overhead."
},
{
"q": "Lokasi temuan di girth weld paling umum dinyatakan dengan…",
"o": [
"\"Bagian bawah\"",
"Posisi jam (dilihat ke arah aliran) atau jarak dari titik 12",
"Warna",
"Nomor welder"
],
"a": 1,
"why": "Sepakati arah pandang (mis. searah aliran) dan titik nol di 12."
},
{
"q": "Pipa OD 168 mm, temuan di jam 3 (searah jarum jam dari 12). Jarak keliling dari titik 12 sekitar…",
"o": [
"132 mm",
"264 mm",
"42 mm",
"528 mm"
],
"a": 0,
"why": "π × 168 × 3/12 ≈ 132 mm."
},
{
"q": "Socket weld: sebelum dilas, ujung pipa…",
"o": [
"Ditekan sampai mentok dasar soket",
"Ditarik mundur ±1,5 mm dari dasar soket (gap)",
"Dibevel 37,5°",
"Dicat"
],
"a": 1,
"why": "Gap mencegah retak akibat ekspansi termal saat las (cek kode/WPS)."
},
{
"q": "Las pada flange slip-on termasuk…",
"o": [
"Butt groove",
"Fillet (dan biasanya fillet di bagian dalam juga)",
"Plug",
"Spot"
],
"a": 1,
"why": "Weld neck flange = butt girth; slip-on = fillet."
},
{
"q": "Mengapa root las pipa sulit diperiksa visual?",
"o": [
"Warnanya gelap",
"Root ada di dalam pipa: perlu cermin/borescope, atau RT bila tidak terjangkau",
"Root selalu bagus",
"Tidak perlu diperiksa"
],
"a": 1,
"why": ""
}
]
},
{
"code": "GW2-2",
"title": "GW2 · Hari 2 · Fit-up Pipa & Root",
"teacher": "Pak Chandra",
"qs": [
{
"q": "Sudut bevel standar ujung pipa (ASME B16.25) umumnya…",
"o": [
"30°",
"37,5°",
"45°",
"60°"
],
"a": 1,
"why": "Bevel 37,5° ± 2,5° dengan land ±1,6 mm (cek standar/WPS)."
},
{
"q": "Hi-lo diukur di sisi…",
"o": [
"Luar pipa saja",
"Dalam pipa (root), dengan hi-lo gauge",
"Tidak perlu diukur",
"Di flange"
],
"a": 1,
"why": "Yang berpengaruh pada root adalah misalignment internal."
},
{
"q": "Dua pipa sedikit lonjong (ovality). Cara mengurangi hi-lo tanpa permesinan…",
"o": [
"Las lebih panjang",
"Memutar salah satu pipa sampai sumbu panjang & pendeknya cocok",
"Menambah arus",
"Tidak bisa"
],
"a": 1,
"why": "Itulah yang kamu latih di simulasi putar pipa."
},
{
"q": "Tebal dinding dua pipa berbeda jauh. Penyelesaian umum…",
"o": [
"Dilas langsung",
"Pipa yang lebih tebal dibuat taper (mis. 1:4 / sudut maks ±30°) sesuai kode",
"Ditambal",
"Diganti flange"
],
"a": 1,
"why": "Transisi halus mencegah konsentrasi tegangan (cek ASME B31.3 / B16.25)."
},
{
"q": "Alat untuk melihat root dari dalam pipa kecil yang panjang…",
"o": [
"Lup",
"Borescope / videoskop",
"Senter biasa",
"Lux meter"
],
"a": 1,
"why": ""
},
{
"q": "Root las pipa terlihat cekung di posisi 6 jam (bagian bawah). Kemungkinan…",
"o": [
"Root concavity / suck-back",
"Excess penetration",
"Spatter",
"Arc strike"
],
"a": 0,
"why": "Di posisi overhead (6 jam) logam cair cenderung tertarik ke atas → root cekung."
},
{
"q": "Tonjolan root seperti \"es menggantung\" (icicles) di dalam pipa…",
"o": [
"Normal",
"Excess penetration: bisa ditolak & mengganggu aliran/pigging",
"Root cekung",
"Undercut"
],
"a": 1,
"why": ""
},
{
"q": "Root stainless berwarna hitam & berkerak (sugaring)…",
"o": [
"Biasanya diterima",
"Biasanya ditolak: tanda purging tidak memadai, ketahanan korosi turun",
"Tanda las bagus",
"Tidak diatur"
],
"a": 1,
"why": "Spesifikasi sering memakai kartu warna (heat tint) untuk batas yang diterima."
},
{
"q": "Purging diukur cukup bila…",
"o": [
"Sudah 1 menit",
"Kadar oksigen di dalam pipa di bawah batas prosedur (diukur oxygen analyzer)",
"Warna gas biru",
"Welder merasa cukup"
],
"a": 1,
"why": ""
},
{
"q": "Inspeksi root pipa NPS 2 yang panjang tidak bisa dilihat dengan cermin. Pilihan…",
"o": [
"Lewati saja",
"Borescope, atau RT sesuai ITP",
"Potong pipa",
"Tanya welder"
],
"a": 1,
"why": ""
}
]
},
{
"code": "GW2-A",
"title": "GW2 · Kuis Akhir",
"teacher": "Pak Chandra",
"qs": [
{
"q": "Undercut 0,9 mm, Tw 7,1 mm, ASME B31.3 Normal Fluid (≤ min(1 mm, Tw/4))…",
"o": [
"Accept",
"Reject",
"Tidak diatur",
"Accept hanya di 12 jam"
],
"a": 0,
"why": "Batas = 1 mm."
},
{
"q": "Undercut 0,9 mm, t 7,1 mm, API 1104 (> min(0,8 mm; 12,5% t) ditolak)…",
"o": [
"Accept",
"Reject",
"Tidak diatur",
"Accept bila < 50 mm"
],
"a": 1,
"why": "Batas dalam = 0,8 mm."
},
{
"q": "Crown/reinforcement 2,0 mm, API 1104 (workmanship ≤ 1,6 mm)…",
"o": [
"Accept",
"Reject (cek spesifikasi)",
"Tidak diatur",
"Accept di 6 jam"
],
"a": 1,
"why": ""
},
{
"q": "Reinforcement 2,8 mm, Tw 7,1 mm, B31.3 (6–13 mm → ≤ 3 mm)…",
"o": [
"Accept",
"Reject",
"Tidak diatur",
"Tergantung"
],
"a": 0,
"why": ""
},
{
"q": "Internal protrusion 3,2 mm, Tw 6 mm, B31.3 (Tw ≤ 6 → ≤ 1,5 mm)…",
"o": [
"Accept",
"Reject",
"Tidak diatur",
"Accept bila pendek"
],
"a": 1,
"why": ""
},
{
"q": "Crater crack 3 mm, API 1104 (crater/star crack ≤ 4 mm diterima)…",
"o": [
"Accept",
"Reject",
"Tidak diatur",
"Selalu repair"
],
"a": 0,
"why": "B31.3 menolak semua crack."
},
{
"q": "IP 0,6 mm sepanjang 30 mm, API 1104 (satu indikasi ≤ 25 mm)…",
"o": [
"Accept",
"Reject",
"Tidak diatur",
"Accept di root"
],
"a": 1,
"why": ""
},
{
"q": "IP 0,6 mm sepanjang 30 mm, Tw 7,1, B31.3 (≤ min(1, 0,2Tw), kumulatif ≤ 38 mm/150 mm)…",
"o": [
"Accept",
"Reject",
"Tidak diatur",
"Accept hanya di 12 jam"
],
"a": 0,
"why": "Satu cacat yang sama, keputusan beda per acuan!"
},
{
"q": "Retak melintang di cap, acuan mana pun…",
"o": [
"Accept bila kecil",
"Reject",
"Tergantung posisi jam",
"Cukup digerinda"
],
"a": 1,
"why": ""
},
{
"q": "Welder lulus 5G pipa. Pekerjaan pipa posisi 2G (sumbu tegak)…",
"o": [
"Boleh (5G → F, V, O)",
"Tidak boleh: 2G (horizontal) tidak dicakup 5G",
"Boleh bila diawasi",
"Selalu boleh"
],
"a": 1,
"why": "Ringkasan ASME IX: 5G → F, V, O. 2G + 5G atau 6G → semua posisi."
},
{
"q": "Laporan VT girth weld sebaiknya mencantumkan lokasi temuan sebagai…",
"o": [
"\"Di bawah\"",
"Posisi jam / jarak dari titik 12 + arah pandang + sisi (cap/root)",
"Nama welder",
"Nomor kotak"
],
"a": 1,
"why": ""
},
{
"q": "Sebelum las, hi-lo internal terukur 2,4 mm, WPS ≤ 1,6 mm. Langkah terbaik…",
"o": [
"Las saja",
"Putar pipa / atur ulang fit-up; bila tetap lewat, permesinan/taper atau ganti pipa",
"Tambah reinforcement",
"Abaikan"
],
"a": 1,
"why": ""
},
{
"q": "Root cekung 0,8 mm, cap 1,6 mm, Tw 8,2 (B31.3: tebal total ≥ Tw)…",
"o": [
"Accept (cap menutupi cekung)",
"Reject",
"Tidak diatur",
"Selalu repair"
],
"a": 0,
"why": ""
},
{
"q": "Mengapa acuan proyek pipa harus jelas sebelum inspeksi (B31.3 vs API 1104 vs ISO)?",
"o": [
"Formalitas",
"Batas cacat yang sama bisa diterima di satu acuan dan ditolak di acuan lain",
"Supaya laporan panjang",
"Tidak penting"
],
"a": 1,
"why": ""
},
{
"q": "Pori permukaan Ø 1,5 mm, pipa s = 6 mm, ISO 5817 level C (d ≤ 0,2s, maks 2)…",
"o": [
"Accept",
"Reject (batas 1,2 mm)",
"Tidak diatur",
"Accept bila hanya satu"
],
"a": 1,
"why": ""
}
]
},
{
"code": "CR-A",
"title": "CR · Cracking Phenomena · Kuis Akhir",
"teacher": "Bu AU",
"qs": [
{
"q": "Retak lurus di garis tengah las yang muncul saat las membeku termasuk…",
"o": [
"Retak dingin",
"Retak panas / solidifikasi",
"Lamellar tearing",
"Reheat crack"
],
"a": 1,
"why": ""
},
{
"q": "Tiga faktor utama retak dingin (hidrogen) adalah…",
"o": [
"Arus, tegangan, kecepatan",
"Hidrogen, struktur mikro rentan (keras), tegangan tarik",
"Sulfur, fosfor, karbon",
"Angin, hujan, debu"
],
"a": 1,
"why": "Hilangkan satu sisi segitiga → risiko turun drastis."
},
{
"q": "Mengapa inspeksi akhir baja tertentu ditunda (mis. 48 jam) setelah las?",
"o": [
"Supaya welder istirahat",
"Retak hidrogen bisa muncul tertunda setelah las dingin",
"Supaya cat kering",
"Tidak ada alasan"
],
"a": 1,
"why": "AWS D1.1 misalnya mensyaratkan ≥ 48 jam untuk baja tertentu (A514/A517). Cek edisi & spesifikasi."
},
{
"q": "CE (IIW) = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15. CE tinggi berarti…",
"o": [
"Lebih mudah dilas tanpa preheat",
"Lebih rawan HAZ keras & retak dingin; biasanya perlu preheat / hidrogen rendah",
"Lebih tahan korosi",
"Tidak berpengaruh"
],
"a": 1,
"why": ""
},
{
"q": "Bentuk bead yang paling rawan retak panas…",
"o": [
"Lebar & dangkal",
"Sempit & dalam (rasio kedalaman:lebar besar)",
"Cembung sedikit",
"Rata"
],
"a": 1,
"why": ""
},
{
"q": "Lamellar tearing paling sering terjadi pada…",
"o": [
"Butt pelat tipis",
"Sambungan T/cruciform pelat tebal dengan beban arah ketebalan",
"Las titik",
"Pipa kecil"
],
"a": 1,
"why": ""
},
{
"q": "Pencegahan lamellar tearing…",
"o": [
"Pelat kualitas Z (through-thickness), buttering, desain yang mengurangi beban arah ketebalan",
"Fillet lebih besar",
"Las lebih cepat",
"Elektroda selulosa"
],
"a": 0,
"why": ""
},
{
"q": "Crater crack dicegah dengan…",
"o": [
"Mengisi kawah sebelum busur dimatikan",
"Menambah arus",
"Preheat 300 °C",
"Mengganti material"
],
"a": 0,
"why": ""
},
{
"q": "Underbead crack sulit ditemukan saat VT karena…",
"o": [
"Warnanya merah",
"Letaknya di HAZ di bawah bead, sering tidak muncul ke permukaan",
"Terlalu besar",
"Hanya ada di pipa"
],
"a": 1,
"why": "Perlu MT/UT. VT mencegah lewat kontrol hidrogen & preheat."
},
{
"q": "Ditemukan retak di las. Langkah yang benar…",
"o": [
"Dilas di atasnya supaya tertutup",
"Laporkan (NCR), buang retak sampai hilang (konfirmasi MT/PT), repair sesuai prosedur, inspeksi ulang, cari penyebab",
"Gerinda tipis lalu cat",
"Biarkan bila pendek"
],
"a": 1,
"why": ""
},
{
"q": "Fungsi preheat dalam mencegah retak dingin…",
"o": [
"Membuat las lebih cantik",
"Memperlambat pendinginan (HAZ tidak terlalu keras) & membantu hidrogen keluar",
"Menambah hidrogen",
"Mengurangi arus"
],
"a": 1,
"why": ""
},
{
"q": "Elektroda low hydrogen yang lewat batas waktu paparan…",
"o": [
"Tetap dipakai",
"Dikeringkan ulang (redry) sesuai ketentuan pabrik/kode atau dibuang",
"Dicelup air",
"Dipakai untuk tack saja"
],
"a": 1,
"why": ""
},
{
"q": "Retak fatigue di kapal sering mulai dari…",
"o": [
"Tengah pelat tanpa las",
"Toe las di ujung bracket/stiffener (konsentrasi tegangan)",
"Cat",
"Baut"
],
"a": 1,
"why": ""
},
{
"q": "Reheat cracking terutama terkait dengan…",
"o": [
"PWHT pada baja paduan Cr-Mo-V tertentu",
"Las aluminium",
"Spatter",
"Hujan"
],
"a": 0,
"why": ""
},
{
"q": "Inspektur VT dapat MENCEGAH retak dingin dengan memastikan…",
"o": [
"Warna cat benar",
"Penyimpanan consumable, preheat/interpass, kebersihan kampuh, dan waktu tunda inspeksi sesuai prosedur",
"Welder bekerja cepat",
"Tidak ada yang bisa dilakukan"
],
"a": 1,
"why": ""
}
]
},
{
"code": "FR-A",
"title": "FR · Fractures · Kuis Akhir",
"teacher": "Bu SA",
"qs": [
{
"q": "Ciri patah ulet (ductile)…",
"o": [
"Datar & berkilau",
"Ada necking, kusam berserat, bibir geser 45°",
"Ada beach marks",
"Tanpa deformasi"
],
"a": 1,
"why": ""
},
{
"q": "Ciri patah getas (brittle)…",
"o": [
"Necking besar",
"Datar, kristalin berkilau, pola chevron, deformasi kecil",
"Cup & cone",
"Bibir geser lebar"
],
"a": 1,
"why": ""
},
{
"q": "Ujung pola chevron menunjuk ke…",
"o": [
"Akhir patahan",
"Titik awal patahan",
"Arah gravitasi",
"Tidak berarti apa-apa"
],
"a": 1,
"why": ""
},
{
"q": "Beach marks adalah tanda khas…",
"o": [
"Patah getas",
"Fatigue",
"Patah ulet",
"Korosi seragam"
],
"a": 1,
"why": ""
},
{
"q": "Pada patah fatigue, zona patah akhir (final overload) yang KECIL menunjukkan…",
"o": [
"Tegangan nominal rendah (retak tumbuh lama sebelum patah)",
"Tegangan sangat tinggi",
"Material getas",
"Tidak ada arti"
],
"a": 0,
"why": "Zona akhir besar → tegangan tinggi."
},
{
"q": "Uji Charpy mengukur…",
"o": [
"Kekerasan",
"Energi yang diserap saat patah (ketangguhan)",
"Kekuatan tarik",
"Tebal"
],
"a": 1,
"why": ""
},
{
"q": "Di bawah suhu transisi, baja karbon cenderung…",
"o": [
"Lebih ulet",
"Getas, energi impak rendah",
"Tidak berubah",
"Meleleh"
],
"a": 1,
"why": ""
},
{
"q": "Kapal Liberty yang patah terbelah saat PD II terutama karena…",
"o": [
"Korosi",
"Patah getas baja di suhu rendah + konsentrasi tegangan pada sambungan las",
"Creep",
"Kebakaran"
],
"a": 1,
"why": ""
},
{
"q": "Ratchet marks di tepi permukaan fatigue menunjukkan…",
"o": [
"Satu titik awal",
"Beberapa titik awal",
"Patah getas",
"Patah ulet"
],
"a": 1,
"why": ""
},
{
"q": "Saat menemukan komponen patah di lapangan, inspektur sebaiknya…",
"o": [
"Menyatukan kedua bagian untuk dicek pas",
"Memotret & melindungi permukaan patahan tanpa menyentuh/menyatukan",
"Membersihkan dengan sikat kawat",
"Langsung mengelasnya"
],
"a": 1,
"why": "Permukaan patahan adalah bukti; jangan dirusak."
},
{
"q": "Patah ulet pada uji tarik baja menghasilkan bentuk…",
"o": [
"Datar",
"Cup & cone",
"Spiral",
"Bertangga"
],
"a": 1,
"why": ""
},
{
"q": "Fatigue pada sambungan las sering dimulai dari…",
"o": [
"Tengah pelat",
"Toe las / ujung las (konsentrasi tegangan)",
"Cat",
"Baut"
],
"a": 1,
"why": ""
},
{
"q": "Spesifikasi menyebut \"Charpy 27 J pada −20 °C\" untuk logam las. Artinya…",
"o": [
"Uji tarik di −20 °C",
"Rata-rata energi impak di −20 °C minimal 27 J (sesuai ketentuan)",
"Kekerasan 27 HV",
"Las boleh dipakai di bawah −20 °C tanpa syarat"
],
"a": 1,
"why": ""
},
{
"q": "SCC (stress corrosion cracking) butuh…",
"o": [
"Tegangan tarik + material rentan + lingkungan korosif tertentu",
"Suhu sangat tinggi saja",
"Beban berulang saja",
"Pengelasan saja"
],
"a": 0,
"why": ""
},
{
"q": "Heat input yang terlalu tinggi dapat menurunkan ketangguhan HAZ karena…",
"o": [
"Butir jadi kasar",
"Butir jadi halus",
"Hidrogen hilang",
"Tidak berpengaruh"
],
"a": 0,
"why": "Itulah kenapa WPS membatasi heat input bila ada syarat impak."
}
]
},
{
"code": "KOR-1",
"title": "KOR · Hari 1 · Dasar Korosi",
"teacher": "Bu HW",
"qs": [
{
"q": "Empat unsur yang harus ada agar korosi elektrokimia terjadi…",
"o": [
"Anoda, katoda, elektrolit, jalur logam (penghantar elektron)",
"Api, udara, bahan bakar, panas",
"Asam, basa, garam, air",
"Besi, karbon, mangan, silikon"
],
"a": 0,
"why": "Putus satu unsur → korosi berhenti."
},
{
"q": "Bagian yang terkorosi dalam sel korosi adalah…",
"o": [
"Katoda",
"Anoda",
"Elektrolit",
"Semua"
],
"a": 1,
"why": ""
},
{
"q": "Baja karbon dihubungkan dengan tembaga di air laut. Yang terkorosi lebih cepat…",
"o": [
"Tembaga",
"Baja karbon",
"Keduanya sama",
"Tidak ada"
],
"a": 1,
"why": "Baja lebih anodik (lebih negatif) di deret galvanik."
},
{
"q": "Kombinasi luas yang paling buruk pada pasangan galvanik…",
"o": [
"Anoda besar, katoda kecil",
"Anoda kecil, katoda besar",
"Sama besar",
"Tidak berpengaruh"
],
"a": 1,
"why": "Arus terkonsentrasi di anoda kecil → cepat habis (mis. paku baja di pelat tembaga)."
},
{
"q": "Pitting berbahaya karena…",
"o": [
"Mudah terlihat",
"Kecil di permukaan tapi dalam dan bisa menembus tiba-tiba",
"Selalu merata",
"Hanya di aluminium"
],
"a": 1,
"why": ""
},
{
"q": "Anoda zinc dipasang pada lambung kapal karena zinc…",
"o": [
"Lebih mulia dari baja",
"Lebih anodik dari baja sehingga dikorbankan",
"Lebih ringan",
"Lebih murah dari cat"
],
"a": 1,
"why": ""
},
{
"q": "Korosi celah sering ditemukan pada…",
"o": [
"Permukaan terbuka yang mudah kering",
"Celah sempit: bawah gasket, sambungan lap, las intermittent",
"Udara kering",
"Pelat yang dicat sempurna"
],
"a": 1,
"why": ""
},
{
"q": "Air laut menjadi elektrolit yang agresif karena…",
"o": [
"Berwarna biru",
"Mengandung ion klorida & oksigen terlarut, konduktif",
"Dingin",
"Asin saja tidak berpengaruh"
],
"a": 1,
"why": ""
},
{
"q": "Stainless steel tahan korosi karena…",
"o": [
"Dilapisi cat",
"Membentuk lapisan pasif oksida kromium yang tipis",
"Tidak mengandung besi",
"Lebih tebal"
],
"a": 1,
"why": "Lapisan pasif bisa rusak oleh klorida, heat tint, kontaminasi besi."
},
{
"q": "Erosi-korosi paling mungkin terjadi pada…",
"o": [
"Pelat dek kering",
"Belokan pipa dengan aliran cepat/berpasir",
"Tangki kosong",
"Baut kering"
],
"a": 1,
"why": ""
}
]
},
{
"code": "KOR-2",
"title": "KOR · Hari 2 · Korosi, Las & Perlindungan",
"teacher": "Bu HW",
"qs": [
{
"q": "Mengapa spatter harus dibersihkan sebelum painting?",
"o": [
"Supaya cantik saja",
"Cat di atas spatter tipis & mudah lepas → titik awal korosi",
"Spatter menambah kekuatan",
"Tidak perlu"
],
"a": 1,
"why": ""
},
{
"q": "Heat tint (warna pelangi/gelap) pada las stainless…",
"o": [
"Tidak berpengaruh",
"Mengurangi ketahanan korosi; dibersihkan (pickling/brushing) sesuai spesifikasi",
"Tanda las kuat",
"Wajib dibiarkan"
],
"a": 1,
"why": ""
},
{
"q": "HAZ stainless 304 bisa terkorosi intergranular karena…",
"o": [
"Sensitisasi: karbida krom terbentuk di batas butir sehingga daerah sekitarnya miskin krom",
"Terlalu dingin",
"Terlalu banyak nikel",
"Cat"
],
"a": 0,
"why": "Dicegah dengan grade L (karbon rendah), stabil (321/347), atau heat input terkontrol. Dibahas di modul SS."
},
{
"q": "Logam las yang lebih anodik dari logam induk dapat menyebabkan…",
"o": [
"Korosi preferensial di las",
"Las lebih awet",
"Tidak ada pengaruh",
"Pitting di logam induk saja"
],
"a": 0,
"why": "Pemilihan consumable harus memperhatikan kecocokan elektrokimia."
},
{
"q": "Tingkat kebersihan blasting Sa 2½ (ISO 8501-1) artinya…",
"o": [
"Dibersihkan dengan sikat tangan",
"Blasting sangat menyeluruh, hanya tersisa noda tipis",
"Tidak dibersihkan",
"Dicuci air"
],
"a": 1,
"why": ""
},
{
"q": "Prinsip umum penerimaan DFT (mis. ISO 19840)…",
"o": [
"Satu titik saja cukup",
"Rata-rata ≥ tebal nominal & tidak ada titik di bawah batas minimum (mis. 80% nominal)",
"Semakin tebal selalu lebih baik tanpa batas",
"Tidak perlu diukur"
],
"a": 1,
"why": "Detail tergantung standar & spesifikasi cat proyek."
},
{
"q": "Proteksi katodik arus paksa (ICCP) memakai…",
"o": [
"Anoda zinc yang dikorbankan",
"Sumber listrik DC + anoda inert",
"Cat saja",
"Las tambahan"
],
"a": 1,
"why": ""
},
{
"q": "Desain yang membantu mencegah korosi…",
"o": [
"Banyak celah & sudut tajam",
"Hindari celah/jebakan air, beri drain hole, las menerus di daerah basah, tepi dibulatkan",
"Las intermittent di tangki ballast",
"Baut logam berbeda tanpa isolasi"
],
"a": 1,
"why": ""
},
{
"q": "Splash zone pada struktur offshore paling korosif karena…",
"o": [
"Selalu kering",
"Basah-kering bergantian, oksigen melimpah, gelombang merusak cat",
"Tidak ada oksigen",
"Dingin"
],
"a": 1,
"why": ""
},
{
"q": "Peran inspektur las terkait korosi…",
"o": [
"Tidak ada",
"Memastikan las rapi (tanpa spatter, undercut, celah), heat tint ditangani, persiapan permukaan sesuai, dan mencatat temuan",
"Mengganti anoda",
"Mengecat ulang"
],
"a": 1,
"why": ""
}
]
},
{
"code": "KOR-P",
"title": "KOR · Praktikum Laju Korosi",
"teacher": "Bu MT",
"qs": [
{
"q": "Metode laju korosi di praktikum ini mengukur…",
"o": [
"Perubahan warna",
"Kehilangan berat coupon selama waktu paparan",
"Kekerasan",
"Tebal cat"
],
"a": 1,
"why": ""
},
{
"q": "Rumus laju korosi (mm/tahun) = 8,76 × 10⁴ × W / (A × T × D). Satuan W, A, T, D…",
"o": [
"W kg, A m², T hari, D kg/m³",
"W gram, A cm², T jam, D g/cm³",
"W mg, A mm², T menit, D g/L",
"Bebas"
],
"a": 1,
"why": "Ringkasan ASTM G1/G31; cek satuan sebelum menghitung."
},
{
"q": "Mengapa produk korosi harus dibersihkan sebelum penimbangan akhir?",
"o": [
"Supaya bersih saja",
"Karat yang menempel menambah/mengacaukan massa sehingga kehilangan berat salah",
"Tidak perlu",
"Supaya lebih ringan"
],
"a": 1,
"why": ""
},
{
"q": "Luas permukaan coupon pelat 50 × 25 × 3 mm (tanpa lubang) sekitar…",
"o": [
"12,5 cm²",
"29,5 cm²",
"3,75 cm²",
"50 cm²"
],
"a": 1,
"why": "2(5×2,5) + 2(5×0,3) + 2(2,5×0,3) = 25 + 3 + 1,5 = 29,5 cm²."
},
{
"q": "Waktu paparan dicatat dalam…",
"o": [
"Hari tanpa jam",
"Jam (dari celup sampai angkat)",
"Menit saja",
"Tidak perlu"
],
"a": 1,
"why": ""
},
{
"q": "Timbangan yang tepat untuk praktikum ini…",
"o": [
"Timbangan dapur 1 g",
"Timbangan analitik (mis. 0,1 mg)",
"Timbangan badan",
"Penggaris"
],
"a": 1,
"why": "Kehilangan berat sering hanya beberapa miligram."
},
{
"q": "Coupon baja (D 7,86 g/cm³) kehilangan 0,050 g, luas 29,5 cm², 168 jam. Laju korosi sekitar…",
"o": [
"0,011 mm/th",
"0,112 mm/th",
"1,12 mm/th",
"11 mm/th"
],
"a": 1,
"why": "87600 × 0,05 / (29,5 × 168 × 7,86) ≈ 0,112 mm/tahun."
},
{
"q": "Sebelum dicelup, coupon…",
"o": [
"Langsung dicelup",
"Diukur dimensi, dibersihkan/dihilangkan lemaknya, dikeringkan, ditimbang, diberi kode",
"Dicat",
"Dilas"
],
"a": 1,
"why": ""
},
{
"q": "Dua coupon dari material sama memberi hasil sangat berbeda. Yang perlu dicek pertama…",
"o": [
"Warna wadah",
"Kesalahan prosedur: pembersihan, penimbangan, luas, waktu, posisi coupon/kontak",
"Merek timbangan",
"Tidak perlu dicek"
],
"a": 1,
"why": ""
},
{
"q": "K3 saat praktikum larutan korosif…",
"o": [
"Tidak perlu APD",
"Sarung tangan, kacamata, jas lab, ventilasi, buang limbah sesuai aturan",
"Cukup masker kain",
"Mencium larutan untuk mengecek"
],
"a": 1,
"why": ""
}
]
},
{
"code": "WR-A",
"title": "WEAR · Wear & Protective Layers · Kuis Akhir",
"teacher": "Bu SA",
"qs": [
{
"q": "Bucket ekskavator penggali batu paling banyak mengalami…",
"o": [
"Kavitasi",
"Abrasi",
"Fretting",
"Adhesi"
],
"a": 1,
"why": ""
},
{
"q": "Propeler kapal berlubang seperti spons di sisi tekanan rendah. Mekanismenya…",
"o": [
"Abrasi",
"Kavitasi",
"Korosi seragam",
"Adhesi"
],
"a": 1,
"why": ""
},
{
"q": "Menurut persamaan Archard (V = K·F·s/H), menggandakan kekerasan…",
"o": [
"Menggandakan keausan",
"Kira-kira mengurangi volume aus setengahnya",
"Tidak berpengaruh",
"Menghilangkan keausan"
],
"a": 1,
"why": "Penyederhanaan: kekerasan bukan satu-satunya faktor, tapi sangat berpengaruh."
},
{
"q": "Dilusi pada hardfacing adalah…",
"o": [
"Pengenceran cat",
"Bagian logam induk yang bercampur ke logam las",
"Tebal lapisan",
"Kecepatan las"
],
"a": 1,
"why": ""
},
{
"q": "Kenapa lapisan hardfacing pertama sering kurang keras?",
"o": [
"Elektroda salah",
"Terdilusi logam induk yang lebih lunak",
"Terlalu tebal",
"Terlalu dingin"
],
"a": 1,
"why": ""
},
{
"q": "Proses yang dilusinya paling rendah di antara berikut…",
"o": [
"SAW",
"SMAW",
"PTA (plasma transferred arc)",
"FCAW"
],
"a": 2,
"why": ""
},
{
"q": "Check crack pada hardfacing kromium karbida…",
"o": [
"Selalu ditolak",
"Sering diizinkan spesifikasi bila halus, melintang, dan tidak masuk logam induk",
"Tanda las kuat",
"Tidak perlu diperiksa"
],
"a": 1,
"why": ""
},
{
"q": "Fungsi buffer layer…",
"o": [
"Menambah kekerasan",
"Lapisan ulet di antara logam induk & hardfacing agar retak tidak merambat ke logam induk",
"Mempercepat las",
"Hiasan"
],
"a": 1,
"why": ""
},
{
"q": "Weld overlay stainless pada bejana bertujuan utama…",
"o": [
"Tahan korosi",
"Menambah berat",
"Mengurangi biaya cat saja",
"Isolasi panas"
],
"a": 0,
"why": ""
},
{
"q": "Inspeksi hardfacing biasanya meliputi…",
"o": [
"Warna saja",
"VT, PT (retak ke logam induk), kekerasan, tebal lapisan, ikatan/spalling",
"Uji tarik saja",
"Tidak perlu inspeksi"
],
"a": 1,
"why": ""
},
{
"q": "Thermal spray HVOF dipilih untuk…",
"o": [
"Lapisan sangat tebal 20 mm",
"Lapisan tipis keras & padat dengan sedikit panas ke komponen",
"Menyambung pelat",
"Mengelas pipa"
],
"a": 1,
"why": ""
},
{
"q": "Hardfacing pada baja C 0,5% tanpa preheat berisiko…",
"o": [
"Tidak ada",
"Retak dingin di HAZ",
"Kavitasi",
"Spatter"
],
"a": 1,
"why": ""
},
{
"q": "Fretting ditandai…",
"o": [
"Lubang seperti spons",
"Serbuk oksida kemerahan di sambungan yang bergetar halus",
"Goresan panjang",
"Retak cabang"
],
"a": 1,
"why": ""
},
{
"q": "Pelat tahan aus Q&T (mis. 450 HB) saat dilas perlu…",
"o": [
"Tidak ada perhatian khusus",
"Mengikuti prosedur pabrik: preheat/heat input terbatas agar HAZ tidak melunak/retak",
"Dipanaskan sampai merah",
"Dilas tanpa WPS"
],
"a": 1,
"why": ""
},
{
"q": "Mengapa memilih lapisan pelindung tergantung mekanisme aus?",
"o": [
"Formalitas",
"Lapisan yang tahan abrasi belum tentu tahan tumbukan, kavitasi, atau korosi",
"Semua lapisan sama",
"Hanya soal harga"
],
"a": 1,
"why": ""
}
]
},
{
"code": "SS-A",
"title": "SS · Stainless & Heat Resistant · Kuis Akhir",
"teacher": "Pak EB",
"qs": [
{
"q": "Stainless steel tahan karat karena…",
"o": [
"Mengandung nikel saja",
"Cr ≥ ±10,5% membentuk lapisan pasif",
"Dilapisi seng",
"Karbon tinggi"
],
"a": 1,
"why": ""
},
{
"q": "Stainless austenitik (304) umumnya…",
"o": [
"Sangat magnetis",
"Non-magnetis (bisa sedikit magnetis setelah cold work)",
"Bisa dikeraskan dengan quenching",
"Getas"
],
"a": 1,
"why": "Uji magnet membantu, tapi PMI lebih pasti."
},
{
"q": "Huruf L pada 316L berarti…",
"o": [
"Large",
"Karbon rendah (low carbon) untuk mengurangi sensitisasi",
"Light",
"Lead"
],
"a": 1,
"why": ""
},
{
"q": "Ferit sedikit (±3–10 FN) di logam las austenitik berguna untuk…",
"o": [
"Menambah magnet",
"Mencegah retak panas",
"Menambah sensitisasi",
"Mengurangi kekuatan"
],
"a": 1,
"why": ""
},
{
"q": "Diagram Schaeffler memperkirakan struktur logam las dari…",
"o": [
"Warna las",
"Cr ekuivalen & Ni ekuivalen (termasuk dilusi)",
"Arus las",
"Tebal pelat"
],
"a": 1,
"why": ""
},
{
"q": "Filler yang umum untuk menyambung baja karbon ke 304…",
"o": [
"308L",
"309L",
"ER70S-6",
"410"
],
"a": 1,
"why": ""
},
{
"q": "Heat tint gelap (biru/hitam) pada las stainless…",
"o": [
"Diterima selalu",
"Menurunkan ketahanan korosi; dibersihkan/pickling sesuai spesifikasi",
"Tanda las kuat",
"Tidak perlu diperiksa"
],
"a": 1,
"why": ""
},
{
"q": "Alat gerinda untuk stainless sebaiknya…",
"o": [
"Bebas dipakai bergantian dengan baja karbon",
"Khusus stainless untuk mencegah kontaminasi besi",
"Tidak penting",
"Dari kayu"
],
"a": 1,
"why": ""
},
{
"q": "Fasa sigma terbentuk bila…",
"o": [
"Stainless/duplex terlalu lama di suhu tinggi (±600–950 °C)",
"Didinginkan cepat",
"Dicat",
"Ditekuk dingin"
],
"a": 0,
"why": ""
},
{
"q": "Martensitik 410 saat dilas perlu…",
"o": [
"Tidak ada perhatian",
"Preheat, hidrogen rendah, PWHT",
"Pendinginan air",
"Filler baja karbon"
],
"a": 1,
"why": ""
},
{
"q": "Kenapa duplex perlu batas heat input atas & bawah?",
"o": [
"Formalitas",
"Terlalu rendah → ferit berlebih; terlalu tinggi → fasa sigma/intermetalik",
"Hanya biaya",
"Supaya cepat"
],
"a": 1,
"why": ""
},
{
"q": "Baja P91 untuk pipa uap butuh…",
"o": [
"Tanpa perlakuan",
"Preheat, PWHT, cek kekerasan sesuai WPS",
"Hanya cat",
"Las tanpa WPS"
],
"a": 1,
"why": ""
},
{
"q": "PMI dengan XRF di lapangan digunakan untuk…",
"o": [
"Mengukur tebal cat",
"Memastikan material/filler sesuai grade",
"Mengukur kekerasan",
"Mengukur kelembapan"
],
"a": 1,
"why": ""
},
{
"q": "Purging pada las pipa stainless bertujuan…",
"o": [
"Mendinginkan las",
"Melindungi root dari oksidasi",
"Menambah penetrasi",
"Mengurangi spatter"
],
"a": 1,
"why": ""
},
{
"q": "Stainless melengkung lebih banyak dari baja karbon saat dilas karena…",
"o": [
"Muai panas lebih besar, konduktivitas lebih rendah",
"Lebih keras",
"Lebih tebal",
"Ada nikel"
],
"a": 0,
"why": ""
}
]
},
{
"code": "DT-H",
"title": "DT · Uji Kekerasan",
"teacher": "Pak SR",
"qs": [
{
"q": "Rumus Vickers: HV = 1,8544 × F / d². Jika d bertambah, HV…",
"o": [
"Naik",
"Turun",
"Tetap",
"Nol"
],
"a": 1,
"why": "Jejak lebih besar = material lebih lunak."
},
{
"q": "Survei kekerasan las biasanya melewati…",
"o": [
"Logam induk saja",
"Logam induk – HAZ – logam las – HAZ – logam induk",
"Logam las saja",
"Cat"
],
"a": 1,
"why": ""
},
{
"q": "Daerah yang paling sering mencapai kekerasan tertinggi pada baja karbon-mangan…",
"o": [
"Logam induk jauh dari las",
"HAZ butir kasar dekat fusion line",
"Cap",
"Permukaan cat"
],
"a": 1,
"why": ""
},
{
"q": "Kekerasan HAZ terlalu tinggi berarti risiko…",
"o": [
"Lebih tahan retak",
"Retak dingin / retak di lingkungan H₂S",
"Lebih ulet",
"Tidak ada"
],
"a": 1,
"why": ""
},
{
"q": "Spasi indentasi di HAZ dibuat lebih rapat karena…",
"o": [
"Lebih mudah",
"HAZ sempit & kekerasannya berubah cepat",
"Mesin meminta",
"Tidak ada alasan"
],
"a": 1,
"why": ""
},
{
"q": "HV10 artinya…",
"o": [
"Vickers dengan beban 10 kgf",
"10 indentasi",
"Kekerasan 10",
"Brinell 10 mm"
],
"a": 0,
"why": ""
},
{
"q": "Permukaan untuk uji Vickers harus…",
"o": [
"Kasar agar tidak licin",
"Rata, halus, bersih (dipoles)",
"Dicat",
"Berkarat"
],
"a": 1,
"why": "Diagonal jejak sulit dibaca pada permukaan kasar."
},
{
"q": "Jejak Vickers terlalu dekat tepi spesimen atau jejak lain…",
"o": [
"Lebih akurat",
"Hasil bisa salah; ada jarak minimum sesuai standar",
"Tidak masalah",
"Wajib"
],
"a": 1,
"why": ""
}
]
},
{
"code": "DT-B",
"title": "DT · Uji Tekuk",
"teacher": "Pak SR",
"qs": [
{
"q": "Pada face bend, sisi yang tertarik (di luar) adalah…",
"o": [
"Root",
"Muka las (cap)",
"Sisi pelat",
"Tidak ada"
],
"a": 1,
"why": ""
},
{
"q": "Side bend biasanya dipakai untuk…",
"o": [
"Pelat sangat tipis",
"Pelat tebal (penampang melintang seluruh tebal las)",
"Pipa kecil saja",
"Las fillet"
],
"a": 1,
"why": ""
},
{
"q": "Kenapa reinforcement diratakan sebelum uji tekuk?",
"o": [
"Supaya cantik",
"Supaya tegangan tidak terkonsentrasi di tepi reinforcement",
"Mengurangi berat",
"Tidak perlu"
],
"a": 1,
"why": ""
},
{
"q": "Kriteria umum (ringkasan ASME IX / ISO): bukaan di permukaan cembung…",
"o": [
"Boleh berapa pun",
"Tidak boleh > 3 mm (satu indikasi)",
"Boleh 10 mm",
"Tidak diperiksa"
],
"a": 1,
"why": "Cek standar & edisi; retak sudut (corner crack) punya ketentuan khusus."
},
{
"q": "Diameter mandrel untuk baja karbon umumnya…",
"o": [
"1t",
"Sekitar 4t (sesuai standar & material)",
"20t",
"Bebas"
],
"a": 1,
"why": ""
},
{
"q": "Spesimen tekuk patah di logam las dan permukaan patahannya memperlihatkan slag. Kesimpulan…",
"o": [
"Lulus",
"Gagal: ada cacat (inklusi slag / lack of fusion)",
"Ulang tanpa catatan",
"Mesin salah"
],
"a": 1,
"why": ""
},
{
"q": "Uji tekuk terutama mengungkap…",
"o": [
"Kekerasan",
"Keuletan & cacat fusi/inklusi pada las",
"Kekuatan tarik pasti",
"Tebal cat"
],
"a": 1,
"why": ""
},
{
"q": "Tepi spesimen tekuk dibulatkan karena…",
"o": [
"Estetika",
"Goresan/tepi tajam bisa memicu retak palsu",
"Supaya ringan",
"Wajib dicat"
],
"a": 1,
"why": ""
}
]
},
{
"code": "DT-A",
"title": "DT · Kuis Akhir",
"teacher": "Pak SR",
"qs": [
{
"q": "Tiga uji di modul DT ini (kekerasan, tekuk, makro) termasuk…",
"o": [
"NDT",
"Uji merusak (destructive)",
"Uji visual saja",
"Uji tekanan"
],
"a": 1,
"why": ""
},
{
"q": "Hasil uji kualifikasi prosedur las dicatat di…",
"o": [
"WPS",
"PQR",
"NCR",
"ITP"
],
"a": 1,
"why": ""
},
{
"q": "Makro etsa memperlihatkan…",
"o": [
"Kekuatan tarik",
"Penetrasi, fusi, jumlah pass, HAZ, cacat dalam",
"Kekerasan pasti",
"Komposisi kimia"
],
"a": 1,
"why": ""
},
{
"q": "Larutan etsa nital adalah…",
"o": [
"Air garam",
"Asam nitrat dalam alkohol",
"Oli",
"Cat"
],
"a": 1,
"why": ""
},
{
"q": "HV = 1,8544 × 10 / (0,30)² ≈ …",
"o": [
"206 HV",
"61 HV",
"618 HV",
"2,06 HV"
],
"a": 0,
"why": "18,544 / 0,09 ≈ 206 HV10."
},
{
"q": "Batas kekerasan HAZ untuk layanan H₂S (sour service) umumnya lebih rendah karena…",
"o": [
"Formalitas",
"Material keras rawan retak tegangan sulfida",
"H₂S melunakkan baja",
"Tidak ada alasan"
],
"a": 1,
"why": "Contoh: ±250 HV10 (cek ISO 15156/NACE & spesifikasi)."
},
{
"q": "Spesimen root bend retak 2 mm di permukaan cembung. Menurut kriteria \"maks 3 mm\"…",
"o": [
"Gagal",
"Lulus",
"Tidak dinilai",
"Ulang"
],
"a": 1,
"why": ""
},
{
"q": "Spesimen root bend dengan bukaan 4 mm…",
"o": [
"Lulus",
"Gagal",
"Tidak dinilai",
"Lulus bila di tepi"
],
"a": 1,
"why": ""
},
{
"q": "Mandrel terlalu kecil untuk material/tebal tertentu menyebabkan…",
"o": [
"Uji lebih ringan",
"Regangan berlebih → spesimen bisa gagal meski las baik",
"Tidak berpengaruh",
"Spesimen lebih kuat"
],
"a": 1,
"why": ""
},
{
"q": "Mengapa makro perlu skala/penggaris di foto?",
"o": [
"Hiasan",
"Supaya dimensi (kaki, penetrasi) bisa diukur & dilaporkan",
"Wajib merek",
"Tidak perlu"
],
"a": 1,
"why": ""
},
{
"q": "Satu hasil uji kekerasan di HAZ melewati batas. Keputusan untuk PQR…",
"o": [
"Diabaikan",
"Gagal/dievaluasi sesuai standar; prosedur perlu diperbaiki (mis. preheat, heat input)",
"Rata-rata saja",
"Ganti mesin"
],
"a": 1,
"why": ""
},
{
"q": "Spesimen makro sebaiknya diambil…",
"o": [
"Dari mana saja",
"Melintang las, di lokasi yang ditentukan standar (hindari awal/akhir las)",
"Dari logam induk",
"Dari cat"
],
"a": 1,
"why": ""
},
{
"q": "Fungsi inspektur VT terhadap uji merusak…",
"o": [
"Tidak ada",
"Menyaksikan (witness), memastikan identitas & prosedur benar, membaca laporan",
"Mengoperasikan semua mesin sendiri",
"Membuang spesimen"
],
"a": 1,
"why": ""
},
{
"q": "Retak pada sudut spesimen tekuk (corner crack) yang bukan dari cacat las biasanya…",
"o": [
"Selalu gagal",
"Tidak dinilai kecuali berasal dari cacat (slag, lack of fusion) – cek standar",
"Selalu lulus",
"Diukur ×2"
],
"a": 1,
"why": ""
},
{
"q": "Kekerasan logam las jauh lebih rendah dari logam induk dapat berarti…",
"o": [
"Undermatching / heat input tinggi; cek apakah kekuatan memenuhi",
"Las sempurna",
"Tidak penting",
"Pasti retak"
],
"a": 0,
"why": ""
}
]
},
{
"code": "MAT-A",
"title": "MAT · Simulasi Asesmen (review)",
"teacher": "Bu HW",
"qs": [
{
"q": "Heat number pada pelat tidak cocok dengan mill certificate. Langkah…",
"o": [
"Pakai saja",
"Tahan material, laporkan (NCR), minta klarifikasi/sertifikat yang benar",
"Ganti nomor dengan cat",
"Abaikan bila grade sama"
],
"a": 1,
"why": ""
},
{
"q": "Sertifikat EN 10204 3.2 berbeda dari 3.1 karena…",
"o": [
"Lebih murah",
"Juga disahkan inspektur pembeli/pihak ketiga",
"Tidak ada hasil uji",
"Hanya untuk aluminium"
],
"a": 1,
"why": ""
},
{
"q": "Laminasi pelat paling mudah terlihat…",
"o": [
"Di tengah permukaan cat",
"Di tepi potongan (bevel) atau dengan UT",
"Dengan magnet",
"Tidak bisa dilihat"
],
"a": 1,
"why": ""
},
{
"q": "Saat pelat dipotong, identitas material…",
"o": [
"Hilang tidak apa-apa",
"Dipindahkan (transfer marking) ke potongan sebelum dipotong",
"Ditulis di laporan saja",
"Tidak perlu"
],
"a": 1,
"why": ""
},
{
"q": "E7018: \"70\" =",
"o": [
"70 ksi kuat tarik minimum",
"70 A",
"7,0 mm",
"70% Fe"
],
"a": 0,
"why": ""
},
{
"q": "E7018: posisi pengelasan…",
"o": [
"Datar saja",
"Semua posisi",
"Vertikal turun saja",
"Horizontal saja"
],
"a": 1,
"why": ""
},
{
"q": "Kenapa E7018 harus dari oven?",
"o": [
"Supaya hangat di tangan",
"Selaput low hydrogen menyerap uap air → hidrogen → retak dingin & porositas",
"Supaya busur stabil saja",
"Tidak perlu"
],
"a": 1,
"why": ""
},
{
"q": "ER70S-6 dipakai untuk…",
"o": [
"SMAW",
"GMAW/GTAW (kawat/batang padat)",
"SAW fluks",
"Brazing"
],
"a": 1,
"why": ""
},
{
"q": "Mill certificate S355J2: Charpy 3 spesimen 40, 35, 24 J di −20 °C (syarat latihan: rata-rata ≥ 27 J, tiap nilai ≥ 19 J). Hasilnya…",
"o": [
"Memenuhi: rata-rata 33 J, minimum 24 J",
"Gagal karena 24 J < 27 J",
"Tidak bisa dihitung",
"Hanya nilai tertinggi yang dipakai"
],
"a": 0,
"why": "Syarat rata-rata & nilai individu dicek terpisah. Angka syarat mengikuti standar material."
},
{
"q": "Yang dicek pada mill certificate…",
"o": [
"Logo saja",
"Standar & grade, heat no., dimensi, komposisi, sifat mekanik, impak, jenis sertifikat, tanda tangan",
"Harga",
"Warna"
],
"a": 1,
"why": ""
},
{
"q": "Kawat FCAW E71T-1M memakai gas…",
"o": [
"CO₂ 100%",
"Campuran (mis. Ar/CO₂)",
"Tanpa gas",
"Oksigen"
],
"a": 1,
"why": ""
},
{
"q": "Mengapa nomor batch consumable dicatat?",
"o": [
"Formalitas",
"Ketertelusuran: bisa dicocokkan dengan sertifikat & dilacak bila ada masalah",
"Untuk diskon",
"Tidak perlu"
],
"a": 1,
"why": ""
},
{
"q": "Elektroda selulosa (E6010) tidak boleh dipanggang seperti E7018 karena…",
"o": [
"Akan meleleh",
"Perlu kadar air tertentu agar busur bekerja; pemanggangan berlebihan merusaknya (ikuti pabrik)",
"Mahal",
"Tidak ada alasan"
],
"a": 1,
"why": ""
},
{
"q": "Material diterima tanpa mill certificate. Inspektur…",
"o": [
"Terima",
"Tahan/karantina sampai sertifikat diterima atau verifikasi (mis. PMI/uji) dilakukan sesuai prosedur",
"Langsung potong",
"Kembalikan tanpa catatan"
],
"a": 1,
"why": ""
},
{
"q": "Toleransi tebal pelat dicek dengan…",
"o": [
"Mistar biasa saja",
"Jangka sorong/mikrometer/UT thickness gauge pada beberapa titik",
"Lux meter",
"Magnet"
],
"a": 1,
"why": ""
}
]
},
{
"code": "TD-A",
"title": "TD · Simulasi Asesmen (review)",
"teacher": "Bu MT",
"qs": [
{
"q": "Perbedaan \"joint\" dan \"weld\"…",
"o": [
"Sama saja",
"Joint = pertemuan komponen; weld = logam yang menyatukannya",
"Weld = sambungan baut",
"Joint = logam las"
],
"a": 1,
"why": ""
},
{
"q": "Daerah logam induk yang berubah struktur karena panas tetapi tidak mencair…",
"o": [
"Weld metal",
"HAZ",
"Fusion line",
"Reinforcement"
],
"a": 1,
"why": ""
},
{
"q": "Nomor proses ISO 4063 untuk SMAW…",
"o": [
"111",
"135",
"141",
"121"
],
"a": 0,
"why": ""
},
{
"q": "Nomor proses 141 adalah…",
"o": [
"MAG",
"TIG / GTAW",
"SAW",
"FCAW"
],
"a": 1,
"why": ""
},
{
"q": "Posisi ISO PB setara dengan…",
"o": [
"1G",
"2F (fillet horizontal-vertikal)",
"4G",
"3G"
],
"a": 1,
"why": ""
},
{
"q": "Posisi ISO PF adalah…",
"o": [
"Vertikal naik",
"Vertikal turun",
"Overhead",
"Datar"
],
"a": 0,
"why": ""
},
{
"q": "Imperfection menjadi defect bila…",
"o": [
"Selalu",
"Melewati batas penerimaan acuan",
"Terlihat dengan mata",
"Ditemukan welder"
],
"a": 1,
"why": ""
},
{
"q": "Heat input dihitung dari…",
"o": [
"Tebal pelat saja",
"Tegangan, arus, kecepatan las (dan efisiensi bila diminta)",
"Diameter elektroda saja",
"Suhu ruangan"
],
"a": 1,
"why": ""
},
{
"q": "Interpass temperature adalah…",
"o": [
"Suhu sebelum las pertama",
"Suhu sambungan di antara pass",
"Suhu PWHT",
"Suhu oven elektroda"
],
"a": 1,
"why": ""
},
{
"q": "Dokumen yang membuktikan welder lulus uji…",
"o": [
"WPS",
"PQR",
"WPQ",
"ITP"
],
"a": 2,
"why": ""
},
{
"q": "Dokumen yang membuktikan resep las sudah diuji…",
"o": [
"WPS",
"PQR",
"NCR",
"MTC"
],
"a": 1,
"why": ""
},
{
"q": "Toe adalah…",
"o": [
"Akar las",
"Pertemuan muka las dengan logam induk",
"Batas fusi",
"Tebal las"
],
"a": 1,
"why": ""
},
{
"q": "\"Layer\" berbeda dari \"run\" karena…",
"o": [
"Sama",
"Satu layer bisa terdiri dari beberapa run berdampingan",
"Layer = satu elektroda",
"Run = lapisan cat"
],
"a": 1,
"why": ""
},
{
"q": "MT adalah…",
"o": [
"Magnetic particle testing",
"Macro test",
"Mechanical test",
"Metal transfer"
],
"a": 0,
"why": ""
},
{
"q": "Dilusi 30% berarti…",
"o": [
"30% logam las berasal dari logam induk yang mencair",
"30% elektroda terbuang",
"Las 30% lebih kuat",
"Arus turun 30%"
],
"a": 0,
"why": ""
}
]
},
{
"code": "WI-A",
"title": "WI · Simulasi Asesmen (review)",
"teacher": "Bu AU & Pak HB",
"qs": [
{
"q": "ISO 6520-1 grup 100 adalah…",
"o": [
"Rongga",
"Retak",
"Inklusi",
"Bentuk"
],
"a": 1,
"why": ""
},
{
"q": "Undercut termasuk grup…",
"o": [
"200",
"400",
"500",
"600"
],
"a": 2,
"why": ""
},
{
"q": "Inklusi slag termasuk grup…",
"o": [
"300",
"100",
"500",
"600"
],
"a": 0,
"why": ""
},
{
"q": "Penyebab umum porositas…",
"o": [
"Elektroda lembap, gas pelindung terganggu, permukaan kotor",
"Arus terlalu rendah saja",
"Pelat tebal",
"Preheat tinggi"
],
"a": 0,
"why": ""
},
{
"q": "Penyebab umum lack of fusion…",
"o": [
"Arus terlalu rendah, sudut salah, slag tidak dibersihkan",
"Elektroda kering",
"Pelat tipis",
"Gas terlalu banyak"
],
"a": 0,
"why": ""
},
{
"q": "Cacat yang TIDAK terlihat saat VT…",
"o": [
"Undercut",
"Lack of fusion di dalam & root fillet tidak menyatu",
"Spatter",
"Overlap"
],
"a": 1,
"why": ""
},
{
"q": "Imperfection vs defect…",
"o": [
"Sama",
"Defect = imperfection yang melewati batas penerimaan",
"Defect lebih kecil",
"Imperfection selalu ditolak"
],
"a": 1,
"why": ""
},
{
"q": "ISO 5817 level paling ketat…",
"o": [
"D",
"C",
"B",
"A"
],
"a": 2,
"why": ""
},
{
"q": "Crater crack dicegah dengan…",
"o": [
"Mengisi kawah sebelum mematikan busur",
"Menaikkan arus",
"Preheat 300 °C",
"Mengganti gas"
],
"a": 0,
"why": ""
},
{
"q": "Burn-through disebabkan…",
"o": [
"Celah terlalu lebar / root face tipis / arus tinggi",
"Elektroda lembap",
"Pelat kotor",
"Gas kurang"
],
"a": 0,
"why": ""
},
{
"q": "Overlap terjadi karena…",
"o": [
"Travel lambat, arus rendah, logam cair berlebih",
"Arus tinggi",
"Hidrogen",
"Gas berlebih"
],
"a": 0,
"why": ""
},
{
"q": "Inklusi tungsten (3041) muncul pada proses…",
"o": [
"SMAW",
"GTAW/TIG (elektroda tungsten tersentuh)",
"SAW",
"FCAW"
],
"a": 1,
"why": ""
},
{
"q": "Undercut 0,8 mm pada pelat 10 mm, ISO 5817 C (h ≤ 0,1t maks 0,5)…",
"o": [
"Accept",
"Reject",
"Tidak diatur",
"Accept bila pendek"
],
"a": 1,
"why": ""
},
{
"q": "Retak di ISO 5817 level D…",
"o": [
"Diterima",
"Tidak diterima (kecuali crater crack di D)",
"Diterima bila pendek",
"Tidak diatur"
],
"a": 1,
"why": ""
},
{
"q": "Satu sambungan memiliki satu cacat ditolak…",
"o": [
"Sambungan diterima",
"Sambungan ditolak → NCR → repair → inspeksi ulang",
"Setengah diterima",
"Diabaikan"
],
"a": 1,
"why": ""
}
]
},
{
"code": "ML-1",
"title": "MataLas · Latihan · Role & Responsibilities (Misi 1)",
"teacher": "NP",
"qs": [
{
"q": "Tugas utama seorang welding inspector adalah…",
"o": [
"Mengelas bagian yang sulit",
"Memastikan pekerjaan las sesuai persyaratan (gambar, WPS, code, spesifikasi)",
"Membuat desain sambungan",
"Mengatur jadwal produksi"
],
"a": 1,
"why": "Inspektur memverifikasi kesesuaian pekerjaan dengan persyaratan, lalu melaporkannya."
},
{
"q": "Mana yang paling tepat tentang QC?",
"o": [
"QC = sistem untuk mencegah masalah mutu",
"QC = kegiatan memeriksa produk apakah sesuai persyaratan",
"QC = tim pemasaran",
"QC dan QA sama persis"
],
"a": 1,
"why": "QA fokus ke sistem & pencegahan. QC fokus ke pemeriksaan produk/pekerjaan."
},
{
"q": "Di ITP, \"Hold point\" artinya…",
"o": [
"Boleh lanjut kapan saja",
"Cukup cek dokumen",
"Pekerjaan WAJIB berhenti sampai inspeksi dilakukan & di-release",
"Klien diundang, tapi kalau tidak datang boleh lanjut"
],
"a": 2,
"why": "Opsi terakhir itu definisi witness point. Hold = stop sampai release."
},
{
"q": "Mengecek sertifikat kualifikasi welder (WPQ) dilakukan pada tahap…",
"o": [
"Before welding",
"During welding",
"After welding",
"Tidak perlu"
],
"a": 0,
"why": "Welder yang tidak terkualifikasi tidak boleh mulai ngelas, jadi dicek sebelum pengelasan."
},
{
"q": "Mengukur interpass temperature dilakukan pada tahap…",
"o": [
"Before welding",
"During welding",
"After welding",
"Saat painting"
],
"a": 1,
"why": "Interpass diukur di antara lapisan las, berarti selama proses pengelasan."
},
{
"q": "Tegangan & arus tetap, tapi travel speed DIPERLAMBAT. Heat input jadi…",
"o": [
"Turun",
"Tetap",
"Naik",
"Nol"
],
"a": 2,
"why": "HI = (V × I × 60)/(1000 × v). v di penyebut, jadi v makin kecil → HI makin besar."
},
{
"q": "Menurut ISO 17637, iluminasi minimum permukaan untuk inspeksi visual adalah…",
"o": [
"50 lx",
"150 lx",
"350 lx",
"2000 lx"
],
"a": 2,
"why": "Minimum 350 lx, disarankan 500 lx."
},
{
"q": "Pada proyek AWS D1.1, elektroda E7018 tergeletak di udara terbuka 6 jam. Yang benar…",
"o": [
"Langsung pakai, kan masih bagus",
"Tidak boleh dipakai langsung: batas paparan E70XX 4 jam, harus dikeringkan ulang (redry) sesuai ketentuan",
"Dicelup air dulu",
"Boleh asal arus dinaikkan"
],
"a": 1,
"why": "Elektroda low hydrogen yang lewat batas paparan menyerap uap air → risiko retak hidrogen."
},
{
"q": "ISO 5817 membagi tingkat mutu (quality level) las menjadi…",
"o": [
"1, 2, 3",
"A, B, C, D, E",
"B, C, D",
"Gold, Silver, Bronze"
],
"a": 2,
"why": "B = paling ketat, C = menengah, D = paling longgar. Detailnya di Misi 3."
},
{
"q": "Supervisor minta kamu tanda tangan laporan visual yang belum kamu periksa karena kejar target. Kamu…",
"o": [
"Tanda tangan, demi tim",
"Tolak dengan sopan, periksa dulu, laporkan sesuai fakta & bantu cari solusi cepat",
"Abaikan chat-nya",
"Minta teman yang tanda tangan"
],
"a": 1,
"why": "Integritas + komunikasi: tegas di aturan, ramah di cara."
}
]
},
{
"code": "ML-2",
"title": "MataLas · Latihan · Codes & Standards (Misi 2)",
"teacher": "NP",
"qs": [
{
"q": "Dalam code, kata \"shall\" berarti…",
"o": [
"Disarankan",
"Wajib",
"Boleh",
"Contoh"
],
"a": 1,
"why": "shall = wajib, should = disarankan, may = boleh."
},
{
"q": "Sebuah standard (mis. ISO 5817) menjadi WAJIB di proyek ketika…",
"o": [
"Diterbitkan ISO",
"Dirujuk oleh kontrak, spesifikasi, code, atau regulasi",
"Instruktur bilang begitu",
"Selalu wajib otomatis"
],
"a": 1,
"why": "Standard bersifat sukarela sampai dirujuk oleh dokumen yang mengikat."
},
{
"q": "Annex \"informative\" pada sebuah standar adalah…",
"o": [
"Wajib dipenuhi",
"Informasi tambahan, tidak wajib",
"Daftar isi",
"Bagian yang sudah dihapus"
],
"a": 1,
"why": "Annex normatif = wajib. Annex informatif = panduan/informasi."
},
{
"q": "AWS D1.1 terutama dipakai untuk…",
"o": [
"Bejana tekan",
"Pipeline",
"Struktur baja",
"Tangki"
],
"a": 2,
"why": "Structural Welding Code — Steel."
},
{
"q": "ISO 6520-1 berisi…",
"o": [
"Klasifikasi & penomoran cacat las",
"Batas penerimaan cacat",
"Kualifikasi welder",
"Prosedur NDT"
],
"a": 0,
"why": "ISO 6520-1 = \"kamus\" cacat bernomor. Batasnya ada di ISO 5817."
},
{
"q": "Untuk pipeline transmisi minyak/gas, code yang umum dipakai adalah…",
"o": [
"API 1104",
"AWS D1.1",
"ISO 5817",
"API 650"
],
"a": 0,
"why": "API 1104: Welding of Pipelines and Related Facilities."
},
{
"q": "Kamu pegang AWS D1.1 edisi 2015, kontrak menyebut D1.1:2020. Yang dipakai…",
"o": [
"Edisi 2015, kan sama saja",
"Edisi 2020 sesuai kontrak",
"Bebas pilih",
"Edisi terbaru yang ada di internet"
],
"a": 1,
"why": "Edisi beda bisa beda isi & nomor tabel. Pakai yang disebut kontrak."
},
{
"q": "Gambar menulis fillet 8 mm, tapi WPS-nya untuk fillet 6 mm. Inspektur sebaiknya…",
"o": [
"Pilih yang lebih kecil",
"Pilih yang lebih besar",
"Ajukan Technical Query (TQ) ke engineer/klien",
"Diamkan saja"
],
"a": 2,
"why": "Konflik dokumen tidak diputuskan sendiri: minta klarifikasi resmi."
},
{
"q": "ISO 5817 level mana yang paling ketat?",
"o": [
"D",
"C",
"B",
"A"
],
"a": 2,
"why": "B paling ketat, D paling longgar."
},
{
"q": "Pada pembangunan kapal kelas BKI, pihak yang menyaksikan & menyetujui tahap penting adalah…",
"o": [
"Surveyor BKI",
"Pemasok elektroda",
"Bagian keuangan",
"Welder senior"
],
"a": 0,
"why": "Surveyor kelas memeriksa sesuai rules BKI."
}
]
},
{
"code": "ML-3",
"title": "MataLas · Latihan · Acceptance Criteria (Misi 3)",
"teacher": "NP",
"qs": [
{
"q": "Urutan alur kerja inspeksi yang benar adalah…",
"o": [
"Decide → Measure → Report",
"Detect → Identify → Measure → Compare → Decide → Report",
"Measure → Detect → Decide",
"Report → Decide → Measure"
],
"a": 1,
"why": "Temukan, kenali, ukur, bandingkan dengan code, putuskan, lalu laporkan."
},
{
"q": "AWS D1.1: retak 0,5 mm di permukaan las. Keputusanmu…",
"o": [
"Accept, terlalu kecil",
"Reject, crack tidak diterima berapa pun ukurannya",
"Accept jika beban statis",
"Tunggu 48 jam"
],
"a": 1,
"why": "Crack = reject di AWS D1.1 dan ISO 5817 semua level."
},
{
"q": "AWS D1.1 statis, plat 12 mm: undercut 1,2 mm dengan akumulasi 30 mm per 300 mm. Hasilnya…",
"o": [
"Reject, karena > 1 mm",
"Accept, masuk pengecualian (≤ 2 mm, akumulasi ≤ 50 mm per 300 mm)",
"Reject, karena plat < 25 mm",
"Tidak diatur"
],
"a": 1,
"why": "Baca kalimat pengecualiannya sampai habis!"
},
{
"q": "ISO 5817, plat t = 8 mm, level C. Batas undercut adalah…",
"o": [
"0,8 mm",
"0,5 mm",
"0,4 mm",
"1,6 mm"
],
"a": 1,
"why": "0,1·t = 0,8 mm, tapi maksimum 0,5 mm. Jadi 0,5 mm."
},
{
"q": "AWS D1.1: fillet dengan lebar muka 10 mm. Convexity maksimum…",
"o": [
"2 mm",
"3 mm",
"5 mm",
"1 mm"
],
"a": 1,
"why": "8 mm < W < 25 mm → 3 mm."
},
{
"q": "Alat paling tepat untuk mengukur kedalaman undercut adalah…",
"o": [
"Meteran gulung",
"Bridge cam / undercut gauge",
"Tang ampere",
"Thermocrayon"
],
"a": 1,
"why": "Bridge cam gauge punya jarum pengukur kedalaman."
},
{
"q": "Siapa yang menentukan level ISO 5817 (B/C/D) yang berlaku?",
"o": [
"ISO 5817 sendiri",
"Inspektur bebas memilih",
"Desainer / standar aplikasi / spesifikasi proyek",
"Welder"
],
"a": 2,
"why": "ISO 5817 menyediakan level; pemilihannya oleh dokumen proyek."
},
{
"q": "Sambungan FW-07: semua cacat masuk batas KECUALI satu crack. Hasil sambungan…",
"o": [
"ACCEPT, mayoritas OK",
"REJECT, crack wajib diperbaiki lalu diinspeksi ulang",
"ACCEPT bersyarat tanpa repair",
"Tergantung mood"
],
"a": 1,
"why": "Satu temuan reject sudah cukup membuat sambungan reject."
},
{
"q": "Undercut 0,8 mm di plat 10 mm: AWS statis ACCEPT, ISO level C REJECT. Kenapa beda?",
"o": [
"Salah satu code keliru",
"Tiap code/level punya batas berbeda sesuai tujuan & tingkat risiko",
"Alat ukurnya beda",
"ISO lebih tua"
],
"a": 1,
"why": "Makanya inspektur wajib tahu code & level apa yang berlaku."
},
{
"q": "Setelah cacat direpair, langkah inspektur berikutnya…",
"o": [
"Langsung tanda tangan",
"Inspeksi ulang dengan metode yang sama (atau lebih) dan catat hasilnya",
"Abaikan",
"Minta welder tanda tangan"
],
"a": 1,
"why": "Repair harus diverifikasi dan terdokumentasi."
}
]
},
{
"code": "ML-4",
"title": "MataLas · Latihan · ASME & API (Misi 4)",
"teacher": "NP",
"qs": [
{
"q": "ASME Section IX berisi…",
"o": [
"Kriteria visual las pipa",
"Kualifikasi prosedur las (WPS/PQR) dan welder",
"Desain bejana tekan",
"Spesifikasi pipa"
],
"a": 1,
"why": "Section IX = kualifikasi. Kriteria penerimaan ada di code konstruksinya (VIII, B31.3, dll.)."
},
{
"q": "Perpipaan proses di kilang atau fasilitas offshore topside umumnya memakai…",
"o": [
"ASME B31.3",
"ASME B31.1",
"API 650",
"AWS D1.1"
],
"a": 0,
"why": "B31.3 = Process Piping."
},
{
"q": "Pada ASME B31.3 Normal Fluid Service, Tw = 7,1 mm. Batas undercut adalah…",
"o": [
"0,5 mm",
"1 mm",
"1,8 mm",
"0,25 mm"
],
"a": 1,
"why": "Yang lebih kecil dari 1 mm dan Tw/4 (1,78 mm) → 1 mm."
},
{
"q": "Pada B31.3 Normal Fluid Service, Tw = 7,1 mm. Tinggi reinforcement maksimum…",
"o": [
"1,5 mm",
"3 mm",
"4 mm",
"5 mm"
],
"a": 1,
"why": "Tw 6–13 mm → 3 mm."
},
{
"q": "Pada bejana tekan ASME VIII, las nozzle ke shell termasuk kategori…",
"o": [
"A",
"B",
"C",
"D"
],
"a": 3,
"why": "Kategori D = sambungan nozzle/komunikasi ke shell atau head."
},
{
"q": "ASME VIII UW-35: batas undercut untuk shell 12 mm adalah…",
"o": [
"1,2 mm",
"0,8 mm",
"0,5 mm",
"2 mm"
],
"a": 1,
"why": "Yang lebih kecil dari 0,8 mm dan 10% t (1,2 mm) → 0,8 mm."
},
{
"q": "API 1104 terutama dipakai untuk…",
"o": [
"Struktur gedung",
"Pengelasan pipeline dan fasilitas terkait",
"Bejana tekan",
"Kapal"
],
"a": 1,
"why": "API 1104: Welding of Pipelines and Related Facilities."
},
{
"q": "Salah satu uji khas kualifikasi prosedur & welder di API 1104 yang tidak ada di ASME IX adalah…",
"o": [
"Tensile",
"Nick-break test",
"Hardness",
"Charpy"
],
"a": 1,
"why": "Nick-break = patahkan spesimen untuk melihat permukaan patahan (porositas, slag, fusi)."
},
{
"q": "Menurut API 1104, crater crack dangkal 3 mm…",
"o": [
"Selalu ditolak",
"Masih dapat diterima (≤ 4 mm)",
"Harus di-RT",
"Tidak diatur"
],
"a": 1,
"why": "Crater/star crack dangkal ≤ 4 mm masih diterima di API 1104, beda dengan AWS/ASME."
},
{
"q": "Mana yang BENAR tentang WPS prakualifikasi (prequalified)?",
"o": [
"Ada di AWS D1.1; ASME IX dan API 1104 umumnya mensyaratkan uji kualifikasi prosedur",
"Ada di semua code",
"Hanya di API 1104",
"Tidak ada di code mana pun"
],
"a": 0,
"why": "AWS D1.1 punya prequalified WPS; ASME IX & API 1104 mensyaratkan PQR (ASME IX juga mengenal SWPS dari AWS B2.1)."
}
]
},
{
"code": "ML-5",
"title": "MataLas · Latihan · Patroli Galangan (Misi 5)",
"teacher": "NP",
"qs": [
{
"q": "Saat patroli inspeksi blok, urutan kerja yang paling tepat adalah…",
"o": [
"Putuskan dulu, cari belakangan",
"Susuri semua las secara sistematis per area, catat temuan, lalu nilai terhadap spesifikasi",
"Hanya periksa las yang terlihat jelek dari jauh",
"Tunggu laporan welder"
],
"a": 1,
"why": "Sistematis per area mencegah ada las yang terlewat."
},
{
"q": "Spesifikasi proyek: ISO 5817 level C. Undercut 0,8 mm pada web 12 mm. Keputusan?",
"o": [
"Accept",
"Reject: batas 0,1·t = 1,2 mm tapi maks 0,5 mm",
"Accept bersyarat",
"Tidak diatur"
],
"a": 1,
"why": "Batas level C dibatasi maksimum 0,5 mm."
},
{
"q": "Disposisi NCR \"use-as-is\" untuk cacat yang tidak memenuhi spesifikasi…",
"o": [
"Bebas dipilih inspektur",
"Perlu persetujuan resmi engineer/klien (dan kelas), bukan keputusan inspektur sendiri",
"Selalu dilarang di semua proyek",
"Sama dengan repair"
],
"a": 1,
"why": "Use-as-is = konsesi, harus disetujui pihak berwenang dan didokumentasikan."
},
{
"q": "Setelah repair crack, inspeksi ulang menemukan porositas baru. Langkahmu…",
"o": [
"Diamkan, kan crack sudah hilang",
"Nilai porositas itu terhadap kriteria; kalau lewat batas, NCR/repair lagi lalu inspeksi ulang",
"Langsung tutup NCR",
"Minta welder tanda tangan"
],
"a": 1,
"why": "Repair bisa menimbulkan cacat baru; inspeksi ulang harus sama teliti."
},
{
"q": "Arc strike di pelat dasar (ISO 5817 level C). Disposisi yang tepat…",
"o": [
"Use-as-is",
"Rework: gerinda halus lalu cek MT/PT",
"Las tambahan di atasnya",
"Cat saja"
],
"a": 1,
"why": "Arc strike tidak diizinkan di level C; dibersihkan & diperiksa retak."
},
{
"q": "Reinforcement seam bilga 3,8 mm, lebar muka 18 mm, ISO 5817 level C. Keputusan?",
"o": [
"Accept: batas 4 mm",
"Reject: batas 1 + 0,15 × 18 = 3,7 mm",
"Accept: AWS boleh 3 mm",
"Tidak diatur"
],
"a": 1,
"why": "Selisih 0,1 mm tetap lewat batas. Itulah pentingnya mengukur teliti."
},
{
"q": "Dokumen akhir yang dikumpulkan sebagai bukti mutu blok disebut…",
"o": [
"Dossier / quality record",
"Gambar kerja",
"Daftar belanja",
"Jadwal produksi"
],
"a": 0,
"why": "Dossier berisi laporan inspeksi, NCR yang sudah closed, sertifikat, dsb."
},
{
"q": "Mengapa NCR harus \"closed\" sebelum dossier diserahkan?",
"o": [
"Formalitas saja",
"Membuktikan setiap ketidaksesuaian sudah ditindaklanjuti & diverifikasi",
"Supaya welder dapat bonus",
"Tidak perlu"
],
"a": 1,
"why": "NCR terbuka = masalah belum selesai."
}
]
}
];

function getFolder_() {
  const it = DriveApp.getFoldersByName(FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER);
}

function buatKuis_(k, folder) {
  const form = FormApp.create(k.title);
  form.setIsQuiz(true);
  form.setDescription('Kuis latihan modul MataLas · Microcredential Paket 3 Inspeksi Visual, Politeknik Negeri Batam. Pengajar: ' + k.teacher + '. Kunci & pembahasan tampil setelah dikirim.');
  form.setCollectEmail(true);
  form.setShuffleQuestions(true);
  form.setProgressBar(true);
  k.qs.forEach(function (q, n) {
    const it = form.addMultipleChoiceItem();
    it.setTitle((n + 1) + '. ' + q.q).setPoints(1).setRequired(true);
    it.setChoices(q.o.map(function (o, i) { return it.createChoice(o, i === q.a); }));
    if (q.why) {
      const fb = FormApp.createFeedback().setText(q.why).build();
      it.setFeedbackForCorrect(fb);
      it.setFeedbackForIncorrect(fb);
    }
  });
  DriveApp.getFileById(form.getId()).moveTo(folder);
  return form;
}

function buatSemuaKuis() {
  const props = PropertiesService.getUserProperties();
  const folder = getFolder_();
  const t0 = Date.now();
  for (let i = 0; i < DATA.length; i++) {
    const k = DATA[i];
    if (props.getProperty('done_' + k.code)) continue;
    if (Date.now() - t0 > 4.5 * 60 * 1000) { Logger.log('Waktu hampir habis. Klik Jalankan lagi untuk melanjutkan (sisa ' + (DATA.length - i) + ' kuis).'); return; }
    const form = buatKuis_(k, folder);
    props.setProperty('done_' + k.code, form.getPublishedUrl());
    props.setProperty('edit_' + k.code, form.getEditUrl());
    Logger.log('✔ ' + k.title + ' → ' + form.getPublishedUrl());
  }
  Logger.log('Selesai: semua ' + DATA.length + ' kuis sudah dibuat di folder "' + FOLDER + '".');
  daftarLink();
}

function buatSatuKuis(code) {
  const k = DATA.filter(function (x) { return x.code === code; })[0];
  if (!k) throw new Error('Kode tidak ditemukan: ' + code);
  const form = buatKuis_(k, getFolder_());
  Logger.log(k.title + ' → ' + form.getPublishedUrl());
}

function daftarLink() {
  const props = PropertiesService.getUserProperties();
  DATA.forEach(function (k) {
    const u = props.getProperty('done_' + k.code);
    Logger.log((u ? '✔ ' : '· ') + k.code + ' · ' + k.title + (u ? ' → ' + u : ' (belum dibuat)'));
  });
}

function resetProgres() {
  PropertiesService.getUserProperties().deleteAllProperties();
  Logger.log('Progres direset. Kuis yang sudah ada di Drive tidak dihapus.');
}
