// =========================================================
// FW2 Hari 2 · Fillet weld break test & makro etsa
// =========================================================
import { award, badge } from '../../js/xp.js';
import { $, $$, fx, pick, shuffle } from '../kit.js';
import { sectionSVG } from '../fw1/geo.js';

// Ringkasan kriteria break test (AWS D1.1, kualifikasi welder; WAJIB dicek dengan edisi yang dipakai)
export const BT = { single: 2.4, sum: 10, len: 150 };

function makeSpecimen() {
  const kind = pick(['ok', 'ok', 'pores', 'big', 'sum', 'root', 'flat']);
  const inds = [];
  const add = (type, size) => inds.push({ type, size, u: 8 + Math.random() * 134, v: 0.25 + Math.random() * 0.55 });
  if (kind === 'flat') return { kind, flat: true, inds, unfused: 0 };
  const nSmall = kind === 'sum' ? 6 : 1 + Math.floor(Math.random() * 3);
  for (let i = 0; i < nSmall; i++) add(Math.random() < 0.7 ? 'pori' : 'inklusi', +(0.8 + Math.random() * (kind === 'sum' ? 1.3 : 1.2)).toFixed(1));
  if (kind === 'big') add(Math.random() < 0.5 ? 'pori' : 'inklusi', +(2.7 + Math.random() * 1.6).toFixed(1));
  if (kind === 'sum') { while (inds.reduce((a, x) => a + x.size, 0) <= 10.5) add('pori', +(1.6 + Math.random() * 0.7).toFixed(1)); }
  let unfused = 0;
  if (kind === 'root') unfused = Math.round(18 + Math.random() * 40);
  return { kind, inds, unfused, u0: 20 + Math.random() * 80 };
}
function judge(sp) {
  if (sp.flat) return { pass: true, why: 'Spesimen tertekuk rata tanpa patah → lulus.' };
  if (sp.unfused) return { pass: false, why: `Ada bagian root tidak menyatu sepanjang ±${sp.unfused} mm. Fusi ke root wajib lengkap.` };
  const max = Math.max(...sp.inds.map((x) => x.size)); const sum = +sp.inds.reduce((a, x) => a + x.size, 0).toFixed(1);
  if (max > BT.single) return { pass: false, why: `Indikasi terbesar ${fx(max)} mm > ${fx(BT.single)} mm.` };
  if (sum > BT.sum) return { pass: false, why: `Jumlah dimensi terbesar semua indikasi ${fx(sum)} mm > ${BT.sum} mm per 150 mm.` };
  return { pass: true, why: `Fusi sampai root, indikasi terbesar ${fx(max)} mm ≤ ${fx(BT.single)} mm, jumlah ${fx(sum)} mm ≤ ${BT.sum} mm.` };
}
function fractureSVG(sp, reveal) {
  const S = 4.4; const X = (u) => 30 + u * S; const H = 110; const Y0 = 40;
  let s = `<svg viewBox="0 0 720 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Permukaan patahan spesimen fillet">`;
  if (sp.flat) {
    s += `<path d="M40,150 Q360,60 680,150" stroke="#8b9199" stroke-width="22" fill="none"/><path d="M40,150 Q360,60 680,150" stroke="#ff9a4a" stroke-width="6" fill="none" stroke-dasharray="20 4"/>
      <text x="360" y="190" fill="#e9edf3" font-size="14" text-anchor="middle">Spesimen tertekuk rata, las tidak patah</text></svg>`;
    return s;
  }
  // bidang patahan (granular)
  s += `<defs><pattern id="gr" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#8d939b"/><circle cx="2" cy="2" r="1" fill="#a3a9b1"/><circle cx="5" cy="4" r=".8" fill="#767d86"/></pattern></defs>`;
  s += `<rect x="${X(0)}" y="${Y0}" width="${150 * S}" height="${H}" fill="url(#gr)" stroke="#d5dae0"/>`;
  s += `<text x="${X(0)}" y="${Y0 - 8}" fill="#9aa5b5" font-size="12">muka las (atas)</text><text x="${X(0)}" y="${Y0 + H + 16}" fill="#ffd166" font-size="12">root (bawah)</text>`;
  if (sp.unfused) s += `<rect x="${X(sp.u0)}" y="${Y0 + H - 26}" width="${sp.unfused * S}" height="26" fill="#c9ced5" stroke="#0b0e13" stroke-dasharray="4 2"/><text x="${X(sp.u0) + 4}" y="${Y0 + H - 9}" fill="#0b0e13" font-size="11">permukaan halus, tidak menyatu</text>`;
  sp.inds.forEach((d, i) => {
    const cx = X(d.u); const cy = Y0 + d.v * H;
    if (d.type === 'pori') s += `<circle cx="${cx}" cy="${cy}" r="${(d.size / 2) * S}" fill="#1a1d22" stroke="#555"/>`;
    else s += `<ellipse cx="${cx}" cy="${cy}" rx="${(d.size / 2) * S}" ry="${Math.max(2, d.size * 0.7)}" fill="#3b2f26"/>`;
    if (reveal) s += `<text x="${cx}" y="${cy - (d.size / 2) * S - 4}" fill="#ffd166" font-size="11" text-anchor="middle">${fx(d.size)}</text>`;
    void i;
  });
  for (let u = 0; u <= 150; u += 10) s += `<line x1="${X(u)}" y1="${Y0 + H + 22}" x2="${X(u)}" y2="${Y0 + H + (u % 50 ? 28 : 34)}" stroke="#9aa5b5"/>${u % 50 === 0 ? `<text x="${X(u)}" y="${Y0 + H + 48}" fill="#9aa5b5" font-size="11" text-anchor="middle">${u} mm</text>` : ''}`;
  return `${s}</svg>`;
}

