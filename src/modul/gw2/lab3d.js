// =========================================================
// GW2 · Lab inspeksi 3D: 3 coupon girth weld pipa (cap & root) + laporan VT
// =========================================================
import { createViewer, makePipe } from '../../js/coupon3d.js';
import { evaluate, CODES, DEFECT_NAMES } from '../../js/rules.js';
import { award, badge, toast } from '../../js/xp.js';
import { $, $$ } from '../kit.js';

const FW_CODES = ['b313', 'api', 'iso-B', 'iso-C', 'iso-D'];
const ISO_NO = { undercut: '5011', porosity: '2017', reinforcement: '502', excesspen: '504', rootconcave: '515', ip: '4021', crack: '100', cratercrack: '104' };
const A = (h) => (h / 12) * 2 * Math.PI; // posisi jam → sudut (0 = jam 12)
const POR = (d, n, t) => ({ d, sum25: +(d * n).toFixed(1), sum300: +(d * n).toFixed(1), count100: n, count: n, s: t, groove: true, cjpT: true });

export const COUPONS = {
  'PG-21': {
    title: 'PG-21 · NPS 6 Sch 40', joint: 'Girth weld pipa OD 168 mm, Tw 7,1 mm, lebar cap ±12 mm, posisi 5G', mat: 'Pipa A106 Gr. B', R: 84, t: 7.1, len: 528,
    wps: 'WPS-P-21 Rev.0 (contoh) · GTAW root + SMAW · 5G uphill', welder: 'W-41',
    findings: [
      { id: 'd1', rule: 'undercut', a0: A(4.8), a1: A(5.2), loc: 'cap, jam 5', meas: 'kedalaman 0,9 mm, panjang 40 mm', p: { t: 7.1, h: 0.9, len: 40, acc: 40, acc300: 40, weldLen: 528 } },
      { id: 'd2', rule: 'reinforcement', a0: A(6.8), a1: A(7.6), amount: 1.2, loc: 'cap, jam 7', meas: 'tinggi cap 2,8 mm, lebar 12 mm', p: { h: 2.8, b: 12, t: 7.1 } },
      { id: 'd3', rule: 'porosity', a0: A(8.8), a1: A(9.2), count: 3, loc: 'cap, jam 9', meas: '3 pori, Ø terbesar 1,2 mm', p: POR(1.2, 3, 7.1) },
      { id: 'd4', rule: 'cratercrack', a: A(11.2), loc: 'cap, jam 11 (stop terakhir)', meas: 'retak bintang di kawah ±3 mm', p: { len: 3 } },
      { id: 'd5', rule: 'excesspen', a0: A(7.1), a1: A(7.6), amount: 1.4, loc: 'ROOT (dalam), jam 7', meas: 'tonjolan root 2,4 mm, lebar root 5 mm', p: { h: 2.4, b: 5, t: 7.1 } },
      { id: 'd6', rule: 'ip', a0: A(8.3), a1: A(8.6), loc: 'ROOT (dalam), jam 8', meas: 'root tidak tembus, dalam 0,6 mm, panjang 30 mm', p: { h: 0.6, len: 30, acc150: 30, acc300: 30, t: 7.1 } },
    ],
  },
  'PG-22': {
    title: 'PG-22 · Pipeline OD 219', joint: 'Girth weld pipeline OD 219 mm, t 8,2 mm, posisi 5G downhill', mat: 'Pipa API 5L X52', R: 110, t: 8.2, len: 690,
    wps: 'WPS-PL-22 Rev.0 (contoh) · SMAW selulosa downhill', welder: 'W-43',
    findings: [
      { id: 'd1', rule: 'undercut', a0: A(5.0), a1: A(5.3), loc: 'cap, jam 5', meas: 'kedalaman 0,4 mm, panjang 35 mm', p: { t: 8.2, h: 0.4, len: 35, acc: 35, acc300: 35, weldLen: 690 } },
      { id: 'd2', rule: 'crack', a0: A(7.9), a1: A(8.1), dir: 'trans', loc: 'cap, jam 8, melintang', meas: 'retak melintang ±10 mm', p: {} },
      { id: 'd3', rule: 'reinforcement', a0: A(9.6), a1: A(10.4), amount: 0.4, loc: 'cap, jam 10', meas: 'tinggi crown 2,0 mm, lebar 12 mm', p: { h: 2.0, b: 12, t: 8.2 } },
      { id: 'd4', rule: 'rootconcave', a0: A(5.8), a1: A(6.3), amount: 1.8, loc: 'ROOT (dalam), jam 6', meas: 'root cekung 0,8 mm; tinggi cap di lokasi itu 1,6 mm', p: { h: 0.8, rf: 1.6, t: 8.2 } },
      { id: 'd5', rule: 'ip', a0: A(8.9), a1: A(9.1), loc: 'ROOT (dalam), jam 9', meas: 'root tidak tembus, dalam 0,5 mm, panjang 20 mm', p: { h: 0.5, len: 20, acc150: 20, acc300: 20, t: 8.2 } },
    ],
  },
  'PG-23': {
    title: 'PG-23 · NPS 4, ISO', joint: 'Girth weld pipa OD 114 mm, s = 6 mm, posisi 6G', mat: 'Pipa P235GH', R: 57, t: 6.0, len: 358,
    wps: 'WPS-P-23 Rev.0 (contoh) · GTAW 141 · 6G', welder: 'W-45',
    findings: [
      { id: 'd1', rule: 'porosity', a0: A(5.2), a1: A(5.6), count: 2, loc: 'cap, jam 5', meas: '2 pori, Ø terbesar 1,5 mm', p: POR(1.5, 2, 6) },
      { id: 'd2', rule: 'undercut', a0: A(7.8), a1: A(8.3), loc: 'cap, jam 8', meas: 'kedalaman 0,4 mm, panjang 30 mm', p: { t: 6, h: 0.4, len: 30, acc: 30, acc300: 30, weldLen: 358 } },
      { id: 'd3', rule: 'excesspen', a0: A(6.5), a1: A(7.0), amount: 2.2, loc: 'ROOT (dalam), jam 6–7', meas: 'tonjolan root 3,2 mm, lebar root 4 mm', p: { h: 3.2, b: 4, t: 6 } },
      { id: 'd4', rule: 'cratercrack', a: A(10.5), loc: 'cap, jam 10–11', meas: 'retak bintang di kawah ±2 mm', p: { len: 2 } },
    ],
  },
};

function build(cp) {
  return ({ model }) => {
    const w = makePipe({ R: cp.R, t: cp.t, W: 12, half: Math.max(120, cp.R * 1.6), seed: cp.R,
      defects: cp.findings.map((f) => ({ id: f.id, kind: f.rule, a0: f.a0, a1: f.a1, a: f.a ?? (f.a0 + f.a1) / 2, amount: f.amount, count: f.count, dir: f.dir || 'trans' })) });
    model.add(w.group);
    const k = cp.R / 84;
    return { welds: [w], camera: { pos: [260 * k, 200 * k, 260 * k], target: [0, 0, 0] }, maxDist: 900 };
  };
}

// keputusan disimpan per coupon & acuan, dipakai juga oleh laporan
export const state = { coupon: 'PG-21', code: 'b313', dec: {} };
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
        award(`gw2lab-${state.coupon}-${state.code}`, 30, `inspeksi ${state.coupon} (${CODES[state.code].short})`);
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
      else if (choice === r.ok) award(`gw2dec-${keyOf()}-${id}`, 4, '', true); else toast('❌ Kurang tepat. Baca batasnya ya.', '', 1600);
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
