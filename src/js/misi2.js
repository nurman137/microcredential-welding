// Aktivitas Misi 2: Code & Standard
import gsap from 'gsap';
import { award, badge, toast } from './xp.js';
import { initQuiz } from './games.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [b[i], b[j]] = [b[j], b[i]]; } return b; };

// ---------- Sortir kalimat shall / should / may ----------
const SHALL = [
  ['The welder <b>shall</b> be qualified for the process and position used.', 'wajib'],
  ['Any crack <b>shall</b> be unacceptable, regardless of size.', 'wajib'],
  ['Inspection records <b>shall</b> be retained by the contractor.', 'wajib'],
  ['Electrodes exposed beyond the permitted time <b>shall</b> be redried before use.', 'wajib'],
  ['Arc strikes outside the weld area <b>should</b> be avoided.', 'saran'],
  ['Visual inspection <b>should</b> be performed under adequate lighting.', 'saran'],
  ['Welds <b>should</b> be cleaned before inspection.', 'saran'],
  ['Steel backing <b>may</b> be used if shown on the drawing.', 'boleh'],
  ['The Engineer <b>may</b> approve an alternative procedure.', 'boleh'],
];

export function initShall(root) {
  if (!root) return;
  const pool = $('.sort-pool', root);
  const zones = $$('.sort-zone', root);
  let picked = null; let done = 0; let wrong = 0;
  shuffle(SHALL).forEach(([t, k]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sort-item'; b.innerHTML = t; b.dataset.ph = k; b.draggable = true;
    pool.appendChild(b);
  });
  const arm = (on) => zones.forEach((z) => z.classList.toggle('armed', on));
  pool.addEventListener('click', (e) => {
    const it = e.target.closest('.sort-item');
    if (!it || it.classList.contains('right')) return;
    if (picked) picked.classList.remove('picked');
    picked = picked === it ? null : it;
    picked?.classList.add('picked');
    arm(!!picked);
  });
  pool.addEventListener('dragstart', (e) => { const it = e.target.closest('.sort-item'); if (it) { picked = it; e.dataTransfer.setData('text/plain', 'x'); arm(true); } });
  const drop = (z) => {
    if (!picked) return;
    const it = picked; picked = null; arm(false); it.classList.remove('picked');
    if (it.dataset.ph === z.dataset.ph) {
      it.classList.add('right'); it.draggable = false; z.appendChild(it); done++;
      $('.cnt', z).textContent = $$('.sort-item', z).length;
      if (done === SHALL.length) { award('shall-done', wrong ? 20 : 35, 'shall/should/may'); badge('hierarki'); toast(wrong ? `Selesai! Salah ${wrong}x` : 'Perfect 🔥'); }
    } else {
      wrong++; it.classList.add('wrong'); setTimeout(() => it.classList.remove('wrong'), 450);
      toast('Lihat kata kuncinya: <b>shall</b> = wajib, <b>should</b> = saran, <b>may</b> = boleh');
    }
  };
  zones.forEach((z) => {
    z.addEventListener('click', () => drop(z));
    z.addEventListener('dragover', (e) => { e.preventDefault(); z.classList.add('hover'); });
    z.addEventListener('dragleave', () => z.classList.remove('hover'));
    z.addEventListener('drop', (e) => { e.preventDefault(); z.classList.remove('hover'); drop(z); });
  });
}

