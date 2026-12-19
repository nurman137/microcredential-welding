// Aktivitas Misi 3: Acceptance Criteria (Lolos atau Reject?)
import gsap from 'gsap';
import { award, badge, toast } from './xp.js';
import { initQuiz, initSwipe } from './games.js';
import { evaluate, CODES, DEFECT_NAMES, FW07, BW02 } from './rules.js';
import { createLab, DEFECTS, DEFECTS_BW } from './weld3d.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = (v) => String(+(+v).toFixed(2)).replace('.', ',');
const VERD = (ok) => (ok === true ? ['ACCEPT', 'ok'] : ok === false ? ['REJECT', 'bad'] : ['CEK RULES', 'na']);

// ---------- Hook: undercut 0,8 mm lolos? ----------
function initPoll(root) {
  if (!root) return;
  const out = $('.poll-out', root);
  $$('[data-poll]', root).forEach((b) => b.addEventListener('click', () => {
    const p = { h: 0.8, t: 10, len: 30, acc: 30 };
    const rows = ['aws-s', 'aws-c', 'iso-B', 'iso-C', 'iso-D'].map((c) => {
      const r = evaluate(c, 'undercut', c === 'aws-c' ? { ...p, transverse: true } : p);
      const [v, cls] = VERD(r.ok);
      return `<div class="mini-v ${cls}"><b>${CODES[c].short}</b><span>${v}</span><small>${r.limit}</small></div>`;
    }).join('');
    out.innerHTML = `<div class="callout fun"><span class="ico">🤯</span><p><b class="tag">Jawabannya: TERGANTUNG!</b>Kamu pilih <b>${b.dataset.poll}</b>. Padahal undercut 0,8 mm di plat 10 mm hasilnya beda-beda tergantung code &amp; level yang berlaku:</p></div><div class="mini-grid">${rows}</div>`;
    gsap.from($$('.mini-v', out), { y: 20, opacity: 0, stagger: 0.12, duration: 0.4 });
    award('poll', 5, '');
  }));
}

// ---------- Simulator ukur undercut (bridge cam gauge) ----------
const UC_ROUNDS = [
  { D: 0.6, acc: 120, ctx: 'AWS D1.1 statis · web 10 mm · undercut sepanjang 120 mm' },
  { D: 1.4, acc: 80, ctx: 'AWS D1.1 statis · web 10 mm · akumulasi undercut 80 mm dalam 300 mm' },
  { D: 1.6, acc: 40, ctx: 'AWS D1.1 statis · web 10 mm · akumulasi undercut 40 mm dalam 300 mm' },
];
function initUndercutSim(root) {
  if (!root) return;
  const S = 40; const Y0 = 150; const X0 = 205; // skala 40 px/mm
  const svg = $('svg', root); const slider = $('input', root); const read = $('.sim-read', root);
  const ctx = $('.sim-ctx', root); const fb = $('.sim-fb', root); const dec = $('.sim-dec', root);
  const pointer = $('#uc-pointer', svg); const groove = $('#uc-groove', svg); const tipDot = $('#uc-tip', svg);
  let r = 0; let D = 0; let locked = false; let correct = 0;
  function setRound() {
    const R = UC_ROUNDS[r]; D = R.D; locked = false;
    groove.setAttribute('d', `M${X0 - 30} ${Y0} Q ${X0} ${Y0 + D * S * 2} ${X0 + 30} ${Y0} Z`);
    ctx.innerHTML = `<b>Ronde ${r + 1}/${UC_ROUNDS.length}</b> · ${R.ctx}`;
    slider.value = 0; slider.disabled = false; update();
    fb.innerHTML = 'Geser slider untuk menurunkan jarum gauge sampai menyentuh dasar undercut.';
    dec.hidden = true;
  }
  function update() {
    const v = Math.min(+slider.value, D);
    const y = Y0 + v * S;
    pointer.setAttribute('y2', y); tipDot.setAttribute('cy', y);
    read.textContent = `${fmt(v)} mm`;
    const touch = +slider.value >= D - 0.001;
    tipDot.setAttribute('fill', touch ? '#3ddc97' : '#ff7a1a');
    if (touch && !locked) {
      locked = true;
      fb.innerHTML = `✅ Jarum mentok di dasar: kedalaman undercut <b>${fmt(D)} mm</b>. Sekarang putuskan menurut AWS D1.1 statis:`;
      dec.hidden = false;
    }
  }
  slider.addEventListener('input', update);
  $$('button', dec).forEach((b) => b.addEventListener('click', () => {
    const R = UC_ROUNDS[r];
    const res = evaluate('aws-s', 'undercut', { h: D, t: 10, acc: R.acc });
    const choice = b.dataset.v === 'acc';
    const ok = choice === res.ok;
    if (ok) correct++;
    fb.innerHTML = `${ok ? '✅ Betul!' : '❌ Kurang tepat.'} Hasil: <b>${res.ok ? 'ACCEPT' : 'REJECT'}</b>. Batas: ${res.limit}. ${res.note || ''} <span class="muted">(${res.ref})</span>`;
    dec.hidden = true; slider.disabled = true;
    if (r < UC_ROUNDS.length - 1) {
      const nx = document.createElement('button'); nx.className = 'btn small'; nx.type = 'button'; nx.textContent = 'Ronde berikutnya →'; nx.style.marginTop = '10px';
      nx.onclick = () => { r++; setRound(); };
      fb.appendChild(document.createElement('br')); fb.appendChild(nx);
    } else {
      fb.innerHTML += `<br><b>Selesai: ${correct}/${UC_ROUNDS.length} benar.</b>`;
      award('sim-uc', 20, 'simulasi undercut');
      root.dataset.done = '1'; checkSims();
    }
  }));
  setRound();
}

