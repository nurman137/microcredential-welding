# MataLas: web pembelajaran Welding Inspector

Media pembelajaran interaktif untuk **Program Microcredential D4 Teknologi Rekayasa Pengelasan dan Fabrikasi, Paket 3 Inspeksi Visual** (Politeknik Negeri Batam).

Prototipe saat ini berisi **Misi 1: Role and Responsibilities of a Welding Inspector** (12 JP, pengajar NP Nurman Pamungkas). Misi 2 dan 3 (Codes, Standards & Acceptance Criteria) sudah tampil di peta misi dalam status "segera".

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

## Struktur

```
site/                 ← folder yang di-hosting (web statis, siap pakai)
  index.html          ← beranda / peta misi
  misi-1.html         ← Misi 1
  assets/css/style.css
  assets/js/app.js    ← hasil build (three.js + GSAP + kode kita, satu file)
  assets/fonts/       ← font lokal (tanpa internet)
  assets/img/favicon.svg
src/js/               ← kode sumber JavaScript
  main.js             ← inisialisasi
  weld3d.js           ← model 3D prosedural (sambungan T, las fillet, 7 cacat)
  story.js            ← animasi kasus Kielland
  games.js            ← swipe, sortir, heat input, ITP, detektif WPS, chat, kuis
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

Sebagian besar teks ada langsung di `site/misi-1.html` dan bisa diedit tanpa build ulang. Teks game, kuis, chat, glosarium, dan info cacat ada di `src/js/`. Setelah mengedit file di `src/js/`, build ulang:

```bash
npm install
```

```bash
npm run build
```

## Catatan untuk instruktur: perlu dicek sebelum dipakai

Isi teknis sudah disusun dengan hati-hati, tetapi beberapa hal sebaiknya dicocokkan dengan dokumen resmi **edisi yang dipakai di kelas atau industri mitra**:

- **AWS D1.1**:
  - batas paparan udara elektroda E70XX (4 jam) beserta ketentuan redrying;
  - kualifikasi posisi fillet welder (2F tidak mencakup 3F);
  - ketentuan arc strike;
  - "crack = tidak diterima".
- **ISO 17637**: 350 lx minimum (500 lx disarankan), jarak ≤ 600 mm, sudut ≥ 30°.
- **ISO 6520-1**: nomor cacat 100, 2017, 5011/5012, 503, 506, 601, 602.
- **ISO 5817**: level B/C/D; crack tidak diizinkan di semua level.
- **BKI Rules**: rujukan volume/bagian tentang pengelasan sengaja ditulis umum. Silakan tambahkan nama volume dan edisi yang dipakai.
- **Sertifikasi** (IIW, AWS, CSWIP, BNSP): syarat detail bisa berubah. Nama skema LSP bisa disesuaikan.
- **Kasus Kielland**: dirangkum dari laporan investigasi yang umum dikutip (212 orang di atas rig, 123 meninggal, retak fatigue dari las fillet dudukan hydrophone di brace D-6).

Ilustrasi dan model 3D dibuat sendiri, tidak memakai foto atau aset pihak lain. Isi code dan standar diringkas atau diparafrasekan. Jangan menyalin tabel code utuh ke web publik.

## Ide pengembangan berikutnya

- **Misi 2 (Code & Standard)**:
  - piramida hierarki dokumen;
  - anatomi code;
  - Code Scavenger Hunt dengan timer.
- **Misi 3 (Acceptance Criteria)**:
  - simulator gauge di model 3D;
  - "satu cacat, beda nasib" (AWS D1.1 statis/siklik vs ISO 5817 B/C/D);
  - swipe Accept/Reject;
  - form inspection report digital.
- Scan coupon hasil las peserta Paket 2 (fotogrametri HP) lalu tampilkan sebagai model 3D (GLB).
- Bank soal latihan untuk asesmen 8 Feb 2027.
