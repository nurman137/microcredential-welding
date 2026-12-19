// =========================================================
// GW1 · Lab anatomi groove + stasiun cek fit-up
// =========================================================
import { award, badge, toast } from '../../js/xp.js';
import { $, $$, fx, pick } from '../kit.js';
import { buttSVG, groove, dim } from './geo.js';

const PARTS = {
  gface: ['Groove face (muka kampuh)', 'Permukaan miring hasil bevel yang nanti dilas. Harus bersih dari karat, cat, kerak potong.'],
  rface: ['Root face (land)', 'Bagian tegak di ujung bevel (f). Menahan supaya root tidak jebol (burn-through). Terlalu tebal → root tidak tembus.'],
  gap: ['Root opening / gap', 'Celah antar pelat di root (g). Terlalu sempit → penetrasi kurang; terlalu lebar → jebol, boros, distorsi.'],
  angle: ['Sudut groove vs sudut bevel', 'Single V: sudut groove = 2 × sudut bevel (mis. 60° = 2 × 30°). Single bevel: hanya satu pelat yang dimiringkan.'],
  cap: ['Face reinforcement (cap)', 'Logam las di atas permukaan pelat. Diukur tingginya dari garis pelat.'],
  root: ['Root reinforcement / penetrasi', 'Logam las yang menonjol di sisi root. Terlalu tinggi = excess penetration; cekung = root concavity.'],
  toe: ['Toe', 'Garis pertemuan muka las dengan pelat. Tempat undercut dan overlap.'],
  fusion: ['Fusion line', 'Batas logam las & logam induk (garis kuning putus-putus).'],
  haz: ['HAZ', 'Daerah logam induk yang struktur mikronya berubah karena panas. Terlihat setelah makro etsa.'],
  hilo: ['Hi-lo (misalignment)', 'Beda tinggi permukaan dua pelat. Diukur dengan hi-lo gauge. Batasnya sering dinyatakan sebagai % tebal.'],
};

