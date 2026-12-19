// =========================================================
// MISI 5: Patroli inspeksi di blok kapal (double bottom) B-07
// =========================================================
import * as THREE from 'three';
import gsap from 'gsap';
import { createViewer, makeFillet, makeButt, plateMaterial } from './coupon3d.js';
import { evaluate, DEFECT_NAMES } from './rules.js';
import { award, badge, gain, best, toast } from './xp.js';
import { initQuiz } from './games.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const LX = 3000; const ZB = 900; const T = 12; const SH = 200; const ST = 12; const LEG = 7;
const STIFF = [-600, -200, 200, 600];
const SPEC = 'iso-C';
const A = +(LEG * 0.7).toFixed(1); const B = +(LEG * 1.41).toFixed(1);

// ---------- daftar temuan (data hasil ukur & aturan) ----------
export const FINDINGS = [
  { id: 'd1', area: 'S1', rule: 'undercut', p: { h: 0.8, t: 12 }, meas: 'kedalaman 0,8 mm, panjang 40 mm', loc: 'Stiffener S1, sisi starboard, x = +300…+340' },
  { id: 'd2', area: 'S2', rule: 'porosity', p: { d: 0.9, a: A }, meas: '3 pori; Ø terbesar 0,9 mm', loc: 'Stiffener S2, sisi port, x = −900' },
  { id: 'd3', area: 'S3', rule: 'overlap', p: { h: 1.0, b: B }, meas: 'tinggi overlap 1,0 mm, panjang 40 mm', loc: 'Stiffener S3, sisi starboard, x = +1100' },
  { id: 'd4', area: 'S4', rule: 'convexity', p: { h: 2.2, b: B }, meas: `convexity 2,2 mm, lebar muka ${String(B).replace('.', ',')} mm`, loc: 'Stiffener S4, sisi port, x = −300' },
  { id: 'd5', area: 'Floor', rule: 'crack', p: {}, meas: 'retak di toe ±25 mm', loc: 'Floor F0 ke pelat dasar, sisi aft, z = +90…+115' },
  { id: 'd6', area: 'S2', rule: 'arcstrike', p: {}, meas: 'bintik Ø ±4 mm', loc: 'Pelat dasar dekat S2, x = +600' },
  { id: 'd7', area: 'Floor', rule: 'spatter', p: { spec: 'spatter wajib dibersihkan sebelum painting' }, meas: '±40 butir di area 50 × 30 mm', loc: 'Pelat dasar dekat floor F0, z = +120…+170' },
  { id: 'd8', area: 'Bilga', rule: 'reinforcement', p: { h: 3.8, b: 18 }, meas: 'reinforcement 3,8 mm, lebar muka 18 mm', loc: 'Seam bilga (butt), x = +400…+460' },
  { id: 'd9', area: 'Seam', rule: 'undercut', p: { h: 0.4, t: 12 }, meas: 'kedalaman 0,4 mm, panjang 40 mm', loc: 'Seam tengah (butt), x = −800' },
  { id: 'd10', area: 'Bracket', rule: 'cratercrack', p: {}, meas: 'retak bintang ±3 mm di ujung atas las', loc: 'Bracket ke stiffener S2 (las vertikal), ujung atas' },
];
const REINSPECT = { id: 'd5b', area: 'Floor', rule: 'porosity', p: { d: 1.4, a: A }, meas: '2 pori setelah repair; Ø terbesar 1,4 mm', loc: 'Bekas repair floor F0, z = +100' };
FINDINGS.concat(REINSPECT).forEach((f) => { const r = evaluate(SPEC, f.rule, f.p); f.answer = r.ok; f.res = r; });
const DISPO = {
  repair: 'Repair las: gerinda/gouging lalu las ulang sesuai prosedur repair',
  rework: 'Rework tanpa las: gerinda/bersihkan sampai memenuhi syarat, lalu cek MT/PT bila perlu',
  asis: 'Use-as-is (dibiarkan apa adanya)',
};
const OK_DISPO = { undercut: ['repair', 'rework'], overlap: ['rework', 'repair'], crack: ['repair'], arcstrike: ['rework'], spatter: ['rework'], reinforcement: ['rework'], cratercrack: ['repair'], porosity: ['repair'] };

