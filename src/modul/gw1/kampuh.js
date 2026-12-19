// =========================================================
// GW1 · Jenis kampuh (sortir gambar) + simbol groove AWS
// =========================================================
import { pick, shuffle } from '../kit.js';
import { buttSVG } from './geo.js';

const pic = (p, tag) => buttSVG(p, { S: 3.6, W: 14, Wv: 120, Hv: 80, oy: 22, id: tag, hatch: false, plate: '#5a626d' });
const custom = (body) => `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
const PL = '#5a626d';
const U = custom(`<path d="M8,22 L50,22 L50,26 Q50,52 56,52 L56,65 L8,65 Z" fill="${PL}"/><path d="M112,22 L70,22 L70,26 Q70,52 64,52 L64,65 L112,65 Z" fill="${PL}"/>`);
const Jp = custom(`<path d="M8,22 L56,22 L56,65 L8,65 Z" fill="${PL}"/><path d="M112,22 L70,22 L70,26 Q70,52 62,52 L62,65 L112,65 Z" fill="${PL}"/>`);

export const GROOVE_BINS = [
  { k: 'V', label: 'Single V', emoji: 'V' },
  { k: 'X', label: 'Double V (X)', emoji: 'X' },
  { k: 'bevel', label: 'Single bevel', emoji: '⊿' },
  { k: 'square', label: 'Square (I)', emoji: '‖' },
  { k: 'UJ', label: 'U / J', emoji: '∪' },
];
export const GROOVE_ITEMS = [
  { t: `${pic({ kind: 'V', t: 12, ang: 60, f: 1.5, g: 2 }, 'k1')}<small>pelat 12 mm</small>`, k: 'V', why: 'Single V: kedua pelat dibevel, dilas dari satu sisi. Paling umum untuk 6–20 mm.' },
  { t: `${pic({ kind: 'V', t: 8, ang: 70, f: 1, g: 3 }, 'k2')}<small>pelat 8 mm, celah lebar</small>`, k: 'V', why: 'Tetap single V, hanya sudut & celahnya berbeda.' },
  { t: `${pic({ kind: 'X', t: 20, ang: 60, f: 2, g: 2 }, 'k3')}<small>pelat 20 mm</small>`, k: 'X', why: 'Double V (X): dilas dari dua sisi. Logam las lebih sedikit & distorsi lebih seimbang; perlu back gouging.' },
  { t: `${pic({ kind: 'X', t: 16, ang: 50, f: 2, g: 1 }, 'k4')}<small>pelat 16 mm</small>`, k: 'X', why: 'Double V juga, sudut lebih kecil.' },
  { t: `${pic({ kind: 'bevel', t: 12, ang: 45, f: 1.5, g: 3 }, 'k5')}<small>satu pelat dimiringkan</small>`, k: 'bevel', why: 'Single bevel: hanya satu pelat dibevel (sering di posisi horizontal 2G atau sambungan T).' },
  { t: `${pic({ kind: 'bevel', t: 10, ang: 35, f: 1, g: 2 }, 'k6')}<small>bevel 35°</small>`, k: 'bevel', why: 'Single bevel, sudut bevel 35°.' },
  { t: `${pic({ kind: 'square', t: 4, g: 1.5 }, 'k7')}<small>pelat 4 mm</small>`, k: 'square', why: 'Square/I groove: tanpa bevel, untuk pelat tipis.' },
  { t: `${pic({ kind: 'square', t: 6, g: 3 }, 'k8')}<small>pelat 6 mm, celah</small>`, k: 'square', why: 'Square groove dengan celah; penetrasi penuh perlu prosedur yang tepat.' },
  { t: `${U}<small>dasar membulat</small>`, k: 'UJ', why: 'U groove: dasar membulat, logam las lebih sedikit di pelat sangat tebal; perlu permesinan.' },
  { t: `${Jp}<small>satu sisi membulat</small>`, k: 'UJ', why: 'J groove: versi "bevel" dari U, hanya satu pelat.' },
];

// ---------------------------------------------------------
// Simbol groove AWS A2.4 (ringkas)
// ---------------------------------------------------------
const COL = '#e9edf3'; const ACC = '#ff9a4a';
function mark(type, x, yb, down) {
  const d = down ? 1 : -1; const h = 18;
  if (type === 'V') return `<path d="M${x - 11},${yb + d * h} L${x},${yb} L${x + 11},${yb + d * h}" stroke="${ACC}" stroke-width="2.4" fill="none"/>`;
  if (type === 'bevel') return `<path d="M${x},${yb + d * h} L${x},${yb} L${x + 12},${yb + d * h}" stroke="${ACC}" stroke-width="2.4" fill="none"/>`;
  if (type === 'square') return `<path d="M${x - 4},${yb} L${x - 4},${yb + d * h} M${x + 4},${yb} L${x + 4},${yb + d * h}" stroke="${ACC}" stroke-width="2.4"/>`;
  return '';
}
export function grooveSymbol(c) {
  const yb = 100; const x = 220;
  let s = `<svg viewBox="0 0 440 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simbol las groove"><path d="M120,${yb} L56,172" stroke="${COL}" stroke-width="2"/><polygon points="50,180 52,164 64,172" fill="${COL}"/><line x1="120" y1="${yb}" x2="390" y2="${yb}" stroke="${COL}" stroke-width="2"/>`;
  const sides = c.side === 'both' ? [true, false] : [c.side === 'arrow'];
  sides.forEach((down) => {
    const d = down ? 1 : -1;
    s += mark(c.type, x, yb, down);
    if (c.gap != null) s += `<text x="${x}" y="${yb + d * (down ? 15 : 7)}" fill="${COL}" font-size="13" text-anchor="middle">${c.gap}</text>`;
    if (c.ang && c.type !== 'square') s += `<text x="${x + 2}" y="${yb + d * (down ? 38 : 26)}" fill="${COL}" font-size="14" text-anchor="middle">${c.ang}°</text>`;
    if (c.size) s += `<text x="${x - 20}" y="${yb + d * (down ? 16 : 6)}" fill="${COL}" font-size="15" text-anchor="end">${c.size}</text>`;
  });
  if (c.cjp) s += `<path d="M390,${yb} L408,${yb - 14} M390,${yb} L408,${yb + 14}" stroke="${COL}" stroke-width="2"/><text x="412" y="${yb + 5}" fill="${COL}" font-size="14">CJP</text>`;
  s += '<text x="14" y="22" fill="#9aa5b5" font-size="13">AWS A2.4</text></svg>';
  return s;
}
const TYPE_TXT = { V: 'single V', bevel: 'single bevel', square: 'square (I)' };
const SIDE_TXT = { arrow: 'sisi panah', other: 'sisi lain', both: 'kedua sisi' };
function txt(c) {
  const ty = c.side === 'both' ? { V: 'double V (X)', bevel: 'double bevel (K)', square: 'square dua sisi' }[c.type] : TYPE_TXT[c.type];
  return `${ty} di ${SIDE_TXT[c.side]}${c.ang && c.type !== 'square' ? `, sudut ${c.ang}°` : ''}${c.gap != null ? `, celah root ${c.gap} mm` : ''}`;
}
export function makeSymbolRounds(n = 8) {
  const R = [];
  for (let i = 0; i < n; i++) {
    const c = { type: pick(['V', 'V', 'bevel', 'square']), side: pick(['arrow', 'other', 'both']), ang: pick([45, 50, 60]), gap: pick([0, 2, 3]), cjp: Math.random() < 0.4 };
    if (c.type === 'bevel') c.ang = pick([35, 45]);
    const right = txt(c);
    const opts = [right, txt({ ...c, side: c.side === 'arrow' ? 'other' : c.side === 'other' ? 'arrow' : 'arrow' }), txt({ ...c, type: c.type === 'V' ? 'bevel' : 'V' }), `${TYPE_TXT[c.type]} di ${SIDE_TXT[c.side]}, sudut ${c.gap || 2}°, celah root ${c.ang} mm`];
    const o = shuffle([...new Set(opts)]);
    R.push({ q: `Apa arti simbol ini?<div class="svg-panel" style="margin-top:10px">${grooveSymbol(c)}</div>`, o, a: o.indexOf(right),
      why: `AWS: simbol <b>di bawah</b> garis = sisi panah, <b>di atas</b> = sisi lain, kedua sisi = ${c.type === 'V' ? 'double V' : c.type === 'bevel' ? 'double bevel' : 'square dua sisi'}. Angka <b>di dalam</b> simbol = celah root, angka <b>di luar</b> = sudut groove.${c.type === 'bevel' ? ' Untuk bevel, panah menunjuk pelat yang dibevel.' : ''}${c.cjp ? ' "CJP" di ekor = complete joint penetration.' : ''}` });
  }
  return R;
}