export function initBreak(root) {
  if (!root) return;
  const view = $('.bt-view', root); const side = $('.bt-side', root);
  const N = 8; let i = 0; let right = 0; let sp = null; let zoom = false;
  function render(done = null) {
    view.innerHTML = fractureSVG(sp, zoom || !!done);
    side.innerHTML = `<div class="sim-ctx"><b>Spesimen ${i + 1}/${N}</b> · fillet T-joint, panjang 150 mm, dipatahkan dengan menekan web ke arah las.</div>
      ${sp.flat ? '' : `<button type="button" class="toggle" data-zoom aria-pressed="${zoom}">🔍 Lup + ukur (tampilkan ukuran indikasi)</button>`}
      ${done ? `<div class="callout ${done.ok ? 'ok' : 'red'}" style="margin:10px 0 0"><span class="ico">${done.ok ? '✅' : '❌'}</span><p><b class="tag">Seharusnya ${done.j.pass ? 'LULUS' : 'GAGAL'}</b>${done.j.why}</p></div><button class="btn small" type="button" data-next style="margin-top:10px">${i + 1 < N ? 'Spesimen berikutnya →' : 'Lihat hasil 🏁'}</button>`
      : '<div class="sim-dec" style="margin-top:10px"><button type="button" class="btn small ok-btn" data-v="1">✓ Lulus</button><button type="button" class="btn small bad-btn" data-v="0">✗ Gagal</button></div>'}`;
    $('[data-zoom]', side)?.addEventListener('click', () => { zoom = !zoom; render(done); });
    $$('[data-v]', side).forEach((b) => b.addEventListener('click', () => { const j = judge(sp); const ok = (b.dataset.v === '1') === j.pass; if (ok) right++; render({ ok, j }); }));
    $('[data-next]', side)?.addEventListener('click', () => { i++; if (i < N) next(); else finish(); });
  }
  function next() { sp = makeSpecimen(); zoom = false; render(); }
  function finish() {
    view.innerHTML = '';
    side.innerHTML = `<div class="quiz-result"><div class="big grad">${right}/${N}</div><p class="muted">keputusan benar</p><button class="btn small ghost" type="button">Ulangi (spesimen baru) ↻</button></div>`;
    award(`bt-${right}`, right * 4, 'fillet break test');
    if (right >= 7) badge('patahan');
    $('button', side).onclick = () => { i = 0; right = 0; next(); };
  }
  next();
}