export function initAnatomi(root) {
  if (!root) return;
  const v = (n) => $(`[name="${n}"]`, root);
  const view = $('.ga-view', root); const read = $('.ga-read', root); const info = $('.part-info', root);
  let part = 'angle'; const seen = new Set();
  function draw() {
    const p = { kind: v('kind').value, t: +v('t').value, ang: +v('ang').value, f: +v('f').value, g: +v('g').value, mis: +v('mis').value };
    if (p.kind === 'square') p.f = p.t;
    $$('output', root).forEach((o) => { o.textContent = `${fx(+v(o.dataset.for).value)}${o.dataset.for === 'ang' ? '°' : ' mm'}`; });
    const weld = v('weld').checked; const G = groove(p);
    const S = Math.min(16, 300 / (p.t + 8));
    const hi = (k) => (part === k ? '#ff7a1a' : '#49c6f2');
    const extra = ({ X, Y }) => {
      let s = '';
      const L = G.L; const R = G.R;
      if (!weld || part === 'gap') s += dim(X(-p.g / 2), Y(-p.t) + 18, X(p.g / 2), Y(-p.t - p.mis) + 18, `g = ${fx(p.g)}`, hi('gap'), 0, 16);
      if (p.kind !== 'square' && (!weld || part === 'rface')) { const Q = p.kind === 'bevel' ? R : L; const a = Q[1]; const b = Q[2]; const off = p.kind === 'bevel' ? 14 : -14; s += dim(X(b[0]) + off, Y(a[1]), X(b[0]) + off, Y(b[1]), `f = ${fx(p.f)}`, hi('rface'), off * 2, 4); }
      if (p.kind !== 'square' && (!weld || part === 'angle')) {
        const [ax, ay] = R[0]; const [bx, by] = R[1];
        s += `<path d="M${X(bx)},${Y(by)} L${X(bx)},${Y(ay) - 10}" stroke="${hi('angle')}" stroke-dasharray="4 3"/><text x="${X(bx) + 8}" y="${Y(ay) - 14}" fill="${hi('angle')}" font-size="13">${p.kind === 'bevel' ? `bevel ${fx(p.ang)}°` : `groove ${fx(p.ang)}° (bevel ${fx(p.ang / 2)}°)`}</text>`;
        void ax; void bx;
      }
      if (part === 'gface') { s += `<path d="M${R.slice(0, 2).map(([x, y]) => `${X(x)},${Y(y)}`).join(' L')}" stroke="#ff7a1a" stroke-width="4"/><path d="M${L.slice(0, 2).map(([x, y]) => `${X(x)},${Y(y)}`).join(' L')}" stroke="#ff7a1a" stroke-width="4"/>`; }
      if (part === 'toe' && weld) { s += `<circle cx="${X(L[0][0] - 1.5)}" cy="${Y(0)}" r="6" fill="#ff7a1a"/><circle cx="${X(R[0][0] + 1.5)}" cy="${Y(-p.mis)}" r="6" fill="#ff7a1a"/>`; }
      if (part === 'cap' && weld) s += `<text x="${X(0)}" y="${Y(0) - 36}" fill="#ff7a1a" font-size="13" text-anchor="middle">cap / face reinforcement</text>`;
      if (part === 'root' && weld) s += `<text x="${X(0)}" y="${Y(-p.t) + 40}" fill="#ff7a1a" font-size="13" text-anchor="middle">root reinforcement</text>`;
      if (part === 'hilo') s += dim(X(8), Y(0), X(8), Y(-p.mis), `hi-lo ${fx(p.mis)}`, '#ff7a1a', 40, 4);
      return s;
    };
    view.innerHTML = buttSVG(p, { S, weld, haz: part === 'haz' ? '#ff7a1a22' : null, oy: 110, Hv: 70 + (p.t + 8) * S + 40, id: 'ga', extra });
    read.innerHTML = `<table class="readout"><tr><td>Lebar groove di atas (teoretis)</td><td>${fx(G.topW)} mm</td></tr><tr><td>Perkiraan lebar muka las (+1,5 mm tiap sisi)</td><td>${fx(G.topW + 3)} mm</td></tr>
      <tr><td>Luas groove</td><td>${fx(G.area, 0)} mm²</td></tr><tr><td>Logam las per meter (± tanpa reinforcement)</td><td>${fx(G.kgPerM, 2)} kg/m</td></tr></table>`;
    award(`ga-${p.kind}`, 3, '', true);
  }
  function showPart(k) {
    part = k; seen.add(k);
    $$('[data-part]', root).forEach((b) => { b.setAttribute('aria-pressed', b.dataset.part === k); if (seen.has(b.dataset.part)) b.classList.add('seen'); });
    info.innerHTML = `<h4 style="margin:0 0 4px">${PARTS[k][0]}</h4><p style="margin:0">${PARTS[k][1]}</p>`;
    if (['cap', 'root', 'toe', 'fusion', 'haz'].includes(k)) v('weld').checked = true;
    if (k === 'hilo' && +v('mis').value === 0) v('mis').value = 1.5;
    if (seen.size === Object.keys(PARTS).length) badge('anatomi');
    draw();
  }
  $$('input, select', root).forEach((el) => el.addEventListener('input', draw));
  $$('[data-part]', root).forEach((b) => b.addEventListener('click', () => showPart(b.dataset.part)));
  // tantangan hemat logam las
  $('[data-hemat]', root)?.addEventListener('click', () => {
    const p60 = groove({ kind: 'V', t: 20, ang: 60, f: 2, g: 3 }); const pX = groove({ kind: 'X', t: 20, ang: 60, f: 2, g: 3 });
    $('.hemat-out', root).innerHTML = `Pelat 20 mm, sudut 60°, f 2, g 3: single V ≈ <b>${fx(p60.kgPerM, 2)} kg/m</b>, double V (X) ≈ <b>${fx(pX.kgPerM, 2)} kg/m</b> → hemat ±${Math.round(100 * (1 - pX.kgPerM / p60.kgPerM))}%. Itulah kenapa pelat tebal sering pakai kampuh X (tapi perlu back gouging).`;
    award('ga-hemat', 10, 'hitung logam las');
  });
  showPart('angle');
}

