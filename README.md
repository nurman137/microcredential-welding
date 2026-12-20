# MataLas: web pembelajaran Welding Inspector

Media pembelajaran interaktif untuk **Program Microcredential D4 Teknologi Rekayasa Pengelasan dan Fabrikasi, Paket 3 Inspeksi Visual** (Politeknik Negeri Batam).

Pengajar: NP Nurman Pamungkas. Isinya:

| Bagian | Halaman | Topik | Dipakai |
|---|---|---|---|
| Misi 1 | `misi-1.html` | Role and Responsibilities of a Welding Inspector | 10–11 Des 2026 |
| Misi 2 | `misi-2.html` | Codes and Standards (AWS D1.1, ISO 5817, BKI) | 10–11 Des 2026 (peserta menyelesaikan lebih cepat) |
| Misi 3 | `misi-3.html` | Acceptance Criteria | 10–11 Des 2026 |
| **Season 2 · Misi 4** | `misi-4.html` | Code dari seluruh dunia: ASME B31.3, ASME VIII, API 1104 | Senin, 4 Jan 2027 (8 JP) |
| **Season 2 · Misi 5** | `misi-5.html` | Patroli inspeksi blok kapal 3D: temuan → keputusan → NCR → repair → dossier | Selasa, 5 Jan 2027 (8 JP) |
| Arena Latihan | `arena.html` | Virtual coupon acak tanpa batas (fillet, butt, pipa; 8 acuan) | kapan saja, persiapan asesmen |
| Stasiun TWI | `stasiun.html` | Input hasil ukur 6 coupon PVC TWI → keputusan & laporan | workshop |
| Klasemen (instruktur) | `klasemen.html` | Cek kode skor peserta & susun klasemen XP | instruktur |

Asesmen: Senin, 8 Feb 2027 (Role & Responsibilities 12.50–14.30, Acceptance Criteria 14.30–16.10).

## Season 2 (4–5 Januari 2027)

**Misi 4 · Code dari Seluruh Dunia**
- Rak buku ASME (BPVC & B31).
- ASME B31.3: fluid service, kalkulator, dan virtual coupon **PG-01** (girth weld pipa dipotong supaya root terlihat; 7 temuan, bisa dinilai dengan B31.3 / API 1104 / ISO C).
- ASME VIII: kategori sambungan A/B/C/D, efisiensi sambungan, virtual coupon **VN-01** (bejana tekan + nozzle, 6 temuan).
- API 1104: WPS & variabel esensial, kualifikasi welder, perbandingan dengan AWS & ASME, game "code mana?".
- "Satu cacat, lima nasib" dan kuis.

**Misi 5 · Patroli Inspeksi di Galangan**
- Blok kapal 3D **B-07**: pelat dasar 3 × 1,8 m ber-primer, 4 stiffener (8 jalur fillet × 3 m), floor F0, bracket dengan las vertikal, seam tengah, dan seam bilga.
- 10 temuan tersebar dengan spesifikasi ISO 5817 level C.
- Alur 5 tahap: patroli (peta mini + tombol area) → keputusan → NCR & disposisi → repair & inspeksi ulang (ada kejutan porositas baru setelah repair crack) → dossier.
- Skor bisa diulang; ada debrief kasus nyata dan kuis.

**Arena Latihan**
- Setiap coupon dibuat acak: jenis sambungan, 2–4 cacat, ukuran, dan acuan.
- Skor: temukan +50, keputusan benar +100 + streak, bonus waktu. XP sesi = skor ÷ 20 (maks 150) dan **bisa didapat berulang**. Rekor pribadi tersimpan.

**XP, pangkat & kode skor**
- Pangkat: Trainee → Inspector (800) → Senior (2000) → Lead (3500) → Chief (5500 XP).
- Peserta: tombol XP → isi nama → **Buat kode skor** (contoh `ML-6X-0-9L-EK969`).
- Instruktur: buka `klasemen.html`, masukkan nama + kode. Kode dikunci dengan nama; kode yang diubah ditolak. Tabel klasemen bisa disalin sebagai CSV.

