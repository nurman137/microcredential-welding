// =========================================================
// ARENA LATIHAN: virtual coupon acak tanpa batas
// =========================================================
import { createViewer, makeFillet, makeButt, makePipe, makeTPlates, clockOf } from './coupon3d.js';
import { evaluate, CODES, CODES_FOR, DEFECT_NAMES } from './rules.js';
import { gain, best, toast, getState, rankOf, badge } from './xp.js';
import gsap from 'gsap';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fx = (v, d = 1) => String(+(+v).toFixed(d)).replace('.', ',');
const pick = (R, a) => a[Math.floor(R() * a.length)];
const between = (R, a, b, step = 0.1) => Math.round((a + R() * (b - a)) / step) * step;

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const POOL = {
  fillet: ['undercut', 'overlap', 'crack', 'porosity', 'convexity', 'arcstrike', 'cratercrack'],
  butt: ['undercut', 'crack', 'porosity', 'reinforcement', 'underfill', 'cratercrack', 'misalignment'],
  pipe: ['undercut', 'crack', 'porosity', 'reinforcement', 'cratercrack', 'excesspen', 'rootconcave', 'ip'],
};
const JOINT_NAME = { fillet: 'T-joint fillet', butt: 'Butt groove V (CJP)', pipe: 'Girth weld pipa (potongan)' };

// buat satu coupon acak: konteks, acuan, daftar cacat + parameter ukur + jawaban
export function generateCoupon(seed, opt = {}) {
  const R = rng(seed);
  const okJoints = ['fillet', 'butt', 'pipe'].filter((j) => !opt.code || CODES_FOR[j].includes(opt.code));
  const joint = opt.joint && opt.joint !== 'mix' ? opt.joint : pick(R, okJoints.length ? okJoints : ['fillet', 'butt', 'pipe']);
  const codes = CODES_FOR[joint];
  const code = opt.code && codes.includes(opt.code) ? opt.code : pick(R, codes);
  const ctx = { joint, code, id: `AR-${(seed % 46656).toString(36).toUpperCase().padStart(3, '0')}` };
  if (joint === 'fillet') { ctx.leg = pick(R, [6, 8, 10]); ctx.t = pick(R, [8, 10, 12, 16]); ctx.a = +(ctx.leg * 0.7).toFixed(1); ctx.b = +(ctx.leg * 1.41).toFixed(1); ctx.len = 320; }
  if (joint === 'butt') { ctx.t = pick(R, [8, 10, 12, 16, 20]); ctx.b = ctx.t + pick(R, [4, 6, 8]); ctx.len = 320; ctx.mis = between(R, 0.3, 2.6, 0.1); ctx.seam = pick(R, ['A', 'B']); }
  if (joint === 'pipe') { ctx.t = pick(R, [5.5, 7.1, 8.2, 11]); ctx.od = 168; ctx.len = 528; ctx.rootB = between(R, 3.5, 6, 0.5); ctx.rf = between(R, 1.2, 2.6, 0.1); }
  ctx.transverse = R() < 0.5;
  const n = opt.count ?? (2 + Math.floor(R() * 3)); // 2–4 cacat
  const pool = POOL[joint].slice();
  const defects = [];
  let guard = 0;
  while (defects.length < n && pool.length && guard++ < 60) {
    const kind = pool.splice(Math.floor(R() * pool.length), 1)[0];
    const d = makeParams(R, kind, ctx);
    if (!d) continue;
    const res = evaluate(code, d.rule, d.p);
    if (res.ok === null) continue;
    d.answer = res.ok; d.res = res;
    defects.push(d);
  }
  // posisi di sepanjang las
  if (joint === 'pipe') {
    const cap = defects.filter((d) => !d.root); const root = defects.filter((d) => d.root);
    cap.forEach((d, i) => { const a = 2.3 + ((6.2 - 2.3) * (i + 0.5)) / Math.max(1, cap.length) + (R() - 0.5) * 0.3; d.pos = { a, a0: a - 0.16, a1: a + 0.16 }; });
    root.forEach((d, i) => { const a = 3.6 + ((5.0 - 3.6) * (i + 0.5)) / Math.max(1, root.length); d.pos = { a, a0: a - 0.2, a1: a + 0.2 }; });
  } else {
    const slots = defects.filter((d) => d.rule !== 'misalignment');
    slots.forEach((d, i) => {
      const span = d.rule === 'arcstrike' || d.rule === 'cratercrack' ? 0 : 26 + R() * 18;
      const c = 30 + ((ctx.len - 60) * (i + 0.5)) / slots.length + (R() - 0.5) * 16;
      d.pos = { u: c, u0: c - span / 2, u1: c + span / 2 };
    });
    defects.filter((d) => d.rule === 'misalignment').forEach((d) => { d.pos = { u: 4 }; });
  }
  defects.forEach((d, i) => { d.id = `d${i}`; d.where = whereText(d, ctx); });
  return { ctx, defects };
}

