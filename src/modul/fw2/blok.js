// =========================================================
// FW2 Hari 1 · Anatomi floor dasar ganda + cek las intermittent
// =========================================================
import { award, badge, toast } from '../../js/xp.js';
import { $, $$, fx, pick } from '../kit.js';

const PARTS = {
  bottom: ['Pelat dasar (bottom shell)', 'Kulit terluar kapal. Longitudinal dan floor dilas fillet ke pelat ini.', 'Cek fillet longitudinal–pelat (menerus/intermittent sesuai gambar), undercut di toe pelat (pelat kulit = anggota utama).'],
  inner: ['Pelat alas dalam (inner bottom / tank top)', 'Lantai di atas dasar ganda. Membentuk tangki di antara dua pelat.', 'Las sering dikerjakan posisi overhead (4F) dari dalam dasar ganda: cek kualifikasi welder!'],
  floor: ['Floor (wrang)', 'Pelat melintang yang menghubungkan pelat dasar dan alas dalam.', 'Fillet dua sisi ke pelat dasar & alas dalam; cek ukuran sesuai tabel rules kelas.'],
  long: ['Longitudinal', 'Profil memanjang (angle/bulb) yang menembus floor lewat slot.', 'Fillet ke pelat (paling panjang di blok), sambungan ke floor/collar plate.'],
  collar: ['Slot & collar plate', 'Lubang tempat longitudinal lewat, ditutup collar plate.', 'Banyak fillet pendek berbelok: cek ujung, crater, dan las yang terputus di sudut.'],
  scallop: ['Scallop', 'Potongan setengah lingkaran di atas sambungan butt pelat.', 'Mencegah las fillet floor menumpuk di atas las butt. Cek las memutar (wrap-around) di tepi scallop.'],
  hole: ['Lightening hole', 'Lubang peringan & akses orang.', 'Tepi lubang dipotong halus, tidak ada takik. Bukan area las, tapi area retak bila tepinya kasar.'],
  stiff: ['Floor stiffener + snipe end', 'Flat bar penegar di floor. Ujungnya dipotong miring (snipe).', 'Ujung snipe = titik konsentrasi tegangan. Cek las ujung & wrap-around, crater crack.'],
  drain: ['Drain / air hole', 'Lubang kecil supaya cairan/udara bisa mengalir antar ruang.', 'Jangan sampai tertutup las. Cek las berhenti rapi di tepinya.'],
  bracket: ['Bracket', 'Pelat segitiga penghubung floor ke struktur samping.', 'Dua fillet panjang + ujung bracket (toe). Retak fatigue sering mulai dari ujung bracket.'],
};

