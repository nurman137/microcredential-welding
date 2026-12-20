// =========================================================
// Modul SS · diagram Schaeffler (disederhanakan) dengan dilusi, ronde heat tint
// =========================================================
import { award, badge } from '../../js/xp.js';
import { $, $$, fx, shuffle } from '../kit.js';
import { ALLOYS, TINT } from './data.js';

export const creq = (a) => a.Cr + a.Mo + 1.5 * a.Si + 0.5 * a.Nb;
export const nieq = (a) => a.Ni + 30 * a.C + 0.5 * a.Mn;
// pendekatan kasar daerah Schaeffler (ILUSTRASI, bukan pengganti diagram resmi / WRC-1992)
export function phase(cr, ni) {
  const fn = Math.max(0, Math.min(100, 3 * (cr - (0.8 * ni + 8.4))));
  const mart = cr < 20 && ni < 16.5 - 0.34 * cr;
  let label; let cls;
  if (mart && fn < 5) { label = 'Martensit (keras, rawan retak)'; cls = 'bad'; }
  else if (mart) { label = 'Martensit + ferit (rawan retak)'; cls = 'bad'; }
  else if (fn === 0) { label = 'Austenit penuh (rawan retak panas)'; cls = 'na'; }
  else if (fn < 3) { label = `Austenit + sedikit ferit (±${fx(fn, 0)}%), di bawah ideal`; cls = 'na'; }
  else if (fn <= 15) { label = `Austenit + ferit ±${fx(fn, 0)}% (aman dari retak panas)`; cls = 'ok'; }
  else if (fn <= 70) { label = `Duplex / ferit tinggi ±${fx(fn, 0)}%`; cls = fn <= 60 ? 'ok' : 'na'; }
  else { label = `Ferit ±${fx(fn, 0)}% (butir kasar, getas)`; cls = 'na'; }
  return { fn, mart, label, cls };
}