**Stasiun TWI (6 coupon PVC)**
- Coupon BT-1…3 (butt) dan FT-1…3 (fillet). Tebal/ukuran default bisa diubah peserta sesuai coupon.
- Opsional: instruktur mengisi nilai acuan per coupon di `src/js/stasiun.js` (`TWI_COUPONS[].ref`), lalu build ulang. Web akan membandingkan pengukuran peserta (✅ ≤ 0,2 mm · ⚠️ ≤ 0,5 mm · ❌ lebih).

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

Season 2 memakai pembangun 3D generik di `src/js/coupon3d.js` (las fillet, butt, girth pipa, bejana + nozzle dengan cacat di posisi mana saja):
PG-01 (pipa), VN-01 (bejana), blok kapal B-07 (`src/js/misi5.js`), dan coupon acak Arena (`src/js/arena.js`).

## Struktur

```
site/                 ← folder yang di-hosting (web statis, siap pakai)
  index.html          ← beranda / peta misi
  misi-1.html         ← Misi 1
  misi-2.html         ← Misi 2
  misi-3.html         ← Misi 3
  misi-4.html, misi-5.html, arena.html, stasiun.html, klasemen.html  ← Season 2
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
  coupon3d.js         ← pembangun 3D generik + viewer (Season 2)
  misi4.js, misi5.js  ← Misi 4 (ASME/API) & Misi 5 (blok kapal)
  arena.js            ← generator coupon acak
  stasiun.js          ← Stasiun TWI (+ nilai acuan coupon, diisi instruktur)
  klasemen.js         ← cek kode skor & klasemen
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
- **ASME B31.3 Tabel 341.3.2 (Normal Fluid Service)**, dipakai di Misi 4, Arena, Buku Saku. **Ditulis tanpa dokumen di tangan, wajib diverifikasi**:
  - undercut ≤ yang lebih kecil dari 1 mm dan Tw/4;
  - reinforcement / internal protrusion: Tw ≤ 6 → 1,5 mm; 6–13 → 3 mm; 13–25 → 4 mm; > 25 → 5 mm;
  - root cekung: tebal total (termasuk reinforcement) ≥ Tw;
  - incomplete penetration ≤ yang lebih kecil dari 1 mm dan 0,2·Tw, kumulatif ≤ 38 mm per 150 mm;
  - crack tidak diizinkan; pemeriksaan acak minimal 5% sambungan butt melingkar (341.4.1).
- **ASME VIII Div. 1**, **wajib diverifikasi**:
  - UW-35(b) undercut ≤ yang lebih kecil dari 0,8 mm dan 10% t;
  - UW-35(d) reinforcement (memanjang / melingkar): ≤ 2,4 mm: 0,8 / 2,5; 2,4–4,8: 1,5 / 3; 4,8–13: 2,5 / 4; 13–25: 2,5 / 5; 25–51: 3 / 6 mm;
  - UW-35(a) bebas overlap/tonjolan tajam;
  - kategori sambungan A/B/C/D;
  - efisiensi sambungan tipe 1: 1,00 / 0,85 / 0,70 (RT penuh / spot / tanpa RT).
- **API 1104**, **wajib diverifikasi**:
  - crack ditolak kecuali crater/star crack dangkal ≤ 4 mm;
  - undercut: > yang lebih kecil dari 0,8 mm dan 12,5% t ditolak; ≤ yang lebih kecil dari 0,4 mm dan 6% t diterima; di antaranya ≤ 50 mm per 300 mm (atau ≤ 1/6 panjang las);
  - IP ≤ 25 mm per indikasi & per 300 mm;
  - crown ≤ 1,6 mm (workmanship);
  - daftar variabel esensial WPS; uji nick-break.
- **ISO 5817 tambahan (Season 2)**: penetrasi berlebih 504 (1 + 0,2/0,6/1,0·b; maks 3/4/5 mm), root concavity 515 (0,05t/0,1t/0,2t; maks 0,5/1/2 mm), incomplete root penetration 4021 (B, C tidak boleh; D cacat pendek ≤ 0,2t maks 2 mm).
- **BKI Rules**: rujukan volume/bagian tentang pengelasan sengaja ditulis umum. Silakan tambahkan nama volume dan edisi yang dipakai.
- **Sertifikasi** (IIW, AWS, CSWIP, BNSP): syarat detail bisa berubah. Nama skema LSP bisa disesuaikan.
- **Kasus Kielland**: dirangkum dari laporan investigasi yang umum dikutip (212 orang di atas rig, 123 meninggal, retak fatigue dari las fillet dudukan hydrophone di brace D-6).

Ilustrasi dan model 3D dibuat sendiri, tidak memakai foto atau aset pihak lain. Isi code dan standar diringkas atau diparafrasekan. Jangan menyalin tabel code utuh ke web publik.

## Modul untuk pengajar lain (satu modul = satu zip)

Rencana lengkap ada di `docs/rencana-modul-pengajar.md`. Modul memakai mesin MataLas yang sama, tetapi XP, badge, dan kode skornya terpisah per modul.

| Modul | Halaman | JS | Zip |
|---|---|---|---|
| FW1 · Fillet Weld Inspection 1 (HB, 6–8 Jan 2027) | `modul/fw1/` | `src/modul/fw1/` | `dist/MataLas-FW1.zip` |
| FW2 · Fillet Weld Inspection 2 (Fajar, 11–13 Jan 2027) | `modul/fw2/` | `src/modul/fw2/` | `dist/MataLas-FW2.zip` |
| GW1 · Groove Weld Inspection 1 Plate (Asrafi, 14, 15, 18 Jan 2027) | `modul/gw1/` | `src/modul/gw1/` | `dist/MataLas-GW1.zip` |
| GW2 · Groove Weld Inspection 2 Pipe (Chandra, 19–21 Jan 2027) | `modul/gw2/` | `src/modul/gw2/` | `dist/MataLas-GW2.zip` |
| CR · Cracking Phenomena (Bu AU, 22 Jan 2027) | `modul/cr/` | `src/modul/cr/` | `dist/MataLas-CR.zip` |
| FR · Fractures (Bu SA, 25 Jan 2027) | `modul/fr/` | `src/modul/fr/` | `dist/MataLas-FR.zip` |
| KOR · Korosi + Praktikum Laju Korosi (Bu HW, Bu MT, 26–28 Jan & 4 Feb 2027) | `modul/kor/` | `src/modul/kor/` | `dist/MataLas-KOR.zip` |
| WEAR · Wear & Protective Layers (Bu SA, 28–29 Jan 2027) | `modul/wear/` | `src/modul/wear/` | `dist/MataLas-WEAR.zip` |
| SS · Stainless & Heat Resistant Steels (Pak EB, 29 Jan & 1 Feb 2027) | `modul/ss/` | `src/modul/ss/` | `dist/MataLas-SS.zip` |
| DT · Destructive Testing (Pak SR, 1–4 Feb 2027) | `modul/dt/` | `src/modul/dt/` | `dist/MataLas-DT.zip` |
| MAT · Review Materials & Consumable (Bu HW, asesmen 8 Feb 2027) | `modul/mat/` | `src/modul/mat/` | `dist/MataLas-MAT.zip` |
| TD · Review Terms & Definitions (Bu MT, asesmen 9 Feb 2027) | `modul/td/` | `src/modul/td/` | `dist/MataLas-TD.zip` |
| WI · Review Welding Imperfection (Bu AU & Pak HB, asesmen 9 Feb 2027) | `modul/wi/` | `src/modul/wi/` | `dist/MataLas-WI.zip` |

Build semua modul sekaligus: `npm run modul -- all`.

Build satu modul:

```bash
npm run modul -- fw1
```

Hasilnya ada di `dist/MataLas-FW1/` (folder siap unggah) dan `dist/MataLas-FW1.zip`. Folder `dist/` tidak ikut di-commit.

## Ide pengembangan berikutnya

- Isi angka BKI di `rules.js`.
- Isi nilai acuan coupon TWI di `stasiun.js`.
- Scan coupon hasil las peserta Paket 2 (fotogrametri HP) lalu tampilkan sebagai model 3D (GLB).
- Pemandangan 3D kedua untuk Misi 5 (jacket/modul offshore dengan sambungan pipa).