// ---------------------------------------------------------
// Stasiun cek fit-up terhadap WPS
// ---------------------------------------------------------
const WPS = { kind: 'V', t: 12, angMin: 55, angMax: 70, fMin: 1, fMax: 2, gMin: 2, gMax: 4, hilo: 1.2 };
function makeFit() {
  const bad = new Set(); const want = Math.random() < 0.25 ? 0 : 1 + Math.floor(Math.random() * 2);
  const keys = ['ang', 'f', 'g', 'mis'];
  while (bad.size < want) bad.add(pick(keys));
  const r = (a, b, st) => Math.round((a + Math.random() * (b - a)) / st) * st;
  return {
    ang: bad.has('ang') ? pick([r(45, 52, 1), r(73, 80, 1)]) : r(56, 69, 1),
    f: bad.has('f') ? pick([0, r(2.6, 4, 0.1)]) : r(1, 2, 0.1),
    g: bad.has('g') ? pick([r(0.5, 1.4, 0.1), r(4.6, 6, 0.1)]) : r(2, 4, 0.1),
    mis: bad.has('mis') ? r(1.6, 2.8, 0.1) : r(0, 1, 0.1),
  };
}
const OKF = { ang: (v) => v >= WPS.angMin && v <= WPS.angMax, f: (v) => v >= WPS.fMin && v <= WPS.fMax, g: (v) => v >= WPS.gMin && v <= WPS.gMax, mis: (v) => v <= WPS.hilo };
const TOOL = { ang: ['📐 Bevel protractor', 'sudut groove', '°'], f: ['📏 Mistar / gauge root face', 'root face', ' mm'], g: ['🔻 Taper gauge', 'celah root', ' mm'], mis: ['📊 Hi-lo gauge', 'hi-lo', ' mm'] };