function makeParams(R, kind, ctx) {
  const t = ctx.t; const p = { t };
  let meas = ''; let rule = kind; let vis = {};
  switch (kind) {
    case 'undercut': {
      p.h = between(R, 0.2, ctx.joint === 'pipe' ? 1.4 : 1.8, 0.1); p.len = Math.round(between(R, 10, 90, 1)); p.acc = p.len; p.acc300 = p.len; p.weldLen = ctx.len; p.transverse = ctx.transverse;
      meas = `kedalaman ${fx(p.h)} mm, panjang ${p.len} mm (akumulasi ${p.len} mm per 300 mm)`; vis = { toe: R() < 0.5 ? 'L' : 'R' }; break;
    }
    case 'overlap': p.h = between(R, 0.4, 3.2, 0.1); p.b = ctx.b; meas = `tinggi overlap ${fx(p.h)} mm, lebar muka las ${fx(ctx.b)} mm`; break;
    case 'crack': meas = `retak ${ctx.joint === 'fillet' ? 'memanjang' : 'melintang'} ±${Math.round(between(R, 3, 25, 1))} mm`; vis = { dir: ctx.joint === 'fillet' ? 'long' : 'trans' }; break;
    case 'cratercrack': p.len = between(R, 1.5, 6, 0.5); meas = `retak bintang di kawah, panjang ${fx(p.len)} mm`; break;
    case 'porosity': {
      const k = 1 + Math.floor(R() * 5); const ds = Array.from({ length: k }, () => between(R, 0.5, 3, 0.1));
      p.d = Math.max(...ds); p.sum25 = +ds.filter((x) => x >= 1).reduce((a, x) => a + x, 0).toFixed(1); p.sum300 = p.sum25; p.count100 = k; p.count = k;
      if (ctx.joint === 'fillet') p.a = ctx.a; else { p.s = t; p.groove = true; p.cjpT = ctx.transverse; }
      meas = `${k} pori dalam 25 mm; Ø terbesar ${fx(p.d)} mm; Σ Ø (≥ 1 mm) ${fx(p.sum25)} mm`; vis = { count: k }; break;
    }
    case 'convexity': p.h = between(R, 1, 5, 0.1); p.b = ctx.b; meas = `convexity ${fx(p.h)} mm, lebar muka ${fx(ctx.b)} mm`; vis = { amount: Math.max(0.6, p.h - 0.8) }; break;
    case 'arcstrike': meas = `bintik Ø ±${Math.round(between(R, 3, 6, 1))} mm di base metal`; break;
    case 'reinforcement': p.h = between(R, 1, 5, 0.1); p.b = ctx.b ?? 12; p.seam = ctx.seam; meas = `tinggi reinforcement ${fx(p.h)} mm${ctx.b ? `, lebar muka ${fx(ctx.b)} mm` : ''}`; vis = { amount: Math.max(0.5, p.h - 1.7) }; break;
    case 'underfill': p.h = between(R, 0.3, 2.4, 0.1); p.short = true; meas = `muka las ${fx(p.h)} mm di bawah permukaan plat, panjang 20 mm`; vis = { amount: p.h + 1.8 }; break;
    case 'misalignment': p.h = ctx.mis; meas = `beda tinggi (hi-lo) ${fx(ctx.mis)} mm`; break;
    case 'excesspen': p.h = between(R, 1, 4.6, 0.1); p.b = ctx.rootB; meas = `tonjolan root ${fx(p.h)} mm, lebar root ${fx(ctx.rootB)} mm`; vis = { amount: Math.max(0.5, p.h - 1) }; return { kind, rule, p, meas, vis, root: true };
    case 'rootconcave': p.h = between(R, 0.3, 2.6, 0.1); p.rf = ctx.rf; meas = `root cekung ${fx(p.h)} mm; reinforcement cap ${fx(ctx.rf)} mm`; vis = { amount: p.h + 1 }; return { kind, rule, p, meas, vis, root: true };
    case 'ip': p.h = between(R, 0.3, 1.6, 0.1); p.len = Math.round(between(R, 6, 45, 1)); p.acc150 = p.len; p.acc300 = p.len; meas = `root tidak tembus, dalam ${fx(p.h)} mm, panjang ${p.len} mm`; return { kind, rule, p, meas, vis, root: true };
    default: return null;
  }
  return { kind, rule, p, meas, vis };
}
function whereText(d, ctx) {
  if (ctx.joint === 'pipe') return `posisi jam ${clockOf(d.pos.a)}${d.root ? ' (sisi dalam/root)' : ''}`;
  if (d.rule === 'misalignment') return 'sepanjang sambungan';
  const a = Math.round(d.pos.u0 ?? d.pos.u); const b = Math.round(d.pos.u1 ?? d.pos.u);
  return a === b ? `±${a} mm dari ujung kiri` : `${a}–${b} mm dari ujung kiri`;
}
export function contextText(ctx) {
  const c = CODES[ctx.code];
  const bits = [];
  if (ctx.joint === 'fillet') bits.push(`fillet z = ${ctx.leg} mm (a ≈ ${fx(ctx.a)} mm), plat ${ctx.t} mm`);
  if (ctx.joint === 'butt') bits.push(`plat ${ctx.t} mm, lebar muka ${ctx.b} mm`);
  if (ctx.joint === 'pipe') bits.push(`pipa OD ${ctx.od} mm, Tw ${fx(ctx.t)} mm`);
  if (ctx.code === 'aws-c') bits.push(ctx.transverse ? 'anggota utama, las tegak lurus tegangan tarik' : 'las sejajar arah tegangan');
  if (ctx.code === 'aws-s' && ctx.joint === 'butt') bits.push(ctx.transverse ? 'butt CJP tegak lurus tegangan tarik' : 'butt sejajar arah tegangan');
  if (ctx.code === 'asme8') bits.push(ctx.seam === 'B' ? 'seam melingkar (kategori B)' : 'seam memanjang (kategori A)');
  return { code: c.name, text: bits.join(' · ') };
}

