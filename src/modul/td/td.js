// Modul TD · ronde posisi & nama bagian las
import { pick, shuffle } from '../kit.js';
import { POS } from './data.js';
import { sectionSVG } from '../fw1/geo.js';
import { buttSVG } from '../gw1/geo.js';

export function makePosRounds(n = 8) {
  return shuffle([...POS, ...POS]).slice(0, n).map(([iso, aws, ket]) => {
    if (Math.random() < 0.5) { const o = shuffle([aws, ...shuffle(POS.filter((p) => p[1] !== aws)).slice(0, 3).map((p) => p[1])]); return { q: `Posisi ISO <b>${iso}</b> setara dengan posisi AWS…`, o, a: o.indexOf(aws), why: `${iso} = ${aws} (${ket}).` }; }
    const o = shuffle([iso, ...shuffle(POS.filter((p) => p[0] !== iso)).slice(0, 3).map((p) => p[0])]);
    return { q: `Posisi <b>${ket}</b> (${aws}) dalam notasi ISO 6947…`, o, a: o.indexOf(iso), why: `${ket} = ${iso}.` };
  });
}

const PARTS_F = { toe: 'Toe', root: 'Root', face: 'Face (muka las)', leg: 'Leg / kaki (z)', throat: 'Throat (a)', haz: 'HAZ', fusion: 'Fusion line' };
const PARTS_B = { cap: 'Cap / face reinforcement', rootr: 'Root reinforcement (penetrasi)', toe: 'Toe', gface: 'Groove face (muka kampuh)', haz: 'HAZ' };
export function makePartRounds(n = 8) {
  return Array.from({ length: n }, (_, i) => {
    const fillet = Math.random() < 0.55; const P = fillet ? PARTS_F : PARTS_B; const k = pick(Object.keys(P));
    let svg;
    if (fillet) {
      const g = { z1: 9, z2: 9, c: 0.8, p: 0.6 };
      svg = sectionSVG(g, { S: 12, ox: 120, oy: 220, W: 360, H: 250, tw: 7, tb: 2.4, id: `tp${i}`, showHaz: k === 'haz', extra: ({ X, Y }) => {
        const mk = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#ff7a1a" stroke-width="3"/><text x="${x + 12}" y="${y - 10}" fill="#ff7a1a" font-size="16">?</text>`;
        if (k === 'toe') return mk(X(9), Y(0));
        if (k === 'root') return mk(X(0), Y(0));
        if (k === 'face') return mk(X(5.2), Y(5.2));
        if (k === 'leg') return `<line x1="${X(0)}" y1="${Y(0) + 10}" x2="${X(9)}" y2="${Y(0) + 10}" stroke="#ff7a1a" stroke-width="3"/><text x="${X(4.5)}" y="${Y(0) + 28}" fill="#ff7a1a" font-size="16">?</text>`;
        if (k === 'throat') return `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(4.5)}" y2="${Y(4.5)}" stroke="#ff7a1a" stroke-width="3"/><text x="${X(4.5) + 8}" y="${Y(4.5)}" fill="#ff7a1a" font-size="16">?</text>`;
        if (k === 'haz') return `<text x="${X(10.6)}" y="${Y(-1.2)}" fill="#ff7a1a" font-size="16">? (daerah oranye)</text>`;
        return `<path d="M${X(9)},${Y(0) + 2} Q${X(5)},${Y(-0.9)} ${X(0)},${Y(0)}" stroke="#ff7a1a" stroke-width="3" fill="none"/><text x="${X(5)}" y="${Y(-1.6)}" fill="#ff7a1a" font-size="16">?</text>`;
      } });
    } else {
      svg = buttSVG({ kind: 'V', t: 12, ang: 60, f: 1.5, g: 2 }, { S: 11, W: 15, Wv: 360, Hv: 230, oy: 50, weld: true, hc: 1.6, hr: 1.2, id: `tb${i}`, haz: k === 'haz' ? '#ff7a1a44' : null, extra: ({ X, Y, G }) => {
        const mk = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#ff7a1a" stroke-width="3"/><text x="${x + 12}" y="${y - 10}" fill="#ff7a1a" font-size="16">?</text>`;
        if (k === 'cap') return mk(X(0), Y(1.3));
        if (k === 'rootr') return mk(X(0), Y(-13));
        if (k === 'toe') return mk(X(G.L[0][0] - 1.5), Y(0));
        if (k === 'gface') return `<path d="M${X(G.R[0][0])},${Y(G.R[0][1])} L${X(G.R[1][0])},${Y(G.R[1][1])}" stroke="#ff7a1a" stroke-width="4"/><text x="${X(G.R[0][0]) + 6}" y="${Y(-4)}" fill="#ff7a1a" font-size="16">?</text>`;
        return `<text x="${X(9)}" y="${Y(-6)}" fill="#ff7a1a" font-size="16">? (daerah oranye)</text>`;
      } });
    }
    const right = P[k]; const o = shuffle([right, ...shuffle(Object.values(P).filter((x) => x !== right)).slice(0, 3)]);
    return { q: `Apa nama bagian yang ditandai oranye?<div class="svg-panel" style="max-width:380px;margin-top:10px">${svg}</div>`, o, a: o.indexOf(right), why: `<b>${right}</b>.` };
  });
}
