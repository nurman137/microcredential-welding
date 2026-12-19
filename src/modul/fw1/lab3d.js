// =========================================================
// Hari 3 · Lab inspeksi 3D: 3 coupon fillet + laporan VT
// =========================================================
import * as THREE from 'three';
import { createViewer, makeFillet, makeTPlates, plateMaterial } from '../../js/coupon3d.js';
import { evaluate, CODES, DEFECT_NAMES } from '../../js/rules.js';
import { award, badge, toast } from '../../js/xp.js';
import { $, $$ } from '../kit.js';

const FW_CODES = ['aws-s', 'aws-c', 'iso-B', 'iso-C', 'iso-D'];
const ISO_NO = { undercut: '5011', undersize: '5213', porosity: '2017', convexity: '503', arcstrike: '601', overlap: '506', crack: '100', spatter: '602', cratercrack: '104' };

export const COUPONS = {
  'FW-11': {
    title: 'FW-11 · T-joint satu sisi', joint: 'T-joint, fillet satu sisi, z = 8 mm (a ≈ 5,7 mm)', mat: 'Plat dasar 12 mm, web 10 mm, S355', len: 400, leg: 8,
    wps: 'WPS-F-11 Rev.0 (contoh) · FCAW 136 · posisi 2F', welder: 'W-07',
    findings: [
      { id: 'd1', rule: 'undercut', u0: 40, u1: 80, side: 1, loc: '40–80 mm, toe di web', meas: 'kedalaman 0,6 mm, panjang 40 mm', p: { t: 10, h: 0.6, len: 40, acc: 40, transverse: false } },
      { id: 'd2', rule: 'undersize', u0: 120, u1: 170, side: 1, amount: 0.19, loc: '120–170 mm', meas: 'kaki terukur 6,5 mm (gambar 8 mm) sepanjang 50 mm = 12,5% panjang las; a ≈ 4,6 mm', p: { L: 8, actual: 6.5, pctLen: 12.5, a: 5.7, ah: 1.1, short: true } },
      { id: 'd3', rule: 'porosity', u0: 220, u1: 245, side: 1, count: 3, loc: '220–245 mm, di muka las', meas: '3 pori dalam 25 mm, Ø terbesar 1,2 mm, Σ Ø = 3 mm', p: { d: 1.2, sum25: 3, sum300: 3, count100: 3, a: 5.7 } },
      { id: 'd4', rule: 'convexity', u0: 280, u1: 330, side: 1, amount: 2.4, loc: '280–330 mm', meas: 'konveksitas 2,2 mm, lebar muka 11,3 mm', p: { h: 2.2, b: 11.3 } },
      { id: 'd5', rule: 'arcstrike', u: 360, side: 1, off: 30, loc: '±360 mm, di plat dasar 30 mm dari toe', meas: 'bintik Ø ±5 mm', p: {} },
    ],
  },
  'FL-12': {
    title: 'FL-12 · Lap joint', joint: 'Lap joint, fillet satu sisi, z = 8 mm (plat atas 8 mm)', mat: 'Plat bawah 10 mm, plat atas 8 mm', len: 400, leg: 8, lap: true,
    wps: 'WPS-F-12 Rev.0 (contoh) · SMAW 111 · posisi 2F', welder: 'W-11', spec: 'Area akan dicat: spatter wajib dibersihkan',
    findings: [
      { id: 'd1', rule: 'overlap', u0: 50, u1: 90, side: 1, loc: '50–90 mm, toe di plat bawah', meas: 'tinggi overlap 1,0 mm, lebar muka 11,3 mm', p: { h: 1, b: 11.3 } },
      { id: 'd2', rule: 'crack', u0: 150, u1: 175, side: 1, loc: '150–175 mm, di tengah muka las', meas: 'retak memanjang ±25 mm', p: {} },
      { id: 'd3', rule: 'spatter', u0: 200, u1: 300, side: 1, count: 45, loc: '200–300 mm, di plat bawah', meas: 'puluhan butir spatter menempel', p: { spec: 'area dicat, spatter wajib dibersihkan' } },
      { id: 'd4', rule: 'undercut', u0: 320, u1: 350, side: 1, loc: '320–350 mm, tepi plat atas', meas: 'kedalaman 0,3 mm, panjang 30 mm', p: { t: 8, h: 0.3, len: 30, acc: 30, transverse: false } },
      { id: 'd5', rule: 'cratercrack', u: 385, side: 1, loc: '±385 mm, kawah ujung las', meas: 'retak bintang di kawah, ±2 mm', p: { len: 2 } },
    ],
  },
  'FS-13': {
    title: 'FS-13 · Stiffener dua sisi', joint: 'Stiffener ke pelat, double fillet, z = 6 mm (a ≈ 4,2 mm); sisi B ada di balik stiffener, putar modelnya', mat: 'Pelat 12 mm, stiffener flat bar 10 mm', len: 600, leg: 6, double: true,
    wps: 'WPS-F-13 Rev.0 (contoh) · FCAW 136 · posisi 2F', welder: 'W-15',
    findings: [
      { id: 'd1', rule: 'undercut', u0: 60, u1: 110, side: 1, loc: 'Sisi A, 60–110 mm, toe di stiffener', meas: 'kedalaman 0,8 mm, panjang 50 mm', p: { t: 10, h: 0.8, len: 50, acc: 50, transverse: false } },
      { id: 'd2', rule: 'porosity', u0: 205, u1: 225, side: 1, count: 1, loc: 'Sisi A, ±215 mm', meas: '1 pori Ø 2,5 mm', p: { d: 2.5, sum25: 2.5, sum300: 2.5, count100: 1, a: 4.2 } },
      { id: 'd3', rule: 'convexity', u0: 350, u1: 420, side: 1, amount: 3.4, loc: 'Sisi A, 350–420 mm', meas: 'konveksitas 3,4 mm, lebar muka 8,5 mm', p: { h: 3.4, b: 8.5 } },
      { id: 'd4', rule: 'overlap', u0: 120, u1: 160, side: -1, loc: 'Sisi B, 120–160 mm, toe di pelat', meas: 'tinggi overlap 0,6 mm, lebar muka 8,5 mm', p: { h: 0.6, b: 8.5 } },
      { id: 'd5', rule: 'undersize', u0: 450, u1: 500, side: -1, amount: 0.17, loc: 'Sisi B, 450–500 mm', meas: 'kaki terukur 5 mm (gambar 6 mm) sepanjang 50 mm = 8,3%; a ≈ 3,5 mm', p: { L: 6, actual: 5, pctLen: 8.3, a: 4.2, ah: 0.7, short: true } },
      { id: 'd6', rule: 'arcstrike', u: 540, side: -1, off: 28, loc: 'Sisi B, ±540 mm, di pelat', meas: 'bintik Ø ±4 mm', p: {} },
    ],
  },
};

