# Panduan Google Classroom · Microcredential Paket 3 Inspeksi Visual

Kelas online ini memakai tiga bagian:

1. **Situs MataLas** (sudah di-hosting): https://microcredential-weld.sleekdune.chatgpt.site/ — materi interaktif dan XP.
2. **Google Classroom**: tempat pengumuman, link materi, tugas, dan nilai.
3. **Google Forms (kuis)**: dibuat otomatis oleh script `classroom/buat-kuis-google-forms.gs` di akun Bapak sendiri. Nilainya bisa diimpor langsung ke Classroom.

> Catatan: soal Forms ini adalah **kuis latihan** dari modul. Bank soal asesmen resmi tetap di Claude Docs dan tidak dimasukkan ke Classroom.

---

## Langkah 1 · Buat kelas (5 menit)

1. Buka https://classroom.google.com → tombol **+** (kanan atas) → **Buat kelas**.
2. Isi:
   - Nama kelas: `Microcredential Paket 3 · Inspeksi Visual`
   - Bagian: `D4 TRPF · Polibatam · 2026/2027`
   - Mata pelajaran: `Welding Inspection`
3. Buka **Setelan** (ikon roda gigi):
   - Catat **kode kelas** untuk 8 peserta.
   - Nilai: pilih **Total poin** atau **Berbobot per kategori** (kategori: Kuis, Kode Skor, Asesmen).

## Langkah 2 · Undang pengajar lain (opsional)

Tab **Orang** → ikon **Undang pengajar** → masukkan email: Pak HB, Pak Fajar, Pak Asrafi, Pak Chandra, Bu AU, Bu SA, Bu HW, Bu MT, Pak EB, Pak SR. Co-teacher bisa memposting materi dan menilai, tetapi tidak bisa menghapus kelas.

## Langkah 3 · Buat Topik

Tab **Tugas Kelas** → **Buat** → **Topik**. Buat dengan urutan ini (yang dibuat terakhir tampil paling atas, jadi buat dari bawah ke atas bila ingin urutan kronologis):

- `00 · Mulai di sini`
- `RR · Role & Responsibilities (NP)`
- `CSA · Codes, Standards & Acceptance Criteria (NP)`
- `FW1`, `FW2`, `GW1`, `GW2`, `CR`, `FR`, `KOR`, `WEAR`, `SS`, `DT`
- `Review Asesmen (MAT · TD · WI)`

## Langkah 4 · Pasang materi (link)

**Buat** → **Materi** → isi judul → **Tambahkan** → **Link** → tempel URL → pilih Topik → **Posting**.

### 00 · Mulai di sini
| Materi | Link |
|---|---|
| Portal semua materi | https://microcredential-weld.sleekdune.chatgpt.site/ |
| MataLas (login peserta) | https://microcredential-weld.sleekdune.chatgpt.site/matalas |

### RR dan CSA (NP)
| Materi | Link | Jadwal |
|---|---|---|
| Misi 1 · Siapa sih Welding Inspector? | https://microcredential-weld.sleekdune.chatgpt.site/misi-1.html | 10–11 Des 2026 |
| Misi 2 · Codes & Standards | https://microcredential-weld.sleekdune.chatgpt.site/misi-2.html | 10–11 Des 2026 |
| Misi 3 · Acceptance Criteria | https://microcredential-weld.sleekdune.chatgpt.site/misi-3.html | 10–11 Des 2026 |
| Misi 4 · ASME & API | **belum ada di hosting** (lihat catatan di bawah) | 4 Jan 2027 |
| Misi 5 · Patroli blok kapal, Arena, Stasiun TWI | **belum ada di hosting** | 5 Jan 2027 |

> ⚠️ **Penting sebelum 4 Jan 2027:** halaman Season 2 (`misi-4.html`, `misi-5.html`, `arena.html`, `stasiun.html`, `klasemen.html`) masih 404 di hosting, dan `assets/js/app.js` di situs masih versi Season 1. Semua sudah ada di repo (`site/`). Saat mengunggah, **jangan menimpa** lapisan login (`/matalas`, `admin.html`, `accounts.css`) dan halaman root/misi yang sudah Bapak sesuaikan. Unggah hanya file Season 2 yang belum ada, lalu ganti `app.js` setelah dicek bahwa login tetap berjalan.

### Modul pengajar lain
| Modul | Pengajar | Jadwal | Link materi (halaman depan) | Kuis Forms |
|---|---|---|---|---|
| FW1 · Fillet Weld Inspection 1 | Pak HB | 6–8 Jan 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/fw1/index.html | FW1-1, FW1-2, FW1-A |
| FW2 · Fillet Weld Inspection 2 | Pak Fajar | 11–13 Jan 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/fw2/index.html | FW2-1, FW2-2, FW2-A |
| GW1 · Groove Weld Inspection 1 (Plate) | Pak Asrafi | 14, 15, 18 Jan 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/gw1/index.html | GW1-1, GW1-2, GW1-A |
| GW2 · Groove Weld Inspection 2 (Pipe) | Pak Chandra | 19–21 Jan 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/gw2/index.html | GW2-1, GW2-2, GW2-A |
| CR · Cracking Phenomena in Welded Joints | Bu AU | 22 Jan 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/cr/index.html | CR-A |
| FR · Fractures | Bu SA | 25 Jan 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/fr/index.html | FR-A |
| KOR · Introduction to Corrosion + Praktikum | Bu HW + Bu MT | 26–28 Jan & 4 Feb 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/kor/index.html | KOR-1, KOR-2, KOR-P |
| WEAR · Wear & Protective Layers | Bu SA | 28–29 Jan 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/wear/index.html | WR-A |
| SS · Stainless & Heat Resistant Steels | Pak EB | 29 Jan – 1 Feb 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/ss/index.html | SS-A |
| DT · Destructive Testing | Pak SR | 1–4 Feb 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/dt/index.html | DT-H, DT-B, DT-A |
| MAT · Materials & Consumables (review asesmen) | Bu HW | asesmen 8 Feb 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/mat/index.html | MAT-A |
| TD · Terms & Definitions (review asesmen) | Bu MT | asesmen 9 Feb 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/td/index.html | TD-A |
| WI · Welding Imperfection (review asesmen) | Bu AU / Pak HB | asesmen 9 Feb 2027 | https://microcredential-weld.sleekdune.chatgpt.site/modul/wi/index.html | WI-A |