// ---------- Simulator fillet gauge (ukuran kaki) ----------
const FG_ROUNDS = [
  { L: 10, act: 8, pct: 5, ctx: 'Gambar: fillet 10 mm. Bagian yang diukur panjangnya 15 mm dari 300 mm (5%).' },
  { L: 6, act: 3, pct: 4, ctx: 'Gambar: fillet 6 mm. Bagian yang diukur panjangnya 12 mm dari 300 mm (4%).' },
];
function initFilletSim(root) {
  if (!root) return;
  const S = 12; const RX = 140; const RY = 190;
  const weld = $('#fg-weld', root); const gauge = $('#fg-gauge', root);
  const ctx = $('.sim-ctx', root); const fb = $('.sim-fb', root); const dec = $('.sim-dec', root);
  const leaves = $('.leaf-row', root);
  let r = 0; let found = false; let correct = 0;
  function setRound() {
    const R = FG_ROUNDS[r]; found = false;
    weld.setAttribute('d', `M${RX} ${RY} L${RX + R.act * S} ${RY} Q ${RX + R.act * S * 0.55} ${RY - R.act * S * 0.55} ${RX} ${RY - R.act * S} Z`);
    gauge.setAttribute('d', '');
    ctx.innerHTML = `<b>Ronde ${r + 1}/${FG_ROUNDS.length}</b> · ${R.ctx}`;
    fb.textContent = 'Pilih daun gauge (leaf) yang pas dengan kaki las.';
    dec.hidden = true;
    leaves.innerHTML = [3, 4, 5, 6, 8, 10, 12].map((s) => `<button type="button" class="toggle" data-s="${s}">${s} mm</button>`).join('');
  }
  leaves.addEventListener('click', (e) => {
    const b = e.target.closest('[data-s]'); if (!b || found) return;
    const s = +b.dataset.s; const R = FG_ROUNDS[r];
    $$('[data-s]', leaves).forEach((x) => x.setAttribute('aria-pressed', x === b));
    gauge.setAttribute('d', `M${RX} ${RY} L${RX + s * S} ${RY} L${RX} ${RY - s * S} Z`);
    if (s === R.act) {
      found = true;
      fb.innerHTML = `✅ Pas! Gauge menyentuh kedua toe. Ukuran aktual <b>${R.act} mm</b>, kurang <b>${R.L - R.act} mm</b> dari gambar (${R.L} mm). Diterima menurut AWS D1.1?`;
      dec.hidden = false;
    } else if (s > R.act) fb.innerHTML = '↔️ Gauge kebesaran: ada celah antara gauge dan toe las. Coba yang lebih kecil.';
    else fb.innerHTML = '↔️ Gauge kekecilan: las lebih besar dari gauge. Coba yang lebih besar.';
  });
  $$('button', dec).forEach((b) => b.addEventListener('click', () => {
    const R = FG_ROUNDS[r];
    const res = evaluate('aws-s', 'undersize', { L: R.L, actual: R.act, pctLen: R.pct });
    const ok = (b.dataset.v === 'acc') === res.ok; if (ok) correct++;
    fb.innerHTML = `${ok ? '✅ Betul!' : '❌ Kurang tepat.'} Hasil: <b>${res.ok ? 'ACCEPT' : 'REJECT'}</b>. ${res.limit}. <span class="muted">(${res.ref})</span>`;
    dec.hidden = true;
    if (r < FG_ROUNDS.length - 1) {
      const nx = document.createElement('button'); nx.className = 'btn small'; nx.type = 'button'; nx.textContent = 'Ronde berikutnya →'; nx.style.marginTop = '10px';
      nx.onclick = () => { r++; setRound(); };
      fb.appendChild(document.createElement('br')); fb.appendChild(nx);
    } else {
      fb.innerHTML += `<br><b>Selesai: ${correct}/${FG_ROUNDS.length} benar.</b>`;
      award('sim-fg', 20, 'simulasi fillet gauge');
      root.dataset.done = '1'; checkSims();
    }
  }));
  setRound();
}
function checkSims() {
  if ($$('.sim[data-done="1"]').length >= 2) badge('ukur');
}