// ---------- membangun blok ----------
function basis(ex, ey) { const ez = new THREE.Vector3().crossVectors(ex, ey); return new THREE.Matrix4().makeBasis(ex, ey, ez); }
function place(w, origin, ex, ey) { w.group.quaternion.setFromRotationMatrix(basis(ex, ey)); w.group.position.copy(origin); return w; }

function buildBlock({ model }) {
  const welds = [];
  const prim = (w, d) => plateMaterial(w, d, 'primer');
  const edge = new THREE.MeshStandardMaterial({ color: '#4b3329', roughness: 0.8, metalness: 0.2 });
  // pelat dasar
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(LX, T, 2 * ZB), [edge, edge, prim(LX, 2 * ZB), edge, edge, edge]);
  bottom.position.set(0, -T / 2, 0); model.add(bottom);
  // bilga (seperempat lingkaran) mulai z = ZB
  const Rb = 500; const n = 40; const pos = []; const uv = []; const idx = [];
  for (let i = 0; i <= n; i++) {
    const ph = (Math.PI / 2) * (i / n) + 0.018;
    const z = ZB + Rb * Math.sin(ph); const y = Rb - Rb * Math.cos(ph);
    pos.push(-LX / 2, y, z, LX / 2, y, z); uv.push(0, i / n, 1, i / n);
  }
  for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); bg.setIndex(idx); bg.computeVertexNormals();
  const bm = prim(LX, 800); bm.map.repeat.set(LX / 380, 2);
  model.add(new THREE.Mesh(bg, bm));
  // stiffener memanjang
  STIFF.forEach((z, k) => {
    const s = new THREE.Mesh(new THREE.BoxGeometry(LX, SH, ST), [edge, edge, edge, edge, prim(LX, SH), prim(LX, SH)]);
    s.position.set(0, SH / 2, z); model.add(s);
    const lab = document.createElement('div');
    lab.className = 'area-tag'; lab.textContent = `S${k + 1}`;
  });
  // floor F0 di x = 0 (dipotong oleh stiffener)
  const FH = 800; const FT = 10;
  const segs = [[-ZB, STIFF[0] - ST / 2], [STIFF[0] + ST / 2, STIFF[1] - ST / 2], [STIFF[1] + ST / 2, STIFF[2] - ST / 2], [STIFF[2] + ST / 2, STIFF[3] - ST / 2], [STIFF[3] + ST / 2, ZB]];
  segs.forEach(([a, b]) => {
    const f = new THREE.Mesh(new THREE.BoxGeometry(FT, FH, b - a - 30), [prim(b - a, FH), prim(b - a, FH), edge, edge, edge, edge]);
    f.position.set(0, FH / 2, (a + b) / 2); model.add(f); // celah 15 mm = slot untuk stiffener
  });
  // bracket di x = 900, menempel ke S2 (sisi +z)
  const zS2 = STIFF[1] + ST / 2; const BRK = 150;
  const shp = new THREE.Shape(); shp.moveTo(0, 0); shp.lineTo(BRK, 0); shp.lineTo(0, BRK); shp.lineTo(0, 0);
  const brg = new THREE.ExtrudeGeometry(shp, { depth: 10, bevelEnabled: false });
  const br = new THREE.Mesh(brg, prim(200, 200));
  br.quaternion.setFromRotationMatrix(basis(V(0, 0, 1), V(0, 1, 0))); // shape x → z, shape y → y, extrude → -x
  br.position.set(905, 0, zS2); model.add(br);

  const D = (area) => FINDINGS.concat(REINSPECT).filter((f) => f.area === area);
  // las stiffener (dua sisi)
  const fil = (len, side, defs, seg = 0.45) => makeFillet({ len, leg: LEG, side, segPerMm: seg, defects: defs, seed: len + side * 7 });
  const sDefs = {
    S1: { 1: [{ id: 'd1', kind: 'undercut', u0: 1800, u1: 1840 }], '-1': [] },
    S2: { 1: [], '-1': [{ id: 'd2', kind: 'porosity', u0: 600, u1: 630, count: 3 }, { id: 'd6', kind: 'arcstrike', u: 2100, off: 87 }] },
    S3: { 1: [{ id: 'd3', kind: 'overlap', u0: 2600, u1: 2640 }], '-1': [] },
    S4: { 1: [], '-1': [{ id: 'd4', kind: 'convexity', u0: 1180, u1: 1270, amount: 1.4 }] },
  };
  STIFF.forEach((z, k) => {
    [1, -1].forEach((side) => {
      const w = fil(LX, side, sDefs[`S${k + 1}`][side]);
      w.group.position.set(-LX / 2, 0, z + side * ST / 2); model.add(w.group); welds.push(w);
    });
  });
  // las floor ke pelat dasar (dua sisi, tiap segmen)
  segs.forEach(([a, b], k) => {
    [1, -1].forEach((side) => {
      const mid = k === 2 && side === 1;
      const defs = mid ? [{ id: 'd5', kind: 'crack', u0: 80, u1: 105 }, { id: 'd7', kind: 'spatter', u0: 25, u1: 75, count: 40 }, { id: 'd5b', kind: 'porosity', u0: 90, u1: 100, count: 2 }] : [];
      const len = b - a - 30;
      const w = fil(len, side, defs, 0.6);
      place(w, V(side * FT / 2, 0, b - 15), V(0, 0, -1), V(0, 1, 0));
      model.add(w.group); welds.push(w);
      w.anchors.forEach((x) => { if (x.id === 'd5b') x.hidden = true; });
    });
  });
  // las bracket: ke pelat dasar (sepanjang z) & ke stiffener S2 (vertikal)
  const wb1 = fil(BRK, 1, [], 0.8); place(wb1, V(905, 0, zS2 + BRK), V(0, 0, -1), V(0, 1, 0)); model.add(wb1.group); welds.push(wb1);
  const wb2 = fil(BRK - 8, 1, [{ id: 'd10', kind: 'cratercrack', u: BRK - 18 }], 0.8); place(wb2, V(905, 0, zS2), V(0, 1, 0), V(0, 0, 1)); model.add(wb2.group); welds.push(wb2);
  // seam butt: tengah (z = 0) & bilga (z = ZB)
  const seamC = makeButt({ len: LX, t: T, W: 18, plates: false, root: false, segPerMm: 0.4, defects: [{ id: 'd9', kind: 'undercut', u0: 700, u1: 740, toe: 'L' }] });
  seamC.group.position.set(-LX / 2, 0, 0); model.add(seamC.group); welds.push(seamC);
  const seamB = makeButt({ len: LX, t: T, W: 18, plates: false, root: false, segPerMm: 0.4, defects: [{ id: 'd8', kind: 'reinforcement', u0: 1880, u1: 1980, amount: 2.0 }] });
  seamB.group.position.set(-LX / 2, 0, ZB); model.add(seamB.group); welds.push(seamB);
  // nomor urut marker = urutan temuan
  welds.forEach((w) => w.anchors.forEach((a) => { const i = FINDINGS.findIndex((f) => f.id === a.id); a.num = i >= 0 ? i + 1 : '★'; a.dist = 110; }));
  D('x');
  return { welds, camera: { pos: [2300, 2100, 2600], target: [0, 0, 150] }, minDist: 30, maxDist: 7000, proxyScale: 2.2 };
}

