// =========================================================
// Modul CR · peta retak, lab bentuk bead, segitiga retak dingin, kalkulator CE, detektif retak
// =========================================================
import { award, badge, toast } from '../../js/xp.js';
import { $, $$, fx, shuffle } from '../kit.js';
import { PETA, MATS, KASUS } from './data.js';

// ---------------- peta retak ----------------
export function initPeta(root) {
  if (!root) return;
  const info = $('.pt-info', root);
  const crack = (pts, w = 2.4) => `<path d="M${pts.map((p) => p.join(',')).join(' L')}" stroke="#0b0e13" stroke-width="${w}" fill="none"/>`;
  const hot = { center: [175, 120], crater: [655, 58], trans: [118, 70], underbead: [238, 152], toe: [266, 112], root: [175, 205], lamellar: [560, 238], reheat: [612, 185] };
  root.querySelector('.pt-svg').innerHTML = `<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Peta lokasi retak">
    <text x="20" y="22" fill="#9aa5b5" font-size="12">Butt groove (penampang)</text>
    <rect x="20" y="100" width="320" height="100" fill="#4a525c"/>
    <path d="M110,100 L240,100 Q175,72 110,100 Z" fill="#9aa0a8"/><polygon points="110,100 240,100 190,200 160,200" fill="#9aa0a8"/><path d="M160,200 L190,200 Q175,214 160,200 Z" fill="#9aa0a8"/>
    <path d="M104,100 L154,204 L196,204 L246,100" fill="none" stroke="#ff7a1a55" stroke-width="10"/>
    ${crack([[175, 92], [172, 110], [178, 130], [173, 150], [177, 170]])}
    ${crack([[230, 140], [244, 152], [252, 168]], 2)}
    ${crack([[246, 101], [262, 112], [272, 126]], 2)}
    ${crack([[175, 212], [171, 196], [176, 186]], 2)}
    <rect x="95" y="40" width="160" height="28" rx="12" fill="#9aa0a8"/><path d="M118,42 L116,66" stroke="#0b0e13" stroke-width="2.4"/><text x="262" y="58" fill="#9aa5b5" font-size="11">tampak atas</text>
    <text x="420" y="22" fill="#9aa5b5" font-size="12">T-joint pelat tebal (penampang)</text>
    <rect x="420" y="200" width="320" height="70" fill="#4a525c"/><rect x="560" y="60" width="26" height="140" fill="#4a525c"/>
    <polygon points="528,200 560,200 560,168" fill="#9aa0a8"/><polygon points="586,200 618,200 586,168" fill="#9aa0a8"/>
    ${crack([[520, 226], [545, 226], [548, 236], [575, 236], [578, 246], [605, 246]], 2)}
    ${crack([[612, 196], [618, 184], [614, 174]], 1.6)}
    <rect x="600" y="40" width="120" height="30" rx="12" fill="#9aa0a8"/><circle cx="655" cy="55" r="8" fill="#6d737b"/><path d="M655,55 l-6,-5 M655,55 l7,-4 M655,55 l-1,8" stroke="#0b0e13" stroke-width="1.6"/>
    ${Object.entries(hot).map(([k, [x, y]], i) => `<g class="hs" data-k="${k}" tabindex="0" role="button" aria-label="${PETA[k][0]}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="11" fill="#ff7a1a"/><text x="${x}" y="${y + 4}" fill="#0c0f14" font-size="12" text-anchor="middle">${i + 1}</text></g>`).join('')}
  </svg>`;
  const seen = new Set();
  const show = (k) => {
    seen.add(k);
    info.innerHTML = `<h4 style="margin:0 0 4px">${PETA[k][0]}</h4><p style="margin:0 0 6px">${PETA[k][1]}</p><p style="margin:0"><b>Penyebab umum:</b> ${PETA[k][2]}</p><p class="muted" style="margin:8px 0 0;font-size:.8rem">${seen.size}/${Object.keys(PETA).length} lokasi dibuka</p>`;
    $$('.hs', root).forEach((h) => h.classList.toggle('on', h.dataset.k === k));
    award(`peta-${k}`, 3, '', true);
    if (seen.size === Object.keys(PETA).length) badge('peta');
  };
  root.addEventListener('click', (e) => { const g = e.target.closest('[data-k]'); if (g) show(g.dataset.k); });
  root.addEventListener('keydown', (e) => { const g = e.target.closest('.hs'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(g.dataset.k); } });
  info.innerHTML = '<p class="muted" style="margin:0">Klik angka oranye untuk melihat jenis retak di lokasi itu.</p>';
}

// ---------------- lab bentuk bead (retak panas) ----------------
export function initBead(root) {
  if (!root) return;
  const v = (n) => $(`[name="${n}"]`, root); const view = $('.bd-view', root); const out = $('.bd-out', root);
  let wasHigh = false;
  function draw() {
    const W = +v('w').value; const D = +v('d').value; const S = +v('s').value;
    $$('output', root).forEach((o) => { const n = o.dataset.for; o.textContent = n === 's' ? `${fx(S, 3)} %` : `${fx(+v(n).value)} mm`; });
    const R = D / W;
    let risk = R > 1 ? 3 : R > 0.75 ? 2 : 1; if (S >= 0.03) risk += 1; if (v('rest').checked) risk += 1; risk = Math.min(risk, 4);
    const K = 9; const cx = 220; const top = 60;
    const rx = (W / 2) * K; const ry = D * K;
    let grains = '';
    for (let i = 1; i < 12; i++) {
      const t = (Math.PI * i) / 12; const x = cx - rx * Math.cos(t); const y = top + ry * Math.sin(t);
      const ex = cx + (x - cx) * 0.15; const ey = top + (y - top) * (R > 0.9 ? 0.25 : 0.05) - (R > 0.9 ? 0 : 6);
      grains += `<line x1="${x}" y1="${y}" x2="${ex}" y2="${ey}" stroke="#5f656d" stroke-width="1.4"/>`;
    }
    const cr = risk >= 3 ? `<path d="M${cx},${top + 4} L${cx - 3},${top + ry * 0.4} L${cx + 3},${top + ry * 0.7}" stroke="#ff4d6d" stroke-width="3" fill="none"/>` : '';
    view.innerHTML = `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Penampang bead"><rect x="0" y="${top}" width="440" height="190" fill="#4a525c"/>
      <path d="M${cx - rx},${top} A${rx},${ry} 0 0 0 ${cx + rx},${top} Q${cx},${top - 18} ${cx - rx},${top} Z" fill="#9aa0a8"/>${grains}${cr}
      <text x="${cx}" y="${top + ry + 22}" fill="#ffd166" font-size="13" text-anchor="middle">kedalaman ${fx(D)} mm · lebar ${fx(W)} mm</text>
      <text x="12" y="24" fill="#9aa5b5" font-size="12">garis tipis = arah tumbuh butir kolumnar</text></svg>`;
    const lab = ['', 'rendah', 'sedang', 'tinggi', 'sangat tinggi'][risk]; const col = ['', 'ok', 'na', 'bad', 'bad'][risk];
    out.innerHTML = `<div class="st ${col}"><div><b>Rasio kedalaman : lebar = ${fx(R, 2)}</b><span class="muted">${R > 1 ? 'Butir dari dua sisi bertemu tegak di garis tengah: kotoran (S, P) terkumpul di situ terakhir membeku.' : R > 0.75 ? 'Mendekati batas. Kekangan & sulfur memperburuk.' : 'Butir tumbuh miring ke atas, pertemuan di tengah tidak tegak lurus → lebih aman.'}</span></div><span class="v">risiko ${lab}</span></div>`;
    if (risk >= 3) wasHigh = true;
    if (wasHigh && risk === 1) { badge('panas'); award('bead-safe', 15, 'bead aman'); }
  }
  $$('input', root).forEach((el) => el.addEventListener('input', draw));
  draw();
}

// ---------------- segitiga retak dingin ----------------
export function initTriangle(root) {
  if (!root) return;
  const st = { h: true, m: true, s: true }; const broken = new Set();
  const view = $('.tr-view', root); const out = $('.tr-out', root);
  const LAB = { h: ['💧 Hidrogen', 'Elektroda dari oven, kampuh bersih & kering, proses hidrogen rendah'], m: ['🧱 Struktur keras', 'Preheat sesuai WPS, heat input cukup, CE rendah'], s: ['🔧 Tegangan tarik', 'Kurangi kekangan, urutan las, fit-up rapi, ukuran las tidak berlebih'] };
  function draw() {
    const on = (k) => (st[k] ? '#ff7a1a' : '#2a3342');
    const risk = st.h && st.m && st.s;
    view.innerHTML = `<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Segitiga retak dingin">
      <line x1="160" y1="30" x2="40" y2="220" stroke="${on('h')}" stroke-width="10" stroke-linecap="round"/><line x1="40" y1="220" x2="280" y2="220" stroke="${on('m')}" stroke-width="10" stroke-linecap="round"/><line x1="280" y1="220" x2="160" y2="30" stroke="${on('s')}" stroke-width="10" stroke-linecap="round"/>
      <text x="70" y="120" fill="#e9edf3" font-size="13" text-anchor="middle" transform="rotate(-58 70 120)">Hidrogen</text><text x="160" y="248" fill="#e9edf3" font-size="13" text-anchor="middle">Struktur keras (HAZ)</text><text x="252" y="120" fill="#e9edf3" font-size="13" text-anchor="middle" transform="rotate(58 252 120)">Tegangan</text>
      <text x="160" y="160" fill="${risk ? '#ff4d6d' : '#3ddc97'}" font-size="22" text-anchor="middle">${risk ? '⚠️ RETAK!' : '✅ aman'}</text></svg>`;
    out.innerHTML = Object.entries(LAB).map(([k, [t, fix]]) => `<div class="st ${st[k] ? 'bad' : 'ok'}"><div><b>${t}</b><span class="muted">${st[k] ? 'aktif' : `diputus: ${fix}`}</span></div><button class="btn small ${st[k] ? '' : 'ghost'}" type="button" data-k="${k}">${st[k] ? 'Putus sisi ini' : 'Kembalikan'}</button></div>`).join('');
    $$('[data-k]', out).forEach((b) => b.onclick = () => {
      const k = b.dataset.k; st[k] = !st[k];
      if (!st[k] && Object.keys(st).filter((x) => x !== k).every((x) => st[x])) { broken.add(k); award(`tri-${k}`, 5, 'putus satu sisi'); }
      if (broken.size === 3 && !root.dataset.done) { root.dataset.done = '1'; badge('segitiga'); toast('Setiap sisi segitiga sudah kamu putus 🔺'); }
      draw();
    });
  }
  draw();
}

// ---------------- kalkulator CE ----------------
export function initCE(root) {
  if (!root) return;
  const sel = $('[name="mat"]', root); const out = $('.ce-out', root); const used = new Set();
  sel.innerHTML = Object.entries(MATS).map(([k, m]) => `<option value="${k}">${m.name}</option>`).join('') + '<option value="custom">Isi sendiri (dari mill certificate)</option>';
  const el = (n) => $(`[name="${n}"]`, root);
  function fill() { const m = MATS[sel.value]; if (!m) return; ['C', 'Mn', 'Cr', 'Mo', 'V', 'Ni', 'Cu'].forEach((k) => { el(k).value = m[k]; }); }
  function calc() {
    const g = (k) => +el(k).value || 0;
    const ce = g('C') + g('Mn') / 6 + (g('Cr') + g('Mo') + g('V')) / 5 + (g('Ni') + g('Cu')) / 15;
    const t = +el('t').value; const h = el('h').value;
    let cls = 'ok'; let msg;
    if (ce < 0.4) msg = 'Kemampulasan baik. Preheat jarang dibutuhkan untuk tebal sedang, kecuali pelat sangat tebal atau hidrogen tinggi.';
    else if (ce < 0.45) { cls = 'na'; msg = 'Menengah. Pertimbangkan preheat, terutama pelat tebal atau hidrogen tidak rendah.'; }
    else if (ce < 0.6) { cls = 'bad'; msg = 'Rawan. Umumnya perlu preheat + consumable hidrogen rendah; perhatikan interpass & waktu tunda inspeksi.'; }
    else { cls = 'bad'; msg = 'Sangat rawan. Preheat tinggi, hidrogen sangat rendah, post-heat/PWHT bisa diperlukan. Ikuti WPS terkualifikasi.'; }
    const extra = (t > 30 ? ' Tebal > 30 mm menaikkan kebutuhan preheat.' : '') + (h === 'tinggi' ? ' Hidrogen tinggi (mis. elektroda selulosa/lembap) menaikkan risiko.' : '');
    out.innerHTML = `<div class="st ${cls}"><div><b>CE (IIW) = ${fx(ce, 2)}</b><span class="muted">${msg}${extra}</span></div><span class="v">${ce < 0.4 ? 'rendah' : ce < 0.45 ? 'sedang' : ce < 0.6 ? 'tinggi' : 'sangat tinggi'}</span></div>
      <p class="muted" style="font-size:.8rem;margin:6px 0 0">Panduan kasar untuk diskusi kelas, bukan pengganti perhitungan preheat menurut EN 1011-2 / AWS D1.1 Annex H / WPS.</p>`;
    used.add(sel.value); if (used.size >= 4) badge('ce');
  }
  sel.addEventListener('change', () => { fill(); calc(); award(`ce-${sel.value}`, 3, '', true); });
  $$('input, select', root).forEach((x) => { if (x !== sel) x.addEventListener('input', () => { sel.value = 'custom'; calc(); }); });
  el('t').addEventListener('input', calc); el('h').addEventListener('change', calc);
  fill(); calc();
}

// ---------------- detektif retak ----------------
export function initDetektif(root) {
  if (!root) return;
  let order = []; let i = 0; let step = 0; let ok = 0; let mistakes = 0; let cur = null;
  const STEP = [['type', 'a1', '1 · Jenis retak?'], ['cause', 'a2', '2 · Penyebab paling mungkin?'], ['fix', 'a3', '3 · Tindakan pencegahan?']];
  function start() { order = shuffle(KASUS); i = 0; ok = 0; next(); }
  function next() {
    if (i >= order.length) return finish();
    const k = order[i]; step = 0; mistakes = 0;
    cur = STEP.map(([key, a]) => { const idx = shuffle(k[key].map((_, j) => j)); return { o: idx.map((j) => k[key][j]), a: idx.indexOf(k[a]) }; });
    render();
  }
  function render(fb = '') {
    const k = order[i];
    root.innerHTML = `<div class="quiz-top"><span>Kasus ${i + 1} / ${order.length}</span><span>Kasus tuntas: ${ok}</span></div><div class="quiz-bar"><i style="width:${(i / order.length) * 100}%"></i></div>
      <div class="case-file">🗂️ ${k.clue}</div>
      ${STEP.slice(0, step).map(([, , t], s) => `<p style="margin:6px 0"><span class="step-tag">${t}</span> ✅ ${cur[s].o[cur[s].a]}</p>`).join('')}
      ${step < 3 ? `<div class="quiz-q" style="margin-top:10px">${STEP[step][2]}</div><div class="quiz-opts">${cur[step].o.map((o, j) => `<button type="button" data-j="${j}"><b>${'ABCD'[j]}</b><span>${o}</span></button>`).join('')}</div>` : `<div class="callout ${mistakes ? 'red' : 'ok'}"><span class="ico">${mistakes ? '📌' : '🕵️'}</span><p><b class="tag">${mistakes ? `Kasus selesai dengan ${mistakes} salah` : 'Kasus tuntas tanpa salah!'}</b>Jenis, penyebab, dan pencegahan sudah lengkap.</p></div><button class="btn small" type="button" data-next>${i + 1 < order.length ? 'Kasus berikutnya →' : 'Lihat hasil 🏁'}</button>`}
      <div class="det-fb">${fb}</div>`;
    $$('[data-j]', root).forEach((b) => b.onclick = () => {
      if (+b.dataset.j === cur[step].a) { step++; render(); } else { mistakes++; b.classList.add('wrong'); b.disabled = true; toast('Belum tepat, baca petunjuknya lagi 🔍', '', 1400); }
    });
    $('[data-next]', root)?.addEventListener('click', () => { if (!mistakes) { ok++; award(`det-${order[i].type[0].slice(0, 12)}`, 15, 'kasus tuntas'); } i++; next(); });
  }
  function finish() {
    root.innerHTML = `<div class="quiz-result"><div class="big grad">${ok}/${order.length}</div><p class="muted">kasus tuntas tanpa salah</p><button class="btn ghost small" type="button">Ulangi (urutan diacak) ↻</button></div>`;
    if (ok >= 5) badge('detektif');
    $('button', root).onclick = start;
  }
  start();
}
