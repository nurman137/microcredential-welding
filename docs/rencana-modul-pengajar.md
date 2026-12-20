# Rencana Modul Interaktif untuk Pengajar Lain · Paket 3 Inspeksi Visual

Tujuannya membuat materi bergaya **MataLas** untuk kelas-kelas Paket 3 yang belum punya materi interaktif. Gayanya sama:

- bahasa Gen Z;
- model 3D dan animasi;
- game, XP, badge dan kode skor.

**Satu materi = satu zip.** Setiap zip berisi web statis yang berdiri sendiri, jadi bisa langsung diunggah ke hosting mana pun tanpa PHP atau database.

> Status dokumen: disusun 19 Des 2026. Per 20 Des 2026 ke-13 modul sudah dibuat (draf, perlu verifikasi pengajar).
> Isi teknis setiap modul adalah **draf** dan wajib diperiksa oleh pengajar kelas yang bersangkutan sebelum dipakai.

---

## 1. Peta materi & urutan pengerjaan

### Gelombang 1 · Inspeksi sambungan las (memakai mesin 3D MataLas)

| # | Kode | Materi | Pengajar | Jadwal | Zip |
|---|---|---|---|---|---|
| 1 | FW1 | Fillet Weld Inspection 1 | HB | Rab–Jum, 6–8 Jan 2027 (24 JP) | `MataLas-FW1.zip` |
| 2 | FW2 | Fillet Weld Inspection 2 | Fajar | Sen–Rab, 11–13 Jan 2027 (24 JP) | `MataLas-FW2.zip` |
| 3 | GW1 | Groove Weld Inspection 1 (Plate) | Asrafi | 14, 15, 18 Jan 2027 (24 JP) | `MataLas-GW1.zip` |
| 4 | GW2 | Groove Weld Inspection 2 (Pipe) | Chandra | Sel–Kam, 19–21 Jan 2027 (24 JP) | `MataLas-GW2.zip` |

### Gelombang 2 · Metalurgi & pengujian (butuh visual baru)

| # | Kode | Materi | Pengajar | Jadwal | Zip |
|---|---|---|---|---|---|
| 5 | CR | Cracking Phenomena in Welded Joints | Bu AU | Jum, 22 Jan 2027 | `MataLas-CR.zip` |
| 6 | FR | Fractures and Different Kinds of Fractures | Bu SA | Sen, 25 Jan 2027 | `MataLas-FR.zip` |
| 7 | KOR | Introduction to Corrosion + Praktikum Laju Korosi | Bu HW + Bu MT | 26–28 Jan & 4 Feb 2027 | `MataLas-KOR.zip` |
| 8 | WEAR | Wear & Protective Layers | Bu SA | 28–29 Jan 2027 | `MataLas-WEAR.zip` |
| 9 | SS | Stainless & Heat Resistant Steels | Pak EB | 29 Jan – 1 Feb 2027 | `MataLas-SS.zip` |
| 10 | DT | Destructive Testing (hardness, bending, macro) | Pak SR | 1–4 Feb 2027 | `MataLas-DT.zip` |

### Gelombang 3 · Review untuk asesmen 8–9 Feb (modul ringkas)

| # | Kode | Materi | Pengajar | Asesmen | Zip |
|---|---|---|---|---|---|
| 11 | MAT | Materials & Welding Consumable Inspection | Bu HW | Sen, 8 Feb 2027 | `MataLas-MAT.zip` |
| 12 | TD | Terms & Definitions | Bu MT | Sel, 9 Feb 2027 | `MataLas-TD.zip` |
| 13 | WI | Welding Imperfection 1–2 | Bu AU / HB | Sel, 9 Feb 2027 | `MataLas-WI.zip` |

Bahasa Inggris Dunia Kerja (AU) tidak dibuatkan modul karena di luar ranah teknis.

---

## 2. Aturan umum semua modul

- **Isi setiap zip**:
  - `index.html` sebagai beranda modul;
  - 1–3 halaman "Hari";
  - `klasemen.html` untuk pengajar;
  - `assets/` (CSS, JS, font, ikon).
  - Semua font dan aset ada di dalam zip, jadi web tetap jalan walau internet kampus lambat. Tidak ada CDN.
- **Gaya**: tampilan, warna, mode presentasi (`P`, `←` `→`), glosarium dan XP sama dengan MataLas.
- **XP & kode skor terpisah per modul**:
  - kunci penyimpanan sendiri, misalnya `matalas-fw1-v1`;
  - format kode skor sendiri, misalnya `FW1-…`.
  - Dengan begitu klasemen tiap pengajar tidak tercampur dengan klasemen modul lain atau MataLas Misi 1–5.