export function initFitup(root) {
  if (!root) return;
  const view = $('.fu-view', root); const side = $('.fu-side', root);
  const N = 6; let r = 0; let F = null; let meas = new Set(); let marks = new Set(); let done = false; let perfect = 0; let pts = 0;
  function draw() {
    const p = { kind: 'V', t: 12, ang: F.ang, f: F.f, g: F.g, mis: F.mis };
    const G = groove(p);
    const extra = ({ X, Y }) => {
      let s = '';
      if (meas.has('ang')) s += `<text x="${X(G.R[0][0]) + 6}" y="${Y(0) - 10}" fill="#49c6f2" font-size="14">${fx(F.ang)}°</text>`;
      if (meas.has('f')) s += dim(X(G.L[2][0]) - 14, Y(G.L[1][1]), X(G.L[2][0]) - 14, Y(-12), `${fx(F.f)}`, '#49c6f2', -20, 4);
      if (meas.has('g')) s += dim(X(-F.g / 2), Y(-12) + 16, X(F.g / 2), Y(-12 - F.mis) + 16, `${fx(F.g)}`, '#49c6f2', 0, 16);
      if (meas.has('mis')) s += dim(X(10), Y(0), X(10), Y(-F.mis), `${fx(F.mis)}`, '#49c6f2', 26, 4);
      return s;
    };
    view.innerHTML = buttSVG(p, { S: 16, W: 14, oy: 70, Hv: 330, id: 'fu', extra });
  }
  function panel() {
    side.innerHTML = `<div class="sim-ctx"><b>Sambungan ${r + 1}/${N}</b> · WPS-G-21 (contoh): single V, pelat 12 mm, sudut groove <b>${WPS.angMin}–${WPS.angMax}°</b>, root face <b>${WPS.fMin}–${WPS.fMax} mm</b>, celah <b>${WPS.gMin}–${WPS.gMax} mm</b>, hi-lo <b>≤ ${fx(WPS.hilo)} mm</b>.</div>
      <div class="fu-tools">${Object.entries(TOOL).map(([k, [tn, what, u]]) => `<div class="fu-row"><button type="button" class="btn small ghost" data-m="${k}" ${meas.has(k) ? 'disabled' : ''}>${tn}</button><span>${meas.has(k) ? `${what}: <b>${fx(F[k])}${u}</b>` : `<span class="muted">${what}: belum diukur</span>`}</span>
        <label class="chk"><input type="checkbox" data-x="${k}" ${marks.has(k) ? 'checked' : ''} ${done || !meas.has(k) ? 'disabled' : ''}> di luar WPS</label>${done ? `<span class="${OKF[k](F[k]) ? 'good' : 'bad'}">${OKF[k](F[k]) ? '✔ sesuai' : '✘ di luar'}</span>` : ''}</div>`).join('')}</div>
      <div class="btn-row" style="margin-top:8px">${done ? `<button class="btn small" type="button" data-next>${r + 1 < N ? 'Sambungan berikutnya →' : 'Lihat hasil 🏁'}</button>` : `<button class="btn small ok-btn" type="button" data-dec="ok" ${meas.size < 4 ? 'disabled' : ''}>✓ Fit-up OK, boleh dilas</button><button class="btn small bad-btn" type="button" data-dec="no" ${meas.size < 4 ? 'disabled' : ''}>✗ Tahan, perbaiki fit-up</button>`}</div><div class="fu-fb"></div>`;
    $$('[data-m]', side).forEach((b) => b.onclick = () => { meas.add(b.dataset.m); draw(); panel(); });
    $$('[data-x]', side).forEach((c) => c.onchange = () => { if (c.checked) marks.add(c.dataset.x); else marks.delete(c.dataset.x); });
    $$('[data-dec]', side).forEach((b) => b.onclick = () => decide(b.dataset.dec === 'ok'));
    $('[data-next]', side)?.addEventListener('click', () => { r++; if (r < N) start(); else finish(); });
  }
  function decide(okChoice) {
    done = true;
    const bad = Object.keys(OKF).filter((k) => !OKF[k](F[k]));
    const allOk = bad.length === 0;
    const markRight = Object.keys(OKF).every((k) => marks.has(k) === bad.includes(k));
    const right = okChoice === allOk && markRight;
    if (right) { perfect++; pts += 50; } else if (okChoice === allOk) pts += 25;
    panel();
    $('.fu-fb', side).innerHTML = `<div class="callout ${right ? 'ok' : 'red'}" style="margin-top:10px"><span class="ico">${right ? '✅' : '📌'}</span><p><b class="tag">${allOk ? 'Fit-up sesuai WPS' : 'Fit-up harus diperbaiki'}</b>${allOk ? 'Semua parameter dalam rentang: welder boleh mulai (hold point fit-up dilepas).' : `Di luar WPS: ${bad.map((k) => TOOL[k][1]).join(', ')}. Jangan dilas dulu: perbaiki (gerinda bevel, atur celah, luruskan pelat), lalu ukur ulang.`}</p></div>`;
  }
  function start() { F = makeFit(); meas = new Set(); marks = new Set(); done = false; draw(); panel(); }
  function finish() {
    view.innerHTML = '';
    side.innerHTML = `<div class="quiz-result"><div class="big grad">${perfect}/${N}</div><p class="muted">sambungan dinilai sempurna · ${pts} poin</p><button class="btn small ghost" type="button">Main lagi ↻</button></div>`;
    award(`fu-${perfect}`, Math.round(pts / 10), 'cek fit-up'); if (perfect >= 5) badge('fitup'); toast(`Fit-up: ${perfect}/${N} sempurna`);
    $('button', side).onclick = () => { r = 0; perfect = 0; pts = 0; start(); };
  }
  start();
}