export function initAnatomi(root) {
  if (!root) return;
  const info = $('.ab-info', root);
  const L = [160, 320, 480, 640];
  const longs = L.map((x) => `<g data-p="long"><rect x="${x - 5}" y="230" width="10" height="70" fill="#7b838d"/><rect x="${x - 5}" y="224" width="34" height="8" fill="#7b838d"/></g>`).join('')
    + L.map((x) => `<g data-p="long"><rect x="${x - 5}" y="70" width="10" height="56" fill="#7b838d"/><rect x="${x - 5}" y="124" width="30" height="8" fill="#7b838d"/></g>`).join('');
  const slots = L.map((x) => `<path d="M${x - 14},300 L${x - 14},214 Q${x + 12},200 ${x + 40},214 L${x + 40},236 L${x + 8},236 L${x + 8},300 Z" fill="#11151c"/><rect x="${x + 8}" y="236" width="32" height="40" fill="#5d6773" stroke="#ff9a4a" stroke-width="1.5" data-p="collar"/>`).join('');
  root.querySelector('.ab-svg').innerHTML = `<svg viewBox="0 0 760 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Elevasi floor dasar ganda">
    <rect x="20" y="70" width="700" height="230" fill="#4a525c" data-p="floor"/>
    ${slots}
    <ellipse cx="240" cy="165" rx="36" ry="50" fill="#11151c" data-p="hole"/><ellipse cx="560" cy="165" rx="36" ry="50" fill="#11151c" data-p="hole"/>
    <path d="M392,300 A12,12 0 0 1 416,300 Z" fill="#11151c" data-p="scallop"/><line x1="404" y1="300" x2="404" y2="312" stroke="#ffd166" stroke-dasharray="3 2"/>
    <path d="M86,300 A9,9 0 0 1 104,300 Z" fill="#11151c" data-p="drain"/>
    <g data-p="stiff"><polygon points="395,110 405,100 405,260 395,270" fill="#8a929c"/></g>
    <rect x="720" y="40" width="12" height="272" fill="#5f6873" data-p="bracket"/><polygon points="720,70 720,150 640,70" fill="#6c7581" stroke="#ff9a4a" stroke-width="1.5" data-p="bracket"/>
    ${longs}
    <rect x="0" y="300" width="760" height="12" fill="#6c7581" data-p="bottom"/>
    <rect x="0" y="58" width="732" height="12" fill="#6c7581" data-p="inner"/>
    ${Object.keys(PARTS).map((k, i) => { const pos = { bottom: [40, 328], inner: [40, 50], floor: [300, 90], long: [160, 290], collar: [495, 258], scallop: [404, 286], hole: [240, 165], stiff: [400, 185], drain: [95, 288], bracket: [690, 95] }[k]; return `<g class="hs" data-p="${k}" tabindex="0" role="button" aria-label="${PARTS[k][0]}"><circle cx="${pos[0]}" cy="${pos[1]}" r="11" fill="#ff7a1a"/><text x="${pos[0]}" y="${pos[1] + 4}" text-anchor="middle" font-size="12" fill="#0c0f14">${i + 1}</text></g>`; }).join('')}
  </svg>`;
  const seen = new Set();
  const show = (k) => {
    seen.add(k);
    info.innerHTML = `<h4 style="margin:0 0 4px">${PARTS[k][0]}</h4><p style="margin:0 0 6px">${PARTS[k][1]}</p><p style="margin:0"><b>🔎 Fokus inspektur:</b> ${PARTS[k][2]}</p><p class="muted" style="margin:8px 0 0;font-size:.8rem">${seen.size}/${Object.keys(PARTS).length} bagian dibuka</p>`;
    award(`ab-${k}`, 3, '', true);
    if (seen.size === Object.keys(PARTS).length) { badge('anatomi'); toast('Semua bagian blok sudah kamu buka 🚢'); }
    $$('.hs', root).forEach((h) => h.classList.toggle('on', h.dataset.p === k));
  };
  root.addEventListener('click', (e) => { const g = e.target.closest('[data-p]'); if (g) show(g.dataset.p); });
  root.addEventListener('keydown', (e) => { const g = e.target.closest('.hs'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(g.dataset.p); } });
  info.innerHTML = '<p class="muted" style="margin:0">Klik angka oranye (atau bagian gambar) untuk penjelasan & fokus inspeksinya.</p>';
}