// ---------- Pemeriksa undercut AWS ----------
function initAwsChecker(root) {
  if (!root) return;
  const f = (n) => $(`[name="${n}"]`, root);
  const out = $('.chk-out', root);
  function run() {
    const load = $('[name="load"]:checked', root).value;
    $('.only-c', root).hidden = load !== 'c';
    $('.only-s', root).hidden = load !== 's';
    $$('output', root).forEach((o) => { const i = f(o.dataset.for); o.textContent = `${fmt(i.value)} mm`; });
    const res = evaluate(load === 's' ? 'aws-s' : 'aws-c', 'undercut', { t: +f('t').value, h: +f('h').value, acc: +f('acc').value, transverse: f('tr').checked });
    const [v, cls] = VERD(res.ok);
    out.innerHTML = `<div class="verdict-big ${cls}">${v}</div><p><b>Batas:</b> ${res.limit}</p>${res.note ? `<p class="muted">${res.note}</p>` : ''}<p class="muted" style="font-size:.85rem">${res.ref}</p>`;
    award('chk-aws', 10, 'pemeriksa undercut AWS');
  }
  root.addEventListener('input', run);
  run();
}

// ---------- Kalkulator ISO 5817 ----------
const ISO_CFG = {
  undercut: { name: 'Undercut', p1: ['t', 'Tebal material t', 3.5, 40, 0.5, 10], p2: ['h', 'Kedalaman terukur h', 0, 2, 0.05, 0.8] },
  convexity: { name: 'Convexity berlebih (fillet)', p1: ['b', 'Lebar muka las b', 4, 30, 1, 14], p2: ['h', 'Convexity terukur h', 0, 6, 0.1, 3] },
  porosity: { name: 'Pori permukaan', p1: ['a', 'Throat fillet a', 3, 15, 0.5, 7], p2: ['d', 'Diameter pori terbesar d', 0.2, 4, 0.1, 1.5] },
  overlap: { name: 'Overlap', p1: ['b', 'Lebar muka las b', 4, 30, 1, 14], p2: ['h', 'Tinggi overlap h', 0, 5, 0.1, 1.5] },
  reinforcement: { name: 'Reinforcement berlebih (butt)', p1: ['b', 'Lebar muka las b', 4, 40, 1, 16], p2: ['h', 'Tinggi reinforcement h', 0, 8, 0.1, 3] },
};
function initIsoCalc(root) {
  if (!root) return;
  const sel = $('select', root); const params = $('.iso-params', root); const out = $('.iso-out', root);
  sel.innerHTML = Object.entries(ISO_CFG).map(([k, c]) => `<option value="${k}">${c.name}</option>`).join('');
  function build() {
    const c = ISO_CFG[sel.value];
    params.innerHTML = [c.p1, c.p2].map(([n, lab, min, max, st, v]) => `<div class="slider-row"><label>${lab} <output>${fmt(v)} mm</output></label><input type="range" name="${n}" min="${min}" max="${max}" step="${st}" value="${v}"></div>`).join('');
    run();
  }
  function run() {
    const c = ISO_CFG[sel.value];
    const p = {};
    $$('input', params).forEach((i) => { p[i.name] = +i.value; i.previousElementSibling.querySelector('output').textContent = `${fmt(i.value)} mm`; });
    const meas = p[c.p2[0]];
    out.innerHTML = ['B', 'C', 'D'].map((l) => {
      const r = evaluate(`iso-${l}`, sel.value, p);
      const [v, cls] = VERD(r.ok);
      return `<div class="iso-row ${cls}"><span class="lvl-tag">${l}</span><div><b>${v}</b><small>${r.limit}</small></div></div>`;
    }).join('') + `<p class="muted" style="font-size:.85rem;margin-top:8px">Nilai terukur: ${fmt(meas)} mm · ${evaluate('iso-B', sel.value, p).ref}</p>`;
  }
  sel.addEventListener('change', () => { build(); award('iso-calc', 10, 'kalkulator ISO 5817'); });
  params.addEventListener('input', run);
  build();
}

