// =========================================================
// Hari 2 · Simbol las fillet: AWS A2.4 vs ISO 2553 (sistem A, garis putus-putus)
// Ringkasan latihan. Konvensi WAJIB dicek dengan standar edisi yang dipakai.
// =========================================================
import { award } from '../../js/xp.js';
import { $, $$, fx, pick } from '../kit.js';

const COL = '#e9edf3'; const ACC = '#ff9a4a';
const J = [120, 110]; const X0 = 200; const REF_END = 400;

function triangle(x, yb, up) {
  const d = up ? -24 : 24;
  return `<polygon points="${x},${yb} ${x + 24},${yb} ${x},${yb + d}" fill="none" stroke="${ACC}" stroke-width="2.4"/>`;
}
function contourMark(x, yb, up, kind) {
  if (!kind || kind === 'none') return '';
  const s = up ? -1 : 1; // arah keluar dari garis referensi
  // titik pada hipotenusa digeser keluar
  const ax = x + 24 + 6; const ay = yb + s * 2; const bx = x + 4; const by = yb + s * 28;
  const mx = (ax + bx) / 2; const my = (ay + by) / 2;
  const nx = 0.707; const ny = s * 0.707;
  if (kind === 'flat') return `<path d="M${ax},${ay} L${bx},${by}" stroke="${COL}" stroke-width="2"/>`;
  const k = kind === 'convex' ? 7 : -7;
  return `<path d="M${ax},${ay} Q${mx + nx * k},${my + ny * k} ${bx},${by}" fill="none" stroke="${COL}" stroke-width="2"/>`;
}

// cfg: { sys:'aws'|'iso', side:'arrow'|'other'|'both', size, sizeType:'a'|'z', len, inter, n, pitch, gap, stagger, allAround, field, contour, tail }
export function symbolSVG(cfg) {
  const iso = cfg.sys === 'iso';
  const yRef = J[1];
  let s = `<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simbol las">`;
  // garis panah & referensi
  s += `<path d="M${J[0]},${J[1]} L56,184" stroke="${COL}" stroke-width="2"/><polygon points="50,192 52,176 64,184" fill="${COL}"/>`;
  s += `<line x1="${J[0]}" y1="${yRef}" x2="${REF_END}" y2="${yRef}" stroke="${COL}" stroke-width="2"/>`;
  const dashY = yRef + 8;
  if (iso && cfg.side !== 'both') s += `<line x1="${J[0] + 6}" y1="${dashY}" x2="${REF_END - 6}" y2="${dashY}" stroke="${COL}" stroke-width="2" stroke-dasharray="9 6"/>`;
  // posisi simbol: AWS arrow = bawah; ISO arrow = di garis utuh (atas, karena garis putus di bawah)
  const places = [];
  const arrowUp = iso; // ISO: simbol sisi panah di atas garis utuh
  if (cfg.side === 'arrow' || cfg.side === 'both') places.push({ up: arrowUp, yb: yRef, x: X0 });
  if (cfg.side === 'other' || cfg.side === 'both') {
    const up = !arrowUp; const yb = iso && cfg.side === 'other' ? dashY : yRef;
    places.push({ up, yb, x: X0 + (cfg.stagger && !iso && cfg.side === 'both' ? 34 : 0) });
  }
  places.forEach((p) => {
    s += triangle(p.x, p.yb, p.up) + contourMark(p.x, p.yb, p.up, cfg.contour);
    const ty = p.up ? p.yb - 8 : p.yb + 19;
    const size = iso ? `${cfg.sizeType}${fx(cfg.size)}` : `${fx(cfg.size)}`;
    s += `<text x="${p.x - 8}" y="${ty}" fill="${COL}" font-size="17" text-anchor="end">${size}</text>`;
    let right = '';
    if (cfg.inter) right = iso ? `${cfg.n} × ${cfg.len} (${cfg.gap})` : `${cfg.len}-${cfg.pitch}`;
    else if (cfg.len) right = `${cfg.len}`;
    if (right) s += `<text x="${p.x + 32}" y="${ty}" fill="${COL}" font-size="17">${right}</text>`;
  });
  if (cfg.allAround) s += `<circle cx="${J[0]}" cy="${J[1]}" r="8" fill="none" stroke="${COL}" stroke-width="2"/>`;
  if (cfg.field) s += `<line x1="${J[0]}" y1="${J[1]}" x2="${J[0]}" y2="${J[1] - 38}" stroke="${COL}" stroke-width="2"/><polygon points="${J[0]},${J[1] - 38} ${J[0] + 20},${J[1] - 31} ${J[0]},${J[1] - 24}" fill="${COL}"/>`;
  if (cfg.tail) s += `<path d="M${REF_END},${yRef} L${REF_END + 18},${yRef - 16} M${REF_END},${yRef} L${REF_END + 18},${yRef + 16}" stroke="${COL}" stroke-width="2"/><text x="${REF_END + 22}" y="${yRef + 6}" fill="${COL}" font-size="15">${cfg.tail}</text>`;
  s += `<text x="14" y="22" fill="#9aa5b5" font-size="13">${iso ? 'ISO 2553 (sistem A)' : 'AWS A2.4'}</text></svg>`;
  return s;
}