function build(cp) {
  return ({ model }) => {
    const welds = [];
    const t = 12; const tw = 10;
    const defs = (side) => cp.findings.filter((f) => f.side === side).map((f) => ({ id: f.id, kind: f.rule, u0: f.u0, u1: f.u1, u: f.u ?? (f.u0 + f.u1) / 2, amount: f.amount, count: f.count, off: f.off }));
    const g = new THREE.Group(); g.position.x = -cp.len / 2; model.add(g);
    if (cp.lap) {
      const edge = new THREE.MeshStandardMaterial({ color: '#5b6169', metalness: 0.7, roughness: 0.5 });
      const top1 = plateMaterial(cp.len, 140); const top2 = plateMaterial(cp.len, 110);
      const base = new THREE.Mesh(new THREE.BoxGeometry(cp.len, 10, 140), [edge, edge, top1, edge, edge, edge]); base.position.set(cp.len / 2, -5, 0);
      const upper = new THREE.Mesh(new THREE.BoxGeometry(cp.len, 8, 110), [edge, edge, top2, edge, edge, edge]); upper.position.set(cp.len / 2, 4, -55);
      g.add(base, upper);
    } else {
      g.add(makeTPlates({ len: cp.len, t, tw, h: 90, w: 160 }));
    }
    const wA = makeFillet({ len: cp.len, leg: cp.leg, side: 1, seed: cp.len + 3, defects: defs(1) }); g.add(wA.group); welds.push(wA);
    if (cp.double) { const wB = makeFillet({ len: cp.len, leg: cp.leg, side: -1, seed: cp.len + 9, defects: defs(-1) }); wB.group.position.z = -tw; g.add(wB.group); welds.push(wB); }
    const far = cp.len > 450 ? 1.4 : 1;
    return { welds, camera: { pos: [150 * far, 170 * far, 280 * far], target: [0, 5, 0] }, maxDist: 900 };
  };
}

