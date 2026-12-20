// =========================================================
// Modul DT · Vickers, survei kekerasan, pilih mandrel, simulasi bend test, makro butt
// =========================================================
import { award, badge } from '../../js/xp.js';
import { $, $$, fx, pick, shuffle } from '../kit.js';
import { buttSVG } from '../gw1/geo.js';

const hv = (F, d) => (1.8544 * F) / (d * d);

// ---------------- pembacaan Vickers ----------------
export function initVickers(root) {
  if (!root) return;
  const view = $('.vk-view', root); const side = $('.vk-side', root);
  const N = 5; const PX = 600; let i = 0; let good = 0; let T = null; let done = false;
  function draw() {
    const c = 180; const a = (T.d1 * PX) / 2; const b = (T.d2 * PX) / 2;
    const m1 = (+$('[name="m1"]', side).value * PX) / 2; const m2 = (+$('[name="m2"]', side).value * PX) / 2;
    view.innerHTML = `<svg viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tampilan mikroskop Vickers"><defs><clipPath id="vkc"><circle cx="180" cy="180" r="170"/></clipPath><radialGradient id="vkg"><stop offset="0" stop-color="#cfd4da"/><stop offset="1" stop-color="#8b9199"/></radialGradient></defs>
      <g clip-path="url(#vkc)"><rect width="360" height="360" fill="url(#vkg)"/>${Array.from({ length: 40 }, (_, k) => `<circle cx="${(k * 97) % 360}" cy="${(k * 53) % 360}" r="${1 + (k % 3)}" fill="#a3a9b0"/>`).join('')}
      <polygon points="${c},${c - b} ${c + a},${c} ${c},${c + b} ${c - a},${c}" fill="#3a3f46"/><polygon points="${c},${c - b} ${c + a},${c} ${c},${c} " fill="#52585f"/>
      <line x1="${c - m1}" y1="0" x2="${c - m1}" y2="360" stroke="#49c6f2" stroke-width="1.5"/><line x1="${c + m1}" y1="0" x2="${c + m1}" y2="360" stroke="#49c6f2" stroke-width="1.5"/>
      <line x1="0" y1="${c - m2}" x2="360" y2="${c - m2}" stroke="#ff9a4a" stroke-width="1.5"/><line x1="0" y1="${c + m2}" x2="360" y2="${c + m2}" stroke="#ff9a4a" stroke-width="1.5"/>
      <line x1="20" y1="330" x2="${20 + 0.1 * PX}" y2="330" stroke="#0c0f14" stroke-width="3"/><text x="20" y="322" fill="#0c0f14" font-size="11">0,1 mm</text></g>
      <circle cx="180" cy="180" r="170" fill="none" stroke="#2a3342" stroke-width="8"/></svg>`;
    $('.vk-read', side).innerHTML = `d₁ = <b>${fx(+$('[name="m1"]', side).value, 3)} mm</b> · d₂ = <b>${fx(+$('[name="m2"]', side).value, 3)} mm</b>`;
  }
  function panel() {
    side.innerHTML = `<div class="sim-ctx"><b>Jejak ${i + 1}/${N}</b> · HV10 (F = 10 kgf)</div>
      <div class="slider-row"><label>Garis ukur horizontal (d₁)</label><input type="range" name="m1" min="0.1" max="0.6" step="0.001" value="0.3"></div>
      <div class="slider-row"><label>Garis ukur vertikal (d₂)</label><input type="range" name="m2" min="0.1" max="0.6" step="0.001" value="0.3"></div>
      <p class="vk-read"></p><p class="muted" style="font-size:.85rem;margin:0">Geser garis sampai tepat menyentuh ujung-ujung diagonal jejak.</p>
      <div class="btn-row"><button class="btn small" type="button" data-hit ${done ? 'disabled' : ''}>Hitung HV</button></div><div class="vk-fb"></div>`;
    $$('input', side).forEach((x) => x.addEventListener('input', draw));
    $('[data-hit]', side).onclick = () => {
      const u1 = +$('[name="m1"]', side).value; const u2 = +$('[name="m2"]', side).value; const du = (u1 + u2) / 2; const dt = (T.d1 + T.d2) / 2;
      const H = hv(10, du); const Ht = hv(10, dt); const err = Math.abs(H - Ht) / Ht; const ok = err <= 0.02; if (ok) good++; done = true;
      $('.vk-fb', side).innerHTML = `<div class="callout ${ok ? 'ok' : 'red'}"><span class="ico">${ok ? '🎯' : '📌'}</span><p>Kamu: d = ${fx(du, 3)} mm → <b>${fx(H, 0)} HV10</b>. Sebenarnya: d₁ ${fx(T.d1, 3)}, d₂ ${fx(T.d2, 3)} → <b>${fx(Ht, 0)} HV10</b> (selisih ${fx(err * 100, 1)}%).</p></div><button class="btn small" type="button">${i + 1 < N ? 'Jejak berikutnya →' : 'Lihat hasil 🏁'}</button>`;
      $('.vk-fb button', side).onclick = () => { i++; if (i < N) start(); else finish(); };
    };
    draw();
  }
  function start() { const d = 0.2 + Math.random() * 0.25; T = { d1: +(d * (0.98 + Math.random() * 0.04)).toFixed(3), d2: +(d * (0.98 + Math.random() * 0.04)).toFixed(3) }; done = false; panel(); }
  function finish() { view.innerHTML = ''; side.innerHTML = `<div class="quiz-result"><div class="big grad">${good}/${N}</div><p class="muted">jejak terukur ≤ 2% error</p><button class="btn small ghost" type="button">Ulangi ↻</button></div>`; award(`vk-${good}`, good * 6, 'Vickers'); if (good >= 4) badge('vickers'); $('button', side).onclick = () => { i = 0; good = 0; start(); }; }
  start();
}