// ---------- peta mini ----------
const AREAS = {
  S1: { label: 'Stiffener S1', t: [0, 60, -600], d: 900 },
  S2: { label: 'Stiffener S2', t: [0, 60, -200], d: 900 },
  S3: { label: 'Stiffener S3', t: [0, 60, 200], d: 900 },
  S4: { label: 'Stiffener S4', t: [0, 60, 600], d: 900 },
  Floor: { label: 'Floor F0', t: [0, 80, 0], d: 1100 },
  Seam: { label: 'Seam tengah', t: [0, 0, 0], d: 1200 },
  Bilga: { label: 'Seam bilga', t: [0, 60, 900], d: 1200 },
  Bracket: { label: 'Bracket', t: [905, 60, -120], d: 420 },
};
function mapXY(x, z) { return [((x + LX / 2) / LX) * 300 + 10, ((z + ZB) / (2 * ZB + 500)) * 190 + 10]; }
function minimapSVG() {
  const r = (x0, z0, x1, z1, cls) => { const [a, b] = mapXY(x0, z0); const [c, d] = mapXY(x1, z1); return `<rect class="${cls}" x="${Math.min(a, c)}" y="${Math.min(b, d)}" width="${Math.abs(c - a)}" height="${Math.max(1.5, Math.abs(d - b))}"/>`; };
  let s = r(-LX / 2, -ZB, LX / 2, ZB, 'mm-plate') + r(-LX / 2, ZB, LX / 2, ZB + 500, 'mm-bilge');
  STIFF.forEach((z) => { s += r(-LX / 2, z - 6, LX / 2, z + 6, 'mm-stiff'); });
  s += r(-5, -ZB, 5, ZB, 'mm-floor') + r(-LX / 2, -2, LX / 2, 2, 'mm-seam') + r(-LX / 2, ZB - 2, LX / 2, ZB + 2, 'mm-seam') + r(895, -194, 905, -44, 'mm-floor');
  const lab = (t, x, z) => { const [a, b] = mapXY(x, z); return `<text x="${a}" y="${b}">${t}</text>`; };
  s += lab('S1', -1470, -615) + lab('S2', -1470, -215) + lab('S3', -1470, 185) + lab('S4', -1470, 585) + lab('Bilga', -1470, 1150) + lab('F0', 15, -820);
  return `<svg viewBox="0 0 320 210" class="minimap-svg">${s}<g class="mm-found"></g><line class="mm-view" x1="0" y1="0" x2="0" y2="0"/><circle class="mm-cam" r="4"/><circle class="mm-tgt" r="3"/></svg>`;
}