// ---------------------------------------------------------
// Cek las intermittent (tampak atas satu sisi stiffener)
// ---------------------------------------------------------
function makeLine() {
  const l = pick([50, 75, 100]); const p = l + pick([75, 100, 125]);
  const n = Math.max(5, Math.floor((1200 - l) / p) + 1); const L = (n - 1) * p + l;
  let segs = Array.from({ length: n }, (_, i) => ({ a: i * p, b: i * p + l }));
  const errs = new Set();
  const kinds = [];
  const want = 1 + Math.floor(Math.random() * 3);
  const pool = ['short', 'missing', 'end', 'short2', 'shift'];
  while (kinds.length < want) { const k = pick(pool); if (!kinds.includes(k)) kinds.push(k); }
  kinds.forEach((k) => {
    if (k === 'short' || k === 'short2') { const i = 1 + Math.floor(Math.random() * (n - 2)); if (!segs[i].mod) { segs[i].b = segs[i].a + l - pick([15, 20, 25, 30]); segs[i].mod = 'short'; } }
    if (k === 'missing') { const i = 2 + Math.floor(Math.random() * (n - 4)); if (!segs[i].mod) segs[i].mod = 'gone'; }
    if (k === 'end') { const i = Math.random() < 0.5 ? 0 : n - 1; if (!segs[i].mod) segs[i].mod = 'gone'; }
    if (k === 'shift') { const i = 1 + Math.floor(Math.random() * (n - 3)); if (!segs[i].mod && !segs[i + 1].mod) { segs[i].a += 30; segs[i].b += 30; segs[i].mod = 'shift'; } }
  });
  segs = segs.filter((s) => s.mod !== 'gone');
  // elemen: segmen + celah (termasuk kedua ujung)
  const els = [];
  let prev = null;
  segs.forEach((s, i) => {
    const gapStart = prev ? prev.b : 0;
    if (!prev) els.push({ type: 'end', a: 0, b: s.a, val: s.a, bad: s.a > 10 });
    else { const cc = (s.a + s.b) / 2 - (prev.a + prev.b) / 2; els.push({ type: 'gap', a: gapStart, b: s.a, val: cc, bad: cc > p + 0.5 }); }
    els.push({ type: 'seg', a: s.a, b: s.b, val: s.b - s.a, bad: s.b - s.a < l - 0.5 });
    prev = s;
    if (i === segs.length - 1) els.push({ type: 'end', a: s.b, b: L, val: L - s.b, bad: L - s.b > 10 });
  });
  els.forEach((e, i) => { e.id = i; });
  return { l, p, L, els };
}