// ---------- Peta produk → code ----------
const PRODUCTS = {
  gedung: ['🏢', 'Gedung & struktur baja', 'AWS D1.1', 'Structural Welding Code — Steel. Dipakai untuk struktur baja karbon & paduan rendah.'],
  jembatan: ['🌉', 'Jembatan baja (spesifikasi AS)', 'AWS D1.5', 'Bridge Welding Code, "saudara" D1.1 khusus jembatan jalan raya.'],
  bejana: ['🧯', 'Bejana tekan (pressure vessel)', 'ASME Section VIII + Section IX', 'Section VIII untuk desain & fabrikasi bejana tekan, Section IX untuk kualifikasi WPS & welder.'],
  pipa: ['🏭', 'Pipa proses (kilang, pabrik kimia)', 'ASME B31.3', 'Process Piping. Kriteria penerimaan tergantung kategori fluida.'],
  pipeline: ['⛽', 'Pipeline (jalur pipa transmisi)', 'API 1104', 'Welding of Pipelines and Related Facilities.'],
  tangki: ['🛢️', 'Tangki timbun', 'API 650', 'Tangki baja dilas untuk penyimpanan minyak.'],
  kapal: ['🚢', 'Kapal', 'Rules badan klasifikasi (BKI, ABS, DNV, dll.)', 'Kapal yang diklaskan harus memenuhi rules kelasnya, dengan surveyor yang menyaksikan.'],
  offshore: ['🌊', 'Struktur offshore', 'Sesuai kontrak: AWS D1.1, rules klas, standar ISO/API', 'Proyek offshore sering memakai gabungan code. Spesifikasi proyek yang menentukan.'],
  iso: ['🇪🇺', 'Proyek berbasis ISO/EN', 'ISO 5817, ISO 9606-1, ISO 15614-1', '5817 = level kualitas cacat, 9606-1 = kualifikasi welder, 15614-1 = kualifikasi prosedur (WPQR).'],
};
export function initProducts(root) {
  if (!root) return;
  const grid = $('.prod-grid', root);
  const out = $('.prod-out', root);
  const seen = new Set();
  grid.innerHTML = Object.entries(PRODUCTS).map(([k, p]) => `<button type="button" class="prod" data-k="${k}"><span class="pe">${p[0]}</span>${p[1]}</button>`).join('');
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('.prod'); if (!b) return;
    $$('.prod', grid).forEach((x) => x.classList.toggle('active', x === b));
    const p = PRODUCTS[b.dataset.k];
    seen.add(b.dataset.k); b.classList.add('seen');
    out.innerHTML = `<div class="card glow"><span class="emoji">${p[0]}</span><h4>${p[1]}</h4><p class="code-big">${p[2]}</p><p class="muted">${p[3]}</p></div>`;
    gsap.from(out.firstElementChild, { y: 14, opacity: 0, duration: 0.3 });
    if (seen.size === Object.keys(PRODUCTS).length) award('prod-all', 15, 'peta code');
  });
}