// ---------- membangun model 3D dari coupon ----------
function buildCoupon(cp) {
  const { ctx, defects } = cp;
  return ({ model }) => {
    const welds = [];
    if (ctx.joint === 'fillet') {
      const plates = makeTPlates({ len: ctx.len, t: ctx.t, tw: 10, h: 80 });
      const w = makeFillet({ len: ctx.len, leg: ctx.leg, side: 1, seed: ctx.len + defects.length, defects: defects.map((d) => ({ id: d.id, kind: d.rule, ...d.pos, ...d.vis })) });
      plates.position.x = -ctx.len / 2; w.group.position.x = -ctx.len / 2;
      model.add(plates, w.group); welds.push(w);
      return { welds, camera: { pos: [130, 150, 260], target: [0, 5, 10] }, maxDist: 700 };
    }
    if (ctx.joint === 'butt') {
      const w = makeButt({ len: ctx.len, t: ctx.t, W: ctx.b, mis: defects.some((d) => d.rule === 'misalignment') ? ctx.mis : 0, plateW: 110, root: false, defects: defects.map((d) => ({ id: d.id, kind: d.rule, ...d.pos, ...d.vis })) });
      w.group.position.x = -ctx.len / 2; model.add(w.group); welds.push(w);
      return { welds, camera: { pos: [120, 170, 250], target: [0, 0, 0] }, maxDist: 700 };
    }
    const w = makePipe({ R: 84, t: ctx.t, W: 12, half: 140, defects: defects.map((d) => ({ id: d.id, kind: d.rule, ...d.pos, ...d.vis, dir: 'trans' })) });
    model.add(w.group); welds.push(w);
    return { welds, camera: { pos: [260, 200, 260], target: [0, 0, 0] }, maxDist: 800 };
  };
}

