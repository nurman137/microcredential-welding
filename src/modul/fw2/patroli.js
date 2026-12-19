// =========================================================
// FW2 Hari 3 · Patroli panel P-21 (intermittent chain/staggered + menerus) → keputusan → NCR
// =========================================================
import * as THREE from 'three';
import { createViewer, makeFillet, plateMaterial } from '../../js/coupon3d.js';
import { evaluate, DEFECT_NAMES } from '../../js/rules.js';
import { award, badge, toast } from '../../js/xp.js';
import { $, $$ } from '../kit.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const LX = 1350; const LZ = 900; const T = 10; const TW = 10; const HS = 100; const LEG = 5;
const ZS = { S1: -300, S2: 0, S3: 300 };
const L = 100; const P = 250; // intermittent 100-250
const SPEC = 'iso-C';
const A = 3.5; const B = 7.1;
const NAMES = { ...DEFECT_NAMES, missing: 'Segmen las hilang', short: 'Segmen las kurang panjang', endmiss: 'Ujung stiffener tidak dilas' };

// x awal segmen (koordinat panel, 0..LX)
const segStarts = (offset = 0) => { const out = []; for (let x = offset; x + L <= LX + 0.1; x += P) out.push(x); return out; };

export const FINDINGS = [
  { id: 'f1', st: 'S1', side: 'A', rule: 'missing', x: 2 * P + L / 2, loc: 'S1 sisi A, segmen ke-3 (x ≈ 500–600 mm)', meas: 'tidak ada las; pitch antar segmen terukur 500 mm (gambar 250 mm)' },
  { id: 'f2', st: 'S1', side: 'B', rule: 'short', x: 4 * P + 30, loc: 'S1 sisi B, segmen ke-5 (x ≈ 1000 mm)', meas: 'panjang segmen 60 mm (gambar 100 mm)' },
  { id: 'f3', st: 'S2', side: 'A', rule: 'endmiss', x: LX - 60, loc: 'S2 sisi A, ujung kanan (x = 1250–1350 mm)', meas: 'segmen terakhir di ujung stiffener tidak ada; 250 mm terakhir tanpa las (segmen terakhir berakhir di x = 1100)' },
  { id: 'f4', st: 'S2', side: 'B', rule: 'undercut', seg: 1, u0: 30, u1: 70, loc: 'S2 sisi B, segmen ke-2 (x ≈ 155–195 mm), toe di stiffener', meas: 'kedalaman 0,4 mm, panjang 40 mm', p: { t: 10, h: 0.4 } },
  { id: 'f5', st: 'S3', side: 'A', rule: 'crack', u0: 4, u1: 30, loc: 'S3 sisi A, ujung kiri (x = 0–30 mm)', meas: 'retak di ujung las, ±26 mm', p: {} },
  { id: 'f6', st: 'S3', side: 'B', rule: 'porosity', u0: 820, u1: 845, count: 3, loc: 'S3 sisi B, x ≈ 820–845 mm', meas: '3 pori; Ø terbesar 1,5 mm', p: { d: 1.5, a: A } },
  { id: 'f7', st: 'S1', side: 'A', rule: 'overlap', seg: 0, u0: 20, u1: 70, loc: 'S1 sisi A, segmen ke-1 (x ≈ 20–70 mm), toe di pelat', meas: 'tinggi overlap 0,6 mm, lebar muka 7,1 mm', p: { h: 0.6, b: B } },
  { id: 'f8', st: 'S2', side: 'A', rule: 'arcstrike', seg: 3, u: 50, off: 40, loc: 'Pelat dekat S2 sisi A, x ≈ 800 mm', meas: 'bintik Ø ±4 mm', p: {} },
  { id: 'f9', st: 'S3', side: 'A', rule: 'convexity', u0: 1100, u1: 1180, amount: 1.8, loc: 'S3 sisi A, x ≈ 1100–1180 mm', meas: 'konveksitas 1,8 mm, lebar muka 7,1 mm', p: { h: 1.8, b: B } },
];
const CUSTOM = { missing: 'Segmen intermittent wajib ada sesuai gambar (pitch ≤ 250 mm)', short: 'Panjang segmen ≥ 100 mm sesuai gambar', endmiss: 'Segmen wajib ada di kedua ujung stiffener (gambar/rules kelas)' };
FINDINGS.forEach((f) => {
  if (CUSTOM[f.rule]) { f.answer = false; f.res = { ok: false, limit: CUSTOM[f.rule], ref: 'Gambar P-21 & spesifikasi' }; } else { f.res = evaluate(SPEC, f.rule, f.p); f.answer = f.res.ok; }
});
const DISPO = { repair: 'Repair: tambah / las ulang sesuai WPS, lalu inspeksi ulang', rework: 'Rework tanpa las: gerinda/bersihkan, cek MT/PT bila perlu', asis: 'Use-as-is (butuh konsesi resmi)' };
const OK_DISPO = { missing: ['repair'], short: ['repair'], endmiss: ['repair'], crack: ['repair'], porosity: ['repair'], overlap: ['rework', 'repair'], arcstrike: ['rework'], undercut: ['rework', 'repair'], convexity: ['rework'] };

