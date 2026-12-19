// =========================================================
// Geometri penampang las fillet (mm) + gambar SVG
// Root di (0,0). Plat dasar sepanjang +x (permukaan y = 0), web sepanjang +y (permukaan x = 0).
// Toe 1 = (z1, 0) di plat dasar, toe 2 = (0, z2) di web.
// c = konveksitas (+ cembung, − cekung): simpangan muka las dari garis toe–toe di tengah.
// =========================================================
const SQ2 = Math.SQRT2;

export function faceAt(g, t) {
  const { z1, z2, c } = g;
  const L = Math.hypot(z1, z2); const nx = z2 / L; const ny = z1 / L; // normal keluar (menjauhi root)
  const cx = z1 / 2 + 2 * c * nx; const cy = z2 / 2 + 2 * c * ny; // titik kendali Bezier kuadrat
  const u = 1 - t;
  return [u * u * z1 + 2 * u * t * cx, 2 * u * t * cy + t * t * z2];
}
export function facePts(g, n = 60) { return Array.from({ length: n + 1 }, (_, i) => faceAt(g, i / n)); }

// semua besaran yang dipakai inspektur
export function measure(g) {
  const { z1, z2, c, p = 0 } = g;
  const pts = facePts(g, 120);
  const L = Math.hypot(z1, z2); const nx = z2 / L; const ny = z1 / L;
  const d0 = (z1 * z2) / L; // jarak root ke garis toe–toe
  const minN = Math.min(...pts.map(([x, y]) => x * nx + y * ny)); // garis singgung sejajar toe–toe
  const minSum = Math.min(...pts.map(([x, y]) => x + y)); // garis singgung 45°
  const actual = Math.min(...pts.map(([x, y]) => Math.hypot(x, y))); // throat aktual
  const tTheo = Math.min(d0, minN); // AWS: segitiga siku terbesar di dalam penampang
  const k = tTheo / d0;
  const legIso = Math.min(minSum, z1, z2); // ISO: segitiga sama kaki terbesar
  const a = legIso / SQ2;
  return {
    z1, z2, c, p, b: L, // b = lebar muka (jarak toe–toe)
    theo: tTheo, effLeg1: z1 * k, effLeg2: z2 * k, size: Math.min(z1, z2) * k,
    a, legIso, actual, s: a + p,
    asym: Math.abs(z1 - z2),
    convex: Math.max(0, c), concave: Math.max(0, -c),
  };
}

// batas ISO 5817:2014 untuk fillet (ringkasan latihan; WAJIB dicek dengan dokumen resmi)
export const ISO_FW = {
  convex: (lvl, b) => ({ B: Math.min(1 + 0.1 * b, 3), C: Math.min(1 + 0.15 * b, 4), D: Math.min(1 + 0.25 * b, 5) }[lvl]),
  asym: (lvl, a) => ({ B: 1.5 + 0.15 * a, C: 2 + 0.15 * a, D: 2 + 0.2 * a }[lvl]),
  thinShort: (lvl, a) => ({ B: 0, C: Math.min(0.3 + 0.1 * a, 1), D: Math.min(0.3 + 0.1 * a, 2) }[lvl]),
  thick: (lvl, a) => ({ B: Math.min(1 + 0.15 * a, 3), C: Math.min(1 + 0.2 * a, 4), D: Infinity }[lvl]),
};
export function isoChecks(m, aNom, lvl) {
  const out = [];
  const f = (v) => String(+v.toFixed(2)).replace('.', ',');
  const lc = ISO_FW.convex(lvl, m.b);
  out.push({ id: '503', name: 'Konveksitas berlebih', meas: `${f(m.convex)} mm`, lim: `≤ ${f(lc)} mm`, ok: m.convex <= lc + 1e-9 });
  const la = ISO_FW.asym(lvl, m.a);
  out.push({ id: '512', name: 'Kaki tidak sama (asimetri)', meas: `${f(m.asym)} mm`, lim: `≤ ${f(la)} mm`, ok: m.asym <= la + 1e-9 });
  const thin = aNom - m.a; const lt = ISO_FW.thinShort(lvl, aNom);
  out.push({ id: '5213', name: 'Throat kurang', meas: thin > 0.05 ? `${f(thin)} mm` : '0', lim: lvl === 'B' ? 'tidak boleh' : `≤ ${f(lt)} mm (cacat pendek saja)`, ok: thin <= 0.05 || (lvl !== 'B' && thin <= lt + 1e-9) });
  const thick = m.a - aNom; const lk = ISO_FW.thick(lvl, aNom);
  out.push({ id: '5214', name: 'Throat berlebih', meas: thick > 0.05 ? `${f(thick)} mm` : '0', lim: lk === Infinity ? 'tidak dibatasi' : `≤ ${f(lk)} mm`, ok: thick <= lk + 1e-9 });
  return out;
}