// ---------- UI Arena ----------
export function initArena() {
  const stage = $('#arena-stage'); if (!stage) return;
  const panel = $('#arena-panel'); const hud = $('#arena-hud'); const setup = $('#arena-setup');
  const SESSION = 5;
  let viewer = null; let session = null; let cp = null; let timer = null;
  const ui = {
    onSelect(a, byClick) {
      const d = cp.defects.find((x) => x.id === a.id); if (!d) return;
      if (!d.found) {
        d.found = true; viewer.markFound(a.id);
        if (byClick && !d.hinted) { addScore(50, 'cacat ditemukan'); }
      }
      renderPanel(d.id);
    },
    onMiss() { session.misses++; },
  };
  function addScore(v, why) {
    session.score += v; cp.score += v;
    hud.querySelector('.h-score').textContent = session.score;
    if (why) toast(`<span class="x">+${v}</span> ${why}`, '', 1400);
  }
  function startSession() {
    const opt = { joint: $('#ar-joint').value, code: $('#ar-code').value };
    session = { opt, i: 0, score: 0, correct: 0, total: 0, misses: 0, streak: 0, bestStreak: 0, start: Date.now() };
    setup.hidden = true; hud.hidden = false;
    nextCoupon();
  }
  function nextCoupon() {
    session.i++;
    const seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
    cp = generateCoupon(seed, session.opt); cp.score = 0; cp.t0 = Date.now();
    if (!viewer) viewer = createViewer(stage, ui, { focusDist: 70 });
    viewer.load(buildCoupon(cp));
    hud.querySelector('.h-round').textContent = `${session.i}/${SESSION}`;
    clearInterval(timer);
    timer = setInterval(() => { const s = Math.round((Date.now() - cp.t0) / 1000); hud.querySelector('.h-time').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 500);
    renderPanel();
  }
  function renderPanel(activeId) {
    const { ctx, defects } = cp;
    const c = contextText(ctx);
    const found = defects.filter((d) => d.found).length;
    const active = defects.find((d) => d.id === activeId);
    let html = `<div class="cp-head"><span class="chip p3">${ctx.id}</span><b>${JOINT_NAME[ctx.joint]}</b></div>
      <div class="cp-code" style="--c:${CODES[ctx.code].color}"><small>Acuan berlaku</small><b>${c.code}</b><span>${c.text}</span></div>
      <div class="cp-find"><span>🔎 Cacat ditemukan</span><b>${found}/${defects.length}</b></div>`;
    if (active) {
      const r = active.res;
      html += `<div class="defect-info"><h4>${DEFECT_NAMES[active.rule]}</h4><dl><dt>Lokasi</dt><dd>${active.where}</dd><dt>Hasil ukur</dt><dd><b>${active.meas}</b></dd></dl>`;
      if (active.decided === undefined) {
        html += `<div class="dec-btns"><button type="button" class="btn small ok-btn" data-dec="1">✓ Accept</button><button type="button" class="btn small bad-btn" data-dec="0">✗ Reject</button></div>`;
      } else {
        html += `<div class="callout ${active.decided === active.answer ? 'ok' : 'red'}" style="margin:12px 0 0"><span class="ico">${active.decided === active.answer ? '✅' : '❌'}</span><p><b class="tag">Seharusnya ${active.answer ? 'ACCEPT' : 'REJECT'}</b>${r.limit}<br><span class="muted">${r.ref}</span>${r.note ? `<br><span class="muted">${r.note}</span>` : ''}</p></div>`;
      }
      html += '</div>';
    } else {
      html += `<p class="muted" style="margin:0">Putar & zoom model, lalu <b>klik langsung di lokasi cacat</b>. Ada ${defects.length} cacat. ${ctx.joint === 'pipe' ? 'Sebagian cacat ada di sisi dalam (root): intip lewat potongan pipa.' : ''}</p>`;
    }
    html += `<div class="cp-list">${defects.map((d, i) => `<button type="button" class="defect-btn ${d.found ? 'found' : ''} ${d.id === activeId ? 'active' : ''}" data-id="${d.id}" ${d.found ? '' : 'disabled'}><span class="num">${i + 1}</span><span><b>${d.found ? DEFECT_NAMES[d.rule] : '???'}</b><br><small>${d.found ? d.where : 'belum ditemukan'}</small></span>${d.decided !== undefined ? `<span class="dchip ${d.decided ? 'ok' : 'bad'}">${d.decided ? 'ACC' : 'REJ'}</span>` : '<span class="lock">🔍</span>'}</button>`).join('')}</div>
      <div class="btn-row" style="margin-top:6px"><button type="button" class="btn small ghost" data-hint>💡 Petunjuk (−30)</button><button type="button" class="btn small ghost" data-giveup>🏳️ Tunjukkan semua (−20/cacat)</button></div>`;
    panel.innerHTML = html;
    $$('[data-dec]', panel).forEach((b) => b.onclick = () => decide(active, b.dataset.dec === '1'));
    $$('.cp-list [data-id]', panel).forEach((b) => b.onclick = () => viewer.select(b.dataset.id, false));
    $('[data-hint]', panel).onclick = () => {
      const d = defects.find((x) => !x.found); if (!d) return;
      d.hinted = true; addScore(-30); viewer.select(d.id, false);
    };
    $('[data-giveup]', panel).onclick = () => {
      defects.filter((x) => !x.found).forEach((d) => { d.found = true; d.hinted = true; addScore(-20); viewer.markFound(d.id); });
      renderPanel();
    };
  }
  function decide(d, choice) {
    d.decided = choice; session.total++;
    if (choice === d.answer) {
      session.correct++; session.streak++; session.bestStreak = Math.max(session.bestStreak, session.streak);
      addScore(100 + Math.min(5, session.streak - 1) * 10, session.streak > 1 ? `benar · streak ${session.streak} 🔥` : 'keputusan benar');
    } else { session.streak = 0; toast('❌ Keputusan kurang tepat. Baca batasnya ya.', '', 1800); }
    renderPanel(d.id);
    if (cp.defects.every((x) => x.decided !== undefined)) setTimeout(couponDone, 700);
  }
  function couponDone() {
    clearInterval(timer);
    const secs = Math.round((Date.now() - cp.t0) / 1000);
    const bonus = Math.max(0, 150 - secs);
    if (bonus) addScore(bonus, 'bonus waktu');
    const allRej = cp.defects.some((d) => !d.answer);
    panel.innerHTML = `<div class="cp-done"><div class="big grad">${cp.score}</div><p class="muted">poin coupon ${cp.ctx.id} · ${secs} detik</p>
      <div class="callout ${allRej ? 'red' : 'ok'}"><span class="ico">${allRej ? '🛠️' : '✅'}</span><p><b class="tag">Status sambungan: ${allRej ? 'REJECT' : 'ACCEPT'}</b>${allRej ? 'Ada temuan yang lewat batas → NCR, repair, inspeksi ulang.' : 'Semua temuan masih dalam batas acuan.'}</p></div>
      <button type="button" class="btn" data-next>${session.i < SESSION ? 'Coupon berikutnya →' : 'Lihat hasil sesi 🏁'}</button></div>`;
    $('[data-next]', panel).onclick = () => (session.i < SESSION ? nextCoupon() : sessionDone());
  }
  function sessionDone() {
    const acc = session.total ? Math.round((100 * session.correct) / session.total) : 0;
    const xp = Math.min(150, Math.round(session.score / 20));
    const record = best('arena', session.score);
    gain(xp, `sesi Arena (${session.score} poin)`);
    if (acc === 100 && session.total >= 10) badge('arena100');
    if (session.score >= 2500) badge('arenapro');
    const r = rankOf(getState().xp);
    hud.hidden = true;
    panel.innerHTML = `<div class="cp-done"><div class="big grad">${session.score}</div><p class="muted">skor sesi · akurasi ${acc}% · streak terbaik ${session.bestStreak}</p>
      ${record ? '<p class="record">🏆 Rekor pribadi baru!</p>' : `<p class="muted">Rekor pribadi: ${getState().best.arena}</p>`}
      <p>+${xp} XP · pangkat kamu: <b>${r.ico} ${r.title}</b></p>
      <div class="btn-row" style="justify-content:center"><button type="button" class="btn" data-again>Main lagi ↻</button></div></div>`;
    $('[data-again]', panel).onclick = () => { setup.hidden = false; panel.innerHTML = ''; showIntro(); };
    gsap.from($('.cp-done', panel), { y: 20, opacity: 0, duration: 0.4 });
  }
  function showIntro() {
    panel.innerHTML = `<div class="cp-intro"><div style="font-size:2.6rem">🎲</div><h3>Siap?</h3><p class="muted">5 coupon acak per sesi. Cari cacatnya (+50), putuskan dengan benar (+100, streak bonus), selesaikan cepat (bonus waktu). Petunjuk mengurangi poin.</p><p class="muted">Rekor pribadi: <b>${getState().best.arena || 0}</b></p></div>`;
  }
  const codeSel = $('#ar-code');
  const fillCodes = () => {
    const j = $('#ar-joint').value;
    const list = j === 'mix' ? Object.keys(CODES).filter((k) => k !== 'bki') : CODES_FOR[j];
    codeSel.innerHTML = '<option value="">Acak sesuai sambungan</option>' + list.map((k) => `<option value="${k}">${CODES[k].name}</option>`).join('');
  };
  $('#ar-joint').addEventListener('change', fillCodes);
  fillCodes();
  $('#ar-start').onclick = startSession;
  showIntro();
}
