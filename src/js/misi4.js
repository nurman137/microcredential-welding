// =========================================================
// MISI 4: Code dari seluruh dunia (ASME B31.3, ASME VIII, API 1104)
// =========================================================
import gsap from 'gsap';
import { CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { createViewer, makePipe, makeVessel, clockOf } from './coupon3d.js';
import { evaluate, CODES, DEFECT_NAMES, b313Reinf } from './rules.js';
import { award, badge, toast } from './xp.js';
import { initQuiz, initMatch } from './games.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fx = (v) => String(+(+v).toFixed(2)).replace('.', ',');

// ---------- rak buku ASME ----------
const BOOKS = {
  s1: ['Section I', 'Power Boilers', 'Ketel uap pembangkit (boiler).', 'bpvc'],
  s2: ['Section II', 'Materials', 'Spesifikasi material (SA-516, SA-106, dll.) dan consumable las (Part C, padanan AWS A5).', 'bpvc'],
  s5: ['Section V', 'Nondestructive Examination', 'Cara melakukan NDT (RT, UT, MT, PT, VT). Kriteria penerimaannya ada di section/code pemakainya.', 'bpvc'],
  s8: ['Section VIII', 'Pressure Vessels', 'Desain, fabrikasi, inspeksi bejana tekan. Div. 1 paling umum di fabrikasi.', 'bpvc'],
  s9: ['Section IX', 'Welding, Brazing & Fusing Qualifications', 'Kualifikasi WPS/PQR dan welder/operator. Dipakai oleh Section VIII, B31.3, B31.1, dll. Bukan berisi kriteria penerimaan visual.', 'bpvc'],
  b311: ['B31.1', 'Power Piping', 'Perpipaan pembangkit listrik.', 'b31'],
  b313: ['B31.3', 'Process Piping', 'Perpipaan proses: kilang, petrokimia, pabrik kimia, fasilitas offshore topside.', 'b31'],
  b314: ['B31.4', 'Liquid Pipelines', 'Pipeline transportasi cairan (minyak). Untuk pengelasan sering merujuk API 1104.', 'b31'],
  b318: ['B31.8', 'Gas Pipelines', 'Pipeline transmisi & distribusi gas. Untuk pengelasan sering merujuk API 1104.', 'b31'],
};
function initShelf(root) {
  if (!root) return;
  const shelf = $('.shelf', root); const out = $('.shelf-out', root); const seen = new Set();
  shelf.innerHTML = Object.entries(BOOKS).map(([k, b]) => `<button type="button" class="book ${b[3]}" data-k="${k}"><span>${b[0]}</span></button>`).join('');
  shelf.addEventListener('click', (e) => {
    const bt = e.target.closest('.book'); if (!bt) return;
    const b = BOOKS[bt.dataset.k]; seen.add(bt.dataset.k);
    $$('.book', shelf).forEach((x) => x.classList.toggle('active', x === bt)); bt.classList.add('seen');
    out.innerHTML = `<div class="card glow"><span class="chip ${b[3] === 'bpvc' ? 'p1' : 'p2'}">${b[3] === 'bpvc' ? 'ASME BPVC' : 'ASME B31 (piping)'}</span><h4 style="margin-top:8px">${b[0]} · ${b[1]}</h4><p>${b[2]}</p></div>`;
    gsap.from(out.firstElementChild, { y: 12, opacity: 0, duration: 0.3 });
    if (seen.size === Object.keys(BOOKS).length) award('shelf-all', 20, 'rak buku ASME');
  });
}

// ---------- kalkulator B31.3 ----------
function initB313Calc(root) {
  if (!root) return;
  const tw = $('[name="tw"]', root); const h = $('[name="rh"]', root); const out = $('.b313-out', root);
  const run = () => {
    const T = +tw.value; const H = +h.value; const lim = b313Reinf(T); const uc = Math.min(1, T / 4);
    $('output[data-for="tw"]', root).textContent = `${fx(T)} mm`; $('output[data-for="rh"]', root).textContent = `${fx(H)} mm`;
    const ok = H <= lim;
    out.innerHTML = `<div class="verdict-big ${ok ? 'ok' : 'bad'}">${ok ? 'ACCEPT' : 'REJECT'}</div>
      <p><b>Reinforcement / protrusion maks:</b> ${fx(lim)} mm (Tw ${fx(T)} mm)</p><p><b>Undercut maks:</b> ${fx(uc)} mm (yang lebih kecil dari 1 mm dan Tw/4)</p><p class="muted" style="font-size:.85rem">ASME B31.3 Tabel 341.3.2, Normal Fluid Service · verifikasi dengan edisi resmi</p>`;
  };
  root.addEventListener('input', () => { run(); award('b313calc', 10, 'kalkulator B31.3'); });
  run();
}

// ---------- data virtual coupon ----------
const PG01 = {
  title: 'PG-01 · girth weld pipa 6" (OD 168 mm), Tw 7,1 mm', codes: ['b313', 'api', 'iso-C'],
  ctx: 'Pipa proses carbon steel, las SMAW. Lebar cap 12 mm, lebar root 5 mm, reinforcement cap rata-rata 2,0 mm. Panjang keliling las ±528 mm.',
  findings: [
    { id: 'p1', kind: 'undercut', rule: 'undercut', pos: { a0: 2.45, a1: 2.85, toe: 'L' }, p: { h: 0.7, t: 7.1, len: 40, acc: 40, acc300: 40, weldLen: 528 }, meas: 'kedalaman 0,7 mm, panjang 40 mm' },
    { id: 'p2', kind: 'reinforcement', rule: 'reinforcement', pos: { a0: 3.3, a1: 3.9 }, vis: { amount: 1.8 }, p: { h: 3.4, t: 7.1, b: 12 }, meas: 'tinggi cap 3,4 mm' },
    { id: 'p3', kind: 'cratercrack', rule: 'cratercrack', pos: { a: 5.95 }, p: { len: 3 }, meas: 'retak bintang 3 mm di kawah (titik stop)' },
    { id: 'p4', kind: 'crack', rule: 'crack', pos: { a: 4.6 }, vis: { dir: 'trans' }, p: {}, meas: 'retak melintang ±8 mm' },
    { id: 'p5', kind: 'excesspen', rule: 'excesspen', pos: { a0: 3.65, a1: 4.05 }, vis: { amount: 1.8 }, p: { h: 2.8, t: 7.1, b: 5 }, meas: 'tonjolan root 2,8 mm, lebar root 5 mm', root: true },
    { id: 'p6', kind: 'rootconcave', rule: 'rootconcave', pos: { a0: 4.2, a1: 4.55 }, vis: { amount: 2.2 }, p: { h: 1.2, t: 7.1, rf: 2.0 }, meas: 'root cekung 1,2 mm (cap 2,0 mm)', root: true },
    { id: 'p7', kind: 'ip', rule: 'ip', pos: { a0: 4.7, a1: 5.05 }, p: { h: 0.9, t: 7.1, len: 30, acc150: 30, acc300: 30 }, meas: 'root tidak tembus, dalam 0,9 mm, panjang 30 mm', root: true },
  ],
};
const VN01 = {
  title: 'VN-01 · bejana tekan (shell 12 mm) dengan nozzle 6" (tebal 8 mm)', codes: ['asme8'],
  ctx: 'Seam memanjang = kategori A, seam melingkar = kategori B, las nozzle ke shell = kategori D. Kriteria visual UW-35.',
  findings: [
    { id: 'v1', seam: 'A', kind: 'undercut', rule: 'undercut', pos: { u0: 100, u1: 150, toe: 'R' }, p: { h: 1.0, t: 12 }, meas: 'kedalaman 1,0 mm, panjang 50 mm', where: 'seam memanjang (kat. A)' },
    { id: 'v2', seam: 'A', kind: 'reinforcement', rule: 'reinforcement', pos: { u0: -200, u1: -120 }, vis: { amount: 0.6 }, p: { h: 2.0, t: 12, seam: 'A' }, meas: 'reinforcement 2,0 mm', where: 'seam memanjang (kat. A)' },
    { id: 'v3', seam: 'B', kind: 'reinforcement', rule: 'reinforcement', pos: { a0: -0.32, a1: -0.12 }, vis: { amount: 3 }, p: { h: 4.5, t: 12, seam: 'B' }, meas: 'reinforcement 4,5 mm', where: 'seam melingkar (kat. B)' },
    { id: 'v4', seam: 'D', kind: 'overlap', rule: 'overlap', pos: { a0: 0.9, a1: 1.4 }, p: {}, meas: 'overlap di toe sisi shell, panjang ±40 mm', where: 'las nozzle (kat. D)' },
    { id: 'v5', seam: 'D', kind: 'crack', rule: 'crack', pos: { a0: 3.55, a1: 3.85 }, p: {}, meas: 'retak memanjang ±24 mm', where: 'las nozzle (kat. D)' },
    { id: 'v6', seam: 'D', kind: 'undercut', rule: 'undercut', pos: { a0: 4.9, a1: 5.5 }, p: { h: 0.5, t: 8 }, meas: 'kedalaman 0,5 mm di leher nozzle (tebal 8 mm)', where: 'las nozzle (kat. D)' },
  ],
};

function buildPipe() {
  return ({ model }) => {
    const w = makePipe({ R: 84, t: 7.1, W: 12, half: 150, defects: PG01.findings.map((f) => ({ id: f.id, kind: f.kind, ...f.pos, ...(f.vis || {}) })) });
    model.add(w.group);
    return { welds: [w], camera: { pos: [260, 210, 270], target: [0, 0, 0] }, maxDist: 800 };
  };
}
function buildVessel(labels) {
  return ({ model }) => {
    const w = makeVessel({ defects: VN01.findings.map((f) => ({ id: f.id, kind: f.kind, seam: f.seam, ...f.pos, ...(f.vis || {}) })) });
    model.add(w.group);
    const mk = (txt, p) => { const el = document.createElement('div'); el.className = 'label3d cat'; el.textContent = txt; const o = new CSS2DObject(el); o.position.copy(p); o.visible = false; model.add(o); labels.push(o); };
    mk('Kategori A · seam memanjang', w.seamL(320, 1).setY(w.seamL(320, 1).y + 30));
    mk('Kategori B · seam melingkar', w.seamC(0.45, 0.5).setY(w.seamC(0.45, 0.5).y + 30));
    mk('Kategori D · nozzle ke shell', w.nozP(Math.PI, 1).setY(w.nozP(Math.PI, 1).y + 60));
    return { welds: [w], camera: { pos: [520, 980, 760], target: [0, 600, 0] }, minDist: 40, maxDist: 2200 };
  };
}

// ---------- lab keputusan (dipakai PG-01 & VN-01) ----------
function initDecisionLab(root, data, build, key, opts = {}) {
  if (!root) return;
  const stage = $('.lab-stage', root); const panel = $('.lab-side', root);
  const dec = {}; let code = data.codes[0]; let active = null;
  const viewer = createViewer(stage, {
    onSelect(a) { active = a.id; viewer.markFound(a.id); render(); },
  }, { focusDist: 70 });
  viewer.load(build);
  function where(f) { return f.where || (f.pos.a !== undefined || f.pos.a0 !== undefined ? `posisi jam ${clockOf(f.pos.a ?? (f.pos.a0 + f.pos.a1) / 2)}${f.root ? ' · sisi root (dalam)' : ''}` : ''); }
  function render() {
    const f = data.findings.find((x) => x.id === active);
    let html = '';
    if (data.codes.length > 1) html += `<label class="muted" style="font-size:.8rem;font-weight:700">ACUAN YANG BERLAKU</label><select class="lab-code">${data.codes.map((c) => `<option value="${c}" ${c === code ? 'selected' : ''}>${CODES[c].name}</option>`).join('')}</select>`;
    else html += `<div class="cp-code" style="--c:${CODES[code].color}"><small>Acuan</small><b>${CODES[code].name}</b></div>`;
    if (opts.extra) html += opts.extra;
    if (f) {
      const r = evaluate(code, f.rule, f.p); const d = dec[`${code}:${f.id}`];
      html += `<div class="defect-info"><h4>${DEFECT_NAMES[f.rule]}</h4><dl><dt>Lokasi</dt><dd>${where(f)}</dd><dt>Hasil ukur</dt><dd><b>${f.meas}</b></dd></dl>`;
      if (r.ok === null) html += `<div class="callout fun" style="margin:12px 0 0"><span class="ico">🤔</span><p><b class="tag">Tidak diatur secara visual</b>${r.limit}. Bahan diskusi: siapa yang menentukan kriterianya di proyek?</p></div>`;
      else if (d === undefined) html += `<div class="dec-btns"><button type="button" class="btn small ok-btn" data-v="1">✓ Accept</button><button type="button" class="btn small bad-btn" data-v="0">✗ Reject</button></div>`;
      else html += `<div class="callout ${d === r.ok ? 'ok' : 'red'}" style="margin:12px 0 0"><span class="ico">${d === r.ok ? '✅' : '❌'}</span><p><b class="tag">Seharusnya ${r.ok ? 'ACCEPT' : 'REJECT'}</b>${r.limit}<br><span class="muted">${r.ref}</span>${r.note ? `<br><span class="muted">${r.note}</span>` : ''}</p></div>`;
      html += '</div>';
    } else html += `<p class="muted" style="margin:0">${data.ctx}</p>`;
    const scorable = data.findings.filter((x) => evaluate(code, x.rule, x.p).ok !== null);
    const done = scorable.filter((x) => dec[`${code}:${x.id}`] !== undefined);
    const right = done.filter((x) => dec[`${code}:${x.id}`] === evaluate(code, x.rule, x.p).ok);
    html += `<div class="cp-find"><span>⚖️ ${CODES[code].short}</span><b>${right.length}/${scorable.length}</b></div>`;
    html += `<div class="cp-list">${data.findings.map((x, i) => { const r = evaluate(code, x.rule, x.p); const d = dec[`${code}:${x.id}`]; return `<button type="button" class="defect-btn ${d !== undefined || r.ok === null ? 'found' : ''} ${active === x.id ? 'active' : ''}" data-id="${x.id}"><span class="num">${i + 1}</span><span><b>${DEFECT_NAMES[x.rule]}</b><br><small>${where(x)}</small></span>${r.ok === null ? '<span class="dchip na">N/A</span>' : d !== undefined ? `<span class="dchip ${d ? 'ok' : 'bad'}">${d ? 'ACC' : 'REJ'}</span>` : '<span class="lock">🔍</span>'}</button>`; }).join('')}</div>`;
    panel.innerHTML = html;
    $('.lab-code', panel)?.addEventListener('change', (e) => { code = e.target.value; render(); });
    $$('[data-v]', panel).forEach((b) => b.onclick = () => {
      const r = evaluate(code, f.rule, f.p); const v = b.dataset.v === '1';
      dec[`${code}:${f.id}`] = v;
      if (v === r.ok) award(`${key}-${code}-${f.id}`, 8, ''); else toast('❌ Kurang tepat', '', 1300);
      render();
      const allRight = scorable.every((x) => dec[`${code}:${x.id}`] === evaluate(code, x.rule, x.p).ok);
      if (allRight) { award(`${key}-${code}-all`, 30, `${data.title.split(' · ')[0]} benar semua (${CODES[code].short})`); if (opts.badge) badge(opts.badge); }
    });
    $$('.cp-list [data-id]', panel).forEach((b) => b.onclick = () => { active = b.dataset.id; viewer.select(b.dataset.id, false); render(); });
    $('[data-cat]', panel)?.addEventListener('click', (e) => { const on = e.target.getAttribute('aria-pressed') !== 'true'; e.target.setAttribute('aria-pressed', on); opts.onCat?.(on); });
  }
  render();
  return viewer;
}

// ---------- satu cacat, lima nasib ----------
const NASIB5 = [
  { t: 'Undercut 0,7 mm · tebal 7,1 mm · panjang 40 mm per 300 mm · las melingkar', d: 'undercut', p: { h: 0.7, t: 7.1, len: 40, acc: 40, acc300: 40, weldLen: 528 } },
  { t: 'Reinforcement 3,2 mm · tebal 12 mm · lebar muka 14 mm · seam melingkar (kat. B)', d: 'reinforcement', p: { h: 3.2, t: 12, b: 14, seam: 'B' } },
  { t: 'Crater crack 3 mm di titik stop', d: 'cratercrack', p: { len: 3 } },
  { t: 'Undercut 0,4 mm · tebal 5,5 mm · panjang 100 mm', d: 'undercut', p: { h: 0.4, t: 5.5, len: 100, acc: 100, acc300: 100, weldLen: 528 } },
];
function initNasib5(root) {
  if (!root) return;
  const order = ['aws-s', 'iso-C', 'b313', 'asme8', 'api'];
  const chips = $('.nasib-chips', root); const grid = $('.nasib-grid', root); const seen = new Set();
  chips.innerHTML = NASIB5.map((n, i) => `<button type="button" class="toggle" data-i="${i}">Kasus ${i + 1}</button>`).join('');
  const show = (i) => {
    const n = NASIB5[i]; seen.add(i);
    $$('[data-i]', chips).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.i === i));
    $('.nasib-case', root).innerHTML = `<b>Kasus:</b> ${n.t}`;
    grid.innerHTML = order.map((c) => {
      const r = evaluate(c, n.d, n.p); const cls = r.ok === true ? 'ok' : r.ok === false ? 'bad' : 'na';
      return `<div class="nasib-card ${cls}" style="--c:${CODES[c].color}"><span class="nc-code">${CODES[c].short}</span><span class="stamp-v">${r.ok === true ? 'ACCEPT' : r.ok === false ? 'REJECT' : 'CEK'}</span><small>${r.limit}</small></div>`;
    }).join('');
    gsap.from($$('.nasib-card', grid), { rotateY: 90, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'back.out(1.6)' });
    if (seen.size === NASIB5.length) award('nasib5-all', 20, 'satu cacat, lima nasib');
  };
  chips.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) show(+b.dataset.i); });
  show(0);
}