// ilustrasi: penampang T-joint (panah menunjuk sudut kiri) + tampak atas las intermittent
export function jointSVG(cfg) {
  const arrowSide = cfg.side === 'arrow' || cfg.side === 'both';
  const otherSide = cfg.side === 'other' || cfg.side === 'both';
  let s = '<svg viewBox="0 0 460 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arti simbol pada sambungan">';
  // penampang
  s += '<rect x="20" y="120" width="170" height="16" fill="#5a626d"/><rect x="98" y="30" width="14" height="90" fill="#5a626d"/>';
  if (arrowSide) s += `<polygon points="80,120 98,120 98,102" fill="${ACC}"/>`;
  if (otherSide) s += `<polygon points="112,120 130,120 112,102" fill="${ACC}"/>`;
  s += `<path d="M30,40 L88,108" stroke="${COL}" stroke-width="2"/><polygon points="94,115 80,107 89,99" fill="${COL}"/>`;
  s += `<text x="40" y="158" fill="#9aa5b5" font-size="12">sisi panah</text><text x="118" y="158" fill="#9aa5b5" font-size="12">sisi lain</text>`;
  // tampak atas
  const x0 = 220; const L = 220; const yA = 70; const yB = 104;
  s += `<text x="${x0}" y="26" fill="#9aa5b5" font-size="12">tampak atas (panjang las ${L === 220 ? '≈ 600 mm' : ''})</text>`;
  s += `<rect x="${x0}" y="${yA + 12}" width="${L}" height="10" fill="#5a626d"/>`;
  const scale = L / 600;
  const segs = (offset) => {
    if (!cfg.inter) return [[0, 600]];
    const p = cfg.sys === 'iso' ? cfg.len + cfg.gap : cfg.pitch;
    const out = []; for (let u = offset; u + cfg.len <= 600; u += p) out.push([u, u + cfg.len]);
    return out;
  };
  const off = cfg.inter && cfg.stagger && cfg.side === 'both' ? (cfg.sys === 'iso' ? (cfg.len + cfg.gap) / 2 : cfg.pitch / 2) : 0;
  if (arrowSide) segs(0).forEach(([a, b]) => { s += `<rect x="${x0 + a * scale}" y="${yA}" width="${(b - a) * scale}" height="10" rx="3" fill="${ACC}"/>`; });
  if (otherSide) segs(off).forEach(([a, b]) => { s += `<rect x="${x0 + a * scale}" y="${yB - 12}" width="${(b - a) * scale}" height="10" rx="3" fill="${ACC}"/>`; });
  if (cfg.inter) {
    const p = cfg.sys === 'iso' ? cfg.len + cfg.gap : cfg.pitch;
    const y = 132;
    s += `<line x1="${x0}" y1="${y}" x2="${x0 + cfg.len * scale}" y2="${y}" stroke="#49c6f2" stroke-width="2"/><text x="${x0}" y="${y + 16}" fill="#49c6f2" font-size="12">l = ${cfg.len}</text>`;
    if (cfg.sys === 'iso') s += `<line x1="${x0 + cfg.len * scale}" y1="${y + 22}" x2="${x0 + p * scale}" y2="${y + 22}" stroke="#ffd166" stroke-width="2"/><text x="${x0 + cfg.len * scale + 4}" y="${y + 36}" fill="#ffd166" font-size="12">e = ${cfg.gap} (celah)</text>`;
    else s += `<line x1="${x0 + (cfg.len / 2) * scale}" y1="${y + 22}" x2="${x0 + (p + cfg.len / 2) * scale}" y2="${y + 22}" stroke="#ffd166" stroke-width="2"/><text x="${x0 + (cfg.len / 2) * scale + 4}" y="${y + 36}" fill="#ffd166" font-size="12">pitch = ${cfg.pitch} (pusat ke pusat)</text>`;
  }
  if (arrowSide) s += `<text x="${x0}" y="${yA - 6}" fill="#9aa5b5" font-size="11">sisi panah</text>`;
  if (otherSide) s += `<text x="${x0}" y="${yB + 12}" fill="#9aa5b5" font-size="11">sisi lain</text>`;
  s += '</svg>';
  return s;
}