// ---------- Satu cacat, beda nasib ----------
const NASIB = [
  { t: 'Undercut 0,8 mm · web 10 mm · panjang 30 mm · las tegak lurus tegangan tarik (anggota utama)', d: 'undercut', p: { h: 0.8, t: 10, len: 30, acc: 30, transverse: true } },
  { t: 'Undercut 1,5 mm · plat 20 mm · akumulasi 40 mm per 300 mm · las memanjang', d: 'undercut', p: { h: 1.5, t: 20, acc: 40, transverse: false } },
  { t: 'Pori permukaan Ø 1,8 mm · 6 pori dalam 25 mm (Σ 6,9 mm) · fillet a = 7 mm', d: 'porosity', p: { d: 1.8, sum25: 6.9, sum300: 6.9, count100: 6, a: 7 } },
  { t: 'Convexity 4 mm · fillet lebar muka 14 mm', d: 'convexity', p: { h: 4, b: 14 } },
  { t: 'Overlap 1,5 mm · fillet lebar muka 14 mm', d: 'overlap', p: { h: 1.5, b: 14 } },
  { t: 'Crack memanjang 3 mm di muka las', d: 'crack', p: {} },
];
function initNasib(root) {
  if (!root) return;
  const chips = $('.nasib-chips', root); const grid = $('.nasib-grid', root);
  const order = ['aws-s', 'aws-c', 'iso-B', 'iso-C', 'iso-D', 'bki'];
  const seen = new Set();
  chips.innerHTML = NASIB.map((n, i) => `<button type="button" class="toggle" data-i="${i}">${DEFECT_NAMES[n.d].split(' (')[0]} #${i + 1}</button>`).join('');
  function show(i) {
    const n = NASIB[i]; seen.add(i);
    $$('[data-i]', chips).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.i === i));
    $('.nasib-case', root).innerHTML = `<b>Kasus:</b> ${n.t}`;
    grid.innerHTML = order.map((c) => {
      const r = evaluate(c, n.d, n.p); const [v, cls] = VERD(r.ok);
      return `<div class="nasib-card ${cls}" style="--c:${CODES[c].color}"><span class="nc-code">${CODES[c].short}</span><span class="stamp-v">${v}</span><small>${r.limit}</small></div>`;
    }).join('');
    gsap.from($$('.nasib-card', grid), { rotateY: 90, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'back.out(1.6)' });
    if (seen.size === NASIB.length) award('nasib-all', 20, 'Satu cacat, beda nasib');
  }
  chips.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) show(+b.dataset.i); });
  show(0);
}