function build({ model }) {
  const edge = new THREE.MeshStandardMaterial({ color: '#4b3329', roughness: 0.8, metalness: 0.2 });
  const g = new THREE.Group(); g.position.set(-LX / 2, 0, 0); model.add(g);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(LX, T, LZ), [edge, edge, plateMaterial(LX, LZ, 'primer'), edge, edge, edge]);
  plate.position.set(LX / 2, -T / 2, 0); g.add(plate);
  const welds = [];
  const pseudo = { group: new THREE.Group(), anchors: [] }; g.add(pseudo.group); welds.push(pseudo);
  Object.entries(ZS).forEach(([st, z]) => {
    const web = new THREE.Mesh(new THREE.BoxGeometry(LX, HS, TW), [edge, edge, edge, edge, plateMaterial(LX, HS), plateMaterial(LX, HS)]);
    web.position.set(LX / 2, HS / 2, z - TW / 2); g.add(web);
    ['A', 'B'].forEach((side) => {
      const fs = FINDINGS.filter((f) => f.st === st && f.side === side);
      const s = side === 'A' ? 1 : -1; const zf = side === 'A' ? z : z - TW;
      const mk = (x0, len, defs, seed) => { const w = makeFillet({ len, leg: LEG, side: s, seed, defects: defs }); w.group.position.set(x0, 0, zf); g.add(w.group); welds.push(w); };
      if (st === 'S3') { mk(0, LX, fs.map((f) => ({ id: f.id, kind: f.rule, u0: f.u0, u1: f.u1, u: f.u ?? (f.u0 + f.u1) / 2, count: f.count, amount: f.amount })), 30 + s); return; }
      let starts = segStarts(0);
      if (st === 'S2' && side === 'B') { // staggered: segmen digeser setengah pitch, kedua ujung tetap dilas
        starts = [0]; for (let x = P / 2; x + L <= LX - L - 10; x += P) starts.push(x); starts.push(LX - L);
      }
      starts.forEach((x0, i) => {
        const miss = fs.find((f) => f.rule === 'missing' && Math.abs(f.x - (x0 + L / 2)) < 1);
        const endm = fs.find((f) => f.rule === 'endmiss' && x0 + L >= LX - 1);
        if (miss || endm) return;
        const sh = fs.find((f) => f.rule === 'short' && f.x >= x0 && f.x <= x0 + L);
        const defs = fs.filter((f) => f.seg === i && !CUSTOM[f.rule]).map((f) => ({ id: f.id, kind: f.rule, u0: f.u0, u1: f.u1, u: f.u ?? (f.u0 + f.u1) / 2, off: f.off }));
        mk(x0, sh ? 60 : L, defs, 7 + i * 3 + (s > 0 ? 0 : 50));
      });
      // anchor untuk temuan dimensi
      fs.filter((f) => CUSTOM[f.rule]).forEach((f) => {
        const zz = side === 'A' ? z + 8 : z - TW - 8;
        pseudo.anchors.push({ id: f.id, kind: f.rule, local: V(f.x, 4, zz), size: [f.rule === 'short' ? 70 : 110, 14, 16], nrm: V(0.15, 0.7, side === 'A' ? 0.7 : -0.7).normalize(), meshes: [] });
      });
    });
  });
  return { welds, camera: { pos: [-500, 900, 1300], target: [0, 0, 0] }, maxDist: 3200, minDist: 40, proxyScale: 1 };
}

