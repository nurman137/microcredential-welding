// =========================================================
// Hari 1 · Lab penampang fillet: slider kaki, konveksitas, penetrasi
// =========================================================
import { award, badge, toast } from '../../js/xp.js';
import { $, $$, fx } from '../kit.js';
import { sectionSVG, measure, isoChecks, dimLine, facePts } from './geo.js';

const PARTS = {
  toe: ['Toe (kaki las / ujung muka)', 'Garis pertemuan muka las dengan permukaan plat. Ada 2 toe. Di sinilah <b>undercut</b> dan <b>overlap</b> biasanya muncul, dan toe juga titik konsentrasi tegangan.'],
  leg: ['Leg (kaki) · z', 'Jarak dari root ke toe, diukur sepanjang permukaan plat. Ada 2 kaki: z₁ (di plat dasar) dan z₂ (di web). Sistem AWS menyebut ukuran fillet = ukuran kaki.'],
  face: ['Face (muka las)', 'Permukaan luar las yang kelihatan. Bentuknya bisa rata, cembung (convex) atau cekung (concave).'],
  root: ['Root (akar)', 'Titik terdalam pertemuan dua plat, tempat las mulai. Dari luar tidak kelihatan: kalau root tidak menyatu, VT tidak bisa melihatnya (perlu makro / break test).'],
  throat: ['Throat (leher) · a', 'Jarak terpendek dari root ke garis toe–toe (throat teoretis). <b>Throat inilah yang menahan beban</b>, karena patahan fillet biasanya terjadi lewat leher. Sistem ISO menyebut ukuran fillet dengan a.'],
  fusion: ['Fusion line (garis fusi)', 'Batas antara logam las dan logam induk yang ikut mencair. Garis kuning putus-putus di gambar.'],
  pen: ['Penetrasi', 'Seberapa dalam las masuk melewati root. Penetrasi dalam (deep penetration) menambah throat efektif, simbolnya s di ISO (s = a + penetrasi), asalkan prosedurnya membuktikan itu.'],
  haz: ['HAZ (heat affected zone)', 'Daerah logam induk yang tidak mencair tapi struktur mikronya berubah karena panas. Kelihatan setelah makro etsa, bukan saat VT.'],
};

const CHALLENGES = [
  { id: 'eq10', t: 'Buat fillet <b>sama kaki z = 10 mm</b> dengan muka <b>rata</b>.', ok: (m) => Math.abs(m.z1 - 10) < 0.01 && Math.abs(m.z2 - 10) < 0.01 && Math.abs(m.c) <= 0.25 },
  { id: 'a5', t: 'Buat fillet dengan <b>a = 5,0 mm</b> (±0,2).', ok: (m) => Math.abs(m.a - 5) <= 0.2 },
  { id: 'cvx', t: 'Buat fillet cembung yang <b>ditolak ISO</b> karena konveksitas (503).', ok: (m, chk) => !chk.find((x) => x.id === '503').ok },
  { id: 'thin', t: 'Buat fillet <b>cekung</b> yang throat-nya kurang dari gambar (5213 ditolak).', ok: (m, chk) => m.c < 0 && !chk.find((x) => x.id === '5213').ok },
  { id: 'asym', t: 'Buat fillet <b>kaki tidak sama</b> yang ditolak ISO (512).', ok: (m, chk) => !chk.find((x) => x.id === '512').ok },
];