// ---------- Lab 3D: inspeksi FW-07 & BW-02 ----------
const SPEC = {
  fw07: { data: FW07, list: DEFECTS, label: 'FW-07', joint: 'FW-07 (T-joint fillet)', wps: 'WPS-FW-012 Rev. 1', welder: 'W-23', stage: '#lab3-stage' },
  bw02: { data: BW02, list: DEFECTS_BW, label: 'BW-02', joint: BW02.joint, wps: BW02.wps, welder: BW02.welder, stage: '#lab3-stage-bw' },
};
let spec = 'fw07';
const decisionsBy = { fw07: {}, bw02: {} };
const dec = () => decisionsBy[spec];
const cur = () => SPEC[spec];
let labCode = 'aws-s';
const reportListeners = [];
function initLab3() {
  if (!$('#lab3-stage')) return;
  const info = $('#lab3-info'); const list = $('#lab3-list'); const score = $('#lab3-score'); const sel = $('#lab3-code');
  const infoBox = $('#fw07-info');
  sel.innerHTML = Object.entries(CODES).map(([k, c]) => `<option value="${k}">${c.name}</option>`).join('');
  const labs = {};
  let current = null;
  const lab = () => labs[spec];
  function renderList() {
    const S = cur(); const D = dec();
    let right = 0; let n = 0;
    list.innerHTML = S.list.map((d, i) => {
      const x = D[d.id];
      let st = '<span class="lock">🔍</span>';
      if (x) { n++; if (x.correct) right++; st = `<span class="dchip ${x.choice ? 'ok' : 'bad'}">${x.choice ? 'ACC' : 'REJ'}</span>`; }
      return `<button type="button" class="defect-btn ${x ? 'found' : ''} ${current === d.id ? 'active' : ''}" data-id="${d.id}"><span class="num">${i + 1}</span><span><b>${d.name}</b><br><small>${S.data.findings[d.id].loc}</small></span>${st}</button>`;
    }).join('');
    score.textContent = `${S.label}: ${n}/7 diputuskan`;
    if (n === 7 && labCode !== 'bki') {
      const allRight = right === 7;
      $('#lab3-result').innerHTML = `<div class="callout ${allRight ? 'ok' : 'red'}"><span class="ico">${allRight ? '⚖️' : '📌'}</span><p><b class="tag">${right}/7 keputusan benar</b>${allRight ? 'Semua tepat! ' : 'Cek lagi yang salah (klik item di daftar). '}Kesimpulan untuk ${S.label}: <b>REJECT</b>. Ada crack, dan satu crack saja sudah cukup membuat sambungan ditolak dan wajib repair.</p></div>`;
      if (allRight) { award(`lab3-${spec}-${labCode}`, 40, `inspeksi ${S.label} (${CODES[labCode].short})`); badge('hakim'); }
    } else $('#lab3-result').innerHTML = '';
    reportListeners.forEach((fn) => fn());
  }
  function showInfo(id) {
    current = id;
    const S = cur();
    const f = S.data.findings[id]; const d = S.list.find((x) => x.id === id);
    const x = dec()[id];
    let body = `<h4>${d.name}</h4><span class="iso">${d.iso}</span><dl><dt>Lokasi</dt><dd>${f.loc}</dd><dt>Hasil ukur</dt><dd><b>${f.meas}</b></dd></dl>`;
    if (x) {
      const r = evaluate(labCode, f.defect, f.p);
      body += `<div class="callout ${x.correct ? 'ok' : 'red'}" style="margin:12px 0 0"><span class="ico">${x.correct ? '✅' : '❌'}</span><p><b class="tag">${r.ok === null ? 'Cek rules BKI' : (r.ok ? 'Seharusnya ACCEPT' : 'Seharusnya REJECT')}</b>${r.limit}<br><span class="muted">${r.ref}</span>${r.note ? `<br><span class="muted">${r.note}</span>` : ''}</p></div>`;
    }
    body += `<div class="dec-btns"><button type="button" class="btn small ok-btn" data-v="1">✓ Accept</button><button type="button" class="btn small bad-btn" data-v="0">✗ Reject</button></div>`;
    info.innerHTML = body;
    $$('.dec-btns button', info).forEach((b) => b.onclick = () => {
      const r = evaluate(labCode, f.defect, f.p);
      const choice = b.dataset.v === '1';
      dec()[id] = { choice, correct: r.ok === null ? null : choice === r.ok };
      if (dec()[id].correct) award(`lab3d-${spec}-${labCode}-${id}`, 5, '');
      showInfo(id); renderList();
    });
  }
  function show(k) {
    spec = k; current = null;
    $$('[data-spec3]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.spec3 === k));
    Object.values(SPEC).forEach((S) => { $(S.stage).hidden = S !== SPEC[k]; });
    if (!labs[k]) {
      const S = SPEC[k];
      const l = createLab($(S.stage), { onSelect(d) { l.markFound(d.id); showInfo(d.id); renderList(); } }, { specimen: k });
      labs[k] = l;
    }
    const mk = $('[data-lab3="markers"]'); if (mk) { mk.setAttribute('aria-pressed', 'false'); }
    if (infoBox) infoBox.textContent = `${cur().data.info}. ${cur().data.ctx}`;
    info.innerHTML = '<p class="muted" style="margin:0">Klik cacat untuk melihat lokasi &amp; hasil ukurnya.</p>';
    renderList();
  }
  list.addEventListener('click', (e) => { const b = e.target.closest('.defect-btn'); if (b) lab().select(b.dataset.id, false); });
  sel.addEventListener('change', () => {
    labCode = sel.value;
    Object.values(decisionsBy).forEach((D) => Object.keys(D).forEach((k) => delete D[k]));
    if (labCode === 'bki') toast('BKI: angka batas diisi instruktur dari rules edisi yang berlaku.');
    if (current) showInfo(current);
    renderList();
  });
  $$('[data-lab3]').forEach((t) => t.addEventListener('click', () => {
    if (t.dataset.lab3 === 'reset') return lab().reset();
    const on = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', on);
    if (t.dataset.lab3 === 'markers') lab().showAll(on);
  }));
  $$('[data-spec3]').forEach((b) => b.addEventListener('click', () => { show(b.dataset.spec3); award(`spec3-${b.dataset.spec3}`, 5, ''); }));
  show('fw07');
}

// ---------- Swipe Accept / Reject ----------
function card(q, code, d, p) {
  const r = evaluate(code, d, p);
  return { q: `<span class="sw-code">${CODES[code].name}</span>${q}`, a: r.ok, why: `${r.limit}. ${r.note || ''} <span class="muted">(${r.ref})</span>` };
}
const AR = [
  card('Plat 16 mm. Undercut 0,8 mm sepanjang 100 mm.', 'aws-s', 'undercut', { t: 16, h: 0.8, acc: 100 }),
  card('Plat 16 mm. Undercut 1,5 mm, akumulasi 40 mm dalam 300 mm.', 'aws-s', 'undercut', { t: 16, h: 1.5, acc: 40 }),
  card('Plat 16 mm. Undercut 1,5 mm, akumulasi 80 mm dalam 300 mm.', 'aws-s', 'undercut', { t: 16, h: 1.5, acc: 80 }),
  card('Anggota utama, las tegak lurus tegangan tarik. Undercut 0,5 mm.', 'aws-c', 'undercut', { t: 16, h: 0.5, transverse: true }),
  card('Retak 2 mm di crater (ujung las).', 'aws-s', 'crack', {}),
  card('Fillet lebar muka 12 mm, convexity 2,5 mm.', 'aws-s', 'convexity', { b: 12, h: 2.5 }),
  card('Fillet nominal 8 mm, terukur 6 mm sepanjang 5% panjang las.', 'aws-s', 'undersize', { L: 8, actual: 6, pctLen: 5 }),
  card('Groove butt, reinforcement 4 mm.', 'aws-s', 'reinforcement', { h: 4 }),
  card('Plat 10 mm. Undercut 0,8 mm.', 'iso-C', 'undercut', { t: 10, h: 0.8 }),
  card('Plat 10 mm. Undercut 0,8 mm.', 'iso-D', 'undercut', { t: 10, h: 0.8 }),
  card('Fillet a = 5 mm. Satu pori permukaan Ø 1,2 mm.', 'iso-D', 'porosity', { a: 5, d: 1.2 }),
  card('Fillet lebar muka 10 mm. Overlap 0,5 mm.', 'iso-C', 'overlap', { b: 10, h: 0.5 }),
  card('Butt plat 10 mm. Misalignment (hi-lo) 1,5 mm.', 'aws-s', 'misalignment', { t: 10, h: 1.5 }),
  card('Butt plat 12 mm. Muka las 0,8 mm di bawah permukaan plat (cacat pendek).', 'iso-C', 'underfill', { t: 12, h: 0.8, short: true }),
];

// ---------- Laporan inspeksi ----------
function initReport(root) {
  if (!root) return;
  const tbody = $('tbody', root); const fb = $('.rep-fb', root); const codeOut = $('[name="code"]', root);
  const set = (n, v) => { const el = $(`[name="${n}"]`, root); if (el) el.value = v; };
  function fill() {
    const S = cur(); const D = dec();
    codeOut.value = CODES[labCode].name;
    set('joint', S.joint); set('wps', S.wps); set('welder', S.welder);
    const t = $('.rep-joint', root); if (t) t.textContent = S.label;
    tbody.innerHTML = S.list.map((d, i) => {
      const f = S.data.findings[d.id]; const x = D[d.id]; const r = evaluate(labCode, f.defect, f.p);
      return `<tr><td>${i + 1}</td><td>${d.name}</td><td>${f.loc}</td><td>${f.meas}</td><td>${r.limit}</td><td class="${x ? (x.choice ? 'ok' : 'bad') : ''}">${x ? (x.choice ? 'ACCEPT' : 'REJECT') : '<span class="muted">belum</span>'}</td></tr>`;
    }).join('');
  }
  reportListeners.push(fill);
  const today = new Date();
  $('[name="tgl"]', root).value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  fill();
  $('[data-rep-check]', root).onclick = () => {
    const D = dec(); const S = cur();
    const issues = [];
    ['no', 'tgl', 'insp', 'alat'].forEach((n) => { if (!$(`[name="${n}"]`, root).value.trim()) issues.push(`Kolom "${$(`[name="${n}"]`, root).dataset.label}" masih kosong.`); });
    const n = Object.keys(D).length;
    if (n < 7) issues.push(`Baru ${n}/7 temuan ${S.label} yang diputuskan di Lab 3D. Selesaikan dulu.`);
    const wrong = Object.values(D).filter((d) => d.correct === false).length;
    if (wrong) issues.push(`${wrong} keputusan temuan tidak sesuai kriteria ${CODES[labCode].short}. Cek lagi di Lab 3D.`);
    const overall = $('[name="hasil"]', root).value;
    const anyRej = Object.values(D).some((d) => d.choice === false);
    if (!overall) issues.push('Hasil akhir sambungan belum dipilih.');
    else if (overall === 'ACCEPT' && anyRej) issues.push('Ada temuan REJECT, jadi hasil akhir sambungan tidak bisa ACCEPT.');
    if ($('[name="tl"]', root).value.trim().length < 15) issues.push('Tulis tindak lanjut yang jelas (mis. NCR/repair, metode, inspeksi ulang).');
    fb.innerHTML = issues.length
      ? `<div class="callout red"><span class="ico">📝</span><p><b class="tag">Perlu dilengkapi</b>${issues.map((x) => `• ${x}`).join('<br>')}</p></div>`
      : '<div class="callout ok"><span class="ico">🗂️</span><p><b class="tag">Laporan rapi!</b>Lengkap, konsisten, dan sesuai kriteria. Siap ditandatangani.</p></div>';
    if (!issues.length) { award(`report-${spec}`, 40, `laporan inspeksi ${S.label}`); badge('reporter'); }
  };
  $('[data-rep-print]', root).onclick = () => { try { window.print(); } catch (e) { toast('Cetak tidak tersedia di tampilan ini.'); } };
  $('[data-rep-copy]', root).onclick = async () => {
    const get = (n) => $(`[name="${n}"]`, root).value;
    const S = cur(); const D = dec();
    const lines = [`LAPORAN INSPEKSI VISUAL ${get('no')}`, `Tanggal: ${get('tgl')} · Joint: ${S.joint} · Acuan: ${get('code')}`, `Inspektur: ${get('insp')} · Alat: ${get('alat')}`, '',
      ...S.list.map((d, i) => `${i + 1}. ${d.name} | ${S.data.findings[d.id].loc} | ${S.data.findings[d.id].meas} | ${D[d.id] ? (D[d.id].choice ? 'ACCEPT' : 'REJECT') : '-'}`),
      '', `HASIL: ${get('hasil') || '-'}`, `Tindak lanjut: ${get('tl')}`];
    try { await navigator.clipboard.writeText(lines.join('\n')); toast('Ringkasan laporan disalin 📋'); } catch (e) { toast('Gagal menyalin. Pilih teksnya manual ya.'); }
  };
}

// ---------- Kuis Misi 3 ----------
export const QUIZ3 = [
  { q: 'Urutan alur kerja inspeksi yang benar adalah…', o: ['Decide → Measure → Report', 'Detect → Identify → Measure → Compare → Decide → Report', 'Measure → Detect → Decide', 'Report → Decide → Measure'], a: 1, why: 'Temukan, kenali, ukur, bandingkan dengan code, putuskan, lalu laporkan.' },
  { q: 'AWS D1.1: retak 0,5 mm di permukaan las. Keputusanmu…', o: ['Accept, terlalu kecil', 'Reject, crack tidak diterima berapa pun ukurannya', 'Accept jika beban statis', 'Tunggu 48 jam'], a: 1, why: 'Crack = reject di AWS D1.1 dan ISO 5817 semua level.' },
  { q: 'AWS D1.1 statis, plat 12 mm: undercut 1,2 mm dengan akumulasi 30 mm per 300 mm. Hasilnya…', o: ['Reject, karena > 1 mm', 'Accept, masuk pengecualian (≤ 2 mm, akumulasi ≤ 50 mm per 300 mm)', 'Reject, karena plat < 25 mm', 'Tidak diatur'], a: 1, why: 'Baca kalimat pengecualiannya sampai habis!' },
  { q: 'ISO 5817, plat t = 8 mm, level C. Batas undercut adalah…', o: ['0,8 mm', '0,5 mm', '0,4 mm', '1,6 mm'], a: 1, why: '0,1·t = 0,8 mm, tapi maksimum 0,5 mm. Jadi 0,5 mm.' },
  { q: 'AWS D1.1: fillet dengan lebar muka 10 mm. Convexity maksimum…', o: ['2 mm', '3 mm', '5 mm', '1 mm'], a: 1, why: '8 mm < W < 25 mm → 3 mm.' },
  { q: 'Alat paling tepat untuk mengukur kedalaman undercut adalah…', o: ['Meteran gulung', 'Bridge cam / undercut gauge', 'Tang ampere', 'Thermocrayon'], a: 1, why: 'Bridge cam gauge punya jarum pengukur kedalaman.' },
  { q: 'Siapa yang menentukan level ISO 5817 (B/C/D) yang berlaku?', o: ['ISO 5817 sendiri', 'Inspektur bebas memilih', 'Desainer / standar aplikasi / spesifikasi proyek', 'Welder'], a: 2, why: 'ISO 5817 menyediakan level; pemilihannya oleh dokumen proyek.' },
  { q: 'Sambungan FW-07: semua cacat masuk batas KECUALI satu crack. Hasil sambungan…', o: ['ACCEPT, mayoritas OK', 'REJECT, crack wajib diperbaiki lalu diinspeksi ulang', 'ACCEPT bersyarat tanpa repair', 'Tergantung mood'], a: 1, why: 'Satu temuan reject sudah cukup membuat sambungan reject.' },
  { q: 'Undercut 0,8 mm di plat 10 mm: AWS statis ACCEPT, ISO level C REJECT. Kenapa beda?', o: ['Salah satu code keliru', 'Tiap code/level punya batas berbeda sesuai tujuan & tingkat risiko', 'Alat ukurnya beda', 'ISO lebih tua'], a: 1, why: 'Makanya inspektur wajib tahu code & level apa yang berlaku.' },
  { q: 'Setelah cacat direpair, langkah inspektur berikutnya…', o: ['Langsung tanda tangan', 'Inspeksi ulang dengan metode yang sama (atau lebih) dan catat hasilnya', 'Abaikan', 'Minta welder tanda tangan'], a: 1, why: 'Repair harus diverifikasi dan terdokumentasi.' },
];

export function initMisi3() {
  initPoll($('#poll'));
  initUndercutSim($('#sim-uc'));
  initFilletSim($('#sim-fg'));
  initAwsChecker($('#aws-chk'));
  initIsoCalc($('#iso-calc'));
  initNasib($('#nasib'));
  initLab3();
  initSwipe($('#swipe-ar'), AR, { yes: 'ACCEPT ✓', no: 'REJECT ✗', yesTxt: 'ACCEPT.', noTxt: 'REJECT.', key: 'ar', badge: 'ar', pass: 11, hint: '← geser: reject · geser: accept →' });
  initReport($('#report'));
  initQuiz($('#quiz3'), QUIZ3, { key: 'quiz3-pass', badge: 'ready', title: 'Acceptance Ready', mission: 'Misi 3 selesai · siap asesmen acceptance criteria' });
}
