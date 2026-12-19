// Kumpulan aktivitas interaktif Misi 1
import gsap from 'gsap';
import { award, badge, toast } from './xp.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [b[i], b[j]] = [b[j], b[i]]; } return b; };

// ---------------------------------------------------------
// 1. Swipe: Tugas inspektur atau bukan?
// ---------------------------------------------------------
const SWIPE = [
  { q: 'Mengecek apakah sertifikat kualifikasi (WPQ) welder masih berlaku dan sesuai posisi yang dilas', a: true, why: 'Welder harus terkualifikasi untuk proses & posisi yang dia kerjakan. Inspektur yang memverifikasi.' },
  { q: 'Mengubah desain sambungan biar lebih gampang dilas', a: false, why: 'Desain itu wewenang engineer/desainer. Inspektur boleh memberi masukan, tapi tidak mengubah desain.' },
  { q: 'Mengukur ukuran kaki (leg) las fillet pakai fillet gauge', a: true, why: 'Pemeriksaan dimensi las = tugas inti inspeksi visual.' },
  { q: 'Langsung ngelas ulang sendiri bagian yang cacat biar cepat beres', a: false, why: 'Inspektur bukan pelaksana. Repair dikerjakan welder terkualifikasi, sesuai prosedur repair, lalu diinspeksi ulang.' },
  { q: 'Memastikan preheat dilakukan sesuai WPS sebelum pengelasan', a: true, why: 'Preheat ada di WPS. Inspektur memverifikasi, misalnya pakai temperature indicating crayon atau thermometer kontak.' },
  { q: 'Tanda tangan laporan inspeksi tanpa melihat lasnya, karena percaya sama welder', a: false, why: 'Tanda tangan = pernyataan bahwa kamu SUDAH memeriksa. Tanpa memeriksa = laporan palsu.' },
  { q: 'Membuat laporan ketidaksesuaian (NCR) kalau ada hasil yang tidak memenuhi syarat', a: true, why: 'Mendokumentasikan ketidaksesuaian adalah tugas penting inspektur supaya masalah ditindaklanjuti.' },
  { q: 'Menentukan harga penawaran proyek ke klien', a: false, why: 'Itu urusan tim komersial/estimasi, bukan inspektur.' },
  { q: 'Mengecek alat ukur (gauge, thermometer, tang ampere) masih terkalibrasi', a: true, why: 'Hasil ukur dari alat yang tidak terkalibrasi tidak bisa dipercaya.' },
  { q: 'Memastikan elektroda low hydrogen disimpan di oven sesuai ketentuan', a: true, why: 'Penanganan consumable memengaruhi risiko porositas & retak hidrogen. Inspektur ikut memantau.' },
];

