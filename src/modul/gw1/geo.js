// =========================================================
// Geometri penampang sambungan butt (groove) pelat, dalam mm.
// Permukaan atas pelat kiri di y = 0, pelat kanan turun sebesar mis (hi-lo).
// kind: 'V' (single V), 'X' (double V), 'bevel' (single bevel, pelat kanan), 'square'
// ang = sudut groove total (V/X) atau sudut bevel (bevel)
// =========================================================
const rad = (d) => (d * Math.PI) / 180;

export function groove(p) {
  const { kind = 'V', t = 12, ang = 60, f = 1.5, g = 2, mis = 0 } = p;
  const L = []; const R = []; // titik muka groove dari atas ke bawah (kiri & kanan)
  if (kind === 'square') { L.push([-g / 2, 0], [-g / 2, -t]); R.push([g / 2, -mis], [g / 2, -t - mis]); }
  if (kind === 'V') { const w = (t - f) * Math.tan(rad(ang / 2)); L.push([-g / 2 - w, 0], [-g / 2, -(t - f)], [-g / 2, -t]); R.push([g / 2 + w, -mis], [g / 2, -(t - f) - mis], [g / 2, -t - mis]); }
  if (kind === 'X') { const d = (t - f) / 2; const w = d * Math.tan(rad(ang / 2)); L.push([-g / 2 - w, 0], [-g / 2, -d], [-g / 2, -d - f], [-g / 2 - w, -t]); R.push([g / 2 + w, -mis], [g / 2, -d - mis], [g / 2, -d - f - mis], [g / 2 + w, -t - mis]); }
  if (kind === 'bevel') { const w = (t - f) * Math.tan(rad(ang)); L.push([-g / 2, 0], [-g / 2, -t]); R.push([g / 2 + w, -mis], [g / 2, -(t - f) - mis], [g / 2, -t - mis]); }
  const topW = R[0][0] - L[0][0];
  // luas groove (tanpa reinforcement) → perkiraan logam las
  let area = g * t;
  if (kind === 'V') area += (t - f) ** 2 * Math.tan(rad(ang / 2));
  if (kind === 'X') area += 2 * ((t - f) / 2) ** 2 * Math.tan(rad(ang / 2));
  if (kind === 'bevel') area += ((t - f) ** 2 * Math.tan(rad(ang))) / 2;
  return { L, R, topW, area, kgPerM: (area * 7.85) / 1000 };
}

// SVG penampang. opt: S (px/mm), W (lebar pelat tampil, mm), weld (bool), hc (cap), hr (root), ex (lebar lebih tiap toe),
// show: { dims, labels }, extra(fn) → svg tambahan, colors
export function buttSVG(p, opt = {}) {
  const S = opt.S ?? 14; const Wv = opt.Wv ?? 520; const Hv = opt.Hv ?? 300; const ox = opt.ox ?? Wv / 2; const oy = opt.oy ?? 110;
  const t = p.t ?? 12; const mis = p.mis ?? 0; const Wp = opt.W ?? 16;
  const X = (x) => ox + x * S; const Y = (y) => oy - y * S;
  const G = groove(p);
  const pt = ([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`;
  const plateL = [[-Wp, 0], ...G.L, [-Wp, -t]];
  const plateR = [[Wp, -mis], ...G.R, [Wp, -t - mis]];
  const PF = opt.plate ?? '#3a4048';
  let s = `<svg viewBox="0 0 ${Wv} ${Hv}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Penampang sambungan butt">`;
  s += `<defs><pattern id="bh${opt.id || ''}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="${PF}"/>${opt.hatch === false ? '' : '<line x1="0" y1="0" x2="0" y2="8" stroke="#4a515b" stroke-width="2"/>'}</pattern></defs>`;
  if (opt.haz) {
    const hz = (pts, sgn) => pts.map(([x, y]) => [x + sgn * 2.2, y]);
    s += `<polygon points="${[[G.L[0][0] - 2.5, 0], ...hz(G.L, -1), [G.L[G.L.length - 1][0] - 2.5, -t], [G.R[G.R.length - 1][0] + 2.5, -t - mis], ...hz(G.R, 1).reverse(), [G.R[0][0] + 2.5, -mis]].map(pt).join(' ')}" fill="${opt.haz}"/>`;
  }
  s += `<polygon points="${plateL.map(pt).join(' ')}" fill="url(#bh${opt.id || ''})"/><polygon points="${plateR.map(pt).join(' ')}" fill="url(#bh${opt.id || ''})"/>`;
  if (opt.weld) {
    const ex = opt.ex ?? 1.5; const hc = opt.hc ?? 1.5; const hr = opt.hr ?? 1;
    const lt = [G.L[0][0] - ex, 0]; const rt = [G.R[0][0] + ex, -mis];
    const capC = [(lt[0] + rt[0]) / 2, (lt[1] + rt[1]) / 2 + 2 * hc];
    const Lf = G.L.map(([x, y]) => [x - 0.5, y]); const Rf = G.R.map(([x, y]) => [x + 0.5, y]);
    const lb = Lf[Lf.length - 1]; const rb = Rf[Rf.length - 1];
    const bottomExtra = p.kind === 'X' ? (opt.hc2 ?? hc) : hr;
    const rootL = p.kind === 'X' ? [lb[0] - ex, -t] : [lb[0] - 0.8, -t]; const rootR = p.kind === 'X' ? [rb[0] + ex, -t - mis] : [rb[0] + 0.8, -t - mis];
    const rootC = [(rootL[0] + rootR[0]) / 2, (rootL[1] + rootR[1]) / 2 - 2 * bottomExtra];
    const path = `M${pt(lt)} Q${pt(capC)} ${pt(rt)} L${Rf.map(pt).join(' L')} L${pt(rootR)} Q${pt(rootC)} ${pt(rootL)} L${[...Lf].reverse().map(pt).join(' L')} Z`;
    s += `<path d="${path}" fill="${opt.weldFill ?? '#8b9199'}" stroke="${opt.faceLine ?? '#d5dae0'}" stroke-width="1.4"/>`;
    if (opt.passes) s += opt.passes({ X, Y, G, t, mis });
    if (opt.fusion !== false) s += `<path d="M${G.L.map(pt).join(' L')}" stroke="#ffd16677" stroke-dasharray="5 3" fill="none"/><path d="M${G.R.map(pt).join(' L')}" stroke="#ffd16677" stroke-dasharray="5 3" fill="none"/>`;
  }
  if (opt.extra) s += opt.extra({ X, Y, G, t, mis });
  return `${s}</svg>`;
}

// garis ukur sederhana (px)
export function dim(x1, y1, x2, y2, label, color = '#49c6f2', dx = 0, dy = -6) {
  return `<g><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.6"/><circle cx="${x1}" cy="${y1}" r="2.5" fill="${color}"/><circle cx="${x2}" cy="${y2}" r="2.5" fill="${color}"/>
  <text x="${(x1 + x2) / 2 + dx}" y="${(y1 + y2) / 2 + dy}" fill="${color}" font-size="12" text-anchor="middle" paint-order="stroke" stroke="#0c0f14" stroke-width="4">${label}</text></g>`;
}