// ---------------- survei kekerasan ----------------
const SPEC = [
  { name: 'Kualifikasi prosedur baja grup 1 tanpa PWHT (contoh: maks 380 HV10)', max: 380 },
  { name: 'Layanan H₂S / sour service (contoh: maks 250 HV10)', max: 250 },
];
export function initTraverse(root) {
  if (!root) return;
  const view = $('.tv-view', root); const side = $('.tv-side', root);
  const N = 4; let i = 0; let right = 0; let C = null; let shown = 0; let timer = null;
  const xs = [-14, -11, -8.5, -7, -6, -5.2, -3, 0, 3, 5.2, 6, 7, 8.5, 11, 14];
  function prof(x) { const ax = Math.abs(x); if (ax <= 4.6) return C.wm; if (ax <= 7.5) { const k = (ax - 4.6) / 2.9; return C.hz - (C.hz - C.bm) * k * k; } return C.bm; }
  function make() {
    const sp = pick(SPEC); const bm = 160 + Math.round(Math.random() * 30); const wm = 190 + Math.round(Math.random() * 40);
    const hz = pick([sp.max - 60, sp.max - 25, sp.max + 15, sp.max + 50]) + Math.round(Math.random() * 10);
    return { sp, bm, wm, hz, vals: xs.map(() => 0) };
  }
  function draw() {
    const vals = xs.map((x) => Math.round(prof(x) + (Math.random() - 0.5) * 8));
    C.vals = C.vals.map((v, k) => (k < shown ? C.vals[k] : vals[k]));
    const sec = buttSVG({ kind: 'V', t: 12, ang: 60, f: 1.5, g: 2 }, { S: 13, W: 15, Wv: 420, Hv: 230, oy: 50, weld: true, hc: 1.4, hr: 1, haz: '#8e877b', plate: '#6e6a63', weldFill: '#b9b4aa', faceLine: '#e9e4d8', hatch: false, id: `tv${i}`,
      extra: ({ X, Y }) => `<line x1="${X(-15)}" y1="${Y(-2)}" x2="${X(15)}" y2="${Y(-2)}" stroke="#49c6f2" stroke-dasharray="4 3"/>${xs.map((x, k) => `<g><rect x="${X(x) - 3}" y="${Y(-2) - 3}" width="6" height="6" transform="rotate(45 ${X(x)} ${Y(-2)})" fill="${k < shown ? (C.vals[k] > C.sp.max ? '#ff4d6d' : '#0c0f14') : '#0c0f1433'}"/>${k < shown ? `<text x="${X(x)}" y="${Y(-2) + (k % 2 ? 22 : -10)}" fill="${C.vals[k] > C.sp.max ? '#ff4d6d' : '#0c0f14'}" font-size="10" text-anchor="middle">${C.vals[k]}</text>` : ''}</g>`).join('')}` });
    const W = 420; const gx = (x) => 30 + ((x + 15) / 30) * (W - 60); const gy = (h) => 120 - ((h - 120) / 320) * 110;
    let chart = `<svg viewBox="0 0 ${W} 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik kekerasan"><line x1="30" y1="120" x2="${W - 30}" y2="120" stroke="#9aa5b5"/><line x1="30" y1="${gy(C.sp.max)}" x2="${W - 30}" y2="${gy(C.sp.max)}" stroke="#ff4d6d" stroke-dasharray="5 3"/><text x="${W - 30}" y="${gy(C.sp.max) - 4}" fill="#ff4d6d" font-size="10" text-anchor="end">batas ${C.sp.max} HV10</text>`;
    if (shown > 1) chart += `<path d="M${xs.slice(0, shown).map((x, k) => `${gx(x)},${gy(C.vals[k])}`).join(' L')}" stroke="#ffd166" stroke-width="2" fill="none"/>`;
    chart += '<text x="30" y="132" fill="#9aa5b5" font-size="9">BM</text><text x="200" y="132" fill="#9aa5b5" font-size="9" text-anchor="middle">WM</text><text x="390" y="132" fill="#9aa5b5" font-size="9" text-anchor="end">BM</text></svg>';
    view.innerHTML = `<div class="svg-panel">${sec}</div><div class="svg-panel" style="margin-top:8px">${chart}</div>`;
  }
  function panel(msg = '') {
    const all = shown >= xs.length;
    side.innerHTML = `<div class="sim-ctx"><b>Survei ${i + 1}/${N}</b> · Butt 12 mm, baris 2 mm di bawah permukaan, HV10.<br>Acuan: <b>${C.sp.name}</b></div>
      ${all ? '' : '<button class="btn small" type="button" data-run>▶ Jalankan indentasi</button>'}
      ${all && !msg ? '<div class="sim-dec" style="margin-top:8px"><button class="btn small ok-btn" type="button" data-v="1">✓ Memenuhi</button><button class="btn small bad-btn" type="button" data-v="0">✗ Tidak memenuhi</button></div>' : ''}${msg}`;
    $('[data-run]', side)?.addEventListener('click', () => { clearInterval(timer); timer = setInterval(() => { shown++; draw(); if (shown >= xs.length) { clearInterval(timer); panel(); } }, 160); });
    $$('[data-v]', side).forEach((b) => b.onclick = () => {
      const mx = Math.max(...C.vals); const ok = mx <= C.sp.max; const r = (b.dataset.v === '1') === ok; if (r) right++;
      panel(`<div class="callout ${r ? 'ok' : 'red'}"><span class="ico">${r ? '✅' : '📌'}</span><p><b class="tag">${ok ? 'Memenuhi' : 'Tidak memenuhi'}</b>Nilai tertinggi ${mx} HV10 ${ok ? '≤' : '>'} ${C.sp.max} (di ${C.vals.indexOf(mx) >= 3 && C.vals.indexOf(mx) <= 11 ? 'dekat fusion line/HAZ' : 'logam induk'}). ${ok ? '' : 'Perbaikan prosedur: preheat, heat input, PWHT sesuai kebutuhan.'}</p></div><button class="btn small" type="button" data-next>${i + 1 < N ? 'Survei berikutnya →' : 'Lihat hasil 🏁'}</button>`);
      $('[data-next]', side).onclick = () => { i++; if (i < N) start(); else finish(); };
    });
  }
  function start() { C = make(); shown = 0; draw(); panel(); }
  function finish() { view.innerHTML = ''; side.innerHTML = `<div class="quiz-result"><div class="big grad">${right}/${N}</div><p class="muted">keputusan benar</p><button class="btn small ghost" type="button">Ulangi ↻</button></div>`; award(`tv-${right}`, right * 8, 'survei kekerasan'); if (right >= 3) badge('traverse'); $('button', side).onclick = () => { i = 0; right = 0; start(); }; }
  start();
}