const SIDE_TXT = { arrow: 'di <b>sisi panah</b>', other: 'di <b>sisi lain</b> (seberang panah)', both: 'di <b>kedua sisi</b>' };
export function meaning(cfg) {
  const iso = cfg.sys === 'iso';
  const parts = [`Las fillet ${SIDE_TXT[cfg.side]}`];
  if (iso) parts.push(cfg.sizeType === 'a' ? `throat <b>a = ${fx(cfg.size)} mm</b> (kaki ≈ ${fx(cfg.size * Math.SQRT2)} mm)` : `ukuran kaki <b>z = ${fx(cfg.size)} mm</b> (throat ≈ ${fx(cfg.size / Math.SQRT2)} mm)`);
  else parts.push(`ukuran kaki <b>${fx(cfg.size)} mm</b> (throat ≈ ${fx(cfg.size * 0.707)} mm)`);
  if (cfg.inter) {
    parts.push(iso
      ? `intermittent: <b>${cfg.n} segmen</b> @ <b>${cfg.len} mm</b>, <b>celah ${cfg.gap} mm</b> antar segmen`
      : `intermittent: panjang segmen <b>${cfg.len} mm</b>, <b>pitch ${cfg.pitch} mm</b> (pusat ke pusat)`);
    if (cfg.side === 'both') parts.push(cfg.stagger ? 'posisi <b>selang-seling</b> (staggered)' : 'posisi <b>berhadapan</b> (chain)');
  } else if (cfg.len) parts.push(`panjang las <b>${cfg.len} mm</b>`);
  else parts.push('menerus sepanjang sambungan');
  if (cfg.contour && cfg.contour !== 'none') parts.push(`muka las <b>${{ flat: 'rata', convex: 'cembung', concave: 'cekung' }[cfg.contour]}</b>`);
  if (cfg.allAround) parts.push('<b>keliling penuh</b> (all-around)');
  if (cfg.field) parts.push('dilas <b>di lapangan / lokasi pemasangan</b> (field weld)');
  if (cfg.tail) parts.push(`proses <b>${cfg.tail}</b>`);
  return `${parts.join(', ')}.`;
}

export function initBuilder(root) {
  if (!root) return;
  const v = (n) => $(`[name="${n}"]`, root);
  const out = $('.sb-sym', root); const ill = $('.sb-joint', root); const mean = $('.sb-mean', root);
  const used = new Set();
  function cfgFrom(sys) {
    const inter = v('inter').checked;
    return {
      sys, side: v('side').value, size: +v('size').value, sizeType: v('stype').value,
      len: inter ? +v('len').value : (+v('lenc').value || 0), inter, n: +v('n').value, pitch: +v('pitch').value, gap: Math.max(0, +v('pitch').value - +v('len').value),
      stagger: v('stagger').checked, allAround: v('around').checked, field: v('field').checked, contour: v('contour').value,
      tail: v('tail').value ? (sys === 'iso' ? { SMAW: '111', GMAW: '135', FCAW: '136' }[v('tail').value] : v('tail').value) : '',
    };
  }
  function draw() {
    const sys = $('[data-sys][aria-pressed="true"]', root).dataset.sys;
    const c = cfgFrom(sys);
    root.querySelectorAll('.only-inter').forEach((el) => { el.hidden = !c.inter; });
    root.querySelectorAll('.only-cont').forEach((el) => { el.hidden = c.inter; });
    const cA = cfgFrom('aws'); const cI = cfgFrom('iso');
    out.innerHTML = `<div class="grid c2"><div class="svg-panel">${symbolSVG(cA)}</div><div class="svg-panel">${symbolSVG(cI)}</div></div>`;
    ill.innerHTML = jointSVG(c);
    mean.innerHTML = `<p class="meaning">${meaning(c)}</p>${c.inter ? `<p class="muted" style="font-size:.85rem">Perhatikan: AWS menulis <b>${cA.len}-${cA.pitch}</b> (panjang-pitch), ISO menulis <b>${cI.n} × ${cI.len} (${cI.gap})</b> (jumlah × panjang (celah)). Las yang sama, cara tulis beda!</p>` : ''}
      ${c.stagger && sys === 'iso' && c.side === 'both' ? '<p class="muted" style="font-size:.85rem">ISO 2553 punya tanda khusus untuk staggered. Di sini hanya ditampilkan versi AWS; cek standar ISO 2553 edisi yang dipakai.</p>' : ''}`;
    const key = [c.side, c.inter, c.allAround, c.field, c.contour].join('|'); used.add(key);
    if (used.size === 6) award('sym-build', 20, 'perakit simbol');
  }
  $$('input, select', root).forEach((el) => el.addEventListener('input', draw));
  $$('[data-sys]', root).forEach((b) => b.addEventListener('click', () => { $$('[data-sys]', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); draw(); }));
  draw();
}