// ---------------------------------------------------------
// Makro etsa: ronde baca penampang
// ---------------------------------------------------------
function macroSVG(m) {
  const extra = ({ X, Y }) => {
    let s = '';
    // grid 1 mm
    for (let k = -2; k <= 16; k++) s += `<line x1="${X(k)}" y1="${Y(-3)}" x2="${X(k)}" y2="${Y(16)}" stroke="#ffffff${k % 5 ? '10' : '30'}"/><line x1="${X(-3)}" y1="${Y(k)}" x2="${X(16)}" y2="${Y(k)}" stroke="#ffffff${k % 5 ? '10' : '30'}"/>`;
    for (let k = 0; k <= 15; k += 5) s += `<text x="${X(k)}" y="${Y(-3.6)}" fill="#cfd4da" font-size="11" text-anchor="middle">${k}</text><text x="${X(-3.4)}" y="${Y(k) + 4}" fill="#cfd4da" font-size="11" text-anchor="end">${k}</text>`;
    // batas pass
    if (m.passes >= 2) s += `<path d="M${X(m.z1 * 0.62)},${Y(0)} Q${X(m.z1 * 0.45)},${Y(m.z2 * 0.45)} ${X(0)},${Y(m.z2 * 0.62)}" stroke="#3b3f45" stroke-width="1.6" fill="none"/>`;
    if (m.passes >= 3) s += `<path d="M${X(m.z1 * 0.62)},${Y(0)} Q${X(m.z1 * 0.72)},${Y(m.z2 * 0.6)} ${X(m.z1 * 0.36)},${Y(m.z2 * 0.88)}" stroke="#3b3f45" stroke-width="1.6" fill="none"/>`;
    if (m.def === 'lof') s += `<path d="M${X(0.1)},${Y(0.8)} L${X(0.1)},${Y(m.z2 * 0.55)}" stroke="#050607" stroke-width="2.6"/>`;
    if (m.def === 'root') s += `<polygon points="${X(0)},${Y(0)} ${X(1.8)},${Y(0)} ${X(0)},${Y(1.8)}" fill="#050607"/>`;
    if (m.def === 'pore') s += `<circle cx="${X(m.z1 * 0.35)}" cy="${Y(m.z2 * 0.3)}" r="5" fill="#050607"/>`;
    if (m.def === 'crack') s += `<path d="M${X(0.3)},${Y(0.3)} L${X(1.4)},${Y(1.2)} L${X(2.3)},${Y(2.4)} L${X(3.2)},${Y(3.1)}" stroke="#050607" stroke-width="2" fill="none"/>`;
    return s;
  };
  return sectionSVG({ z1: m.z1, z2: m.z2, c: m.c, p: m.def === 'root' ? 0 : m.p }, { S: 15, ox: 110, oy: 300, W: 420, H: 360, tw: 6, tb: 3, hatch: false, plate: '#6e6a63', weld: '#b9b4aa', haz: '#8e877b', faceLine: '#e9e4d8', noFusion: true, extra, id: `mk${m.id}` });
}
function makeMacro(id) {
  const z1 = pick([5, 6, 7, 8, 9, 10]); const z2 = pick([5, 6, 7, 8, 9, 10]);
  return { id, z1, z2, c: pick([0.3, 0.8, 1.2, -0.6]), p: pick([0.5, 1, 1.5, 2]), passes: pick([1, 2, 3]), def: pick(['none', 'none', 'lof', 'root', 'pore', 'crack']) };
}
const DEF_NAME = { none: 'Tidak ada cacat terlihat', lof: 'Lack of fusion di sisi web', root: 'Root tidak menyatu', pore: 'Porositas', crack: 'Retak dari root' };
export function makeMacroRounds(n = 8) {
  const R = [];
  for (let i = 0; i < n; i++) {
    const m = makeMacro(i); const svg = `<div class="svg-panel" style="margin-top:10px;max-width:420px">${macroSVG(m)}</div><p class="muted" style="font-size:.8rem;margin:4px 0 0">Grid = 1 mm (garis tebal tiap 5 mm). Plat dasar mendatar, web tegak di kiri.</p>`;
    const t = pick(['z1', 'z2', 'pass', 'def', 'def']);
    let qz; let o; let a; let why;
    if (t === 'z1' || t === 'z2') {
      const v = m[t]; const opts = shuffle([...new Set([v, v + 1, v - 1, v + 2, v - 2].filter((x) => x > 2))]).slice(0, 4); if (!opts.includes(v)) opts[0] = v;
      o = shuffle(opts).map((x) => `${x} mm`); a = o.indexOf(`${v} mm`);
      qz = `Baca grid: berapa kaki <b>${t === 'z1' ? 'horizontal (z₁, di plat dasar)' : 'vertikal (z₂, di web)'}</b>?`; why = `Hitung kotak dari root (sudut) sampai toe: <b>${v} mm</b>. Pada makro, kaki aktual terbaca langsung, termasuk bila kakinya tidak sama.`;
    } else if (t === 'pass') {
      o = ['1 pass', '2 pass', '3 pass', '4 pass']; a = m.passes - 1; qz = 'Dari garis batas antar-lapis, fillet ini dilas berapa pass (run)?'; why = `Garis gelap tipis di logam las adalah batas antar pass. Ada <b>${m.passes}</b> pass.`;
    } else {
      o = shuffle(Object.values(DEF_NAME)).slice(0, 4); if (!o.includes(DEF_NAME[m.def])) o[0] = DEF_NAME[m.def]; o = shuffle(o); a = o.indexOf(DEF_NAME[m.def]);
      qz = 'Temuan apa di makro ini?'; why = m.def === 'none' ? 'Fusi ke kedua plat & root baik, tidak ada rongga atau retak.' : `${DEF_NAME[m.def]}: lihat bagian hitam tajam di penampang. Cacat seperti ini tidak terlihat saat VT.`;
    }
    R.push({ q: qz + svg, o, a, why });
  }
  return R;
}
export { macroSVG, makeMacro };