export function initPenampang(root) {
  if (!root) return;
  const view = $('.pn-view', root); const read = $('.pn-read', root); const chk = $('.pn-chk', root);
  const info = $('.part-info', root); const cl = $('.challenge-list', root) || $('.challenge-list');
  const inp = (n) => $(`[name="${n}"]`, root);
  const seen = new Set(); const done = new Set();
  let part = 'throat'; let show = { throatIso: true, throatAws: false, actual: false };
  cl.innerHTML = CHALLENGES.map((c) => `<li data-c="${c.id}"><span class="ck">⬜</span><span>${c.t}</span></li>`).join('');

  function draw() {
    const g = { z1: +inp('z1').value, z2: +inp('z2').value, c: +inp('c').value, p: +inp('p').value };
    const aNom = +inp('anom').value; const lvl = inp('lvl').value;
    $$('output', root).forEach((o) => { const v = +inp(o.dataset.for).value; o.textContent = `${fx(v)} mm`; });
    const m = measure(g);
    const hi = (k) => (part === k ? '#ff7a1a' : null);
    const extra = ({ X, Y }) => {
      let s = '';
      // kaki
      s += dimLine(X, Y, [0, -2.2], [g.z1, -2.2], `z₁ = ${fx(g.z1)}`, hi('leg') || '#9aa5b5', [0, 18]);
      s += dimLine(X, Y, [-2.2, 0], [-2.2, g.z2], `z₂ = ${fx(g.z2)}`, hi('leg') || '#9aa5b5', [-34, 0]);
      // throat ISO (segitiga sama kaki terbesar)
      if (show.throatIso || part === 'throat') {
        const L = m.legIso;
        s += `<path d="M${X(L)},${Y(0)} L${X(0)},${Y(L)}" stroke="#49c6f2" stroke-width="1.5" stroke-dasharray="6 4" fill="none"/>`;
        s += dimLine(X, Y, [0, 0], [L / 2, L / 2], `a = ${fx(m.a)}`, hi('throat') || '#49c6f2', [26, 14]);
      }
      if (show.throatAws) {
        const L = Math.hypot(g.z1, g.z2); const k = m.theo / ((g.z1 * g.z2) / L);
        s += `<path d="M${X(g.z1 * k)},${Y(0)} L${X(0)},${Y(g.z2 * k)}" stroke="#c084fc" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/>`;
        s += dimLine(X, Y, [0, 0], [(g.z2 / L) * m.theo, (g.z1 / L) * m.theo], `throat AWS ${fx(m.theo)}`, '#c084fc', [58, -8]);
      }
      if (show.actual) {
        let best = null; let bd = 1e9;
        facePointsCache.forEach(([x, y]) => { const d = Math.hypot(x, y); if (d < bd) { bd = d; best = [x, y]; } });
        if (best) s += dimLine(X, Y, [0, 0], best, `aktual ${fx(bd)}`, '#3ddc97', [-10, -14]);
      }
      // label bagian
      const lab = (k, x, y, txt, anchor = 'start') => `<text x="${x}" y="${y}" font-size="13" fill="${part === k ? '#ff7a1a' : '#e9edf3'}" text-anchor="${anchor}" paint-order="stroke" stroke="#0c0f14" stroke-width="4">${txt}</text>`;
      s += `<circle cx="${X(g.z1)}" cy="${Y(0)}" r="${part === 'toe' ? 7 : 4}" fill="${part === 'toe' ? '#ff7a1a' : '#e9edf3'}"/><circle cx="${X(0)}" cy="${Y(g.z2)}" r="${part === 'toe' ? 7 : 4}" fill="${part === 'toe' ? '#ff7a1a' : '#e9edf3'}"/>`;
      s += lab('toe', X(g.z1) + 8, Y(0) - 8, 'toe 1') + lab('toe', X(0) + 8, Y(g.z2) - 6, 'toe 2');
      s += `<circle cx="${X(0)}" cy="${Y(0)}" r="${part === 'root' ? 7 : 4}" fill="${part === 'root' ? '#ff7a1a' : '#ffd166'}"/>` + lab('root', X(0) - 10, Y(0) + 40, 'root', 'end');
      const [fx0, fy0] = facePointsCache[60];
      s += lab('face', X(fx0) + 14, Y(fy0) - 6, g.c > 0.3 ? 'muka cembung' : g.c < -0.3 ? 'muka cekung' : 'muka rata');
      if (part === 'fusion') s += lab('fusion', X(g.z1 * 0.5), Y(-2.6), 'fusion line');
      if (part === 'pen') s += lab('pen', X(-1), Y(-1.5) + 26, `penetrasi ${fx(g.p)} mm`);
      if (part === 'haz') s += lab('haz', X(g.z1 + 2), Y(-1) + 4, 'HAZ');
      return s;
    };
    const facePointsCache = facePts(g, 120);
    view.innerHTML = sectionSVG(g, { S: 13, ox: 150, oy: 280, W: 520, H: 330, showHaz: part === 'haz', extra, id: 'pn' });
    read.innerHTML = `<table class="readout">
      <tr><td>Kaki z₁ / z₂</td><td>${fx(g.z1)} / ${fx(g.z2)} mm</td></tr>
      <tr><td>Lebar muka b (toe–toe)</td><td>${fx(m.b)} mm</td></tr>
      <tr><td>${g.c >= 0 ? 'Konveksitas' : 'Konkavitas'}</td><td>${fx(Math.abs(g.c))} mm</td></tr>
      <tr><td>a (ISO, segitiga sama kaki terbesar)</td><td>${fx(m.a)} mm</td></tr>
      <tr><td>Throat teoretis AWS (segitiga siku terbesar)</td><td>${fx(m.theo)} mm</td></tr>
      <tr><td>Ukuran fillet efektif (kaki terkecil)</td><td>${fx(m.size)} mm</td></tr>
      <tr><td>Throat aktual (root → muka)</td><td>${fx(m.actual)} mm</td></tr>
      ${g.p > 0 ? `<tr><td>s = a + penetrasi (ISO, bila terbukti)</td><td>${fx(m.s)} mm</td></tr>` : ''}
    </table>`;
    const checks = isoChecks(m, aNom, lvl);
    chk.innerHTML = `<div class="muted" style="font-size:.8rem;margin-bottom:6px">Gambar minta <b>a${fx(aNom)}</b> · ISO 5817 level <b>${lvl}</b></div>` + checks.map((x) => `<div class="st ${x.ok ? 'ok' : 'bad'}"><div><b>${x.id} · ${x.name}</b><span class="muted">terukur ${x.meas} · batas ${x.lim}</span></div><span class="v">${x.ok ? 'OK' : 'TOLAK'}</span></div>`).join('');
    // tantangan
    CHALLENGES.forEach((c) => {
      if (!done.has(c.id) && c.ok(m, checks)) {
        done.add(c.id);
        const li = $(`[data-c="${c.id}"]`, cl); li.classList.add('done'); $('.ck', li).textContent = '✅';
        award(`pn-${c.id}`, 15, 'tantangan penampang');
        if (done.size === CHALLENGES.length) { badge('penampang'); toast('Semua tantangan penampang beres! 🦴'); }
      }
    });
  }
  function showPart(k) {
    part = k; seen.add(k);
    $$('[data-part]', root).forEach((b) => { b.setAttribute('aria-pressed', b.dataset.part === k); if (seen.has(b.dataset.part)) b.classList.add('seen'); });
    info.innerHTML = `<h4 style="margin:0 0 4px">${PARTS[k][0]}</h4><p style="margin:0">${PARTS[k][1]}</p>`;
    award(`part-${k}`, 3, '', true);
    if (seen.size === Object.keys(PARTS).length) badge('anatomi');
    draw();
  }
  $$('input, select', root).forEach((el) => el.addEventListener('input', draw));
  $$('[data-part]', root).forEach((b) => b.addEventListener('click', () => showPart(b.dataset.part)));
  $$('[data-show]', root).forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.show; show[k] = !show[k]; b.setAttribute('aria-pressed', show[k]); draw();
  }));
  $$('[data-preset]', root).forEach((b) => b.addEventListener('click', () => {
    const [z1, z2, c, p] = b.dataset.preset.split(',').map(Number);
    inp('z1').value = z1; inp('z2').value = z2; inp('c').value = c; inp('p').value = p; draw();
  }));
  showPart('throat');
}

