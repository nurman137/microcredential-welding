// =========================================================
// Modul FR · uji tarik virtual, Charpy & suhu transisi, baca permukaan patahan, cari titik awal, urutan investigasi
// =========================================================
import { award, badge, toast } from '../../js/xp.js';
import { $, $$, fx, pick, shuffle } from '../kit.js';
import { STEPS } from './data.js';

// ---------------- uji tarik virtual ----------------
const MAT = {
  ulet: { name: 'Baja struktur (suhu ruang)', pts: [[0, 0], [0.0017, 355], [0.02, 360], [0.06, 440], [0.18, 510], [0.24, 470], [0.28, 400]], neck: 0.18, face: 'cup' },
  getas: { name: 'Besi tuang kelabu', pts: [[0, 0], [0.002, 150], [0.006, 210]], neck: 1, face: 'flat' },
  dingin: { name: 'Baja tertentu di −50 °C (contoh)', pts: [[0, 0], [0.002, 420], [0.012, 450], [0.03, 470]], neck: 1, face: 'flat' },
};
const interp = (pts, e) => { for (let i = 1; i < pts.length; i++) if (e <= pts[i][0]) { const [x0, y0] = pts[i - 1]; const [x1, y1] = pts[i]; return y0 + ((y1 - y0) * (e - x0)) / (x1 - x0); } return pts[pts.length - 1][1]; };
export function initTarik(root) {
  if (!root) return;
  const view = $('.tk-view', root); const out = $('.tk-out', root); const rg = $('input[type="range"]', root); const done = new Set();
  let m = 'ulet';
  function draw() {
    const M = MAT[m]; const emax = M.pts[M.pts.length - 1][0]; const e = (+rg.value / 100) * emax; const s = interp(M.pts, e); const broke = +rg.value >= 100;
    const X = (x) => 50 + (x / emax) * 330; const Y = (y) => 190 - (y / 560) * 170;
    let path = ''; for (let k = 0; k <= 60; k++) { const ee = (k / 60) * e; path += `${k ? 'L' : 'M'}${X(ee).toFixed(1)},${Y(interp(M.pts, ee)).toFixed(1)}`; }
    const neck = e > M.neck ? Math.min(1, (e - M.neck) / (emax - M.neck)) : 0;
    const L = 120 + (e / emax) * (m === 'ulet' ? 40 : 4); const cx = 560; const w = 22; const nw = w * (1 - 0.55 * neck);
    const gap = broke ? 10 : 0;
    const half = (dir) => { const y0 = 105 + dir * gap; const yEnd = 105 + dir * (L / 2 + gap); return `<path d="M${cx - 34},${yEnd} L${cx + 34},${yEnd} L${cx + 34},${yEnd - dir * 20} L${cx + w / 2},${yEnd - dir * 34} L${cx + nw / 2},${y0} L${cx - nw / 2},${y0} L${cx - w / 2},${yEnd - dir * 34} L${cx - 34},${yEnd - dir * 20} Z" fill="#8b9199"/>`; };
    const faceSvg = broke ? (M.face === 'cup' ? `<circle cx="${cx + 90}" cy="105" r="26" fill="#9aa0a8"/><circle cx="${cx + 90}" cy="105" r="17" fill="#6f757d"/><text x="${cx + 90}" y="148" fill="#ffd166" font-size="11" text-anchor="middle">cup & cone</text>` : `<circle cx="${cx + 90}" cy="105" r="26" fill="#c9ced5"/>${[0, 1, 2, 3, 4].map((k) => `<circle cx="${cx + 82 + k * 4}" cy="${99 + (k % 2) * 8}" r="1.6" fill="#fff"/>`).join('')}<text x="${cx + 90}" y="148" fill="#ffd166" font-size="11" text-anchor="middle">datar berkilau</text>`) : '';
    view.innerHTML = `<svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kurva tegangan-regangan dan spesimen">
      <line x1="50" y1="190" x2="390" y2="190" stroke="#9aa5b5"/><line x1="50" y1="190" x2="50" y2="15" stroke="#9aa5b5"/>
      <text x="390" y="208" fill="#9aa5b5" font-size="11" text-anchor="end">regangan (%) · maks ${fx(emax * 100, 1)}%</text><text x="56" y="18" fill="#9aa5b5" font-size="11">tegangan (MPa)</text>
      <path d="${path}" stroke="#ff9a4a" stroke-width="3" fill="none"/><circle cx="${X(e)}" cy="${Y(s)}" r="5" fill="#49c6f2"/>
      ${half(-1)}${half(1)}${broke ? `<path d="M${cx - 16},105 l8,-4 l8,6 l8,-6 l8,4" stroke="#ff4d6d" stroke-width="2" fill="none"/>` : ''}${faceSvg}</svg>`;
    out.innerHTML = `<b>${M.name}</b> · tegangan ${fx(s, 0)} MPa · regangan ${fx(e * 100, 1)}%${broke ? ` · <b>PATAH</b> setelah regangan ${fx(emax * 100, 1)}%: ${m === 'ulet' ? 'ulet, banyak energi diserap sebelum patah, ada necking.' : 'getas, hampir tanpa deformasi plastis. Patah tiba-tiba!'}` : ''}`;
    if (broke && !done.has(m)) { done.add(m); award(`tarik-${m}`, 8, 'uji tarik'); if (done.size === 3) badge('tarik'); }
  }
  rg.addEventListener('input', draw);
  $$('[data-m]', root).forEach((b) => b.addEventListener('click', () => { m = b.dataset.m; $$('[data-m]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); rg.value = 0; draw(); }));
  draw();
}

// ---------------- Charpy & suhu transisi ----------------
const STEEL = {
  A: { name: 'Baja A · grade J2 (contoh: 27 J di −20 °C)', lo: 8, hi: 200, t0: -38, c: 14, color: '#49c6f2' },
  B: { name: 'Baja B · grade JR (contoh: 27 J di +20 °C)', lo: 6, hi: 170, t0: 12, c: 13, color: '#ff9a4a' },
};
const energy = (s, T) => s.lo + ((s.hi - s.lo) / 2) * (1 + Math.tanh((T - s.t0) / s.c));
export function initCharpy(root) {
  if (!root) return;
  const view = $('.cp-view', root); const chart = $('.cp-chart', root); const out = $('.cp-out', root); const T = $('[name="T"]', root);
  let st = 'A'; const pts = { A: [], B: [] }; let show = false; const temps = new Set();
  function drawChart() {
    const X = (t) => 50 + ((t + 80) / 140) * 340; const Y = (e) => 200 - (e / 220) * 180;
    let s = `<svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grafik energi impak vs suhu"><line x1="50" y1="200" x2="400" y2="200" stroke="#9aa5b5"/><line x1="50" y1="200" x2="50" y2="15" stroke="#9aa5b5"/>`;
    for (let t = -80; t <= 60; t += 20) s += `<text x="${X(t)}" y="215" fill="#9aa5b5" font-size="10" text-anchor="middle">${t}</text>`;
    s += `<line x1="50" y1="${Y(27)}" x2="400" y2="${Y(27)}" stroke="#ffd16688" stroke-dasharray="4 3"/><text x="398" y="${Y(27) - 4}" fill="#ffd166" font-size="10" text-anchor="end">27 J</text><text x="54" y="20" fill="#9aa5b5" font-size="10">energi (J)</text><text x="400" y="228" fill="#9aa5b5" font-size="10" text-anchor="end">suhu (°C)</text>`;
    Object.entries(STEEL).forEach(([k, S]) => {
      if (show) { let d = ''; for (let t = -80; t <= 60; t += 2) d += `${t === -80 ? 'M' : 'L'}${X(t)},${Y(energy(S, t))}`; s += `<path d="${d}" stroke="${S.color}" stroke-width="2" fill="none" opacity=".7"/>`; }
      pts[k].forEach(([t, e]) => { s += `<circle cx="${X(t)}" cy="${Y(e)}" r="4.5" fill="${S.color}"/>`; });
    });
    chart.innerHTML = `${s}</svg>`;
  }
  function test() {
    const S = STEEL[st]; const t = +T.value; const e = Math.max(2, energy(S, t) * (0.93 + Math.random() * 0.14));
    const shear = Math.round(100 * (e - S.lo) / (S.hi - S.lo)); const sh = Math.max(0, Math.min(100, shear));
    pts[st].push([t, e]); temps.add(`${st}${t}`);
    const pend = $('.pend', view); pend.style.transition = 'none'; pend.style.transform = 'rotate(70deg)';
    requestAnimationFrame(() => { pend.style.transition = 'transform .9s cubic-bezier(.4,0,.2,1)'; pend.style.transform = `rotate(${-20 - (e / 220) * 50}deg)`; });
    const gr = 40 - (sh / 100) * 30;
    $('.cp-face', view).innerHTML = `<rect x="0" y="0" width="80" height="80" fill="#9aa0a8"/><rect x="${40 - gr}" y="${40 - gr * 0.8}" width="${gr * 2}" height="${gr * 1.6}" fill="#d9dde2"/>${Array.from({ length: Math.round(gr / 3) }, (_, k) => `<circle cx="${40 - gr + 4 + (k * 13) % (gr * 2 - 6)}" cy="${40 - gr * 0.6 + (k * 7) % (gr * 1.2)}" r="1.4" fill="#fff"/>`).join('')}<polygon points="34,0 46,0 40,8" fill="#0c0f14"/>`;
    out.innerHTML = `<b>${S.name}</b> di <b>${t} °C</b>: energi <b>${fx(e, 0)} J</b> · patah geser (ulet) ±${sh}% · ${sh > 70 ? 'permukaan kusam berserat (ulet)' : sh > 30 ? 'campuran' : 'permukaan berkilau kristalin (getas)'} · ${e >= 27 ? '✅ ≥ 27 J' : '❌ < 27 J'}`;
    award(`cp-${st}-${t}`, 3, '', true);
    if (temps.size >= 5) badge('charpy');
    drawChart();
  }
  view.innerHTML = `<svg viewBox="0 0 240 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mesin uji Charpy"><rect x="20" y="200" width="200" height="12" fill="#5a626d"/><rect x="104" y="180" width="32" height="20" fill="#7b838d"/>
    <g class="pend" style="transform-origin:120px 30px;transform:rotate(70deg)"><line x1="120" y1="30" x2="120" y2="160" stroke="#c9ced5" stroke-width="5"/><circle cx="120" cy="168" r="18" fill="#ff9a4a"/></g><circle cx="120" cy="30" r="6" fill="#e9edf3"/>
    <text x="232" y="16" fill="#9aa5b5" font-size="10" text-anchor="end">permukaan patahan</text><g class="cp-face" transform="translate(186,22) scale(.55)"></g></svg>`;
  $('[data-test]', root).addEventListener('click', test);
  T.addEventListener('input', () => { $('output', root).textContent = `${T.value} °C`; });
  $$('[data-st]', root).forEach((b) => b.addEventListener('click', () => { st = b.dataset.st; $$('[data-st]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
  $('[data-curve]', root).addEventListener('click', () => {
    if (pts.A.length < 3 || pts.B.length < 3) { toast('Uji dulu minimal 3 suhu untuk tiap baja 🙂'); return; }
    show = true; drawChart(); badge('transisi');
    const t27 = (S) => { for (let t = -80; t <= 60; t += 1) if (energy(S, t) >= 27) return t; return null; };
    out.innerHTML += `<br>Kurva lengkap: energi mencapai 27 J pada sekitar <b>${t27(STEEL.A)} °C</b> (baja A) dan <b>${t27(STEEL.B)} °C</b> (baja B). Kapal yang berlayar di laut dingin butuh baja seperti A.`;
  });
  drawChart();
}

// ---------------- permukaan patahan (generator SVG) ----------------
function rnd(a, b) { return a + Math.random() * (b - a); }
export function faceSVG(kind, o = {}) {
  const c = [150, 130]; const R = 100;
  let s = '<svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Permukaan patahan"><defs><pattern id="rough" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#7d838b"/><circle cx="2" cy="2" r="1.3" fill="#9aa0a8"/><circle cx="5" cy="5" r="1" fill="#62686f"/></pattern><clipPath id="fc"><circle cx="150" cy="130" r="100"/></clipPath></defs>';
  if (kind === 'fatigue' || kind === 'multi') {
    const ph = o.ph ?? rnd(0, 2 * Math.PI); const ox = c[0] + R * Math.cos(ph); const oy = c[1] + R * Math.sin(ph);
    const rf = o.rf ?? rnd(120, 165);
    s += `<circle cx="150" cy="130" r="100" fill="url(#rough)"/><g clip-path="url(#fc)"><circle cx="${ox}" cy="${oy}" r="${rf}" fill="#b4b9c0"/>`;
    for (let r = 22; r < rf; r += rnd(14, 22)) s += `<circle cx="${ox}" cy="${oy}" r="${r}" fill="none" stroke="#8b9199" stroke-width="1.6"/>`;
    if (kind === 'multi') for (let k = -2; k <= 2; k++) { const a = ph + k * 0.22; s += `<line x1="${c[0] + R * Math.cos(a)}" y1="${c[1] + R * Math.sin(a)}" x2="${c[0] + (R - 16) * Math.cos(a)}" y2="${c[1] + (R - 16) * Math.sin(a)}" stroke="#5a6068" stroke-width="2"/>`; }
    s += `</g><circle cx="150" cy="130" r="100" fill="none" stroke="#d5dae0" stroke-width="2"/>`;
    return { svg: `${s}</svg>`, origin: [ox, oy] };
  }
  if (kind === 'getas') {
    const left = o.left ?? Math.random() < 0.5; const oy = o.oy ?? rnd(60, 200); const ox = left ? 15 : 285;
    s += `<rect x="15" y="60" width="270" height="140" fill="#c9ced5"/>`;
    for (let k = 1; k < 9; k++) { const x = left ? 15 + k * 30 : 285 - k * 30; const dx = left ? 26 : -26; const yc = oy + ((130 - oy) * k) / 9; s += `<path d="M${x + dx},62 L${x},${yc} L${x + dx},198" stroke="#8b9199" stroke-width="1.8" fill="none"/>`; }
    for (let k = 0; k < 40; k++) s += `<circle cx="${rnd(20, 280)}" cy="${rnd(64, 196)}" r="1.2" fill="#fff"/>`;
    s += '<rect x="15" y="60" width="270" height="140" fill="none" stroke="#e9edf3" stroke-width="2"/>';
    return { svg: `${s}</svg>`, origin: [ox, Math.max(62, Math.min(198, oy))] };
  }
  if (kind === 'ulet') {
    s += `<circle cx="150" cy="130" r="78" fill="#7a8088"/><circle cx="150" cy="130" r="100" fill="none" stroke="#a9afb7" stroke-width="22"/><circle cx="150" cy="130" r="58" fill="url(#rough)"/><text x="150" y="250" fill="#9aa5b5" font-size="11" text-anchor="middle">penampang mengecil (necking), bibir geser di tepi</text>`;
    return { svg: `${s}</svg>`, origin: c };
  }
  if (kind === 'torsi') {
    s += `<circle cx="150" cy="130" r="100" fill="#9aa0a8"/>`;
    for (let k = 0; k < 10; k++) s += `<path d="M150,130 m${Math.cos(k) * 10},${Math.sin(k) * 10} q${rnd(20, 40)},${rnd(-40, 40)} ${Math.cos(k) * 90},${Math.sin(k) * 90}" stroke="#7d838b" stroke-width="2" fill="none"/>`;
    s += '<text x="150" y="250" fill="#9aa5b5" font-size="11" text-anchor="middle">pusaran halus, terpuntir</text>';
    return { svg: `${s}</svg>`, origin: c };
  }
  return { svg: `${s}</svg>`, origin: c };
}
const NAMES = { fatigue: 'Fatigue (beach marks, satu titik awal)', multi: 'Fatigue dengan banyak titik awal (ratchet marks)', getas: 'Patah getas (chevron)', ulet: 'Patah ulet (cup & cone, bibir geser)', torsi: 'Patah geser akibat torsi' };
const WHY = { fatigue: 'Garis melengkung konsentris (beach marks) dari satu titik di tepi, lalu zona kasar = patah akhir.', multi: 'Beach marks + tangga-tangga kecil di tepi (ratchet marks) → beberapa titik awal, biasanya konsentrasi tegangan tinggi.', getas: 'Permukaan datar berkilau dengan pola V (chevron) yang menunjuk ke titik awal.', ulet: 'Penampang mengecil, inti berserat kusam & bibir geser di tepi: tanda deformasi plastis besar.', torsi: 'Pola pusaran halus: geser akibat puntiran.' };
export function makeFaceRounds(n = 8) {
  return Array.from({ length: n }, () => {
    const k = pick(['fatigue', 'multi', 'getas', 'ulet', 'torsi', 'fatigue', 'getas']); const f = faceSVG(k);
    const o = shuffle(Object.values(NAMES)).slice(0, 4); if (!o.includes(NAMES[k])) o[0] = NAMES[k];
    const oo = shuffle(o);
    return { q: `Permukaan patahan apa ini?<div class="svg-panel" style="max-width:320px;margin-top:10px">${f.svg}</div>`, o: oo, a: oo.indexOf(NAMES[k]), why: WHY[k] };
  });
}

// ---------------- cari titik awal ----------------
export function initOrigin(root) {
  if (!root) return;
  const view = $('.og-view', root); const side = $('.og-side', root);
  const N = 5; let i = 0; let hit = 0; let cur = null; let done = false;
  function next() {
    cur = faceSVG(pick(['fatigue', 'getas', 'fatigue', 'getas', 'multi'])); done = false; view.innerHTML = cur.svg;
    side.innerHTML = `<div class="sim-ctx"><b>Spesimen ${i + 1}/${N}</b></div><p style="margin:6px 0">Klik tepat di <b>titik awal patahan</b>.</p><p class="muted" style="font-size:.85rem">Petunjuk: beach marks melingkari titik awal; ujung chevron menunjuk ke titik awal.</p><div class="og-fb"></div>`;
  }
  view.addEventListener('click', (e) => {
    if (done || !cur) return;
    const svg = view.querySelector('svg'); const r = svg.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 300; const y = ((e.clientY - r.top) / r.height) * 260;
    const d = Math.hypot(x - cur.origin[0], y - cur.origin[1]); const ok = d < 32; done = true; if (ok) hit++;
    svg.insertAdjacentHTML('beforeend', `<circle cx="${x}" cy="${y}" r="6" fill="${ok ? '#3ddc97' : '#ff4d6d'}"/><circle cx="${cur.origin[0]}" cy="${cur.origin[1]}" r="12" fill="none" stroke="#ffd166" stroke-width="3"/>`);
    $('.og-fb', side).innerHTML = `<div class="callout ${ok ? 'ok' : 'red'}" style="margin-top:8px"><span class="ico">${ok ? '🎯' : '📌'}</span><p>${ok ? 'Tepat!' : 'Belum tepat.'} Lingkaran kuning = titik awal sebenarnya.</p></div><button class="btn small" type="button">${i + 1 < N ? 'Berikutnya →' : 'Lihat hasil 🏁'}</button>`;
    $('button', side).onclick = () => { i++; if (i < N) next(); else finish(); };
  });
  function finish() {
    view.innerHTML = ''; side.innerHTML = `<div class="quiz-result"><div class="big grad">${hit}/${N}</div><p class="muted">titik awal ditemukan</p><button class="btn small ghost" type="button">Main lagi ↻</button></div>`;
    award(`og-${hit}`, hit * 6, 'cari titik awal'); if (hit >= 4) badge('asal');
    $('button', side).onclick = () => { i = 0; hit = 0; next(); };
  }
  next();
}

// ---------------- urutan investigasi ----------------
export function initUrutan(root) {
  if (!root) return;
  let pos = 0; let miss = 0;
  function render() {
    root.innerHTML = `<ol class="urut-done">${STEPS.slice(0, pos).map((t) => `<li>✅ ${t}</li>`).join('')}</ol>
      ${pos < STEPS.length ? `<p class="muted" style="margin:8px 0">Klik langkah ke-${pos + 1}:</p><div class="urut-pool">${shuffle(STEPS.slice(pos)).map((t) => `<button type="button" class="sort-item">${t}</button>`).join('')}</div>` : `<div class="callout ${miss <= 2 ? 'ok' : 'red'}"><span class="ico">🧾</span><p><b class="tag">Selesai dengan ${miss} salah</b>Langkah awal paling menentukan: jangan merusak bukti di permukaan patahan.</p></div><button class="btn small ghost" type="button" data-again>Ulangi ↻</button>`}`;
    $$('.urut-pool .sort-item', root).forEach((b) => b.onclick = () => {
      if (b.textContent === STEPS[pos]) { pos++; if (pos === STEPS.length) { award('urut', miss <= 2 ? 25 : 10, 'urutan investigasi'); if (miss <= 2) badge('urutan'); } render(); } else { miss++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 450); }
    });
    $('[data-again]', root)?.addEventListener('click', () => { pos = 0; miss = 0; render(); });
  }
  render();
}