// ---------- kuis ----------
export const QUIZ4 = [
  { q: 'ASME Section IX berisi…', o: ['Kriteria visual las pipa', 'Kualifikasi prosedur las (WPS/PQR) dan welder', 'Desain bejana tekan', 'Spesifikasi pipa'], a: 1, why: 'Section IX = kualifikasi. Kriteria penerimaan ada di code konstruksinya (VIII, B31.3, dll.).' },
  { q: 'Perpipaan proses di kilang atau fasilitas offshore topside umumnya memakai…', o: ['ASME B31.3', 'ASME B31.1', 'API 650', 'AWS D1.1'], a: 0, why: 'B31.3 = Process Piping.' },
  { q: 'Pada ASME B31.3 Normal Fluid Service, Tw = 7,1 mm. Batas undercut adalah…', o: ['0,5 mm', '1 mm', '1,8 mm', '0,25 mm'], a: 1, why: 'Yang lebih kecil dari 1 mm dan Tw/4 (1,78 mm) → 1 mm.' },
  { q: 'Pada B31.3 Normal Fluid Service, Tw = 7,1 mm. Tinggi reinforcement maksimum…', o: ['1,5 mm', '3 mm', '4 mm', '5 mm'], a: 1, why: 'Tw 6–13 mm → 3 mm.' },
  { q: 'Pada bejana tekan ASME VIII, las nozzle ke shell termasuk kategori…', o: ['A', 'B', 'C', 'D'], a: 3, why: 'Kategori D = sambungan nozzle/komunikasi ke shell atau head.' },
  { q: 'ASME VIII UW-35: batas undercut untuk shell 12 mm adalah…', o: ['1,2 mm', '0,8 mm', '0,5 mm', '2 mm'], a: 1, why: 'Yang lebih kecil dari 0,8 mm dan 10% t (1,2 mm) → 0,8 mm.' },
  { q: 'API 1104 terutama dipakai untuk…', o: ['Struktur gedung', 'Pengelasan pipeline dan fasilitas terkait', 'Bejana tekan', 'Kapal'], a: 1, why: 'API 1104: Welding of Pipelines and Related Facilities.' },
  { q: 'Salah satu uji khas kualifikasi prosedur & welder di API 1104 yang tidak ada di ASME IX adalah…', o: ['Tensile', 'Nick-break test', 'Hardness', 'Charpy'], a: 1, why: 'Nick-break = patahkan spesimen untuk melihat permukaan patahan (porositas, slag, fusi).' },
  { q: 'Menurut API 1104, crater crack dangkal 3 mm…', o: ['Selalu ditolak', 'Masih dapat diterima (≤ 4 mm)', 'Harus di-RT', 'Tidak diatur'], a: 1, why: 'Crater/star crack dangkal ≤ 4 mm masih diterima di API 1104, beda dengan AWS/ASME.' },
  { q: 'Mana yang BENAR tentang WPS prakualifikasi (prequalified)?', o: ['Ada di AWS D1.1; ASME IX dan API 1104 umumnya mensyaratkan uji kualifikasi prosedur', 'Ada di semua code', 'Hanya di API 1104', 'Tidak ada di code mana pun'], a: 0, why: 'AWS D1.1 punya prequalified WPS; ASME IX & API 1104 mensyaratkan PQR (ASME IX juga mengenal SWPS dari AWS B2.1).' },
];

export function initMisi4(has3d = true) {
  initShelf($('#shelf'));
  initB313Calc($('#b313calc'));
  initNasib5($('#nasib5'));
  initMatch($('#match4'), { key: 'match4', badge: 'multicode' });
  initQuiz($('#quiz4'), QUIZ4, { key: 'quiz4-pass', badge: 'globalcode', title: 'Global Code Reader', mission: 'Misi 4 selesai · Global Code Reader' });
  if (!has3d) return;
  initDecisionLab($('#lab-pg01'), PG01, buildPipe(), 'pg01', { badge: 'pipa' });
  const labels = [];
  initDecisionLab($('#lab-vn01'), VN01, buildVessel(labels), 'vn01', {
    badge: 'vessel',
    extra: '<button class="toggle" type="button" data-cat aria-pressed="false">🏷️ Tampilkan kategori sambungan</button>',
    onCat(on) { labels.forEach((o) => { o.visible = on; }); if (on) award('vn-cat', 5, ''); },
  });
}