// ---------------------------------------------------------
// Kalkulator a ↔ z
// ---------------------------------------------------------
export function initAZ(root) {
  if (!root) return;
  const a = $('[name="a"]', root); const z = $('[name="z"]', root); const out = $('.az-out', root);
  let used = 0;
  const upd = (from) => {
    if (from === 'a') z.value = (+a.value * Math.SQRT2).toFixed(1); else a.value = (+z.value / Math.SQRT2).toFixed(1);
    out.innerHTML = `a = <b>${fx(+a.value)} mm</b> ⇄ z = <b>${fx(+z.value)} mm</b><br><span class="muted">z = a × √2 ≈ a × 1,414 · a = z × 0,707 (hanya untuk fillet sama kaki 90°)</span>`;
    if (++used === 4) award('az-calc', 10, 'kalkulator a↔z');
  };
  a.addEventListener('input', () => upd('a')); z.addEventListener('input', () => upd('z'));
  upd('a');
}

// soal acak a ↔ z
export function makeAZRounds() {
  const As = [3, 4, 5, 6, 7, 8, 10]; const Zs = [4, 5, 6, 8, 10, 12, 14];
  const r = [];
  const opts = (right, wrongs) => {
    const o = [right, ...wrongs].filter((v, i, s) => s.indexOf(v) === i).slice(0, 4);
    const sh = o.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    return { o: sh, a: sh.indexOf(right) };
  };
  for (let i = 0; i < 4; i++) {
    const a = As[(Math.random() * As.length) | 0]; const z = +(a * Math.SQRT2).toFixed(1);
    const { o, a: k } = opts(`z ≈ ${fx(z)} mm`, [`z ≈ ${fx(a * 0.707)} mm`, `z = ${fx(a)} mm`, `z ≈ ${fx(a * 2)} mm`]);
    r.push({ q: `Gambar ISO menulis <b>a${a}</b> (fillet sama kaki). Berapa ukuran kakinya (z)?`, o, a: k, why: `z = a × √2 = ${a} × 1,414 ≈ <b>${fx(z)} mm</b>. Kaki selalu LEBIH BESAR dari throat.` });
  }
  for (let i = 0; i < 4; i++) {
    const z = Zs[(Math.random() * Zs.length) | 0]; const a = +(z / Math.SQRT2).toFixed(1);
    const { o, a: k } = opts(`a ≈ ${fx(a)} mm`, [`a ≈ ${fx(z * 1.414)} mm`, `a = ${fx(z)} mm`, `a = ${fx(z / 2)} mm`]);
    r.push({ q: `Gambar AWS minta fillet <b>${z} mm</b> (ukuran kaki). Berapa throat teoretisnya (a)?`, o, a: k, why: `a = z × 0,707 = ${z} × 0,707 ≈ <b>${fx(a)} mm</b>.` });
  }
  r.push({ q: 'Dua gambar: gambar A menulis <b>a6</b> (ISO), gambar B menulis fillet <b>6 mm</b> (AWS). Mana las yang lebih besar?', o: ['Sama besar', 'A (a6) lebih besar', 'B (6 mm) lebih besar', 'Tidak bisa dibandingkan'], a: 1, why: 'a6 berarti throat 6 mm → kaki ≈ 8,5 mm. Fillet AWS "6 mm" artinya kaki 6 mm → throat ≈ 4,2 mm. Jebakan klasik: angka sama, ukuran beda jauh!' });
  r.push({ q: 'Kenapa kekuatan fillet dihitung dari <b>throat</b>, bukan dari kaki?', o: ['Karena throat lebih mudah diukur', 'Karena fillet paling tipis (dan biasanya patah) di bidang leher', 'Karena kaki tidak pernah sama', 'Karena aturan pabrik'], a: 1, why: 'Bidang leher adalah penampang terkecil logam las. Beban harus lewat situ, jadi throat × panjang las = luas efektif yang menahan beban.' });
  return r.sort(() => Math.random() - 0.5);
}