// ---------- alur patroli ----------
export function initPatrol() {
  const stage = $('#ship-stage'); if (!stage) return;
  const panel = $('#ship-panel'); const mini = $('#ship-minimap'); const hud = $('#ship-hud');
  mini.innerHTML = minimapSVG();
  const svg = $('svg', mini);
  const st = { phase: 'patrol', found: new Set(), hints: 0, dec: {}, ncr: {}, reinsp: {}, score: 0, t0: Date.now(), d5bDone: false };
  const viewer = createViewer(stage, {
    onSelect(a, byClick) {
      if (st.phase === 'patrol' && FINDINGS.some((f) => f.id === a.id) && !st.found.has(a.id)) {
        st.found.add(a.id); viewer.markFound(a.id);
        if (byClick) add(60, `temuan ${a.num}`); else add(0);
        drawFound();
      }
      if (st.phase === 'decide' || st.phase === 'reinspect') st.active = a.id;
      render();
    },
    onCamera(cam, tgt) {
      const [cx, cy] = mapXY(cam.x, cam.z); const [tx, ty] = mapXY(tgt.x, tgt.z);
      const c = $('.mm-cam', svg); c.setAttribute('cx', cx); c.setAttribute('cy', cy);
      const t = $('.mm-tgt', svg); t.setAttribute('cx', tx); t.setAttribute('cy', ty);
      const l = $('.mm-view', svg); l.setAttribute('x1', cx); l.setAttribute('y1', cy); l.setAttribute('x2', tx); l.setAttribute('y2', ty);
    },
  }, { far: 30000, focusDist: 110 });
  viewer.load(buildBlock);
  if (location.search.includes('qa')) window.__ship = { viewer, st };
  const timer = setInterval(() => { const s = Math.round((Date.now() - st.t0) / 1000); hud.querySelector('.s-time').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 500);
  function add(v, why) { st.score += v; hud.querySelector('.s-score').textContent = st.score; if (v && why) toast(`<span class="x">${v > 0 ? '+' : ''}${v}</span> ${why}`, '', 1400); }
  function drawFound() {
    hud.querySelector('.s-found').textContent = `${st.found.size}/${FINDINGS.length}`;
    $('.mm-found', svg).innerHTML = [...st.found].map((id) => { const a = viewer.list().find((x) => x.id === id); const [x, y] = mapXY(a.world.x, a.world.z); return `<circle cx="${x}" cy="${y}" r="4"/>`; }).join('');
  }
  svg.addEventListener('click', (e) => {
    const r = svg.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 320; const py = ((e.clientY - r.top) / r.height) * 210;
    const x = ((px - 10) / 300) * LX - LX / 2; const z = ((py - 10) / 190) * (2 * ZB + 500) - ZB;
    viewer.fly(V(x, 40, z), V(x + 350, 600, z + 550));
  });
  $$('[data-area]').forEach((b) => b.addEventListener('click', () => {
    const ar = AREAS[b.dataset.area]; const t = V(...ar.t);
    viewer.fly(t, t.clone().add(V(ar.d * 0.45, ar.d * 0.55, ar.d * 0.7)));
  }));
  $('[data-ship-reset]').onclick = () => viewer.reset();

  const F = (id) => FINDINGS.concat(REINSPECT).find((f) => f.id === id);
  function render() {
    const steps = ['patrol', 'decide', 'ncr', 'reinspect', 'dossier'];
    const names = ['Patroli', 'Keputusan', 'NCR', 'Repair & inspeksi ulang', 'Dossier'];
    let html = `<ol class="stepper">${steps.map((s, i) => `<li class="${s === st.phase ? 'now' : steps.indexOf(st.phase) > i ? 'done' : ''}">${names[i]}</li>`).join('')}</ol>`;
    if (st.phase === 'patrol') {
      html += `<div class="cp-find"><span>🔦 Temuan</span><b>${st.found.size}/${FINDINGS.length}</b></div>
        <p class="muted" style="margin:0">Susuri semua las: 8 las stiffener (dua sisi), floor F0, bracket, seam tengah & seam bilga. Pakai tombol area atau klik peta mini. Klik langsung pada cacat yang kamu temukan (+60).</p>
        <div class="btn-row" style="margin-top:4px"><button class="btn small ghost" type="button" data-hint>💡 Petunjuk area (−40)</button>
        <button class="btn small" type="button" data-next ${st.found.size >= 6 ? '' : 'disabled'}>Selesai patroli → keputusan</button></div>
        <p class="muted" style="font-size:.8rem;margin:0">Minimal 6 temuan untuk lanjut. Temuan yang terlewat akan dibuka di akhir dengan pengurangan poin.</p>`;
    }
    if (st.phase === 'decide' || st.phase === 'reinspect') {
      const ids = st.phase === 'decide' ? FINDINGS.map((f) => f.id) : reinspIds();
      const act = st.active && ids.includes(st.active) ? F(st.active) : null;
      if (act) {
        const key = st.phase === 'decide' ? 'dec' : 'reinsp';
        const done = st[key][act.id];
        html += `<div class="defect-info"><h4>${st.phase === 'reinspect' && act.id !== 'd5b' ? 'Inspeksi ulang: ' : ''}${DEFECT_NAMES[act.rule]}</h4><dl><dt>Lokasi</dt><dd>${act.loc}</dd><dt>${st.phase === 'reinspect' && act.id !== 'd5b' ? 'Hasil setelah repair' : 'Hasil ukur'}</dt><dd><b>${st.phase === 'reinspect' && act.id !== 'd5b' ? 'tidak ada cacat tersisa, profil halus' : act.meas}</b></dd></dl>`;
        if (done === undefined) html += `<div class="dec-btns"><button class="btn small ok-btn" type="button" data-d="1">✓ Accept</button><button class="btn small bad-btn" type="button" data-d="0">✗ Reject</button></div>`;
        else {
          const ans = st.phase === 'reinspect' && act.id !== 'd5b' ? true : act.answer;
          html += `<div class="callout ${done === ans ? 'ok' : 'red'}" style="margin:12px 0 0"><span class="ico">${done === ans ? '✅' : '❌'}</span><p><b class="tag">Seharusnya ${ans ? 'ACCEPT' : 'REJECT'}</b>${st.phase === 'reinspect' && act.id !== 'd5b' ? 'Repair berhasil, area memenuhi level C.' : `${act.res.limit}<br><span class="muted">${act.res.ref}</span>`}</p></div>`;
        }
        html += '</div>';
      } else html += `<p class="muted" style="margin:0">${st.phase === 'decide' ? 'Spesifikasi proyek: <b>ISO 5817 level C</b> (disetujui kelas), spatter wajib dibersihkan. Klik temuan di daftar, lalu putuskan.' : 'Produksi sudah melakukan repair. Periksa ulang setiap titik yang di-repair.'}</p>`;
      html += `<div class="cp-list">${ids.map((id) => { const f = F(id); const v = (st.phase === 'decide' ? st.dec : st.reinsp)[id]; return `<button type="button" class="defect-btn ${v !== undefined ? 'found' : ''} ${st.active === id ? 'active' : ''}" data-id="${id}"><span class="num">${FINDINGS.indexOf(f) + 1 || '★'}</span><span><b>${DEFECT_NAMES[f.rule]}</b><br><small>${f.loc}</small></span>${v !== undefined ? `<span class="dchip ${v ? 'ok' : 'bad'}">${v ? 'ACC' : 'REJ'}</span>` : '<span class="lock">⚖️</span>'}</button>`; }).join('')}</div>`;
      const all = ids.every((id) => (st.phase === 'decide' ? st.dec : st.reinsp)[id] !== undefined);
      html += `<button class="btn small" type="button" data-next ${all ? '' : 'disabled'}>${st.phase === 'decide' ? 'Lanjut → tulis NCR' : 'Lanjut → dossier'}</button>`;
    }
    if (st.phase === 'ncr') {
      const rej = FINDINGS.filter((f) => st.dec[f.id] === false);
      html += `<p class="muted" style="margin:0">Buat NCR untuk setiap temuan yang kamu REJECT. Pilih disposisi yang tepat.</p>`;
      html += rej.map((f, i) => `<div class="ncr-card"><div class="ncr-head"><b>NCR-B07-${String(i + 1).padStart(3, '0')}</b><span>${DEFECT_NAMES[f.rule]}</span></div>
        <p><b>Lokasi:</b> ${f.loc}<br><b>Temuan:</b> ${f.meas}<br><b>Persyaratan:</b> ISO 5817 level C · ${f.res.limit}</p>
        <label>Disposisi<select data-ncr="${f.id}"><option value="">— pilih —</option>${Object.entries(DISPO).map(([k, t]) => `<option value="${k}" ${st.ncr[f.id] === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>`).join('');
      const filled = rej.every((f) => st.ncr[f.id]);
      html += `<button class="btn small" type="button" data-next ${filled ? '' : 'disabled'}>Kirim NCR ke produksi → repair</button>`;
    }
    if (st.phase === 'dossier') html += dossierHTML();
    panel.innerHTML = html;
    $('[data-hint]', panel)?.addEventListener('click', () => {
      const f = FINDINGS.find((x) => !st.found.has(x.id)); if (!f) return;
      st.hints++; add(-40, 'petunjuk');
      const ar = AREAS[f.area]; const t = V(...ar.t);
      viewer.fly(t, t.clone().add(V(ar.d * 0.45, ar.d * 0.55, ar.d * 0.7)));
      toast(`💡 Coba periksa area <b>${ar.label}</b>`, '', 2600);
    });
    $$('.cp-list [data-id]', panel).forEach((b) => b.onclick = () => { st.active = b.dataset.id; viewer.select(b.dataset.id, false); render(); });
    $$('[data-d]', panel).forEach((b) => b.onclick = () => {
      const id = st.active; const v = b.dataset.d === '1';
      if (st.phase === 'decide') { st.dec[id] = v; if (v === F(id).answer) add(100, 'keputusan benar'); else toast('❌ Kurang tepat', '', 1400); }
      else {
        st.reinsp[id] = v;
        const ans = id === 'd5b' ? F(id).answer : true;
        if (v === ans) add(60, 'inspeksi ulang benar'); else toast('❌ Kurang tepat', '', 1400);
        if (id === 'd5b' && v === false) { setTimeout(() => { viewer.repair('d5b'); toast('🔧 Repair ulang selesai. Porositas sudah digerinda & dilas ulang.', '', 2600); st.d5bDone = true; render(); }, 700); }
      }
      render();
    });
    $$('[data-ncr]', panel).forEach((s) => s.onchange = () => { st.ncr[s.dataset.ncr] = s.value; render(); });
    $('[data-next]', panel)?.addEventListener('click', next);
  }
  function reinspIds() {
    const ids = FINDINGS.filter((f) => st.dec[f.id] === false).map((f) => f.id);
    if (st.dec.d5 === false) ids.splice(ids.indexOf('d5') + 1, 0, 'd5b');
    return ids;
  }
  function next() {
    if (st.phase === 'patrol') {
      FINDINGS.filter((f) => !st.found.has(f.id)).forEach((f) => { add(-30); viewer.markFound(f.id); });
      if (st.found.size === FINDINGS.length && st.hints === 0) { badge('patroli'); }
      award('patrol-first', 50, 'patroli pertama selesai');
      st.patrolSecs = Math.round((Date.now() - st.t0) / 1000);
      st.phase = 'decide'; st.active = null;
    } else if (st.phase === 'decide') {
      st.phase = 'ncr';
    } else if (st.phase === 'ncr') {
      let ok = 0;
      FINDINGS.filter((f) => st.dec[f.id] === false).forEach((f) => { if ((OK_DISPO[f.rule] || []).includes(st.ncr[f.id])) { ok++; add(50); } });
      toast(`📨 ${ok} disposisi NCR tepat`, '', 2000);
      FINDINGS.filter((f) => st.dec[f.id] === false).forEach((f, i) => setTimeout(() => viewer.repair(f.id), 200 * i));
      if (st.dec.d5 === false) setTimeout(() => viewer.reveal('d5b'), 300);
      st.phase = 'reinspect'; st.active = null;
    } else if (st.phase === 'reinspect') {
      st.phase = 'dossier';
      clearInterval(timer);
      const secs = Math.round((Date.now() - st.t0) / 1000);
      const xp = Math.min(220, Math.round(st.score / 10));
      const rec = best('patroli', st.score);
      gain(xp, `patroli blok B-07 (${st.score} poin)`);
      st.result = { secs, xp, rec };
      const right = FINDINGS.filter((f) => st.dec[f.id] === f.answer).length;
      if (right === FINDINGS.length) badge('qcblok');
    }
    render();
  }
  function dossierHTML() {
    const right = FINDINGS.filter((f) => st.dec[f.id] === f.answer).length;
    const rej = FINDINGS.filter((f) => st.dec[f.id] === false).length;
    const missedRej = FINDINGS.filter((f) => f.answer === false && st.dec[f.id] === true).length;
    const r = st.result;
    return `<div class="cp-done"><div class="big grad">${st.score}</div><p class="muted">poin · ${Math.floor(r.secs / 60)} menit ${r.secs % 60} detik</p>
      ${r.rec ? '<p class="record">🏆 Rekor patroli baru!</p>' : ''}<p>+${r.xp} XP</p></div>
      <table class="dossier"><tr><td>Temuan ditemukan sendiri</td><td>${[...st.found].length}/${FINDINGS.length}</td></tr><tr><td>Keputusan benar</td><td>${right}/${FINDINGS.length}</td></tr><tr><td>NCR diterbitkan</td><td>${rej}</td></tr><tr><td>Reject yang lolos (bahaya!)</td><td class="${missedRej ? 'bad' : 'ok'}">${missedRej}</td></tr><tr><td>Status NCR</td><td class="ok">Closed setelah inspeksi ulang</td></tr></table>
      ${missedRej ? '<div class="callout red"><span class="ico">⚠️</span><p><b class="tag">Perhatian</b>Ada cacat yang seharusnya ditolak tapi kamu loloskan. Di dunia nyata, itu yang paling mahal: ketahuan oleh surveyor atau gagal saat operasi.</p></div>' : '<div class="callout ok"><span class="ico">🛡️</span><p><b class="tag">Blok aman</b>Tidak ada cacat reject yang lolos. Dossier siap diserahkan ke surveyor.</p></div>'}
      <div class="btn-row" style="justify-content:center"><button class="btn small" type="button" onclick="location.reload()">Patroli ulang ↻</button></div>`;
  }
  render();
}

// ---------- kuis Misi 5 ----------
export const QUIZ5 = [
  { q: 'Saat patroli inspeksi blok, urutan kerja yang paling tepat adalah…', o: ['Putuskan dulu, cari belakangan', 'Susuri semua las secara sistematis per area, catat temuan, lalu nilai terhadap spesifikasi', 'Hanya periksa las yang terlihat jelek dari jauh', 'Tunggu laporan welder'], a: 1, why: 'Sistematis per area mencegah ada las yang terlewat.' },
  { q: 'Spesifikasi proyek: ISO 5817 level C. Undercut 0,8 mm pada web 12 mm. Keputusan?', o: ['Accept', 'Reject: batas 0,1·t = 1,2 mm tapi maks 0,5 mm', 'Accept bersyarat', 'Tidak diatur'], a: 1, why: 'Batas level C dibatasi maksimum 0,5 mm.' },
  { q: 'Disposisi NCR "use-as-is" untuk cacat yang tidak memenuhi spesifikasi…', o: ['Bebas dipilih inspektur', 'Perlu persetujuan resmi engineer/klien (dan kelas), bukan keputusan inspektur sendiri', 'Selalu dilarang di semua proyek', 'Sama dengan repair'], a: 1, why: 'Use-as-is = konsesi, harus disetujui pihak berwenang dan didokumentasikan.' },
  { q: 'Setelah repair crack, inspeksi ulang menemukan porositas baru. Langkahmu…', o: ['Diamkan, kan crack sudah hilang', 'Nilai porositas itu terhadap kriteria; kalau lewat batas, NCR/repair lagi lalu inspeksi ulang', 'Langsung tutup NCR', 'Minta welder tanda tangan'], a: 1, why: 'Repair bisa menimbulkan cacat baru; inspeksi ulang harus sama teliti.' },
  { q: 'Arc strike di pelat dasar (ISO 5817 level C). Disposisi yang tepat…', o: ['Use-as-is', 'Rework: gerinda halus lalu cek MT/PT', 'Las tambahan di atasnya', 'Cat saja'], a: 1, why: 'Arc strike tidak diizinkan di level C; dibersihkan & diperiksa retak.' },
  { q: 'Reinforcement seam bilga 3,8 mm, lebar muka 18 mm, ISO 5817 level C. Keputusan?', o: ['Accept: batas 4 mm', 'Reject: batas 1 + 0,15 × 18 = 3,7 mm', 'Accept: AWS boleh 3 mm', 'Tidak diatur'], a: 1, why: 'Selisih 0,1 mm tetap lewat batas. Itulah pentingnya mengukur teliti.' },
  { q: 'Dokumen akhir yang dikumpulkan sebagai bukti mutu blok disebut…', o: ['Dossier / quality record', 'Gambar kerja', 'Daftar belanja', 'Jadwal produksi'], a: 0, why: 'Dossier berisi laporan inspeksi, NCR yang sudah closed, sertifikat, dsb.' },
  { q: 'Mengapa NCR harus "closed" sebelum dossier diserahkan?', o: ['Formalitas saja', 'Membuktikan setiap ketidaksesuaian sudah ditindaklanjuti & diverifikasi', 'Supaya welder dapat bonus', 'Tidak perlu'], a: 1, why: 'NCR terbuka = masalah belum selesai.' },
];

export function initMisi5(has3d = true) {
  if (has3d) initPatrol();
  initQuiz($('#quiz5'), QUIZ5, { key: 'quiz5-pass', badge: 'galangan', title: 'QC Galangan', mission: 'Misi 5 selesai · QC Galangan' });
}
