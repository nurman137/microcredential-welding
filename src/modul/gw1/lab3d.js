// =========================================================
// GW1 · Lab inspeksi 3D: 3 coupon butt (sisi muka & root) + laporan VT
// =========================================================
import { createViewer, makeButt } from '../../js/coupon3d.js';
import { evaluate, CODES, DEFECT_NAMES } from '../../js/rules.js';
import { award, badge, toast } from '../../js/xp.js';
import { $, $$ } from '../kit.js';

const FW_CODES = ['aws-s', 'aws-c', 'iso-B', 'iso-C', 'iso-D'];
const ISO_NO = { undercut: '5011', porosity: '2017', reinforcement: '502', underfill: '511', misalignment: '507', excesspen: '504', rootconcave: '515', ip: '4021', crack: '100', cratercrack: '104', arcstrike: '601' };
const POR = (d, n, cjpT, t) => ({ d, sum25: +(d * n).toFixed(1), sum300: +(d * n).toFixed(1), count100: n, count: n, s: t, groove: true, cjpT });

export const COUPONS = {
  'BW-21': {
    title: 'BW-21 · Single V, 12 mm', joint: 'Butt single V (CJP), lebar muka ±16 mm, tegak lurus tegangan tarik', mat: 'Pelat 12 mm, S355', len: 400, t: 12, W: 16, mis: 0.8,
    wps: 'WPS-G-21 Rev.0 (contoh) · SMAW 111 root + FCAW 136 · 1G', welder: 'W-31',
    findings: [
      { id: 'd1', rule: 'reinforcement', u0: 40, u1: 100, amount: 1.7, loc: '40–100 mm, muka las', meas: 'tinggi 3,4 mm, lebar muka 16 mm', p: { h: 3.4, b: 16 } },
      { id: 'd2', rule: 'misalignment', u: 4, loc: 'sepanjang sambungan', meas: 'hi-lo 0,8 mm (pelat 12 mm)', p: { h: 0.8, t: 12 } },
      { id: 'd3', rule: 'undercut', u0: 150, u1: 190, toe: 'L', loc: '150–190 mm, toe pelat kiri', meas: 'kedalaman 0,5 mm, panjang 40 mm', p: { t: 12, h: 0.5, len: 40, acc: 40, transverse: true } },
      { id: 'd4', rule: 'porosity', u0: 236, u1: 252, count: 2, loc: '236–252 mm, muka las', meas: '2 pori Ø 1,0 mm', p: POR(1, 2, true, 12) },
      { id: 'd5', rule: 'excesspen', u0: 300, u1: 340, amount: 2.6, loc: '300–340 mm, sisi ROOT (bawah)', meas: 'tonjolan root 3,6 mm, lebar root 5 mm', p: { h: 3.6, b: 5 } },
      { id: 'd6', rule: 'cratercrack', u: 392, loc: 'ujung kanan (±392 mm), kawah', meas: 'retak bintang ±2 mm', p: {} },
    ],
  },
  'BW-22': {
    title: 'BW-22 · Single V, 16 mm', joint: 'Butt single V (CJP), lebar muka ±22 mm, sejajar arah tegangan', mat: 'Pelat 16 mm, AH36', len: 400, t: 16, W: 22, mis: 0,
    wps: 'WPS-G-22 Rev.0 (contoh) · FCAW 136 dengan backing keramik · 1G', welder: 'W-33',
    findings: [
      { id: 'd1', rule: 'underfill', u0: 50, u1: 80, amount: 2.7, loc: '50–80 mm, muka las', meas: 'muka las 0,9 mm di bawah pelat, panjang 30 mm', p: { h: 0.9, t: 16, short: true } },
      { id: 'd2', rule: 'crack', u0: 160, u1: 176, dir: 'trans', loc: '±168 mm, melintang las', meas: 'retak melintang ±16 mm', p: {} },
      { id: 'd3', rule: 'arcstrike', u: 220, off: 30, loc: '±220 mm, pelat 30 mm dari toe', meas: 'bintik Ø ±5 mm', p: {} },
      { id: 'd4', rule: 'rootconcave', u0: 260, u1: 300, amount: 1.6, loc: '260–300 mm, sisi ROOT', meas: 'root cekung 0,6 mm', p: { h: 0.6, t: 16 } },
      { id: 'd5', rule: 'ip', u0: 330, u1: 360, loc: '330–360 mm, sisi ROOT', meas: 'root tidak tembus, dalam 0,8 mm, panjang 30 mm', p: { h: 0.8, t: 16, len: 30 } },
      { id: 'd6', rule: 'reinforcement', u0: 365, u1: 395, amount: 0.5, loc: '365–395 mm, muka las', meas: 'tinggi 2,2 mm, lebar muka 22 mm', p: { h: 2.2, b: 22 } },
    ],
  },
  'BW-23': {
    title: 'BW-23 · Single V, 10 mm', joint: 'Butt single V (CJP), lebar muka ±14 mm, sejajar arah tegangan', mat: 'Pelat 10 mm, S275', len: 320, t: 10, W: 14, mis: 1.6,
    wps: 'WPS-G-23 Rev.0 (contoh) · SMAW 111 · 1G', welder: 'W-35',
    findings: [
      { id: 'd1', rule: 'misalignment', u: 4, loc: 'sepanjang sambungan', meas: 'hi-lo 1,6 mm (pelat 10 mm)', p: { h: 1.6, t: 10 } },
      { id: 'd2', rule: 'undercut', u0: 60, u1: 95, toe: 'R', loc: '60–95 mm, toe pelat kanan', meas: 'kedalaman 0,9 mm, panjang 35 mm', p: { t: 10, h: 0.9, len: 35, acc: 35, transverse: false } },
      { id: 'd3', rule: 'porosity', u0: 150, u1: 172, count: 4, loc: '150–172 mm, muka las', meas: '4 pori dalam 25 mm, Ø terbesar 1,8 mm, Σ Ø 7,2 mm', p: POR(1.8, 4, false, 10) },
      { id: 'd4', rule: 'cratercrack', u: 312, loc: 'ujung kanan (±312 mm), kawah', meas: 'retak bintang ±3 mm', p: {} },
    ],
  },
};