// keputusan disimpan per coupon & acuan, dipakai juga oleh laporan
export const state = { coupon: 'FW-11', code: 'aws-s', dec: {} };
const listeners = [];
export const onLab = (fn) => listeners.push(fn);
const keyOf = () => `${state.coupon}|${state.code}`;
export const decisions = () => (state.dec[keyOf()] ||= {});

export function initLab(root) {
  if (!root) return;
  const stage = $('.lab-stage', root); const info = $('.fw-info', root); const list = $('.defect-list', root);
  const score = $('.fw-score', root); const result = $('.fw-result', root); const dataBox = $('.fw-data', root);
  const codeSel = $('.fw-code', root);
  codeSel.innerHTML = FW_CODES.map((k) => `<option value="${k}">${CODES[k].name}</option>`).join('');
  const viewer = createViewer(stage, {
    onSelect(a) { viewer.markFound(a.id); show(a.id); },
  }, { focusDist: 60 });
  let current = null;
  const cp = () => COUPONS[state.coupon];
  function load() {
    viewer.load(build(cp())); current = null;
    const c = cp();
    dataBox.innerHTML = `<b>${c.title}</b> · ${c.joint} · ${c.mat} · panjang ${c.len} mm · ${c.wps} · welder ${c.welder}${c.spec ? ` · <b>${c.spec}</b>` : ''}`;
    info.innerHTML = '<p class="muted" style="margin:0">Cari cacat di model (putar & zoom), klik untuk melihat hasil ukur, lalu putuskan.</p>';
    render();
  }
  function render() {
    const D = decisions(); const F = cp().findings;
    let right = 0; let n = 0;
    list.innerHTML = F.map((f, i) => {
      const x = D[f.id]; if (x) { n++; if (x.correct) right++; }
      return `<button type="button" class="defect-btn ${x ? 'found' : ''} ${current === f.id ? 'active' : ''}" data-id="${f.id}"><span class="num">${i + 1}</span><span><b>${DEFECT_NAMES[f.rule]}</b><br><small>${f.loc}</small></span>${x ? `<span class="dchip ${x.choice ? 'ok' : 'bad'}">${x.choice ? 'ACC' : 'REJ'}</span>` : '<span class="lock">🔍</span>'}</button>`;
    }).join('');
    score.textContent = `${state.coupon}: ${n}/${F.length} diputuskan`;
    if (n === F.length) {
      const all = right === F.length;
      const anyRej = F.some((f) => !evaluate(state.code, f.rule, f.p).ok);
      result.innerHTML = `<div class="callout ${all ? 'ok' : 'red'}"><span class="ico">${all ? '⚖️' : '📌'}</span><p><b class="tag">${right}/${F.length} keputusan benar</b>${all ? 'Semua tepat! ' : 'Cek lagi yang salah (klik item di daftar). '}Kesimpulan ${state.coupon} dengan ${CODES[state.code].short}: <b>${anyRej ? 'REJECT → NCR & repair' : 'ACCEPT'}</b>.</p></div>`;
      if (all) {
        award(`fwlab-${state.coupon}-${state.code}`, 30, `inspeksi ${state.coupon} (${CODES[state.code].short})`);
        const doneAll = Object.keys(COUPONS).every((k) => { const d = state.dec[`${k}|${state.code}`]; return d && COUPONS[k].findings.every((f) => d[f.id]?.correct); });
        if (doneAll) badge('hakim');
      }
    } else result.innerHTML = '';
    listeners.forEach((fn) => fn());
  }
  function show(id) {
    current = id;
    const f = cp().findings.find((x) => x.id === id);
    const x = decisions()[id];
    let body = `<h4>${DEFECT_NAMES[f.rule]}</h4><span class="iso">ISO 6520-1 no. ${ISO_NO[f.rule]}</span><dl><dt>Lokasi</dt><dd>${f.loc}</dd><dt>Hasil ukur</dt><dd><b>${f.meas}</b></dd></dl>`;
    if (x) {
      const r = evaluate(state.code, f.rule, f.p);
      body += `<div class="callout ${x.correct ? 'ok' : 'red'}" style="margin:12px 0 0"><span class="ico">${x.correct ? '✅' : '❌'}</span><p><b class="tag">Seharusnya ${r.ok ? 'ACCEPT' : 'REJECT'}</b>${r.limit}<br><span class="muted">${r.ref}</span>${r.note ? `<br><span class="muted">${r.note}</span>` : ''}</p></div>`;
    }
    body += '<div class="dec-btns"><button type="button" class="btn small ok-btn" data-v="1">✓ Accept</button><button type="button" class="btn small bad-btn" data-v="0">✗ Reject</button></div>';
    info.innerHTML = body;
    $$('.dec-btns button', info).forEach((b) => b.onclick = () => {
      const r = evaluate(state.code, f.rule, f.p); const choice = b.dataset.v === '1';
      decisions()[id] = { choice, correct: choice === r.ok };
      if (choice === r.ok) award(`fwdec-${keyOf()}-${id}`, 4, '', true); else toast('❌ Kurang tepat. Baca batasnya ya.', '', 1600);
      show(id); render();
    });
    render();
  }
  list.addEventListener('click', (e) => { const b = e.target.closest('.defect-btn'); if (b) viewer.select(b.dataset.id, false); });
  codeSel.addEventListener('change', () => { state.code = codeSel.value; current = null; info.innerHTML = '<p class="muted" style="margin:0">Acuan diganti. Keputusan dihitung ulang untuk acuan ini.</p>'; render(); });
  $$('[data-cp]', root).forEach((b) => b.addEventListener('click', () => {
    $$('[data-cp]', root).forEach((x) => x.setAttribute('aria-pressed', x === b));
    state.coupon = b.dataset.cp; load(); award(`cp-${b.dataset.cp}`, 3, '', true);
  }));
  $$('[data-lab]', root).forEach((t) => t.addEventListener('click', () => {
    if (t.dataset.lab === 'reset') return viewer.reset();
    const on = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', on); viewer.showAll(on);
  }));
  load();
}