// ---------------- pilih jenis spesimen & mandrel ----------------
export function makeMandrelRounds(n = 5) {
  return Array.from({ length: n }, () => {
    const t = pick([6, 8, 10, 12, 16, 20]); const side = t >= 10;
    const right = `${side ? '4 side bend' : '2 face bend + 2 root bend'}, mandrel ±${4 * (side ? 10 : t)} mm`;
    const o = shuffle([...new Set([right, `${side ? '2 face bend + 2 root bend' : '4 side bend'}, mandrel ±${4 * (side ? 10 : t)} mm`, `${side ? '4 side bend' : '2 face bend + 2 root bend'}, mandrel ±${1 * (side ? 10 : t)} mm`, `${side ? '4 side bend' : '2 face bend + 2 root bend'}, mandrel ±${8 * (side ? 10 : t)} mm`])]);
    return { q: `Coupon butt baja karbon tebal <b>${t} mm</b>. Spesimen tekuk & mandrel yang tepat (aturan latihan: t ≥ 10 mm → side bend tebal spesimen 10 mm; mandrel ±4 × tebal spesimen)?`, o, a: o.indexOf(right), why: `${right}. Ringkasan latihan; jumlah, jenis, & diameter mandrel mengikuti standar (ISO 15614-1/ISO 5173, ASME IX) dan kelompok material.` };
  });
}