- **Kuis latihan** ada di setiap modul. Soal asesmen resmi **tidak** dimasukkan ke web.
- **Sumber**:
  - ilustrasi dan model 3D dibuat sendiri (prosedural, tanpa foto pihak lain);
  - isi code/standar diringkas dengan kata sendiri, bukan disalin utuh;
  - setiap angka dari code ditandai "cek edisi" dan dikumpulkan di bagian "Perlu diverifikasi pengajar".
- **Kode sumber**:
  - halaman di `modul/<kode>/`;
  - JS di `src/modul/<kode>/`.
  - Modul memakai ulang mesin MataLas: `xp.js`, `ui.js`, `games.js`, `coupon3d.js`, `rules.js`.
- **Build**: `npm run modul -- <kode>` menghasilkan folder `dist/<kode>/` dan `dist/MataLas-<kode>.zip`.

### Yang dibutuhkan dari pengajar (bila ada)

1. Silabus / RPS / capaian pembelajaran kelasnya.
2. Slide atau handout yang biasa dipakai.
3. Code/standar acuan dan edisinya (AWS D1.1:20xx, ISO 5817:2014, BKI, dll.).
4. Alat dan coupon yang tersedia di workshop.

Tanpa bahan ini, modul disusun dari praktik umum inspeksi visual dan tetap berstatus draf.

---

## 3. Modul 1 · FW1: Fillet Weld Inspection 1 (HB)

**Jadwal**: Rabu 6 Jan – Jumat 8 Jan 2027, 08.40–16.10, ruang 107A (3 × 8 JP).

**Asesmen**: Rabu 10 Feb 2027, 08.40–12.00 (HB/Fajar).

**Posisi di program**:
- FW1 adalah **dasar**: anatomi, simbol, cara mengukur, cacat, dan keputusan.
- FW2 (Fajar) melanjutkan ke **penerapan**: struktur kapal, las intermittent, uji patah/makro fillet, kualifikasi welder, dan laporan proyek.
- FW1 tidak mengulang MataLas Misi 3. FW1 lebih dalam di pengukuran dan kasus khusus fillet, lalu merujuk balik ke Misi 3 untuk acceptance criteria.

### Capaian belajar (draf)

Setelah 3 hari peserta mampu:

1. Menyebut bagian-bagian las fillet (toe, leg, face, root, throat, penetrasi, fusion line, HAZ) pada penampang dan pada benda nyata.
2. Membedakan ukuran **leg (z)** dan **throat (a)**, mengonversi keduanya, dan menjelaskan mengapa throat yang menentukan kekuatan.
3. Membaca simbol las fillet sistem **AWS A2.4** dan **ISO 2553**: sisi panah/sisi lain, ukuran, panjang–pitch intermittent, all-around, field weld, dan kontur.
4. Memakai fillet weld gauge dan bridge cam gauge dengan benar pada profil cembung dan cekung.
5. Mengenali cacat khas fillet beserta nomor ISO 6520-1, penyebab, dan cara pengecekannya.
6. Memutuskan accept/reject memakai AWS D1.1 dan ISO 5817, lalu menuliskannya di laporan VT.

### Isi per hari

#### Hari 1 · Kenalan Sama Fillet (Rab, 6 Jan)

| Sesi | Bab | Aktivitas interaktif |
|---|---|---|
| 08.40–09.30 | 1 · Las yang paling sering kamu temui | Pembuka: tur blok kapal 3D, hitung jalur fillet vs butt |
| 09.30–10.20 | 2 · Jenis sambungan fillet | Game sortir: T, lap, corner, cruciform, edge (mana yang fillet?) |
| 10.20–12.00 | 3 · Anatomi fillet | **Lab penampang**: slider leg 1, leg 2, konveksitas, penetrasi → throat teoretis, throat aktual, throat efektif dihitung langsung |
| 12.50–14.30 | 4 · Leg (z) vs throat (a) | Kalkulator a ↔ z, game "tebak ukuran" (a5 = z berapa?), kenapa fillet tidak sama kaki itu masalah |
| 14.30–16.10 | 5 · Kuis Hari 1 | 10 soal + badge |

#### Hari 2 · Simbol & Ukur yang Benar (Kam, 7 Jan)