export function initPatroli(root) {
  if (!root) return;
  const stage = $('.pt-stage', root); const panel = $('.pt-panel', root); const hud = $('.pt-hud', root);
  const st = { phase: 'patrol', found: new Set(), hinted: new Set(), dec: {}, ncr: {}, misses: 0, score: 0 };
  const viewer = createViewer(stage, {
    onSelect(a, byClick) {
      if (st.phase !== 'patrol' && st.phase !== 'decide') return;
      if (!st.found.has(a.id)) { st.found.add(a.id); viewer.markFound(a.id); if (byClick && !st.hinted.has(a.id)) add(40, 'temuan ditemukan'); }
      st.cur = a.id; render();
    },
    onMiss() { st.misses++; },
  }, { focusDist: 120 });
  viewer.load(build);
  const add = (v, why) => { st.score += v; hud.textContent = `⭐ ${st.score} · 🔎 ${st.found.size}/${FINDINGS.length}`; if (why) toast(`<span class="x">${v > 0 ? '+' : ''}${v}</span> ${why}`, '', 1300); };
  $$('[data-go]', root).forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.go;
    if (k === 'home') return viewer.reset();
    const z = ZS[k]; viewer.fly(V(0, 20, z), V(-200, 380, z + 520));
  }));
  function render() {
    add(0);
    let h = `<div class="stepper">${['Patroli', 'Keputusan', 'NCR', 'Ringkasan'].map((n, i) => `<span class="${['patrol', 'decide', 'ncr', 'sum'].indexOf(st.phase) >= i ? 'on' : ''}">${i + 1}. ${n}</span>`).join('')}</div>`;
    if (st.phase === 'patrol' || st.phase === 'decide') {
      const f = FINDINGS.find((x) => x.id === st.cur);
      if (f) {
        const d = st.dec[f.id];
        h += `<div class="defect-info"><h4>${NAMES[f.rule]}</h4><dl><dt>Lokasi</dt><dd>${f.loc}</dd><dt>Hasil ukur</dt><dd><b>${f.meas}</b></dd></dl>`;
        if (d === undefined) h += '<div class="dec-btns"><button type="button" class="btn small ok-btn" data-d="1">✓ Accept</button><button type="button" class="btn small bad-btn" data-d="0">✗ Reject</button></div>';
        else h += `<div class="callout ${d === f.answer ? 'ok' : 'red'}" style="margin:10px 0 0"><span class="ico">${d === f.answer ? '✅' : '❌'}</span><p><b class="tag">Seharusnya ${f.answer ? 'ACCEPT' : 'REJECT'}</b>${f.res.limit}<br><span class="muted">${f.res.ref}</span></p></div>`;
        h += '</div>';
      } else h += `<p class="muted" style="margin:0">Putar, zoom, dan pakai tombol S1/S2/S3. Bandingkan las dengan gambar: <b>segmen, pitch, ujung</b>, dan cacat permukaan. Klik langsung di lokasi temuan. Ada ${FINDINGS.length} temuan.</p>`;
      h += `<div class="defect-list">${FINDINGS.filter((x) => st.found.has(x.id)).map((x) => `<button type="button" class="defect-btn found ${st.cur === x.id ? 'active' : ''}" data-id="${x.id}"><span class="num">${x.st}</span><span><b>${NAMES[x.rule]}</b><br><small>${x.loc}</small></span>${st.dec[x.id] === undefined ? '<span class="lock">❔</span>' : `<span class="dchip ${st.dec[x.id] ? 'ok' : 'bad'}">${st.dec[x.id] ? 'ACC' : 'REJ'}</span>`}</button>`).join('')}</div>`;
      const allFound = st.found.size === FINDINGS.length; const allDec = FINDINGS.every((x) => st.dec[x.id] !== undefined);
      h += `<div class="btn-row" style="margin-top:6px">${!allFound ? `<button class="btn small ghost" type="button" data-hint>💡 Petunjuk (−25)</button><button class="btn small ghost" type="button" data-giveup>🏳️ Selesai patroli (sisa −30/temuan)</button>` : ''}${allFound && allDec ? '<button class="btn small" type="button" data-next>Lanjut → tulis NCR</button>' : ''}</div>`;
    }
    if (st.phase === 'ncr') {
      const rej = FINDINGS.filter((x) => st.dec[x.id] === false);
      h += `<p class="muted" style="margin:0">Buat NCR untuk setiap temuan yang kamu REJECT. Pilih disposisi.</p>${rej.map((x, i) => `<div class="ncr-card"><div class="ncr-head"><b>NCR-P21-${String(i + 1).padStart(3, '0')}</b><span>${NAMES[x.rule]}</span></div><small>${x.loc} · ${x.meas}</small>
        <label>Disposisi<select data-ncr="${x.id}"><option value="">— pilih —</option>${Object.entries(DISPO).map(([k, t]) => `<option value="${k}" ${st.ncr[x.id] === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>`).join('')}
        <button class="btn small" type="button" data-next ${rej.every((x) => st.ncr[x.id]) ? '' : 'disabled'}>Kirim NCR → ringkasan</button>`;
    }
    if (st.phase === 'sum') h += summary();
    panel.innerHTML = h;
    $$('[data-d]', panel).forEach((b) => b.onclick = () => {
      const f = FINDINGS.find((x) => x.id === st.cur); const c = b.dataset.d === '1'; st.dec[f.id] = c;
      if (c === f.answer) add(60, 'keputusan benar'); else toast('❌ Keputusan kurang tepat. Baca batasnya.', '', 1600);
      render();
    });
    $$('.defect-list [data-id]', panel).forEach((b) => b.onclick = () => viewer.select(b.dataset.id, false));
    $('[data-hint]', panel)?.addEventListener('click', () => { const f = FINDINGS.find((x) => !st.found.has(x.id)); if (!f) return; st.hinted.add(f.id); add(-25, 'petunjuk'); viewer.select(f.id, false); });
    $('[data-giveup]', panel)?.addEventListener('click', () => { FINDINGS.filter((x) => !st.found.has(x.id)).forEach((x) => { st.hinted.add(x.id); st.found.add(x.id); viewer.markFound(x.id); add(-30); }); render(); });
    $$('[data-ncr]', panel).forEach((s) => s.onchange = () => { st.ncr[s.dataset.ncr] = s.value; render(); });
    $('[data-next]', panel)?.addEventListener('click', () => {
      if (st.phase === 'patrol' || st.phase === 'decide') { st.phase = 'ncr'; st.cur = null; }
      else if (st.phase === 'ncr') {
        let ok = 0; FINDINGS.filter((x) => st.dec[x.id] === false).forEach((x) => { if ((OK_DISPO[x.rule] || []).includes(st.ncr[x.id])) { ok++; add(30); } });
        toast(`📨 ${ok} disposisi tepat`, '', 1800); st.phase = 'sum'; finish();
      }
      render();
    });
  }
  function finish() {
    const right = FINDINGS.filter((x) => st.dec[x.id] === x.answer).length;
    const rej = FINDINGS.filter((x) => st.dec[x.id] === false);
    const dispoOK = rej.every((x) => (OK_DISPO[x.rule] || []).includes(st.ncr[x.id]));
    if (st.hinted.size === 0) badge('patroli');
    if (right === FINDINGS.length && dispoOK) badge('ncr');
    award(`p21-${Math.min(st.score, 900)}`, Math.max(20, Math.round(st.score / 10)), 'patroli P-21');
  }
  function summary() {
    const right = FINDINGS.filter((x) => st.dec[x.id] === x.answer).length;
    const missed = FINDINGS.filter((x) => !x.answer && st.dec[x.id] === true).length;
    const rows = FINDINGS.map((x, i) => `<tr><td>${i + 1}</td><td>${x.loc}</td><td>${NAMES[x.rule]}</td><td>${x.meas}</td><td class="${st.dec[x.id] ? 'good' : 'bad'}">${st.dec[x.id] ? 'ACCEPT' : 'REJECT'}</td><td>${st.dec[x.id] === false ? (DISPO[st.ncr[x.id]] || '-') : '-'}</td></tr>`).join('');
    return `<div class="cp-done"><div class="big grad">${st.score}</div><p class="muted">skor patroli · ${right}/${FINDINGS.length} keputusan benar · ${st.hinted.size} petunjuk · ${st.misses} klik meleset</p>
      ${missed ? `<div class="callout red"><span class="ico">⚠️</span><p><b class="tag">Bahaya</b>${missed} temuan yang seharusnya REJECT kamu loloskan.</p></div>` : ''}
      <div class="table-scroll"><table class="worksheet"><thead><tr><th>#</th><th>Lokasi</th><th>Temuan</th><th>Hasil ukur</th><th>Keputusan</th><th>Disposisi NCR</th></tr></thead><tbody>${rows}</tbody></table></div>
      <button class="btn small ghost" type="button" onclick="location.reload()">Ulangi patroli ↻</button></div>`;
  }
  render();
}