export function initIntermittent(root) {
  if (!root) return;
  const view = $('.it-view', root); const side = $('.it-side', root);
  const N = 5; let r = 0; let perfect = 0; let R = null; let marks = new Set(); let sel = null; let checked = false;
  function draw() {
    const S = 660 / R.L; const X = (u) => 50 + u * S;
    let s = `<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tampak atas las intermittent">`;
    s += `<rect x="${X(0)}" y="92" width="${R.L * S}" height="14" fill="#5a626d"/><text x="${X(0)}" y="84" fill="#9aa5b5" font-size="12">stiffener (tampak atas), panjang ${R.L} mm</text>`;
    for (let u = 0; u <= R.L; u += 50) s += `<line x1="${X(u)}" y1="150" x2="${X(u)}" y2="${u % 150 === 0 ? 162 : 156}" stroke="#9aa5b5"/>${u % 300 === 0 ? `<text x="${X(u)}" y="176" fill="#9aa5b5" font-size="11" text-anchor="middle">${u}</text>` : ''}`;
    s += `<line x1="${X(0)}" y1="150" x2="${X(R.L)}" y2="150" stroke="#9aa5b5"/>`;
    R.els.forEach((e) => {
      const marked = marks.has(e.id); const isSel = sel === e.id;
      let cls = ''; if (checked) cls = e.bad && marked ? 'hit' : e.bad && !marked ? 'miss' : !e.bad && marked ? 'false' : '';
      const stroke = isSel ? '#49c6f2' : marked ? '#ff4d6d' : 'transparent';
      const col = { hit: '#3ddc97', miss: '#ffd166', false: '#ff4d6d' }[cls];
      if (e.type === 'seg') s += `<rect data-e="${e.id}" x="${X(e.a)}" y="106" width="${Math.max(2, (e.b - e.a) * S)}" height="16" rx="4" fill="#ff9a4a" stroke="${col || stroke}" stroke-width="3" style="cursor:pointer"/>`;
      else s += `<rect data-e="${e.id}" x="${X(e.a)}" y="104" width="${Math.max(6, (e.b - e.a) * S)}" height="20" fill="${col ? col + '33' : marked ? '#ff4d6d22' : 'transparent'}" stroke="${col || stroke}" stroke-width="2" stroke-dasharray="${e.type === 'end' ? '3 3' : '0'}" style="cursor:pointer"/>`;
    });
    s += '</svg>';
    view.innerHTML = s;
  }
  function info() {
    const e = R.els.find((x) => x.id === sel);
    const spec = `<p style="margin:0"><b>Gambar:</b> fillet intermittent satu sisi <b>${R.l}-${R.p}</b> (AWS: panjang segmen ${R.l} mm, pitch ${R.p} mm) + <b>segmen wajib di kedua ujung</b> stiffener.</p>`;
    let body = '';
    if (e) {
      const what = e.type === 'seg' ? `Segmen las · panjang terukur <b>${Math.round(e.val)} mm</b>` : e.type === 'gap' ? `Jarak pusat-ke-pusat segmen di kiri & kanan celah ini · <b>${Math.round(e.val)} mm</b>` : `Ujung stiffener → segmen terdekat · <b>${Math.round(e.val)} mm</b> tanpa las`;
      body = `<div class="defect-info" style="margin-top:10px"><p style="margin:0">${what}</p>${checked ? `<p style="margin:6px 0 0">${e.bad ? '❌ Tidak sesuai gambar' : '✅ Sesuai'}</p>` : `<button type="button" class="btn small ${marks.has(e.id) ? 'ghost' : 'bad-btn'}" data-mark style="margin-top:8px">${marks.has(e.id) ? 'Batalkan tanda' : '🚩 Tandai tidak sesuai'}</button>`}</div>`;
    } else body = '<p class="muted" style="margin:10px 0 0">Klik segmen las (oranye) atau celah di antaranya untuk "mengukur". Tandai yang tidak sesuai, lalu tekan Periksa.</p>';
    side.innerHTML = `<div class="sim-ctx"><b>Ronde ${r + 1}/${N}</b></div>${spec}${body}
      <div class="btn-row" style="margin-top:10px">${checked ? `<button class="btn small" type="button" data-next>${r + 1 < N ? 'Ronde berikutnya →' : 'Lihat hasil 🏁'}</button>` : `<button class="btn small" type="button" data-check>Periksa (${marks.size} ditandai)</button>`}</div><div class="it-fb"></div>`;
    $('[data-mark]', side)?.addEventListener('click', () => { if (marks.has(sel)) marks.delete(sel); else marks.add(sel); draw(); info(); });
    $('[data-check]', side)?.addEventListener('click', check);
    $('[data-next]', side)?.addEventListener('click', () => { r++; if (r < N) start(); else finish(); });
  }
  function check() {
    checked = true;
    const bad = R.els.filter((e) => e.bad);
    const hit = bad.filter((e) => marks.has(e.id)).length; const fals = [...marks].filter((id) => !R.els[id].bad).length;
    const ok = hit === bad.length && fals === 0; if (ok) perfect++;
    award(`it-${r}-${hit}-${fals}`, Math.max(0, hit * 8 - fals * 5), 'cek intermittent', true);
    draw(); info();
    const reasons = bad.map((e) => (e.type === 'seg' ? `segmen ${Math.round(e.val)} mm < ${R.l} mm` : e.type === 'gap' ? `pitch ${Math.round(e.val)} mm > ${R.p} mm (segmen hilang/bergeser)` : `ujung tanpa las ${Math.round(e.val)} mm`));
    $('.it-fb', side).innerHTML = `<div class="callout ${ok ? 'ok' : 'red'}" style="margin-top:10px"><span class="ico">${ok ? '✅' : '📌'}</span><p><b class="tag">${hit}/${bad.length} temuan benar${fals ? ` · ${fals} salah tanda` : ''}</b>${reasons.join('; ')}.<br><span class="muted">Hijau = tepat, kuning = terlewat, merah = salah tanda.</span></p></div>`;
  }
  function start() { R = makeLine(); marks = new Set(); sel = null; checked = false; draw(); info(); }
  function finish() {
    side.innerHTML = `<div class="quiz-result"><div class="big grad">${perfect}/${N}</div><p class="muted">ronde sempurna</p><button class="btn small ghost" type="button">Main lagi ↻</button></div>`;
    if (perfect >= 4) badge('intermit');
    award(`it-done-${perfect}`, perfect * 10, 'cek intermittent');
    $('button', side).onclick = () => { r = 0; perfect = 0; start(); };
  }
  view.addEventListener('click', (e) => { const t = e.target.closest('[data-e]'); if (!t) return; sel = +t.dataset.e; draw(); info(); });
  start();
}