// ---------------------------------------------------------
// Ronde "baca simbol"
// ---------------------------------------------------------
function randCfg() {
  const sys = pick(['aws', 'iso']); const inter = Math.random() < 0.5;
  const len = pick([50, 75, 100]); const pitch = len + pick([50, 100, 150]);
  return {
    sys, side: pick(['arrow', 'other', 'both']), size: sys === 'iso' ? pick([3, 4, 5, 6, 7]) : pick([5, 6, 8, 10]), sizeType: pick(['a', 'a', 'z']),
    inter, len: inter ? len : 0, pitch, gap: pitch - len, n: pick([4, 5, 6, 8]), stagger: false, allAround: Math.random() < 0.15, field: Math.random() < 0.2, contour: 'none', tail: '',
  };
}
function short(c) {
  const side = { arrow: 'sisi panah', other: 'sisi lain', both: 'kedua sisi' }[c.side];
  const size = c.sys === 'iso' ? (c.sizeType === 'a' ? `throat ${fx(c.size)} mm` : `kaki ${fx(c.size)} mm`) : `kaki ${fx(c.size)} mm`;
  let t = `Fillet ${side}, ${size}`;
  if (c.inter) t += c.sys === 'iso' ? `, ${c.n} segmen × ${c.len} mm, celah ${c.gap} mm` : `, segmen ${c.len} mm, pitch ${c.pitch} mm`;
  if (c.allAround) t += ', keliling penuh';
  if (c.field) t += ', dilas di lapangan';
  return t;
}
export function makeSymbolRounds(n = 8) {
  const R = [];
  for (let i = 0; i < n; i++) {
    const c = randCfg();
    const wrong = [];
    const flip = { ...c, side: c.side === 'arrow' ? 'other' : c.side === 'other' ? 'arrow' : pick(['arrow', 'other']) };
    wrong.push(short(flip));
    if (c.sys === 'iso') wrong.push(short({ ...c, sizeType: c.sizeType === 'a' ? 'z' : 'a' }));
    else wrong.push(short(c).replace(`kaki ${fx(c.size)} mm`, `throat ${fx(c.size)} mm`));
    if (c.inter) wrong.push(c.sys === 'iso' ? short({ ...c, sys: 'aws', pitch: c.gap }) : `Fillet ${{ arrow: 'sisi panah', other: 'sisi lain', both: 'kedua sisi' }[c.side]}, kaki ${fx(c.size)} mm, segmen ${c.len} mm, celah ${c.pitch} mm`);
    else wrong.push(short({ ...c, field: !c.field }));
    wrong.push(short({ ...c, allAround: !c.allAround, side: c.side === 'both' ? 'arrow' : c.side }));
    const right = short(c);
    let opts = [right, ...wrong.filter((w, k, s) => w !== right && s.indexOf(w) === k)];
    let bump = 1; while (opts.length < 4) { const x = short({ ...c, size: c.size + bump++ }); if (!opts.includes(x)) opts.push(x); }
    opts = opts.slice(0, 4).sort(() => Math.random() - 0.5);
    const why = c.sys === 'iso'
      ? `ISO: simbol di garis <b>utuh</b> = sisi panah, di garis <b>putus-putus</b> = sisi lain, tanpa garis putus = kedua sisi. "${c.sizeType}" di depan angka menunjukkan ${c.sizeType === 'a' ? 'throat' : 'kaki'}.${c.inter ? ' Format intermittent: n × l (e), e = celah antar segmen.' : ''}`
      : `AWS: simbol <b>di bawah</b> garis = sisi panah, <b>di atas</b> = sisi lain. Angka kiri = ukuran kaki.${c.inter ? ' Format intermittent: panjang-pitch, pitch diukur pusat ke pusat.' : ''}`;
    R.push({ q: `Apa arti simbol ini?<div class="svg-panel" style="margin-top:10px">${symbolSVG(c)}</div>`, o: opts, a: opts.indexOf(right), why });
  }
  return R;
}