// ---------- Anatomi dokumen code ----------
const ANAT = {
  title: ['Nomor, judul & edisi', 'Contoh: "AWS D1.1/D1.1M:2020". Angka setelah titik dua = tahun edisi. Edisi beda → nomor clause/tabel bisa beda! Selalu pakai edisi yang disebut kontrak.'],
  foreword: ['Foreword / Preface', 'Pengantar: siapa penyusunnya, apa yang berubah dari edisi sebelumnya. Bagian "summary of changes" penting buat inspektur yang pindah edisi.'],
  scope: ['1 · Scope (ruang lingkup)', 'Menjelaskan code ini berlaku untuk apa dan TIDAK untuk apa. Baca ini dulu supaya tidak salah pakai code.'],
  normref: ['2 · Normative references', 'Daftar dokumen lain yang ikut wajib dipakai karena dirujuk di dalam teks. Mereka jadi "bagian" dari code.'],
  terms: ['3 · Terms and definitions', 'Arti resmi istilah. Kalau ada debat arti kata ("undercut", "Engineer", "shall"), jawabannya di sini.'],
  clause: ['Clause / persyaratan', 'Isi utama berupa persyaratan bernomor (mis. 8.9.1). Perhatikan kata shall / should / may. Rujuk nomor clause di laporanmu.'],
  table: ['Tabel & gambar', 'Kriteria angka (seperti batas undercut) biasanya ada di tabel. Baca judul tabel, kolom (mis. beban statis vs siklik), dan catatan kakinya!'],
  annexn: ['Annex normatif', 'Lampiran yang WAJIB, sama kuatnya dengan isi utama.'],
  annexi: ['Annex informatif', 'Lampiran berisi info tambahan/panduan. TIDAK wajib, kecuali kontrak menyatakan lain.'],
  comm: ['Commentary', 'Penjelasan "kenapa" di balik aturan (AWS D1.1 punya Commentary). Membantu memahami, tapi bukan persyaratan.'],
};
export function initAnatomy(root) {
  if (!root) return;
  const info = $('.anat-info', root);
  const seen = new Set();
  $$('[data-anat]', root).forEach((el) => {
    el.tabIndex = 0;
    const go = () => {
      const k = el.dataset.anat; const d = ANAT[k];
      $$('[data-anat]', root).forEach((x) => x.classList.toggle('active', x === el));
      el.classList.add('seen'); seen.add(k);
      info.innerHTML = `<div class="card glow"><h4>${d[0]}</h4><p>${d[1]}</p><p class="muted" style="font-size:.85rem">Dibuka ${seen.size}/${Object.keys(ANAT).length}</p></div>`;
      if (seen.size === Object.keys(ANAT).length) { award('anat-all', 20, 'anatomi code'); badge('anatomi'); }
    };
    el.addEventListener('click', go);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
}

// ---------- Code Scavenger Hunt (pakai Buku Saku) ----------
const HUNT = [
  { q: 'AWS D1.1, beban statis: ada retak sepanjang 1 mm. Hasilnya?', o: ['Diterima, karena < 3 mm', 'Tidak diterima, berapa pun ukurannya', 'Diterima jika di crater', 'Tergantung tebal plat'], a: 1, tab: 'aws' },
  { q: 'AWS D1.1, beban statis, material 20 mm. Batas umum kedalaman undercut?', o: ['0,25 mm', '0,5 mm', '1 mm (pengecualian ≤ 2 mm untuk akumulasi ≤ 50 mm per 300 mm)', '2 mm untuk semua panjang'], a: 2, tab: 'aws' },
  { q: 'AWS D1.1, beban siklik, anggota utama, las tegak lurus tegangan tarik. Batas undercut?', o: ['0,25 mm', '1 mm', '2 mm', 'Tidak diatur'], a: 0, tab: 'aws' },
  { q: 'AWS D1.1: fillet dengan lebar muka W = 10 mm. Convexity maksimum?', o: ['2 mm', '3 mm', '5 mm', '1 mm'], a: 1, tab: 'prof' },
  { q: 'AWS D1.1: fillet nominal 6 mm. Boleh kurang ukuran berapa tanpa perbaikan?', o: ['≤ 1 mm, di mana saja', '≤ 2,5 mm, maksimal 10% panjang las', '≤ 3 mm, maksimal 25% panjang las', 'Tidak boleh kurang sama sekali'], a: 1, tab: 'aws' },
  { q: 'AWS D1.1: penilaian visual las pada baja ASTM A514 dilakukan…', o: ['Segera setelah selesai', '≥ 24 jam setelah selesai', '≥ 48 jam setelah selesai', 'Setelah painting'], a: 2, tab: 'aws' },
  { q: 'ISO 5817 level B, material t = 6 mm. Batas undercut?', o: ['0,3 mm', '0,5 mm', '0,6 mm', '1 mm'], a: 0, tab: 'iso' },
  { q: 'ISO 5817: overlap (506) pada level C?', o: ['h ≤ 0,2·b', 'h ≤ 1 mm', 'Tidak diizinkan', 'Bebas'], a: 2, tab: 'iso' },
  { q: 'ISO 5817: stray arc / arc strike (601) pada level D?', o: ['Tidak diizinkan', 'Diizinkan jika sifat base metal tidak terpengaruh', 'Maks 2 buah per meter', 'Diizinkan tanpa syarat'], a: 1, tab: 'iso' },
  { q: 'ISO 5817: pori permukaan (2017) pada level B?', o: ['d ≤ 0,2·a', 'd ≤ 0,3·a', 'Tidak diizinkan', 'd ≤ 3 mm'], a: 2, tab: 'iso' },
];
export function initHunt(root) {
  if (!root) return;
  const card = $('.quiz-card', root);
  const timerEl = $('.hunt-timer', root);
  const LIMIT = 12 * 60;
  let i = 0; let score = 0; let left = LIMIT; let tick = null;
  function fmt(s) { return `${String((s / 60) | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
  function start() {
    i = 0; score = 0; left = LIMIT;
    timerEl.textContent = fmt(left); timerEl.classList.remove('low');
    clearInterval(tick);
    tick = setInterval(() => {
      left--; timerEl.textContent = fmt(Math.max(0, left));
      if (left <= 60) timerEl.classList.add('low');
      if (left <= 0) { clearInterval(tick); result(true); }
    }, 1000);
    render();
  }
  function render() {
    if (i >= HUNT.length) { clearInterval(tick); return result(false); }
    const it = HUNT[i];
    card.innerHTML = `<div class="quiz-top"><span>Misi ${i + 1} / ${HUNT.length}</span><span>Benar: ${score}</span></div>
      <div class="quiz-bar"><i style="width:${(i / HUNT.length) * 100}%"></i></div>
      <div class="quiz-q">${it.q}</div>
      <button type="button" class="icon-btn" data-bukusaku="${it.tab}" style="margin-bottom:14px">📘 Buka Buku Saku · ${({ aws: 'AWS', prof: 'Profil', iso: 'ISO 5817' })[it.tab]}</button>
      <div class="quiz-opts">${it.o.map((o, k) => `<button type="button" data-k="${k}"><b>${'ABCD'[k]}</b><span>${o}</span></button>`).join('')}</div>`;
    $('[data-bukusaku]', card).onclick = () => { document.querySelector(`#bukusaku .bs-tab[data-k="${it.tab}"]`)?.click(); document.getElementById('bukusaku').classList.add('open'); };
    $$('.quiz-opts button', card).forEach((b) => b.onclick = () => {
      $$('.quiz-opts button', card).forEach((x) => { x.disabled = true; });
      const ok = +b.dataset.k === it.a;
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) $(`.quiz-opts button[data-k="${it.a}"]`, card).classList.add('right');
      if (ok) score++;
      setTimeout(() => { i++; render(); }, 900);
    });
  }
  function result(timeout) {
    const pct = Math.round((score / HUNT.length) * 100);
    const used = LIMIT - Math.max(0, left);
    card.innerHTML = `<div class="quiz-result"><div class="big grad">${pct}</div>
      <p class="muted">${score}/${HUNT.length} benar · waktu ${fmt(used)}${timeout ? ' · ⏰ waktu habis' : ''}</p>
      <p>${pct >= 80 ? 'Navigasi code kamu udah lancar! 🧭' : 'Latih lagi: biasakan baca judul tabel & kolomnya dulu.'}</p>
      <div class="btn-row" style="justify-content:center"><button class="btn small" type="button">Main lagi ↻</button></div></div>`;
    $('.btn', card).onclick = start;
    if (pct >= 80) { award('hunt-pass', 50, 'Code Scavenger Hunt'); badge('navigator'); }
  }
  card.innerHTML = `<div class="quiz-result"><div style="font-size:3rem">🧭</div><p class="quiz-q">10 misi, 12 menit.</p>
    <p class="muted">Jawaban semuanya ada di Buku Saku. Tujuannya melatih <b>mencari</b>, bukan menghafal.</p>
    <div class="btn-row" style="justify-content:center"><button class="btn" type="button">Mulai ⏱</button></div></div>`;
  $('.btn', card).onclick = start;
}

// ---------- Kuis Misi 2 ----------
export const QUIZ2 = [
  { q: 'Dalam code, kata "shall" berarti…', o: ['Disarankan', 'Wajib', 'Boleh', 'Contoh'], a: 1, why: 'shall = wajib, should = disarankan, may = boleh.' },
  { q: 'Sebuah standard (mis. ISO 5817) menjadi WAJIB di proyek ketika…', o: ['Diterbitkan ISO', 'Dirujuk oleh kontrak, spesifikasi, code, atau regulasi', 'Instruktur bilang begitu', 'Selalu wajib otomatis'], a: 1, why: 'Standard bersifat sukarela sampai dirujuk oleh dokumen yang mengikat.' },
  { q: 'Annex "informative" pada sebuah standar adalah…', o: ['Wajib dipenuhi', 'Informasi tambahan, tidak wajib', 'Daftar isi', 'Bagian yang sudah dihapus'], a: 1, why: 'Annex normatif = wajib. Annex informatif = panduan/informasi.' },
  { q: 'AWS D1.1 terutama dipakai untuk…', o: ['Bejana tekan', 'Pipeline', 'Struktur baja', 'Tangki'], a: 2, why: 'Structural Welding Code — Steel.' },
  { q: 'ISO 6520-1 berisi…', o: ['Klasifikasi & penomoran cacat las', 'Batas penerimaan cacat', 'Kualifikasi welder', 'Prosedur NDT'], a: 0, why: 'ISO 6520-1 = "kamus" cacat bernomor. Batasnya ada di ISO 5817.' },
  { q: 'Untuk pipeline transmisi minyak/gas, code yang umum dipakai adalah…', o: ['API 1104', 'AWS D1.1', 'ISO 5817', 'API 650'], a: 0, why: 'API 1104: Welding of Pipelines and Related Facilities.' },
  { q: 'Kamu pegang AWS D1.1 edisi 2015, kontrak menyebut D1.1:2020. Yang dipakai…', o: ['Edisi 2015, kan sama saja', 'Edisi 2020 sesuai kontrak', 'Bebas pilih', 'Edisi terbaru yang ada di internet'], a: 1, why: 'Edisi beda bisa beda isi & nomor tabel. Pakai yang disebut kontrak.' },
  { q: 'Gambar menulis fillet 8 mm, tapi WPS-nya untuk fillet 6 mm. Inspektur sebaiknya…', o: ['Pilih yang lebih kecil', 'Pilih yang lebih besar', 'Ajukan Technical Query (TQ) ke engineer/klien', 'Diamkan saja'], a: 2, why: 'Konflik dokumen tidak diputuskan sendiri: minta klarifikasi resmi.' },
  { q: 'ISO 5817 level mana yang paling ketat?', o: ['D', 'C', 'B', 'A'], a: 2, why: 'B paling ketat, D paling longgar.' },
  { q: 'Pada pembangunan kapal kelas BKI, pihak yang menyaksikan & menyetujui tahap penting adalah…', o: ['Surveyor BKI', 'Pemasok elektroda', 'Bagian keuangan', 'Welder senior'], a: 0, why: 'Surveyor kelas memeriksa sesuai rules BKI.' },
];

export function initMisi2() {
  initShall($('#shall'));
  initProducts($('#produk'));
  initAnatomy($('#anatomi'));
  initHunt($('#hunt'));
  initQuiz($('#quiz2'), QUIZ2, { key: 'quiz2-pass', badge: 'reader', title: 'Code Reader', mission: 'Misi 2 selesai · Code Reader' });
}