// ---------------------------------------------------------
// Gambar penampang T-joint + fillet sebagai string SVG
// opt: { S skala px/mm, ox, oy posisi root, tw tebal web, tb tebal plat dasar, extra: svg tambahan (dalam koordinat px) }
// ---------------------------------------------------------
export function sectionSVG(g, opt = {}) {
  const S = opt.S ?? 12; const ox = opt.ox ?? 130; const oy = opt.oy ?? 290;
  const tw = opt.tw ?? 8; const tb = opt.tb ?? 6; const W = opt.W ?? 520; const H = opt.H ?? 340;
  const X = (x) => ox + x * S; const Y = (y) => oy - y * S;
  const pts = facePts(g, 50);
  const pen = g.p ?? 0;
  const face = pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' L');
  // batas fusi: dari toe masuk sedikit ke plat, lewat titik penetrasi di root
  const dip = 0.5 + pen * 0.4;
  const rp = [-pen * 0.7, -pen * 0.7];
  const fusion = `M${X(g.z1)},${Y(0)} Q${X(g.z1 * 0.55)},${Y(-dip)} ${X(rp[0])},${Y(rp[1])} Q${X(-dip)},${Y(g.z2 * 0.55)} ${X(0)},${Y(g.z2)}`;
  const haz = `M${X(g.z1 + 1.6)},${Y(0)} Q${X(g.z1 * 0.55)},${Y(-dip - 1.8)} ${X(rp[0] - 1.3)},${Y(rp[1] - 1.3)} Q${X(-dip - 1.8)},${Y(g.z2 * 0.55)} ${X(0)},${Y(g.z2 + 1.6)}`;
  const hatch = opt.hatch !== false;
  const WF = opt.weld ?? '#8b9199'; const PF = opt.plate ?? '#3a4048'; const PL = opt.plateLine ?? '#4a515b';
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Penampang las fillet">
  <defs><pattern id="hx${opt.id || ''}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="${PF}"/>${hatch ? `<line x1="0" y1="0" x2="0" y2="8" stroke="${PL}" stroke-width="2"/>` : ''}</pattern></defs>
  <rect x="${X(-tw)}" y="${Y(0)}" width="${W - X(-tw)}" height="${tb * S}" fill="url(#hx${opt.id || ''})"/>
  <rect x="${X(-tw)}" y="0" width="${tw * S}" height="${Y(0)}" fill="url(#hx${opt.id || ''})"/>
  ${opt.showHaz ? `<path d="${haz} L${X(0)},${Y(0)} Z" fill="#ff7a1a14" stroke="#ff7a1a55" stroke-dasharray="4 4"/>` : ''}
  ${opt.haz ? `<path d="${haz} L${X(0)},${Y(0)} Z" fill="${opt.haz}"/>` : ''}
  <path d="${fusion} L${face.split(' L').reverse().join(' L')} Z" fill="${WF}"/>
  <path d="M${face} L${X(0)},${Y(0)} Z" fill="${WF}" stroke="${opt.faceLine ?? '#d5dae0'}" stroke-width="1.6"/>
  ${opt.noFusion ? '' : pen > 0 ? `<path d="${fusion}" fill="none" stroke="#ffd16699" stroke-width="1.4" stroke-dasharray="5 3"/>` : `<path d="${fusion}" fill="none" stroke="#ffd16655" stroke-width="1.2" stroke-dasharray="5 3"/>`}
  ${opt.extra ? opt.extra({ X, Y, S, pts }) : ''}
</svg>`;
}

// garis ukur dengan label (koordinat mm)
export function dimLine(X, Y, [x1, y1], [x2, y2], label, color = '#49c6f2', off = [0, 0]) {
  const mx = (X(x1) + X(x2)) / 2 + off[0]; const my = (Y(y1) + Y(y2)) / 2 + off[1];
  return `<g><line x1="${X(x1)}" y1="${Y(y1)}" x2="${X(x2)}" y2="${Y(y2)}" stroke="${color}" stroke-width="2" marker-start="url(#none)"/>
  <circle cx="${X(x1)}" cy="${Y(y1)}" r="3" fill="${color}"/><circle cx="${X(x2)}" cy="${Y(y2)}" r="3" fill="${color}"/>
  <text x="${mx}" y="${my}" fill="${color}" font-size="13" text-anchor="middle" paint-order="stroke" stroke="#0c0f14" stroke-width="4">${label}</text></g>`;
}