export function initSwipe(root, DATA = SWIPE, o = {}) {
  if (!root) return;
  const opt = { yes: 'TUGAS ✓', no: 'BUKAN ✗', yesTxt: 'Ini TUGAS inspektur.', noTxt: 'Ini BUKAN tugas inspektur.', key: 'swipe', badge: 'var', pass: 8, hint: '← geser: bukan · geser: tugas inspektur →', ...o };
  const deck = $('.swipe-deck', root);
  const fb = $('.feedback', root);
  const scoreEl = $('.s-score', root);
  const leftEl = $('.s-left', root);
  let order = shuffle(DATA);
  let idx = 0; let score = 0;

  function render() {
    deck.innerHTML = '';
    const rest = order.slice(idx, idx + 3).reverse();
    rest.forEach((item, k) => {
      const depth = rest.length - 1 - k;
      const c = document.createElement('div');
      c.className = 'swipe-card';
      c.style.transform = `translateY(${depth * 10}px) scale(${1 - depth * 0.04})`;
      c.style.zIndex = 10 - depth;
      c.innerHTML = `<span class="stamp yes">${opt.yes}</span><span class="stamp no">${opt.no}</span>
        <span class="n">Kartu ${idx + rest.length - k} / ${order.length}</span>
        <div class="q">${item.q}</div>
        <span class="n">${opt.hint}</span>`;
      deck.appendChild(c);
      if (depth === 0) drag(c);
    });
    leftEl.textContent = order.length - idx;
    if (idx >= order.length) finish();
  }

  function drag(card) {
    let sx = 0; let dx = 0; let active = false;
    const yes = $('.stamp.yes', card); const no = $('.stamp.no', card);
    card.addEventListener('pointerdown', (e) => { active = true; sx = e.clientX; card.setPointerCapture(e.pointerId); });
    card.addEventListener('pointermove', (e) => {
      if (!active) return;
      dx = e.clientX - sx;
      card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
      yes.style.opacity = Math.max(0, dx / 100);
      no.style.opacity = Math.max(0, -dx / 100);
    });
    const end = () => {
      if (!active) return;
      active = false;
      if (Math.abs(dx) > 90) decide(dx > 0);
      else { gsap.to(card, { x: 0, rotation: 0, duration: 0.3, clearProps: 'transform' }); yes.style.opacity = 0; no.style.opacity = 0; }
      dx = 0;
    };
    card.addEventListener('pointerup', end);
    card.addEventListener('pointercancel', end);
  }

  function decide(ans) {
    if (idx >= order.length) return;
    const item = order[idx];
    const card = deck.lastElementChild;
    const correct = ans === item.a;
    if (correct) score++;
    gsap.to(card, { x: ans ? 600 : -600, rotation: ans ? 30 : -30, opacity: 0, duration: 0.45, ease: 'power2.in', onComplete: () => { idx++; render(); } });
    fb.className = `feedback ${correct ? 'ok' : 'bad'}`;
    fb.innerHTML = `<div class="verdict">${correct ? 'Betul! ✅' : 'Kurang tepat 🙅'}</div>
      <p><b>${item.a ? opt.yesTxt : opt.noTxt}</b> ${item.why}</p>`;
    scoreEl.textContent = score;
    if (correct) award(`${opt.key}-${DATA.indexOf(item)}`, 5, '');
  }

  function finish() {
    deck.innerHTML = `<div class="swipe-card" style="cursor:default;justify-content:center;text-align:center;gap:12px">
      <div style="font-size:3rem">${score >= opt.pass ? '🏆' : '💪'}</div>
      <div class="q">Skor kamu ${score}/${order.length}</div>
      <p class="muted">${score >= opt.pass ? 'Mantap! Kamu lolos target.' : 'Lumayan! Coba lagi, baca penjelasannya pelan-pelan.'}</p>
      <button class="btn small" type="button">Main lagi ↻</button></div>`;
    $('button', deck).onclick = () => { order = shuffle(DATA); idx = 0; score = 0; scoreEl.textContent = 0; fb.className = 'feedback'; fb.innerHTML = '<p class="muted">Geser kartunya atau pakai tombol di bawah.</p>'; render(); };
    if (score >= opt.pass) badge(opt.badge);
  }

  $('.swipe-btns .yes', root).onclick = () => decide(true);
  $('.swipe-btns .no', root).onclick = () => decide(false);
  root.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') decide(true); if (e.key === 'ArrowLeft') decide(false); });
  render();
}

// ---------------------------------------------------------
// 2. Peta organisasi proyek
// ---------------------------------------------------------
const ORG = {
  owner: ['Owner / Klien', 'Pemilik kapal atau struktur. Yang bayar proyek & menetapkan spesifikasi.', 'Sering punya inspektur sendiri (client/owner inspector) untuk witness di titik-titik penting ITP.'],
  kelas: ['Badan Klasifikasi (BKI)', 'Biro Klasifikasi Indonesia, atau badan klas lain seperti ABS, DNV, LR.', 'Surveyor kelas memastikan kapal dibangun sesuai rules kelas: menyetujui WPS/welder, menyaksikan tes, dan memeriksa konstruksi. Kapal tanpa kelas = susah diasuransikan & dioperasikan.'],
  tpi: ['Third Party Inspector', 'Inspektur dari pihak ketiga yang independen (bukan galangan, bukan klien).', 'Disewa klien atau diwajibkan regulasi untuk memberi penilaian netral.'],
  pm: ['Project Manager', 'Memimpin proyek di galangan/fabricator: jadwal, biaya, sumber daya.', 'Butuh info inspeksi yang jujur & cepat supaya jadwal bisa diatur.'],
  qaqc: ['QA/QC Manager', 'Penanggung jawab sistem mutu & tim inspeksi.', 'Inspektur melapor ke sini, BUKAN ke produksi. Supaya penilaian tidak ditekan target produksi.'],
  we: ['Welding Engineer / Coordinator', 'Menyusun WPS, mengurus PQR & kualifikasi welder, solusi teknis las.', 'Partner diskusi inspektur kalau ada masalah teknis atau perlu prosedur repair.'],
  insp: ['Welding Inspector (KAMU 👋)', 'Memverifikasi pekerjaan las sesuai gambar, WPS, code & spesifikasi: sebelum, selama, dan sesudah pengelasan.', 'Independen dari produksi. Kerja berdasarkan fakta & dokumen, lalu melaporkan hasilnya.'],
  prod: ['Supervisor / Foreman Produksi', 'Mengatur pekerjaan fitter & welder di lapangan supaya target tercapai.', 'Kadang "tarik-menarik" dengan inspektur soal waktu. Komunikasi yang baik itu kunci.'],
  welder: ['Welder & Fitter', 'Yang mengerjakan fit-up & pengelasan. (Kamu di Paket 1 & 2!)', 'Inspektur yang baik bukan "musuh" welder: kasih feedback jelas supaya hasil makin bagus.'],
};