// ---------------- simulasi bend test ----------------
function makeSpecimen() {
  const kind = pick(['clean', 'small', 'big', 'corner', 'cornerSlag', 'small', 'big']);
  const ind = [];
  const add = (s, edge = false) => ind.push({ s: +s.toFixed(1), u: edge ? pick([3, 97]) : 15 + Math.random() * 70, v: edge ? 0.5 : 0.2 + Math.random() * 0.6, edge });
  if (kind === 'small') for (let k = 0; k < 1 + Math.floor(Math.random() * 3); k++) add(0.6 + Math.random() * 2.2);
  if (kind === 'big') { add(3.4 + Math.random() * 3); if (Math.random() < 0.5) add(0.8 + Math.random()); }
  if (kind === 'corner' || kind === 'cornerSlag') add(2 + Math.random() * 3, true);
  return { kind, ind, type: pick(['face bend', 'root bend', 'side bend']) };
}
function judgeBend(sp) {
  const body = sp.ind.filter((x) => !x.edge); const max = body.length ? Math.max(...body.map((x) => x.s)) : 0;
  if (sp.kind === 'cornerSlag') return { pass: false, why: 'Retak sudut ini berasal dari inklusi slag yang terlihat: dinilai sebagai cacat → gagal.' };
  if (max > 3) return { pass: false, why: `Bukaan ${fx(max)} mm > 3 mm → gagal.` };
  if (sp.kind === 'corner') return { pass: true, why: 'Retak di sudut spesimen tanpa bukti cacat las tidak dinilai (ringkasan ASME IX/ISO) → lulus.' };
  return { pass: true, why: body.length ? `Bukaan terbesar ${fx(max)} mm ≤ 3 mm → lulus.` : 'Permukaan cembung bersih → lulus.' };
}
export function initBend(root) {
  if (!root) return;
  const view = $('.bd-view', root); const side = $('.bd-side', root);
  const N = 8; let i = 0; let right = 0; let sp = null; let bent = 0; let anim = null; let decided = false;
  function draw(showSurf) {
    const k = bent; // 0..1
    const L = 240; const R0 = 40; const cx = 210; const cy = 70;
    const ang = Math.PI * k; // 0 → 180°
    const halfArc = R0 * ang / 2; const straight = (L / 2) - halfArc;
    // titik tengah di bawah mandrel, setengah kanan
    const pts = []; for (let s = 0; s <= L / 2; s += 4) { let x; let y; if (s <= halfArc && ang > 0) { const th = s / R0; x = cx + R0 * Math.sin(th); y = cy + R0 - R0 * Math.cos(th) + 2; } else { const th = ang / 2; const bx = cx + R0 * Math.sin(th); const by = cy + R0 - R0 * Math.cos(th) + 2; const r = s - halfArc; x = bx + r * Math.cos(th); y = by + r * Math.sin(th); } pts.push([x, y]); }
    const right = pts.map(([x, y]) => `${x.toFixed(1)},${(y + 40).toFixed(1)}`); const left = pts.map(([x, y]) => `${(2 * cx - x).toFixed(1)},${(y + 40).toFixed(1)}`).reverse();
    let s = `<svg viewBox="0 0 420 ${showSurf ? 360 : 260}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mesin uji tekuk"><rect x="${cx - 14}" y="0" width="28" height="${cy + 40}" fill="#7b838d"/><circle cx="${cx}" cy="${cy + 40}" r="${R0 - 2}" fill="#9aa0a8"/>
      <circle cx="${cx - 110}" cy="${cy + 64 + 50 * k}" r="14" fill="#5a626d"/><circle cx="${cx + 110}" cy="${cy + 64 + 50 * k}" r="14" fill="#5a626d"/>
      <polyline points="${[...left, ...right].join(' ')}" fill="none" stroke="#c9ced5" stroke-width="10" stroke-linecap="round"/><text x="12" y="20" fill="#9aa5b5" font-size="12">${sp.type} · sudut ${Math.round(180 * k)}°</text>`;
    if (showSurf) {
      s += `<text x="20" y="245" fill="#ffd166" font-size="12">permukaan cembung (diperbesar), panjang ±60 mm</text><rect x="20" y="255" width="380" height="80" rx="8" fill="#b4b9c0"/><rect x="150" y="255" width="120" height="80" fill="#a3a9b0"/>`;
      sp.ind.forEach((d) => { const x = 20 + (d.u / 100) * 380; const y = 255 + d.v * 80; const w = d.s * 6; s += d.edge ? `<path d="M${d.u < 50 ? 20 : 400},${y - 6} l${d.u < 50 ? w : -w},6 l${d.u < 50 ? -w : w},6" stroke="#0b0e13" stroke-width="2" fill="none"/>${sp.kind === 'cornerSlag' ? `<ellipse cx="${d.u < 50 ? 20 + w : 400 - w}" cy="${y}" rx="4" ry="2.5" fill="#5b4a33"/>` : ''}` : `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="2.2" fill="#0b0e13"/><text x="${x}" y="${y - 6}" fill="#0b0e13" font-size="10" text-anchor="middle">${fx(d.s)}</text>`; });
    }
    view.innerHTML = `${s}</svg>`;
  }
  function panel(msg = '') {
    side.innerHTML = `<div class="sim-ctx"><b>Spesimen ${i + 1}/${N}</b> · ${sp.type}, tebal 10 mm, mandrel 40 mm, target 180°.</div>
      ${bent < 1 ? '<button class="btn small" type="button" data-bend>🔨 Tekuk</button>' : ''}
      ${bent >= 1 && !decided ? '<p class="muted" style="margin:6px 0">Angka = panjang bukaan (mm) hasil ukur dengan lup & mistar.</p><div class="sim-dec"><button class="btn small ok-btn" type="button" data-v="1">✓ Lulus</button><button class="btn small bad-btn" type="button" data-v="0">✗ Gagal</button></div>' : ''}${msg}`;
    $('[data-bend]', side)?.addEventListener('click', () => { cancelAnimationFrame(anim); const t0 = performance.now(); const step = (t) => { bent = Math.min(1, (t - t0) / 1400); draw(bent >= 1); if (bent < 1) anim = requestAnimationFrame(step); else panel(); }; anim = requestAnimationFrame(step); });
    $$('[data-v]', side).forEach((b) => b.onclick = () => {
      const j = judgeBend(sp); const ok = (b.dataset.v === '1') === j.pass; if (ok) right++; decided = true;
      panel(`<div class="callout ${ok ? 'ok' : 'red'}"><span class="ico">${ok ? '✅' : '📌'}</span><p><b class="tag">Seharusnya ${j.pass ? 'LULUS' : 'GAGAL'}</b>${j.why}</p></div><button class="btn small" type="button" data-next>${i + 1 < N ? 'Spesimen berikutnya →' : 'Lihat hasil 🏁'}</button>`);
      $('[data-next]', side).onclick = () => { i++; if (i < N) start(); else finish(); };
    });
  }
  function start() { sp = makeSpecimen(); bent = 0; decided = false; draw(false); panel(); }
  function finish() { view.innerHTML = ''; side.innerHTML = `<div class="quiz-result"><div class="big grad">${right}/${N}</div><p class="muted">keputusan benar</p><button class="btn small ghost" type="button">Ulangi ↻</button></div>`; award(`bd-${right}`, right * 5, 'bend test'); if (right >= 7) badge('tekuk'); $('button', side).onclick = () => { i = 0; right = 0; start(); }; }
  start();
}

