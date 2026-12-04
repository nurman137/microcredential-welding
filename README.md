# MataLas: web pembelajaran Welding Inspector

Media pembelajaran interaktif untuk **Program Microcredential D4 Teknologi Rekayasa Pengelasan dan Fabrikasi, Paket 3 Inspeksi Visual** (Politeknik Negeri Batam).

Berisi tiga misi (pengajar NP Nurman Pamungkas):

| Misi | Halaman | Topik | Jadwal |
|---|---|---|---|
| 1 | `misi-1.html` | Role and Responsibilities of a Welding Inspector | Kamis–Jumat, 10–11 Des 2026 (12 JP) |
| 2 | `misi-2.html` | Codes and Standards | Senin, 4 Jan 2027 (8 JP) |
| 3 | `misi-3.html` | Acceptance Criteria | Selasa, 5 Jan 2027 (8 JP) |

Asesmen: Senin, 8 Feb 2027 (Role & Responsibilities 12.50–14.30, Acceptance Criteria 14.30–16.10).

## Isi Misi 1

| Bab | Isi | Aktivitas interaktif |
|---|---|---|
| Hero | Animasi 3D pengelasan las fillet (busur, percikan, bead tumbuh) | — |
| 1 · Malam di Laut Utara | Kasus Alexander L. Kielland (1980) | Scrollytelling animasi SVG |
| 2 · Inspektur = Wasit VAR | Definisi peran inspektur | Game swipe "Tugas inspektur atau bukan?" |
| 3 · Peta Proyek | QA vs QC, organisasi proyek, independensi | Diagram organisasi yang bisa diklik |
| 4 · Level Up & Skill | Jalur Paket 1→2→3, sertifikasi (IIW, AWS, CSWIP, BNSP), 6 atribut | Kartu flip |
| 5 · Before–During–After | Tugas inspektur per tahap, terhubung ke materi Paket 1 & 2 | Game sortir, kalkulator heat input |
| 6 · Toolkit & Mata Inspektur | Anatomi fillet, kondisi VT (ISO 17637), alat inspeksi | **Lab 3D berburu 7 cacat las** |
| 7 · Dokumen = Senjata | WPS, PQR, WPQ, ITP, NCR, dll. | Simulasi ITP (hold/witness), Detektif WPS |
| 8 · Code = Aturan Main | AWS D1.1, ISO 5817, BKI Rules | Kuis "Pakai code yang mana?" |
| 9 · Integritas | Etika & tekanan di lapangan | Simulasi chat WhatsApp bercabang |
| 10 · Kuis Akhir | Rekap + 10 soal | Kuis, badge & "sertifikat" layar |

Fitur umum:
- XP & badge, tersimpan di browser.
- Glosarium: istilah bergaris titik bisa diklik.
- Navigasi bab.
- **Mode presentasi**: tekan `P` untuk layar penuh, lalu `←` `→` untuk pindah bagian.

### Rencana sesi (12 JP)

| Sesi | Bab | Durasi |
|---|---|---|
| Kamis, 10 Des 2026, 12.50–16.10 (4 JP) | Bab 1–4 | ±40 + 40 + 50 + 60 menit |
| Jumat, 11 Des 2026, 08.40–16.10 (8 JP) | Bab 5–10 | ±100 + 90 + 90 + 40 + 40 + 40 menit |


## Isi Misi 2: Aturan Main, Code & Standard (8 JP)