export function initSchaeffler(root) {
  if (!root) return;
  const v = (n) => $(`[name="${n}"]`, root); const view = $('.sf-view', root); const out = $('.sf-out', root);
  const base = Object.entries(ALLOYS).filter(([k]) => !k.startsWith('f'));
  const fill = Object.entries(ALLOYS).filter(([k]) => k.startsWith('f'));
  v('b1').innerHTML = base.map(([k, a]) => `<option value="${k}">${a.name}</option>`).join(''); v('b2').innerHTML = v('b1').innerHTML;
  v('fl').innerHTML = fill.map(([k, a]) => `<option value="${k}">${a.name}</option>`).join('');
  v('b1').value = 'cs'; v('b2').value = 's304'; v('fl').value = 'f308';
  const tried = new Set();
  const X = (c) => 50 + (c / 40) * 520; const Y = (n) => 330 - (n / 32) * 300;
  function grid() {
    let s = '';
    for (let c = 0; c <= 40; c += 5) s += `<line x1="${X(c)}" y1="${Y(0)}" x2="${X(c)}" y2="${Y(32)}" stroke="#ffffff10"/><text x="${X(c)}" y="${Y(0) + 16}" fill="#9aa5b5" font-size="10" text-anchor="middle">${c}</text>`;
    for (let n = 0; n <= 32; n += 4) s += `<line x1="${X(0)}" y1="${Y(n)}" x2="${X(40)}" y2="${Y(n)}" stroke="#ffffff10"/><text x="${X(0) - 6}" y="${Y(n) + 4}" fill="#9aa5b5" font-size="10" text-anchor="end">${n}</text>`;
    // garis iso-ferit: cr = 0,8 ni + 8,4 + FN/3
    [0, 5, 10, 20, 40, 80, 100].forEach((f) => { const p = []; for (let n = 0; n <= 32; n += 1) { const c = 0.8 * n + 8.4 + f / 3; if (c <= 40) p.push([X(c), Y(n)]); } if (p.length > 1) s += `<path d="M${p.map((q) => q.join(',')).join(' L')}" stroke="${f === 0 ? '#3ddc97' : '#49c6f2'}" stroke-width="${f === 0 ? 2 : 1}" fill="none" opacity=".75"/><text x="${p[p.length - 1][0] + 2}" y="${p[p.length - 1][1] + 10}" fill="#49c6f2" font-size="9">${f}%F</text>`; });
    // batas martensit: ni = 16,5 − 0,34 cr (sampai Cr_eq 20)
    s += `<path d="M${X(0)},${Y(16.5)} L${X(20)},${Y(9.7)}" stroke="#ff4d6d" stroke-width="2" stroke-dasharray="6 4"/><text x="${X(3)}" y="${Y(4)}" fill="#ff4d6d" font-size="12">M</text>`;
    s += `<text x="${X(8)}" y="${Y(28)}" fill="#3ddc97" font-size="13">A (austenit)</text><text x="${X(33)}" y="${Y(3)}" fill="#49c6f2" font-size="13">F (ferit)</text><text x="${X(24)}" y="${Y(12)}" fill="#9aa5b5" font-size="12">A + F</text>`;
    s += `<text x="${X(40)}" y="${Y(0) + 30}" fill="#9aa5b5" font-size="11" text-anchor="end">Cr ekuivalen = Cr + Mo + 1,5 Si + 0,5 Nb</text><text x="14" y="18" fill="#9aa5b5" font-size="11">Ni ekuivalen = Ni + 30 C + 0,5 Mn</text>`;
    return s;
  }
  function calc() {
    const A1 = ALLOYS[v('b1').value]; const A2 = ALLOYS[v('b2').value]; const F = ALLOYS[v('fl').value]; const D = +v('d').value / 100;
    $('output', root).textContent = `${v('d').value}%`;
    const P = (a) => [creq(a), nieq(a)];
    const p1 = P(A1); const p2 = P(A2); const pf = P(F);
    const pb = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
    const pw = [(1 - D) * pf[0] + D * pb[0], (1 - D) * pf[1] + D * pb[1]];
    const ph = phase(pw[0], pw[1]);
    const dot = (p, col, lab, dy = -10) => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="7" fill="${col}"/><text x="${X(p[0]) + 9}" y="${Y(p[1]) + dy}" fill="${col}" font-size="11">${lab}</text>`;
    view.innerHTML = `<svg viewBox="0 0 600 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram Schaeffler disederhanakan">${grid()}
      <line x1="${X(p1[0])}" y1="${Y(p1[1])}" x2="${X(p2[0])}" y2="${Y(p2[1])}" stroke="#9aa5b5" stroke-dasharray="3 3"/><line x1="${X(pb[0])}" y1="${Y(pb[1])}" x2="${X(pf[0])}" y2="${Y(pf[1])}" stroke="#ffd166" stroke-dasharray="3 3"/>
      ${dot(p1, '#9aa5b5', 'induk 1')}${dot(p2, '#9aa5b5', 'induk 2', 14)}${dot(pf, '#ff9a4a', 'filler')}<circle cx="${X(pw[0])}" cy="${Y(pw[1])}" r="9" fill="#ffd166" stroke="#0c0f14" stroke-width="2"/><text x="${X(pw[0]) + 12}" y="${Y(pw[1]) + 4}" fill="#ffd166" font-size="12">las</text></svg>`;
    out.innerHTML = `<div class="st ${ph.cls}"><div><b>Logam las: ${ph.label}</b><span class="muted">Cr_eq ${fx(pw[0], 1)} · Ni_eq ${fx(pw[1], 1)} · dilusi ${v('d').value}% dari logam induk (rata-rata kedua sisi)</span></div><span class="v">${ph.cls === 'ok' ? 'baik' : ph.cls === 'bad' ? 'hindari' : 'perhatian'}</span></div>`;
    tried.add(`${v('b1').value}-${v('b2').value}-${v('fl').value}`);
    if (tried.size >= 3) badge('schaeffler');
    const pair = [v('b1').value, v('b2').value].sort().join('+');
    if (pair === 'cs+s304' && ph.cls === 'ok' && D >= 0.25) { badge('dissimilar'); award('ss-dissim', 15, 'filler beda logam'); }
  }
  $$('input, select', root).forEach((x) => x.addEventListener('input', calc));
  calc();
}

const TINT_COL = { 'Perak/terang, tanpa warna': '#d9dde2', 'Kuning muda (straw)': '#e8dca0', 'Kuning keemasan': '#d6a94a', 'Coklat kemerahan': '#9a5a3a', 'Biru / ungu': '#4b5ba8', 'Abu-abu kusam / hitam berkerak': '#3a3d42' };
export function makeTintRounds() {
  return shuffle(TINT).map(([t, ok]) => ({
    q: `Contoh spesifikasi: heat tint <b>diterima sampai kuning muda</b>; lebih gelap wajib dibersihkan (brushing/pickling) lalu diperiksa ulang. Warna di HAZ las:<div style="margin-top:10px;display:flex;gap:10px;align-items:center"><span style="display:inline-block;width:120px;height:40px;border-radius:8px;background:linear-gradient(90deg,#c9ced5, ${TINT_COL[t]} 40%, ${TINT_COL[t]} 60%, #c9ced5)"></span><b>${t}</b></div>`,
    o: ['Diterima apa adanya', 'Harus dibersihkan & diperiksa ulang'], a: ok ? 0 : 1,
    why: ok ? 'Masih dalam batas contoh spesifikasi.' : 'Lebih gelap dari batas: oksida lebih tebal, lapisan pasif rusak → ketahanan korosi turun. Batas sebenarnya mengikuti spesifikasi proyek (mis. kartu warna AWS D18.x).',
  }));
}