// ---------------- ronde makro butt ----------------
function buttMacro(m, id) {
  const passes = ({ X, Y, G, t }) => {
    let s = '';
    for (let k = 1; k < m.passes; k++) {
      const y = -t + (t * k) / m.passes + 0.5; const fr = (y - G.L[1][1]) / (G.L[0][1] - G.L[1][1]);
      const xl = y > G.L[1][1] ? G.L[1][0] + (G.L[0][0] - G.L[1][0]) * fr : G.L[1][0]; const xr = -xl;
      s += `<path d="M${X(xl)},${Y(y)} Q${X(0)},${Y(y - 1.6)} ${X(xr)},${Y(y)}" stroke="#4a463f" stroke-width="1.4" fill="none"/>`;
    }
    return s;
  };
  const extra = ({ X, Y }) => {
    let s = '';
    if (m.def === 'lof') s += `<path d="M${X(-4.2)},${Y(-2)} L${X(-2.2)},${Y(-6.5)}" stroke="#050607" stroke-width="2.6"/>`;
    if (m.def === 'pore') s += `<circle cx="${X(0.8)}" cy="${Y(-5)}" r="5" fill="#050607"/>`;
    if (m.def === 'slag') s += `<ellipse cx="${X(-0.5)}" cy="${Y(-7.5)}" rx="9" ry="3" fill="#050607"/>`;
    if (m.def === 'ip') s += `<rect x="${X(-1.4)}" y="${Y(-10.5)}" width="${2.8 * 12}" height="${1.5 * 12}" fill="#050607"/>`;
    for (let k = -14; k <= 14; k += 2) s += `<line x1="${X(k)}" y1="${Y(-12) + 30}" x2="${X(k)}" y2="${Y(-12) + (k % 10 ? 36 : 42)}" stroke="#cfd4da"/>`;
    s += `<text x="${X(14)}" y="${Y(-12) + 54}" fill="#cfd4da" font-size="10" text-anchor="end">skala 2 mm</text>`;
    return s;
  };
  return buttSVG({ kind: 'V', t: 12, ang: 60, f: 1.5, g: 2 }, { S: 12, W: 15, Wv: 380, Hv: 250, oy: 50, weld: true, hc: 1.5, hr: m.def === 'ip' ? -0.05 : 1, haz: '#8e877b', plate: '#6e6a63', weldFill: '#b9b4aa', faceLine: '#e9e4d8', hatch: false, fusion: false, passes, extra, id });
}
const DEF = { none: 'Tidak ada cacat terlihat', lof: 'Lack of fusion di dinding groove', pore: 'Porositas', slag: 'Inklusi slag', ip: 'Root tidak tembus' };
export function makeButtMacroRounds(n = 6) {
  return Array.from({ length: n }, (_, i) => {
    const m = { passes: pick([3, 4, 5]), def: pick(['none', 'lof', 'pore', 'slag', 'ip', 'none']) };
    const svg = `<div class="svg-panel" style="max-width:420px;margin-top:10px">${buttMacro(m, `bm${i}${Math.random().toString(36).slice(2, 6)}`)}</div>`;
    if (Math.random() < 0.4) { const o = ['2 pass', '3 pass', '4 pass', '5 pass']; return { q: `Berapa jumlah pass (lapisan) pada makro butt ini?${svg}`, o, a: o.indexOf(`${m.passes} pass`), why: `Hitung garis batas antar lapisan: ${m.passes - 1} garis → ${m.passes} pass.` }; }
    const o = shuffle(Object.values(DEF)).slice(0, 4); if (!o.includes(DEF[m.def])) o[0] = DEF[m.def]; const oo = shuffle(o);
    return { q: `Temuan apa di makro butt ini?${svg}`, o: oo, a: oo.indexOf(DEF[m.def]), why: m.def === 'none' ? 'Fusi baik ke dinding & root, tanpa rongga/inklusi.' : `${DEF[m.def]}: bagian hitam tajam di penampang. Tidak terlihat saat VT.` };
  });
}