export function initOrg(root) {
  if (!root) return;
  const info = $('.org-info', root);
  const seen = new Set();
  function show(id) {
    const d = ORG[id];
    $$('.org-node', root).forEach((n) => n.classList.toggle('active', n.dataset.id === id));
    $(`.org-node[data-id="${id}"]`, root).classList.add('seen');
    seen.add(id);
    info.innerHTML = `<div class="card glow"><div class="role-title">${d[0]}</div><p>${d[1]}</p><p class="muted">${d[2]}</p>
      <p class="muted" style="font-size:.85rem">Dibuka: ${seen.size}/${Object.keys(ORG).length}</p></div>`;
    gsap.from(info.firstElementChild, { y: 12, opacity: 0, duration: 0.3 });
    if (seen.size === Object.keys(ORG).length) { award('org-all', 20, 'peta organisasi'); badge('peta'); }
  }
  $$('.org-node', root).forEach((n) => {
    n.setAttribute('tabindex', '0');
    n.setAttribute('role', 'button');
    n.addEventListener('click', () => show(n.dataset.id));
    n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(n.dataset.id); } });
  });
}

// ---------------------------------------------------------
// 3. Sortir Before / During / After
// ---------------------------------------------------------
const SORT = [
  ['Cek WPS sudah disetujui', 'before'], ['Cek WPQ welder', 'before'], ['Cocokkan heat number material dengan mill certificate', 'before'],
  ['Ukur root gap & bevel angle (fit-up)', 'before'], ['Cek preheat sebelum mulai', 'before'], ['Baca gambar & simbol las', 'before'],
  ['Ukur arus & tegangan pakai tang ampere', 'during'], ['Ukur interpass temperature', 'during'], ['Cek pembersihan slag antar-lapis', 'during'],
  ['Pastikan elektroda diambil dari oven/holding', 'during'], ['Pantau angin & hujan di area las', 'during'],
  ['Inspeksi visual & ukur dimensi las', 'after'], ['Minta NDT sesuai ITP', 'after'], ['Inspeksi ulang hasil repair', 'after'], ['Tulis laporan inspeksi', 'after'],
];

export function initSorter(root) {
  if (!root) return;
  const pool = $('.sort-pool', root);
  const zones = $$('.sort-zone', root);
  let picked = null; let done = 0; let mistakes = 0;
  shuffle(SORT).forEach(([t, ph]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sort-item'; b.textContent = t; b.dataset.ph = ph; b.draggable = true;
    pool.appendChild(b);
  });
  const arm = (on) => zones.forEach((z) => z.classList.toggle('armed', on));
  pool.addEventListener('click', (e) => {
    const it = e.target.closest('.sort-item');
    if (!it || it.classList.contains('right')) return;
    if (picked) picked.classList.remove('picked');
    picked = picked === it ? null : it;
    if (picked) picked.classList.add('picked');
    arm(!!picked);
  });
  pool.addEventListener('dragstart', (e) => {
    const it = e.target.closest('.sort-item');
    if (!it) return;
    picked = it; e.dataTransfer.setData('text/plain', 'x'); arm(true);
  });
  function drop(zone) {
    if (!picked) return;
    const it = picked; picked = null; arm(false);
    it.classList.remove('picked');
    if (it.dataset.ph === zone.dataset.ph) {
      it.classList.add('right'); it.draggable = false;
      zone.appendChild(it);
      done++;
      $('.cnt', zone).textContent = $$('.sort-item', zone).length;
      if (done === SORT.length) {
        toast(mistakes === 0 ? 'Perfect! Tanpa salah 🔥' : `Selesai! Salah ${mistakes}x`);
        award('sort-done', mistakes === 0 ? 40 : 25, 'Before–During–After');
        badge('bda');
      }
    } else {
      mistakes++;
      it.classList.add('wrong');
      setTimeout(() => it.classList.remove('wrong'), 450);
      const hint = { before: 'Before (sebelum ngelas)', during: 'During (saat ngelas)', after: 'After (setelah ngelas)' };
      toast(`Hmm, coba lagi. Petunjuk: ini biasanya tahap <b>${hint[it.dataset.ph]}</b>`);
    }
  }
  zones.forEach((z) => {
    z.addEventListener('click', () => drop(z));
    z.addEventListener('dragover', (e) => { e.preventDefault(); z.classList.add('hover'); });
    z.addEventListener('dragleave', () => z.classList.remove('hover'));
    z.addEventListener('drop', (e) => { e.preventDefault(); z.classList.remove('hover'); drop(z); });
  });
}

