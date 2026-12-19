// =========================================================
// FW2 Hari 3 · Kualifikasi welder fillet: "welder ini boleh?"
// Ringkasan AWS D1.1 (pelat, fillet) – WAJIB dicek dengan tabel edisi yang dipakai.
// =========================================================
import { pick, shuffle } from '../kit.js';

export const RANGE = { '1F': ['1F'], '2F': ['1F', '2F'], '3F': ['1F', '2F', '3F'], '4F': ['1F', '2F', '4F'], '3F + 4F': ['1F', '2F', '3F', '4F'] };
export const ISO_POS = { '1F': 'PA', '2F': 'PB', '3F': 'PF (naik) / PG (turun)', '4F': 'PD' };
const POS_NAME = { '1F': 'datar (flat)', '2F': 'horizontal', '3F': 'vertikal', '4F': 'atas kepala (overhead)' };
const JOBS = [
  ['1F', 'fillet floor ke pelat dasar, blok dibalik sehingga dilas datar'],
  ['2F', 'longitudinal ke pelat dasar, blok posisi normal'],
  ['3F', 'bracket tegak ke sekat (las vertikal)'],
  ['4F', 'longitudinal ke inner bottom, dilas dari bawah'],
  ['3F', 'stiffener vertikal di bulkhead'],
  ['4F', 'collar plate di langit-langit dasar ganda'],
];

// gambar kecil posisi pengelasan fillet
export function posSVG(p) {
  const w = '#ff9a4a'; const pl = '#5a626d';
  const shapes = {
    '1F': `<rect x="20" y="60" width="70" height="10" fill="${pl}" transform="rotate(-45 55 65)"/><rect x="60" y="60" width="70" height="10" fill="${pl}" transform="rotate(45 95 65)"/><polygon points="75,64 66,52 84,52" fill="${w}"/>`,
    '2F': `<rect x="15" y="80" width="120" height="10" fill="${pl}"/><rect x="70" y="20" width="10" height="60" fill="${pl}"/><polygon points="60,80 70,80 70,70" fill="${w}"/>`,
    '3F': `<rect x="15" y="10" width="10" height="90" fill="${pl}"/><rect x="25" y="50" width="100" height="10" fill="${pl}"/><rect x="25" y="20" width="10" height="30" fill="${w}"/><path d="M55,95 L55,20" stroke="#49c6f2" stroke-width="2" marker-end="url(#ar)"/>`,
    '4F': `<rect x="15" y="15" width="120" height="10" fill="${pl}"/><rect x="70" y="25" width="10" height="60" fill="${pl}"/><polygon points="60,25 70,25 70,35" fill="${w}"/>`,
  };
  return `<svg viewBox="0 0 150 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><marker id="ar" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#49c6f2"/></marker></defs>${shapes[p]}</svg>`;
}

export function makeWelderRounds(n = 8) {
  const R = [];
  for (let i = 0; i < n; i++) {
    const test = pick(Object.keys(RANGE)); const [job, desc] = pick(JOBS);
    const ok = RANGE[test].includes(job);
    const o = ['Boleh, posisi tercakup', 'Tidak boleh, posisi belum tercakup'];
    R.push({
      q: `Welder lulus uji fillet posisi <b>${test}</b>. Pekerjaan berikutnya: ${desc} → posisi <b>${job}</b> (${POS_NAME[job]}).<div class="svg-panel" style="max-width:220px;margin-top:10px">${posSVG(job)}</div>`,
      o, a: ok ? 0 : 1,
      why: `Uji ${test} mencakup: <b>${RANGE[test].join(', ')}</b>. ${ok ? 'Pekerjaan ini tercakup.' : 'Butuh uji posisi lain sebelum welder boleh mengerjakannya.'} <span class="muted">(ringkasan AWS D1.1 untuk pelat; ISO 9606-1 punya tabel sendiri, padanan ${job} = ${ISO_POS[job]})</span>`,
    });
  }
  R.push({ q: 'Welder lulus fillet 2F dengan FCAW. Ia ditugaskan mengelas 2F dengan SMAW. Boleh?', o: ['Boleh, posisinya sama', 'Tidak: proses las berbeda adalah variabel esensial, perlu kualifikasi SMAW'], a: 1, why: 'Proses las termasuk variabel esensial kualifikasi welder (AWS maupun ISO).' });
  return shuffle(R);
}