| Bab | Isi | Aktivitas |
|---|---|---|
| 1 · Kenapa harus tertulis? (±30') | Dua inspektur, dua keputusan; analogi aturan sepak bola | — |
| 2 · Code vs Standard (±60') | Regulasi, code, standard, spesifikasi; piramida dokumen | Game sortir **shall / should / may** |
| 3 · Peta Code (±50') | AWS, ASME, API, ISO, badan klas, SNI | Klik produk → code utama |
| 4 · Anatomi Code (±60') | Struktur code; isi AWS D1.1:2020 & ISO 5817:2014; jebakan edisi; 5 jurus mencari | Halaman code interaktif |
| 5 · AWS, ISO, BKI (±60') | Perbandingan cara berpikir 3 acuan; alur kerja kelas BKI | Buku Saku |
| 6 · Scavenger Hunt (±60') | 10 misi pencarian, timer 12 menit | Hunt berbasis Buku Saku |
| 7 · Dokumen Bentrok (±40') | Order of precedence, Technical Query | 4 kasus konflik |
| 8 · Kuis (±40') | 10 soal | Kuis + badge |

## Isi Misi 3: Lolos atau Reject? (8 JP)

| Bab | Isi | Aktivitas |
|---|---|---|
| 1 · Tergantung! (±40') | Undercut 0,8 mm: hasilnya beda per acuan; alur Detect → … → Report | Polling |
| 2 · Ukur yang Benar (±70') | Tips mengukur | Simulasi **bridge cam gauge** & **fillet weld gauge** |
| 3 · AWS D1.1 (±60') | Kriteria visual statis vs siklik | Pemeriksa undercut AWS |
| 4 · ISO 5817 (±50') | Level B/C/D, rumus | Kalkulator ISO 5817 |
| 5 · Satu Cacat, Beda Nasib (±40') | 6 kasus × 6 acuan (AWS statis/siklik, ISO B/C/D, BKI) | Kartu stempel |
| 6 · Inspeksi 3D (±60') | Dua benda uji 3D dengan hasil ukur: FW-07 (fillet T-joint) & BW-02 (butt groove V) | Pilih benda uji & acuan → Accept/Reject tiap cacat |
| 7 · Speed Round (±30') | 14 kartu campuran AWS & ISO, fillet & butt | Swipe Accept/Reject |
| 8 · Laporan (±30') | Laporan inspeksi visual, otomatis terisi dari Bab 6 | Cek laporan, salin, cetak/PDF |
| 9 · Kuis & Asesmen (±20') | 10 soal + persiapan asesmen | Kuis + badge |

**Buku Saku** (tombol 📘 di Misi 2 & 3): ringkasan AWS D1.1:2020 Tabel 8.1, profil las, ISO 5817:2014 Tabel 1, dan BKI.

Semua keputusan accept/reject di game dihitung oleh satu mesin aturan di `src/js/rules.js`. Kalau ada angka yang perlu dikoreksi, cukup ubah di file itu, lalu semua game ikut benar.

## Mengisi kriteria BKI (penting)

Angka batas BKI **sengaja belum diisi**, karena harus diambil dari BKI Rules edisi yang dipakai di kelas atau proyek. Sampai diisi, kolom BKI menampilkan "CEK RULES".

Cara mengisi:

1. Buka `src/js/rules.js` dan cari objek `BKI_RULES`.
2. Isi nama edisi dan batas tiap cacat, misalnya:
   ```js
   edition: 'BKI Rules ... edisi 20..',
   undercut: { max: 0.5, ref: 'BKI Rules Vol. .. Sec. .. ' },
   overlap: { allowed: false, ref: '...' },
   porosity: { maxDia: 1.5, ref: '...' },
   ```
3. Jalankan `npm run build`, lalu upload ulang folder `site/`.

## Benda uji 3D

| Kode | Sambungan | 7 cacat | Dipakai di |
|---|---|---|---|
| FW-07 | T-joint fillet, base 12 mm, web 10 mm, z = 10 mm | overlap, undercut, crack, porosity, convexity berlebih, spatter, arc strike | Misi 1 (kenali), Misi 3 (putuskan) |
| BW-02 | Butt groove V (CJP), plat 12 mm, lebar muka 16 mm, misalignment 1 mm | reinforcement berlebih, misalignment, undercut, underfill, crack melintang, porosity, crater crack | Misi 1 (kenali), Misi 3 (putuskan) |

Keduanya dibuat prosedural dengan three.js di `src/js/weld3d.js`, tanpa file model eksternal. Data hasil ukur ada di `src/js/rules.js` (`FW07`, `BW02`).

## Struktur

```
site/                 ← folder yang di-hosting (web statis, siap pakai)
  index.html          ← beranda / peta misi
  misi-1.html         ← Misi 1
  misi-2.html         ← Misi 2
  misi-3.html         ← Misi 3
  assets/css/style.css
  assets/js/app.js    ← hasil build (three.js + GSAP + kode kita, satu file)
  assets/fonts/       ← font lokal (tanpa internet)
  assets/img/favicon.svg
src/js/               ← kode sumber JavaScript
  main.js             ← inisialisasi
  weld3d.js           ← model 3D prosedural (sambungan T, las fillet, 7 cacat)
  story.js            ← animasi kasus Kielland
  games.js            ← swipe, sortir, heat input, ITP, detektif WPS, chat, kuis
  rules.js            ← mesin aturan AWS D1.1 / ISO 5817 / BKI + data benda uji FW-07
  bukusaku.js         ← Buku Saku (ringkasan kriteria)
  misi2.js, misi3.js  ← aktivitas Misi 2 & 3
  ui.js               ← glosarium, navigasi, mode presentasi, animasi muncul
  xp.js               ← XP & badge
```

## Hosting

Upload **seluruh isi folder `site/`** ke hosting statis mana pun: hosting kampus, GitHub Pages, Netlify, cPanel, dan sebagainya. Tidak perlu server, database, atau build di sisi hosting.

Semua library dan font sudah ada di dalam folder, jadi web tetap berjalan tanpa koneksi internet setelah halamannya terbuka.

> Untuk dipakai **offline dari laptop** di kelas, jangan buka file langsung dengan klik ganda (`file://`): beberapa browser memblokir sebagian fitur. Jalankan server lokal kecil dari folder repo:
>
> ```bash
> npx http-server site -p 8080
> ```
>
> Lalu buka `http://localhost:8080`.

## Mengubah materi

Sebagian besar teks ada langsung di `site/misi-*.html` dan bisa diedit tanpa build ulang. Teks game, kuis, chat, glosarium, dan info cacat ada di `src/js/`. Setelah mengedit file di `src/js/`, build ulang:

```bash
npm install
```

```bash
npm run build
```

## Catatan untuk instruktur: perlu dicek sebelum dipakai

Isi teknis sudah disusun dengan hati-hati, tetapi beberapa hal sebaiknya dicocokkan dengan dokumen resmi **edisi yang dipakai di kelas atau industri mitra**:

- **AWS D1.1:2020 Tabel 8.1 & profil las (dipakai di Misi 2–3)**:
  - undercut statis ≤ 1 mm (pengecualian ≤ 2 mm untuk akumulasi ≤ 50 mm per 300 mm; ≥ 25 mm: ≤ 2 mm);
  - undercut siklik ≤ 0,25 mm (anggota utama, tegak lurus tegangan tarik), kasus lain ≤ 1 mm;
  - porositas fillet (statis Σ ≤ 10 mm/25 mm & ≤ 20 mm/300 mm; siklik 1 per 100 mm, Ø ≤ 2,5 mm);
  - undersize fillet (2 / 2,5 / 3 mm; maks 10% panjang);
  - convexity (2 / 3 / 5 mm menurut lebar muka) dan reinforcement ≤ 3 mm;
  - inspeksi ≥ 48 jam untuk A514/A517/A709 HPS 100W;
  - alignment sambungan butt: offset ≤ 10% tebal plat tertipis, maks 3 mm; underfill groove = profil tidak dapat diterima (dipakai BW-02);
  - nomor clause/tabel edisi 2020 (7.23, Tabel 8.1) vs edisi 2015 (Tabel 6.1).
- **AWS D1.1 (Misi 1)**:
  - batas paparan udara elektroda E70XX (4 jam) beserta ketentuan redrying;
  - kualifikasi posisi fillet welder (2F tidak mencakup 3F);
  - ketentuan arc strike;
  - "crack = tidak diterima".
- **ISO 17637**: 350 lx minimum (500 lx disarankan), jarak ≤ 600 mm, sudut ≥ 30°.
- **ISO 6520-1**: nomor cacat 100, 2017, 5011/5012, 503, 506, 601, 602.
- **ISO 5817:2014 Tabel 1 (t > 3 mm)**: undercut (0,05t / 0,1t / 0,2t; maks 0,5 / 0,5 / 1 mm), pori permukaan (B tidak boleh; 0,2a maks 2 / 0,3a maks 3 mm), convexity & excess weld metal (1 + 0,1/0,15/0,25·b), overlap (D: 0,2b), throat kurang, stray arc; misalignment linear 507 (0,1t / 0,15t / 0,25t; maks 3 / 4 / 5 mm); groove kurang terisi 511 (0,05t / 0,1t / 0,2t; maks 0,5 / 1 / 2 mm); crater crack 104 (hanya boleh di D); crack tidak diizinkan di semua level.
- **BKI Rules**: rujukan volume/bagian tentang pengelasan sengaja ditulis umum. Silakan tambahkan nama volume dan edisi yang dipakai.
- **Sertifikasi** (IIW, AWS, CSWIP, BNSP): syarat detail bisa berubah. Nama skema LSP bisa disesuaikan.
- **Kasus Kielland**: dirangkum dari laporan investigasi yang umum dikutip (212 orang di atas rig, 123 meninggal, retak fatigue dari las fillet dudukan hydrophone di brace D-6).

Ilustrasi dan model 3D dibuat sendiri, tidak memakai foto atau aset pihak lain. Isi code dan standar diringkas atau diparafrasekan. Jangan menyalin tabel code utuh ke web publik.

## Ide pengembangan berikutnya

- Isi angka BKI di `rules.js`.
- Scan coupon hasil las peserta Paket 2 (fotogrametri HP) lalu tampilkan sebagai model 3D (GLB).
- Bank soal latihan untuk asesmen 8 Feb 2027.