// ---------------------------------------------------------
// 4. Kalkulator heat input
// ---------------------------------------------------------
export function initHeat(root) {
  if (!root) return;
  const V = $('#hi-v', root); const I = $('#hi-i', root); const S = $('#hi-s', root); const P = $('#hi-p', root);
  const out = (id, v) => { $(id, root).textContent = v; };
  const needle = $('.needle', root);
  const verdict = $('.hi-verdict', root);
  const MIN = 0.8; const MAX = 1.6; const SCALE_MAX = 3.0; // rentang contoh di WPS (kJ/mm)
  let wentOut = false; let wentIn = false;
  function calc() {
    const v = +V.value; const i = +I.value; const s = +S.value; const k = +P.value;
    out('#o-v', `${v} V`); out('#o-i', `${i} A`); out('#o-s', `${s} mm/min`);
    const arc = (v * i * 60) / (1000 * s); // kJ/mm (AWS/ASME, tanpa efisiensi)
    const iso = arc * k;
    out('#o-aws', arc.toFixed(2)); out('#o-awsin', `= ${(arc * 25.4).toFixed(1)} kJ/in`); out('#o-iso', iso.toFixed(2)); out('#o-k', `k = ${k}`);
    needle.style.left = `${Math.min(100, (arc / SCALE_MAX) * 100)}%`;
    const ok = arc >= MIN && arc <= MAX;
    verdict.className = `hi-verdict ${ok ? 'ok' : 'bad'}`;
    verdict.textContent = ok
      ? '✅ Masih di dalam rentang WPS contoh. Lanjut!'
      : (arc > MAX ? '❌ Heat input KELEBIHAN. Cek: travel speed terlalu lambat? arus terlalu tinggi?' : '❌ Heat input KEKURANGAN. Risiko fusi kurang. Cek: terlalu cepat? arus terlalu rendah?');
    if (ok) wentIn = true; else wentOut = true;
    if (wentIn && wentOut) { award('heat', 20, 'kalkulator heat input'); badge('heat'); }
  }
  [V, I, S, P].forEach((el) => el.addEventListener('input', calc));
  calc();
  wentOut = false; wentIn = false;
}

// ---------------------------------------------------------
// 5. Simulasi ITP (hold / witness / review / monitor)
// ---------------------------------------------------------
const ITP = [
  ['R', 'Review gambar, WPS & WPQ', 'Review dokumen: dicek di meja, pekerjaan tidak perlu berhenti lama.'],
  ['H', 'Inspeksi fit-up', 'HOLD! Pengelasan TIDAK BOLEH mulai sebelum fit-up diperiksa & di-release.'],
  ['M', 'Pemantauan parameter las', 'Monitor: inspektur mengecek berkala (arus, preheat, interpass) tanpa menghentikan kerja.'],
  ['W', 'Inspeksi visual las', 'Witness: klien/surveyor dinotifikasi untuk ikut menyaksikan. Kalau tidak datang sesuai aturan notifikasi, boleh lanjut.'],
  ['H', 'NDT & hasilnya', 'HOLD! Tunggu hasil NDT diterima sebelum lanjut ke painting / tahap berikutnya.'],
  ['R', 'Review dokumen akhir', 'Semua laporan dikumpulkan jadi dossier mutu. Selesai 🎉'],
];

export function initITP(root) {
  if (!root) return;
  const wrap = $('.itp-steps', root);
  wrap.innerHTML = ITP.map(([t, n]) => `<div class="itp-step ${t}"><div class="tok">${t}</div>${n}</div>`).join('') + '<div class="itp-job" aria-hidden="true"></div>';
  const job = $('.itp-job', root);
  const msg = $('.itp-msg', root);
  const go = $('[data-itp-go]', root);
  const rel = $('[data-itp-release]', root);
  const stepEls = $$('.itp-step', root);
  let i = -1; let running = false;
  function posOf(k) {
    const el = stepEls[k];
    return el.offsetLeft + el.offsetWidth / 2;
  }
  function next() {
    i++;
    if (i >= ITP.length) {
      msg.textContent = '🎉 Semua titik ITP terlewati. Produk siap dikirim, dokumen lengkap.';
      running = false; go.disabled = false; go.textContent = 'Ulangi ↻';
      award('itp', 20, 'simulasi ITP'); badge('itp');
      return;
    }
    gsap.to(job, {
      left: posOf(i), duration: 0.9, ease: 'power2.inOut',
      onComplete: () => {
        const [t, , m] = ITP[i];
        msg.textContent = m;
        if (t === 'H') {
          stepEls[i].classList.add('waiting');
          rel.disabled = false;
          rel.focus({ preventScroll: true });
        } else {
          stepEls[i].classList.add('done');
          setTimeout(next, t === 'W' ? 2600 : 1800);
        }
      },
    });
  }
  go.onclick = () => {
    if (running) return;
    running = true; go.disabled = true; i = -1;
    stepEls.forEach((s) => s.classList.remove('done', 'waiting'));
    gsap.set(job, { left: 0 });
    next();
  };
  rel.onclick = () => {
    rel.disabled = true;
    stepEls[i].classList.remove('waiting');
    stepEls[i].classList.add('done');
    msg.textContent = '✅ Inspeksi selesai & dinyatakan OK → hold point di-release.';
    setTimeout(next, 1200);
  };
}