function build(cp) {
  return ({ model }) => {
    const w = makeButt({ len: cp.len, t: cp.t, W: cp.W, mis: cp.mis, plateW: 110, root: true, seed: cp.len + cp.t,
      defects: cp.findings.map((f) => ({ id: f.id, kind: f.rule, u0: f.u0, u1: f.u1, u: f.u ?? (f.u0 + f.u1) / 2, amount: f.amount, count: f.count, toe: f.toe, dir: f.dir, off: f.off })) });
    w.group.position.x = -cp.len / 2; model.add(w.group);
    return { welds: [w], camera: { pos: [140, 180, 280], target: [0, 0, 0] }, maxDist: 900 };
  };
}

// keputusan disimpan per coupon & acuan, dipakai juga oleh laporan
export const state = { coupon: 'BW-21', code: 'aws-s', dec: {} };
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
      const anyRej = F.some((f) => evaluate(state.code, f.rule, f.p).ok === false);
      result.innerHTML = `<div class="callout ${all ? 'ok' : 'red'}"><span class="ico">${all ? '⚖️' : '📌'}</span><p><b class="tag">${right}/${F.length} keputusan benar</b>${all ? 'Semua tepat! ' : 'Cek lagi yang salah (klik item di daftar). '}Kesimpulan ${state.coupon} dengan ${CODES[state.code].short}: <b>${anyRej ? 'REJECT → NCR & repair' : 'ACCEPT'}</b>.</p></div>`;
      if (all) {
        award(`gwlab-${state.coupon}-${state.code}`, 30, `inspeksi ${state.coupon} (${CODES[state.code].short})`);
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
      body += `<div class="callout ${x.correct ? 'ok' : 'red'}" style="margin:12px 0 0"><span class="ico">${x.correct ? '✅' : '❌'}</span><p><b class="tag">${r.ok === null ? 'Cek spesifikasi proyek' : `Seharusnya ${r.ok ? 'ACCEPT' : 'REJECT'}`}</b>${r.limit}<br><span class="muted">${r.ref}</span>${r.note ? `<br><span class="muted">${r.note}</span>` : ''}</p></div>`;
    }
    body += '<div class="dec-btns"><button type="button" class="btn small ok-btn" data-v="1">✓ Accept</button><button type="button" class="btn small bad-btn" data-v="0">✗ Reject</button></div>';
    info.innerHTML = body;
    $$('.dec-btns button', info).forEach((b) => b.onclick = () => {
      const r = evaluate(state.code, f.rule, f.p); const choice = b.dataset.v === '1';
      decisions()[id] = { choice, correct: r.ok === null ? true : choice === r.ok };
      if (r.ok === null) toast('Acuan ini tidak memberi batas visual untuk temuan ini: ikuti spesifikasi proyek.', '', 2600);
      else if (choice === r.ok) award(`gwdec-${keyOf()}-${id}`, 4, '', true); else toast('❌ Kurang tepat. Baca batasnya ya.', '', 1600);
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