// ---------------------------------------------------------
// Laporan VT fillet (otomatis dari keputusan di lab)
// ---------------------------------------------------------
export function initReport(root) {
  if (!root) return;
  const tbody = $('tbody', root); const head = $('.rep-head', root); const concl = $('.rep-concl', root);
  function render() {
    const cp = COUPONS[state.coupon]; const D = decisions();
    head.innerHTML = `<b>Benda uji:</b> ${cp.title} · <b>Sambungan:</b> ${cp.joint} · <b>Material:</b> ${cp.mat} · <b>WPS:</b> ${cp.wps} · <b>Welder:</b> ${cp.welder} · <b>Acuan:</b> ${CODES[state.code].name}`;
    tbody.innerHTML = cp.findings.map((f, i) => {
      const x = D[f.id]; const r = evaluate(state.code, f.rule, f.p);
      return `<tr><td>${i + 1}</td><td>${f.loc}</td><td>${DEFECT_NAMES[f.rule]} (${ISO_NO[f.rule]})</td><td>${f.meas}</td><td>${x ? r.limit : '<span class="muted">—</span>'}</td><td>${x ? `<b class="${x.choice ? 'good' : 'bad'}">${x.choice ? 'ACCEPT' : 'REJECT'}</b>` : '<span class="muted">belum</span>'}</td></tr>`;
    }).join('');
    const n = cp.findings.filter((f) => D[f.id]).length;
    const anyRej = cp.findings.some((f) => D[f.id] && !D[f.id].choice);
    concl.innerHTML = n < cp.findings.length
      ? `<span class="muted">Lengkapi dulu keputusan di Lab 3D (${n}/${cp.findings.length}).</span>`
      : `<b>Kesimpulan:</b> ${anyRej ? 'REJECT. Temuan yang ditolak dicatat di NCR, diperbaiki sesuai prosedur repair, lalu diinspeksi ulang.' : 'ACCEPT. Sambungan memenuhi acuan yang berlaku.'}`;
  }
  onLab(render);
  $('[data-print]', root)?.addEventListener('click', () => { award('fw-report', 20, 'laporan VT'); badge('reporter'); window.print(); });
  render();
}