// ---------------------------------------------------------
// 6. Detektif WPS: temukan ketidaksesuaian
// ---------------------------------------------------------
export function initSpot(root) {
  if (!root) return;
  const rows = $$('.paper.log tr[data-nc]', root);
  const explain = $('.nc-explain', root);
  const counter = $('.nc-count', root);
  const total = rows.filter((r) => r.dataset.nc === '1').length;
  let found = 0; let wrong = 0;
  rows.forEach((r) => r.addEventListener('click', () => {
    if (r.classList.contains('hit') || r.classList.contains('okrow')) return;
    if (r.dataset.nc === '1') {
      r.classList.add('hit'); found++;
      counter.textContent = `${found}/${total}`;
      explain.innerHTML = `<div class="callout red"><span class="ico">🚩</span><p><b class="tag">Tidak sesuai</b>${r.dataset.why}</p></div>`;
      award(`nc-${rows.indexOf(r)}`, 10, 'temuan');
      if (found === total) {
        gsap.to($('.stamp-ncr', root), { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(3)', startAt: { scale: 2 } });
        explain.innerHTML += `<div class="callout ok"><span class="ico">🕵️</span><p><b class="tag">Semua ketemu!</b>Salah klik ${wrong}x. Langkah selanjutnya: hentikan pekerjaan di joint ini, laporkan ke supervisor & QC, terbitkan NCR, lalu tentukan tindakan perbaikan bersama welding engineer.</p></div>`;
        badge('detektif');
      }
    } else {
      wrong++;
      r.classList.add('okrow');
      explain.innerHTML = `<div class="callout ok"><span class="ico">👌</span><p><b class="tag">Ini sesuai WPS</b>${r.dataset.why || 'Data ini masih dalam ketentuan WPS.'}</p></div>`;
    }
  }));
}

// ---------------------------------------------------------
// 7. Pakai code yang mana?
// ---------------------------------------------------------
export function initMatch(root, o = {}) {
  const opt = { key: 'match', badge: 'code', ...o };
  if (!root) return;
  const rows = $$('.match-row', root);
  let right = 0; let answered = 0;
  rows.forEach((row) => {
    $$('button', row).forEach((b) => b.addEventListener('click', () => {
      if (row.classList.contains('answered')) return;
      row.classList.add('answered'); answered++;
      const ok = b.dataset.v === row.dataset.ans;
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) $(`button[data-v="${row.dataset.ans}"]`, row).classList.add('right');
      if (ok) { right++; award(`${opt.key}-${rows.indexOf(row)}`, 10, ''); }
      if (answered === rows.length && right === rows.length) badge(opt.badge);
    }));
  });
}

// ---------------------------------------------------------
// 8. Simulasi chat (etika)
// ---------------------------------------------------------
const CHAT = {
  start: {
    head: ['Pak Darto · Supervisor Produksi', 'online'],
    msgs: [['sys', 'Jumat, 15.40 · Galangan, Blok 12'], ['them', 'Dek, fillet weld blok 12 udah oke kan?'], ['them', 'Tolong tanda tangan aja report visual-nya ya. Besok pagi blok mau diangkat ke erection 🙏']],
    choices: [
      ['Siap pak, saya tanda tangan sekarang 👍', -3, 'blind'],
      ['Saya cek dulu ya pak, ±30 menit. Kalau ada yang perlu diperbaiki saya kabari langsung biar repair-nya cepat.', 2, 'check'],
      ['(Nggak dibalas, pura-pura belum baca)', -1, 'ghost'],
    ],
  },
  blind: {
    msgs: [['them', 'Mantap, makasih dek 🙌'], ['sys', '⏩ Dua minggu kemudian…'], ['sys', 'Surveyor kelas menemukan undercut dalam & retak di blok 12. Laporan visual yang menyatakan "OK" ditandatangani KAMU.'], ['them', 'Dek… kok bisa lolos? Kan kamu yang tanda tangan 😳']],
    lesson: 'Tanda tangan di laporan = pernyataan resmi bahwa kamu SUDAH memeriksa dan hasilnya sesuai. Tanda tangan tanpa memeriksa itu pemalsuan, dan tanggung jawabnya ada di kamu.',
    choices: [['↩ Ulangi dari awal', 0, 'start']],
  },
  ghost: {
    msgs: [['them', 'Dek?? 😤'], ['them', 'Ya udah, saya cari orang lain aja yang tanda tangan.']],
    lesson: 'Menghindar tidak menyelesaikan masalah, malah bikin keputusan diambil orang lain tanpa data. Inspektur harus komunikatif.',
    choices: [['Maaf pak, baru pegang HP. Saya cek sekarang ya, 30 menit.', 1, 'check']],
  },
  check: {
    msgs: [['them', 'Waduh, lama amat. Itu cuma undercut dikit kok, aman lah 😅']],
    choices: [
      ['Oke deh pak, kalau Bapak bilang aman.', -3, 'cave'],
      ['Bisa jadi aman pak. Tapi saya wajib ukur & bandingkan dengan batas di code/spesifikasi. Kalau masih masuk, langsung saya release.', 2, 'measure'],
      ['Bapak bukan inspektur, jangan ngatur-ngatur saya.', -1, 'rude'],
    ],
  },
  cave: {
    msgs: [['them', 'Sip 👍'], ['sys', 'Keputusan diambil berdasarkan "katanya", bukan hasil ukur.']],
    lesson: 'Undercut "dikit" itu relatif. Yang menentukan diterima atau tidak adalah hasil UKUR dibandingkan dengan batas di code, bukan perasaan atau tekanan.',
    choices: [['↩ Coba pilih lagi', 0, 'check']],
  },
  rude: {
    msgs: [['them', 'Wah, gitu ya 😑'], ['sys', 'Hubungan kerja jadi tegang. Lain kali Pak Darto malas kabari kamu.']],
    lesson: 'Benar bahwa inspektur harus independen, tapi caranya tetap sopan. Prinsipnya: tegas di aturan, ramah di cara.',
    choices: [['↩ Coba pilih lagi', 0, 'check']],
  },
  measure: {
    msgs: [['sys', '⏩ 30 menit kemudian. Kamu ukur pakai gauge, ada 2 titik undercut di joint FW-07 yang lewat batas.'], ['them', 'Gimana dek hasilnya?']],
    choices: [
      ['Ada 2 titik di FW-07 yang lewat batas, total ±60 mm. Sisanya OK. Saya catat di laporan; perbaikannya ikut prosedur repair, habis itu saya inspeksi ulang.', 3, 'good'],
      ['Ada yang lewat batas sih pak, tapi dikit. Saya loloskan aja ya biar nggak ribet.', -3, 'fudge'],
    ],
  },
  fudge: {
    msgs: [['them', 'Oke, makasih dek!'], ['sys', 'Data di laporan tidak sesuai fakta.']],
    lesson: 'Sekali kamu "meloloskan yang tidak lolos", kredibilitas laporanmu hilang. Code tidak kenal kata "dikit": masuk batas atau tidak.',
    choices: [['↩ Coba pilih lagi', 0, 'measure']],
  },
  good: {
    msgs: [['them', 'Oke, cuma 2 titik ya. Saya suruh welder repair sekarang, lembur dikit gpp.'], ['them', 'Makasih dek, untung ketemu sekarang daripada surveyor yang nemu pas inspeksi 😅'], ['sys', '✅ FW-07 di-repair, diinspeksi ulang, dan laporannya sesuai fakta. Blok tetap bisa diangkat besok.']],
    choices: [['Lanjut: chat berikutnya ➜', 0, 'friend']],
  },
  friend: {
    head: ['Bayu · Welder (teman satu angkatan)', 'online'],
    msgs: [['sys', 'Senin, 08.10'], ['them', 'Bro, nanti yang inspeksi joint gw lu kan? 😁'], ['them', 'Kita kan satu angkatan, jangan di-reject ya. Aman lah ya 🤝']],
    choices: [
      ['Siap bro, aman. Nggak bakal gw reject 🤝', -3, 'friendBad'],
      ['Tenang bro, gw nilai pakai code, bukan pakai pertemanan 😄. Kalau ada yang perlu diperbaiki gw kasih tau detailnya biar lu cepet benerin.', 3, 'friendGood'],
    ],
  },
  friendBad: {
    msgs: [['them', 'Mantap bro! 😎']],
    lesson: 'Janji meloloskan sebelum memeriksa = konflik kepentingan. Inspektur harus objektif ke siapa pun, termasuk teman.',
    choices: [['↩ Coba pilih lagi', 0, 'friend']],
  },
  friendGood: {
    msgs: [['them', 'Wkwk iya deh pak inspektur 😆'], ['them', 'Kasih tau ya kalau ada yang kurang, biar gw belajar juga'], ['sys', '🛡️ Objektif & tetap berteman. Feedback jelas bikin welder makin jago.']],
    end: true,
  },
};

export function initChat(root) {
  if (!root) return;
  const body = $('.chat-body', root);
  const choices = $('.chat-choices', root);
  const head = $('.phone-head', root);
  const meter = $('.meter i', root);
  const lesson = $('.lesson', root);
  let trust = 50; let clean = true;
  const time = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`; };
  function bubble(who, text) {
    const b = document.createElement('div');
    b.className = `bubble ${who}`;
    b.innerHTML = who === 'sys' ? text : `${text}<span class="t">${time()}${who === 'me' ? ' ✓✓' : ''}</span>`;
    body.appendChild(b);
    gsap.from(b, { y: 10, opacity: 0, duration: 0.25 });
    body.scrollTop = body.scrollHeight;
  }
  async function play(id) {
    const node = CHAT[id];
    choices.innerHTML = '';
    if (node.head) {
      head.querySelector('b').textContent = node.head[0];
      head.querySelector('small').textContent = node.head[1];
      head.querySelector('.av').textContent = node.head[0][0];
      if (id !== 'start') body.innerHTML = '';
    }
    for (const [who, text] of node.msgs) {
      if (who === 'them') {
        const t = document.createElement('div');
        t.className = 'typing'; t.innerHTML = '<i></i><i></i><i></i>';
        body.appendChild(t); body.scrollTop = body.scrollHeight;
        await wait(700 + text.length * 12);
        t.remove();
      } else await wait(400);
      bubble(who, text);
    }
    if (node.lesson) {
      lesson.classList.add('show');
      lesson.innerHTML = `<div class="callout red"><span class="ico">💡</span><p><b class="tag">Pelajaran</b>${node.lesson}</p></div>`;
    } else lesson.classList.remove('show');
    if (node.end) {
      lesson.classList.add('show');
      lesson.innerHTML = `<div class="callout ok"><span class="ico">🛡️</span><p><b class="tag">Simulasi selesai</b>Kepercayaan akhir: ${trust}%. ${clean ? 'Semua pilihanmu profesional dari awal. Respect!' : 'Kamu sempat salah pilih, tapi akhirnya ambil keputusan yang benar. Itu juga belajar.'}</p></div>`;
      award('chat-done', clean ? 50 : 30, 'simulasi etika');
      if (clean) badge('integritas');
      choices.innerHTML = '<button type="button">↻ Main ulang dari awal</button>';
      choices.firstChild.onclick = () => { trust = 50; clean = true; meter.style.width = '50%'; body.innerHTML = ''; play('start'); };
      return;
    }
    node.choices.forEach(([text, delta, next]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = text;
      b.onclick = () => {
        if (!text.startsWith('↩') && !text.startsWith('Lanjut')) bubble('me', text);
        if (delta < 0) clean = false;
        trust = Math.max(0, Math.min(100, trust + delta * 8));
        meter.style.width = `${trust}%`;
        if (text.startsWith('↩') && next === 'start') { body.innerHTML = ''; trust = 50; meter.style.width = '50%'; }
        play(next);
      };
      choices.appendChild(b);
    });
  }
  let started = false;
  new IntersectionObserver((e) => { if (e[0].isIntersecting && !started) { started = true; play('start'); } }, { threshold: 0.3 }).observe(root);
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------
// 9. Kuis akhir
// ---------------------------------------------------------
export const QUIZ1 = [
  { q: 'Tugas utama seorang welding inspector adalah…', o: ['Mengelas bagian yang sulit', 'Memastikan pekerjaan las sesuai persyaratan (gambar, WPS, code, spesifikasi)', 'Membuat desain sambungan', 'Mengatur jadwal produksi'], a: 1, why: 'Inspektur memverifikasi kesesuaian pekerjaan dengan persyaratan, lalu melaporkannya.' },
  { q: 'Mana yang paling tepat tentang QC?', o: ['QC = sistem untuk mencegah masalah mutu', 'QC = kegiatan memeriksa produk apakah sesuai persyaratan', 'QC = tim pemasaran', 'QC dan QA sama persis'], a: 1, why: 'QA fokus ke sistem & pencegahan. QC fokus ke pemeriksaan produk/pekerjaan.' },
  { q: 'Di ITP, "Hold point" artinya…', o: ['Boleh lanjut kapan saja', 'Cukup cek dokumen', 'Pekerjaan WAJIB berhenti sampai inspeksi dilakukan & di-release', 'Klien diundang, tapi kalau tidak datang boleh lanjut'], a: 2, why: 'Opsi terakhir itu definisi witness point. Hold = stop sampai release.' },
  { q: 'Mengecek sertifikat kualifikasi welder (WPQ) dilakukan pada tahap…', o: ['Before welding', 'During welding', 'After welding', 'Tidak perlu'], a: 0, why: 'Welder yang tidak terkualifikasi tidak boleh mulai ngelas, jadi dicek sebelum pengelasan.' },
  { q: 'Mengukur interpass temperature dilakukan pada tahap…', o: ['Before welding', 'During welding', 'After welding', 'Saat painting'], a: 1, why: 'Interpass diukur di antara lapisan las, berarti selama proses pengelasan.' },
  { q: 'Tegangan & arus tetap, tapi travel speed DIPERLAMBAT. Heat input jadi…', o: ['Turun', 'Tetap', 'Naik', 'Nol'], a: 2, why: 'HI = (V × I × 60)/(1000 × v). v di penyebut, jadi v makin kecil → HI makin besar.' },
  { q: 'Menurut ISO 17637, iluminasi minimum permukaan untuk inspeksi visual adalah…', o: ['50 lx', '150 lx', '350 lx', '2000 lx'], a: 2, why: 'Minimum 350 lx, disarankan 500 lx.' },
  { q: 'Pada proyek AWS D1.1, elektroda E7018 tergeletak di udara terbuka 6 jam. Yang benar…', o: ['Langsung pakai, kan masih bagus', 'Tidak boleh dipakai langsung: batas paparan E70XX 4 jam, harus dikeringkan ulang (redry) sesuai ketentuan', 'Dicelup air dulu', 'Boleh asal arus dinaikkan'], a: 1, why: 'Elektroda low hydrogen yang lewat batas paparan menyerap uap air → risiko retak hidrogen.' },
  { q: 'ISO 5817 membagi tingkat mutu (quality level) las menjadi…', o: ['1, 2, 3', 'A, B, C, D, E', 'B, C, D', 'Gold, Silver, Bronze'], a: 2, why: 'B = paling ketat, C = menengah, D = paling longgar. Detailnya di Misi 3.' },
  { q: 'Supervisor minta kamu tanda tangan laporan visual yang belum kamu periksa karena kejar target. Kamu…', o: ['Tanda tangan, demi tim', 'Tolak dengan sopan, periksa dulu, laporkan sesuai fakta & bantu cari solusi cepat', 'Abaikan chat-nya', 'Minta teman yang tanda tangan'], a: 1, why: 'Integritas + komunikasi: tegas di aturan, ramah di cara.' },
];

export function initQuiz(root, QUIZ = QUIZ1, o = {}) {
  if (!root) return;
  const opt = { key: 'quiz-pass', badge: 'trainee', title: 'Inspector Trainee', mission: 'Misi 1 selesai · Welding Inspector Trainee', ...o };
  const card = $('.quiz-card', root);
  let i = 0; let score = 0;
  function render() {
    if (i >= QUIZ.length) return result();
    const it = QUIZ[i];
    card.innerHTML = `<div class="quiz-top"><span>Soal ${i + 1} / ${QUIZ.length}</span><span>Skor: ${Math.round((score / QUIZ.length) * 100)}</span></div>
      <div class="quiz-bar"><i style="width:${(i / QUIZ.length) * 100}%"></i></div>
      <div class="quiz-q">${it.q}</div>
      <div class="quiz-opts">${it.o.map((o, k) => `<button type="button" data-k="${k}"><b>${'ABCDE'[k]}</b><span>${o}</span></button>`).join('')}</div>
      <div class="quiz-why"></div>`;
    $$('.quiz-opts button', card).forEach((b) => b.onclick = () => {
      const k = +b.dataset.k;
      $$('.quiz-opts button', card).forEach((x) => { x.disabled = true; });
      const ok = k === it.a;
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) $(`.quiz-opts button[data-k="${it.a}"]`, card).classList.add('right');
      if (ok) score++;
      const why = $('.quiz-why', card);
      why.className = `quiz-why show callout ${ok ? 'ok' : 'red'}`;
      why.innerHTML = `<span class="ico">${ok ? '✅' : '📌'}</span><p><b class="tag">${ok ? 'Benar' : 'Belum tepat'}</b>${it.why}</p>`;
      const nx = document.createElement('button');
      nx.className = 'btn small'; nx.type = 'button'; nx.style.marginTop = '14px';
      nx.textContent = i + 1 < QUIZ.length ? 'Soal berikutnya →' : 'Lihat hasil 🏁';
      nx.onclick = () => { i++; render(); };
      card.appendChild(nx);
      nx.focus({ preventScroll: true });
    });
  }
  function result() {
    const pct = Math.round((score / QUIZ.length) * 100);
    const pass = pct >= 80;
    card.innerHTML = `<div class="quiz-result">
      <div class="big grad">${pct}</div><p class="muted">Skor kamu (${score}/${QUIZ.length} benar)</p>
      <p>${pass ? `Kamu dapat gelar <b>${opt.title}</b>! 🎉` : 'Belum 80. Baca lagi bagian yang salah, lalu coba lagi. Kamu pasti bisa 💪'}</p>
      ${pass ? `<div class="cert"><div class="medal">🏅</div><p class="muted" style="margin:6px 0">${opt.mission}</p>
        <input type="text" placeholder="Ketik nama kamu" aria-label="Nama untuk sertifikat" maxlength="40">
        <p class="muted" style="font-size:.8rem;margin-top:10px">${opt.footer || 'Program Microcredential · Paket 3 Inspeksi Visual'} · Screenshot & pamerin 😎</p></div>` : ''}
      <div class="btn-row" style="justify-content:center"><button class="btn ghost small" type="button">Ulangi kuis ↻</button></div></div>`;
    $('.btn.ghost', card).onclick = () => { i = 0; score = 0; render(); };
    if (pass) { award(opt.key, 100, 'lulus kuis'); badge(opt.badge); }
  }
  render();
}