| Sesi | Bab | Aktivitas interaktif |
|---|---|---|
| 08.40–10.20 | 1 · Simbol las fillet | **Perakit simbol**: pilih sisi, ukuran, panjang–pitch, all-around, field weld → simbol AWS & ISO tampil berdampingan, beserta artinya |
| 10.20–12.00 | 2 · Baca gambar kerja | Game "baca simbol": 10 simbol → pilih penampang yang benar; jebakan sisi panah ISO (garis putus-putus) |
| 12.50–14.30 | 3 · Alat ukur fillet | Kartu alat: fillet gauge set, bridge cam gauge, mistar, lup, senter, cermin; aturan kondisi VT (ISO 17637) |
| 14.30–16.10 | 4 · Range latihan ukur | **Simulasi gauge**: profil fillet acak (cembung/cekung/tidak sama kaki) → pilih bilah gauge yang pas → catat leg, throat, konveksitas; skor presisi. Lanjut praktik pada coupon PVC TWI FT-1…3 |

#### Hari 3 · Cacat Fillet & Keputusan (Jum, 8 Jan)

| Sesi | Bab | Aktivitas interaktif |
|---|---|---|
| 08.40–10.20 | 1 · Katalog cacat fillet | Kartu penampang animasi: undercut 5011, convexity berlebih 503, overlap 506, throat kurang 5213, throat berlebih 5214, kaki tidak sama 512, lack of fusion 401, root tidak tembus 4021, porositas 2017, retak 100, crater 104, spatter 602, arc strike 601 |
| 10.20–12.00 | 2 · Lab inspeksi 3D | **3 coupon fillet virtual baru** (T-joint, lap joint, sambungan stiffener panjang): temukan cacat → ukur → accept/reject dengan AWS D1.1 statis/siklik & ISO 5817 B/C/D |
| 12.50–14.30 | 3 · Arena fillet | Coupon fillet acak tanpa batas, XP berulang |
| 14.30–15.30 | 4 · Laporan VT fillet | Formulir laporan terisi otomatis dari Lab 3D; cetak/PDF |
| 15.30–16.10 | 5 · Kuis akhir | 15 soal + kode skor untuk klasemen |

### Badge (rencana)

- 🦴 Anatomi Fillet
- 🔄 Konverter a↔z
- ✍️ Penerjemah Simbol
- 📐 Tangan Presisi Fillet
- 🔍 Pemburu Cacat Fillet
- ⚖️ Hakim Fillet
- 🎲 Arena Fillet
- 🏅 Fillet Inspector

### Perlu diverifikasi HB sebelum dipakai

- Rumus throat:
  - a = z / √2 untuk fillet sama kaki 45°;
  - throat teoretis untuk fillet tidak sama kaki = segitiga siku terbesar di dalam penampang (sesuai definisi AWS/ISO).
- Konvensi simbol ISO 2553: sistem A (garis putus-putus), awalan `a`/`z`, dan penulisan intermittent `n × l (e)`.
- Konvensi simbol AWS A2.4: ukuran di kiri simbol, panjang–pitch di kanan.
- Batas AWS D1.1 dan ISO 5817 untuk fillet. Batas ini memakai mesin aturan yang sama dengan MataLas Misi 3 dan **daftar verifikasinya ada di `README.md`**.
- Toleransi gauge dan cara membaca bridge cam gauge sesuai alat yang ada di workshop.

---

## 4. Rencana singkat modul berikutnya

| Modul | Gagasan utama |
|---|---|
| FW2 | Blok kapal B-07 versi panjang; las intermittent & staggered; fillet weld break test dan makro etsa (3D potongan); uji kualifikasi welder fillet; laporan proyek & NCR |
| GW1 | Persiapan sambungan (bevel, root face, gap, sudut) dengan 3D; fit-up check; misalignment & reinforcement; coupon butt pelat acak |
| GW2 | Posisi jam girth weld; root dari dalam (cermin/borescope virtual); hi-lo; coupon pipa acak; perbandingan B31.3 / API 1104 / ISO |
| CR | Hot crack vs cold crack; segitiga hidrogen–tegangan–struktur mikro; kalkulator CE & preheat; lamellar tearing |
| FR | Permukaan patahan 3D: ductile, brittle, fatigue (beach marks, chevron); game "baca patahan"; kasus kegagalan |
| KOR | Sel korosi animasi; jenis korosi di kapal/offshore; kalkulator laju korosi untuk praktikum (rumus massa hilang) |
| WEAR | Mekanisme aus (abrasi, adhesi, erosi, kavitasi); hardfacing & coating; pemilihan lapisan |
| SS | Diagram Schaeffler interaktif; ferrite number; sensitisasi & korosi intergranular; tips las stainless |
| DT | Lab virtual hardness (Vickers/HV10, posisi indentasi pada makro), bending (face/root/side), makro etsa; pembacaan hasil |
| MAT / TD / WI | Kartu ringkas, flashcard istilah, game cocokkan, dan bank latihan soal untuk persiapan asesmen |

Urutan pengerjaan mengikuti jadwal kelas. Setiap modul selesai dikirim sebagai zip, lalu dilanjutkan ke modul berikutnya.