Tambahan untuk KOR: praktikum laju korosi → https://microcredential-weld.sleekdune.chatgpt.site/modul/kor/praktikum.html

Setiap modul juga punya halaman **Klasemen**: `https://microcredential-weld.sleekdune.chatgpt.site/modul/<kode>/klasemen.html` (mis. `/modul/fw1/klasemen.html`).

## Langkah 5 · Buat kuis Google Forms otomatis (sekali, ±10 menit)

Script ini membuat **30 kuis (354 soal)**: 25 kuis modul pengajar + 5 kuis latihan MataLas (Misi 1–5). Semua kuis tersimpan di Drive Bapak, dalam folder **"MataLas · Kuis Paket 3"**.

1. Buka https://script.google.com → **Proyek baru**. Beri nama `MataLas Kuis`.
2. Hapus isi `Code.gs`. Tempel **seluruh** isi `classroom/buat-kuis-google-forms.gs`. Tekan **Ctrl+S**.
3. Di toolbar, pilih fungsi **`buatSemuaKuis`** → klik **Jalankan**.
4. Muncul **Otorisasi diperlukan** → **Tinjau izin** → pilih akun Bapak.
   - Jika muncul "Google belum memverifikasi aplikasi ini": klik **Lanjutan** → **Buka MataLas Kuis (tidak aman)**. Ini normal karena script buatan sendiri.
   - Lalu klik **Izinkan**.
5. Lihat **Log eksekusi**. Google membatasi satu kali jalan sekitar 6 menit. Jika log berkata *"Waktu hampir habis"*, klik **Jalankan** lagi; script melanjutkan dari kuis berikutnya, bukan mengulang.
6. Jika selesai, log menampilkan daftar link semua kuis. Jalankan **`daftarLink`** kapan saja untuk melihatnya lagi.

Setiap kuis sudah diatur:
- Mode kuis, 1 poin per soal, semua soal wajib.
- Kunci jawaban sudah ditandai.
- Pembahasan muncul sebagai feedback.
- Urutan soal diacak.
- Email peserta dikumpulkan.

Fungsi tambahan:
- `buatSatuKuis("FW1-A")`: membuat ulang satu kuis. Ganti kode sesuai kolom "Kuis Forms".
- `resetProgres()`: mulai ulang dari awal. Kuis lama tidak dihapus.

Kode kuis MataLas: `ML-1` … `ML-5` (Misi 1–5).

## Langkah 6 · Pasang kuis di Classroom (nilai otomatis)

1. **Buat** → **Tugas berisi kuis**, atau **Tugas** → **Tambahkan** → **Google Drive** → buka folder "MataLas · Kuis Paket 3" → pilih form.
2. Aktifkan **Impor nilai**: nilai Forms masuk otomatis ke Classroom setelah peserta mengirim.
3. Atur **Poin** (mis. 100) dan **Tenggat** sesuai jadwal modul, lalu pilih Topik.
4. Di Forms (tab **Setelan**): untuk kuis latihan, biarkan **"Tampilkan nilai segera setelah dikirim"**. Untuk simulasi asesmen (MAT-A, TD-A, WI-A), Bapak bisa memilih **"Nanti, setelah tinjauan manual"**.

> Impor nilai butuh peserta masuk dengan akun Google yang sama dengan akun Classroom, dan kuis dibuat dari akun yang sama dengan pemilik kelas.

## Langkah 7 · Tugas "Kirim Kode Skor" (XP MataLas)

XP tersimpan di situs MataLas, jadi Classroom hanya mengumpulkan bukti.

1. **Buat** → **Tugas**. Judul, mis. `FW1 · Kirim kode skor`.
2. Petunjuk: *"Buka halaman Klasemen modul, salin kode skor kamu (mis. FW1-xxxx-xxxx-xxxx-xxxxx) atau ambil tangkapan layar halaman XP, lalu tempel di kolom komentar pribadi atau lampirkan."*
3. Poin: 100. Nilai manual berdasar XP, atau beri nilai penuh untuk penyelesaian.

## Langkah 8 · Undang peserta

Bagikan **kode kelas** atau **link undangan** (Setelan → Link undangan) ke 8 peserta lewat grup WhatsApp. Atau undang lewat email di tab **Orang** → **Undang siswa**.

## Ringkasan per minggu (posting terjadwal)

Saat membuat Materi atau Tugas, klik panah di tombol **Posting** → **Jadwalkan**. Dengan begitu materi muncul tepat di hari kuliah. Contoh: FW1 dijadwalkan Rab 6 Jan 2027 pukul 07.30.

---
File terkait:
- `classroom/buat-kuis-google-forms.gs`: script pembuat kuis.
- `docs/jadwal-dan-materi.md`: jadwal lengkap.
- `docs/rencana-modul-pengajar.md`: isi tiap modul.
