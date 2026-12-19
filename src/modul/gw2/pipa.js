// =========================================================
// GW2 Hari 1 · Kalkulator pipa, sambungan pipa, posisi uji, posisi jam
// =========================================================
import { award } from '../../js/xp.js';
import { $, fx, pick, shuffle } from '../kit.js';
import { PIPES } from './data.js';

export function initPipeCalc(root) {
  if (!root) return;
  const n = $('[name="nps"]', root); const s = $('[name="sch"]', root); const out = $('.pc-out', root); const view = $('.pc-view', root);
  n.innerHTML = Object.keys(PIPES).map((k) => `<option value="${k}" ${k === '6' ? 'selected' : ''}>NPS ${k}</option>`).join('');
  const used = new Set();
  function upd() {
    const P = PIPES[n.value]; const wt = P[s.value]; const id = P.od - 2 * wt; const kg = (P.od - wt) * wt * 0.02466;
    out.innerHTML = `<table class="readout"><tr><td>OD (diameter luar)</td><td>${fx(P.od)} mm</td></tr><tr><td>Tebal dinding (Tw)</td><td>${fx(wt, 2)} mm</td></tr><tr><td>ID (diameter dalam)</td><td>${fx(id)} mm</td></tr><tr><td>Berat pipa</td><td>${fx(kg)} kg/m</td></tr><tr><td>Keliling luar (untuk posisi jam)</td><td>${fx(Math.PI * P.od, 0)} mm</td></tr></table>`;
    const S = 150 / P.od * 0.9; const c = 160;
    view.innerHTML = `<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Penampang pipa"><circle cx="${c}" cy="${c}" r="${(P.od / 2) * S}" fill="#5a626d"/><circle cx="${c}" cy="${c}" r="${(id / 2) * S}" fill="#0c0f14"/>
      <line x1="${c - (P.od / 2) * S}" y1="${c}" x2="${c + (P.od / 2) * S}" y2="${c}" stroke="#49c6f2" stroke-dasharray="4 3"/><text x="${c}" y="${c - 8}" fill="#49c6f2" font-size="14" text-anchor="middle">OD ${fx(P.od)}</text>
      <text x="${c}" y="${c + (P.od / 2) * S + 22}" fill="#ffd166" font-size="13" text-anchor="middle">Tw ${fx(wt, 2)} mm</text></svg>`;
    used.add(`${n.value}${s.value}`); if (used.size === 5) award('gw2-pipecalc', 10, 'kalkulator pipa');
  }
  n.addEventListener('input', upd); s.addEventListener('input', upd); upd();
}

// ---------- sortir sambungan pipa ----------
const PL = '#5a626d'; const WD = '#ff9a4a';
const svg = (b) => `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${b}</svg>`;
export const PJ_BINS = [
  { k: 'butt', label: 'Butt girth weld', emoji: '⭕' },
  { k: 'socket', label: 'Socket weld (fillet)', emoji: '🔌' },
  { k: 'branch', label: 'Branch / nozzle', emoji: '⊥' },
  { k: 'flange', label: 'Flange slip-on (fillet)', emoji: '⭘' },
];
export const PJ_ITEMS = [
  { t: `${svg(`<rect x="6" y="28" width="52" height="24" fill="${PL}"/><rect x="62" y="28" width="52" height="24" fill="${PL}"/><polygon points="54,28 66,28 62,52 58,52" fill="${WD}"/>`)}<small>pipa ke pipa</small>`, k: 'butt', why: 'Butt girth weld: groove melingkar. Fokus modul ini.' },
  { t: `${svg(`<rect x="6" y="28" width="52" height="24" fill="${PL}"/><rect x="58" y="22" width="18" height="36" fill="#7b838d"/><rect x="76" y="28" width="38" height="24" fill="${PL}"/><polygon points="54,28 66,28 62,52 58,52" fill="${WD}"/>`)}<small>pipa ke fitting (weld neck)</small>`, k: 'butt', why: 'Pipa ke fitting/weld neck flange: tetap butt girth.' },
  { t: `${svg(`<rect x="40" y="18" width="70" height="44" fill="#7b838d"/><rect x="8" y="28" width="56" height="24" fill="${PL}"/><polygon points="32,28 40,28 40,20" fill="${WD}"/><polygon points="32,52 40,52 40,60" fill="${WD}"/>`)}<small>pipa masuk soket fitting</small>`, k: 'socket', why: 'Socket weld: fillet di mulut soket. Jangan lupa gap ±1,5 mm di dasar soket.' },
  { t: `${svg(`<rect x="6" y="46" width="108" height="20" fill="${PL}"/><rect x="48" y="10" width="24" height="36" fill="${PL}"/><polygon points="40,46 48,46 48,38" fill="${WD}"/><polygon points="72,46 80,46 72,38" fill="${WD}"/>`)}<small>pipa cabang di pipa utama</small>`, k: 'branch', why: 'Branch connection (set-on/set-in): sering kombinasi groove + fillet. Bentuk saddle membuat posisi las berubah-ubah.' },
  { t: `${svg(`<rect x="6" y="46" width="108" height="20" fill="${PL}"/><rect x="50" y="6" width="20" height="40" fill="${PL}"/><rect x="40" y="40" width="40" height="6" fill="#7b838d"/><polygon points="44,40 50,40 50,34" fill="${WD}"/>`)}<small>nozzle dengan pad penguat</small>`, k: 'branch', why: 'Nozzle + pad penguat: ingat lubang tell-tale di pad untuk uji kebocoran.' },
  { t: `${svg(`<rect x="70" y="10" width="16" height="60" fill="#7b838d"/><rect x="8" y="28" width="74" height="24" fill="${PL}"/><polygon points="62,28 70,28 70,20" fill="${WD}"/><polygon points="62,52 70,52 70,60" fill="${WD}"/><polygon points="82,30 86,30 82,34" fill="${WD}"/>`)}<small>pipa masuk flange</small>`, k: 'flange', why: 'Slip-on flange: fillet di luar dan di dalam (muka flange).' },
];

// ---------- posisi uji pipa (ringkasan ASME IX, groove) ----------
export const POS = {
  '1G': { range: ['F'], d: 'sumbu mendatar, pipa DIPUTAR, las di atas (datar)' },
  '2G': { range: ['F', 'H'], d: 'sumbu tegak, las melingkar horizontal' },
  '5G': { range: ['F', 'V', 'O'], d: 'sumbu mendatar, pipa DIAM, welder mengelilingi pipa' },
  '6G': { range: ['F', 'H', 'V', 'O'], d: 'sumbu miring ±45°, pipa diam' },
  '2G + 5G': { range: ['F', 'H', 'V', 'O'], d: 'gabungan dua uji' },
};
const POS_NAME = { F: 'datar', H: 'horizontal', V: 'vertikal', O: 'overhead' };
export function posSVG(p) {
  const pipe = (x, y, w, h, rot) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#5a626d"/><rect x="${x + w / 2 - 3}" y="${y - 2}" width="6" height="${h + 4}" fill="#ff9a4a"/></g>`;
  const sh = { '1G': `${pipe(15, 40, 120, 30, 0)}<path d="M60,22 A20,10 0 1 1 90,22" stroke="#49c6f2" fill="none" stroke-width="2"/><text x="75" y="105" fill="#9aa5b5" font-size="11" text-anchor="middle">diputar</text>`,
    '2G': '<rect x="60" y="5" width="30" height="100" rx="6" fill="#5a626d"/><rect x="57" y="52" width="36" height="6" fill="#ff9a4a"/>',
    '5G': pipe(15, 40, 120, 30, 0), '6G': pipe(15, 40, 120, 30, -45), '2G + 5G': pipe(15, 40, 120, 30, 0) };
  return `<svg viewBox="0 0 150 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${sh[p] || ''}</svg>`;
}
const JOBS = [
  [['F', 'V', 'O'], 'girth weld pipa mendatar di rak pipa (pipa tidak bisa diputar)'],
  [['H'], 'pipa tegak di riser, las melingkar'],
  [['F'], 'spool pipa di bengkel, bisa diputar di roller'],
  [['F', 'H', 'V', 'O'], 'pipa miring di tangga kapal, semua posisi'],
  [['V', 'O'], 'bagian bawah pipa mendatar yang tidak bisa diputar'],
];
export function makePosRounds(n = 8) {
  const R = [];
  for (let i = 0; i < n; i++) {
    const test = pick(Object.keys(POS)); const [need, desc] = pick(JOBS);
    const ok = need.every((x) => POS[test].range.includes(x));
    R.push({ q: `Welder lulus uji pipa posisi <b>${test}</b> (${POS[test].d}). Pekerjaan: ${desc} → butuh posisi <b>${need.map((x) => POS_NAME[x]).join(', ')}</b>.<div class="svg-panel" style="max-width:220px;margin-top:10px">${posSVG(test)}</div>`,
      o: ['Boleh, tercakup', 'Tidak boleh, belum tercakup'], a: ok ? 0 : 1,
      why: `${test} mencakup: <b>${POS[test].range.map((x) => POS_NAME[x]).join(', ')}</b> (ringkasan ASME IX untuk groove; cek QW-461.9 / standar proyek).` });
  }
  return R;
}

// ---------- posisi jam ----------
export function clockSVG(h, od, label = true) {
  const c = 110; const r = 80;
  let s = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Posisi jam"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#5a626d" stroke-width="14"/>`;
  for (let k = 1; k <= 12; k++) { const a = (k / 12) * 2 * Math.PI; s += `<text x="${c + Math.sin(a) * (r + 22)}" y="${c - Math.cos(a) * (r + 22) + 4}" fill="#9aa5b5" font-size="12" text-anchor="middle">${k}</text>`; }
  if (h != null) { const a = (h / 12) * 2 * Math.PI; s += `<path d="M${c},${c - r} A${r},${r} 0 ${h > 6 ? 1 : 0} 1 ${c + Math.sin(a) * r},${c - Math.cos(a) * r}" stroke="#49c6f2" stroke-width="4" fill="none"/><circle cx="${c + Math.sin(a) * r}" cy="${c - Math.cos(a) * r}" r="8" fill="#ff4d6d"/>`; }
  s += `<text x="${c}" y="${c + 4}" fill="#e9edf3" font-size="12" text-anchor="middle">${label ? `OD ${fx(od)} mm` : ''}</text><text x="${c}" y="${c + 20}" fill="#9aa5b5" font-size="10" text-anchor="middle">dilihat searah aliran</text></svg>`;
  return s;
}
export function initClock(root) {
  if (!root) return;
  const h = $('[name="h"]', root); const od = $('[name="od"]', root); const view = $('.ck-view', root); const out = $('.ck-out', root);
  const upd = () => { const H = +h.value; const D = +od.value; view.innerHTML = clockSVG(H, D); out.innerHTML = `Jam <b>${fx(H)}</b> → jarak keliling dari titik 12 ≈ <b>${fx((Math.PI * D * H) / 12, 0)} mm</b> (searah jarum jam)<br><span class="muted">s = π × OD × jam ÷ 12</span>`; };
  h.addEventListener('input', upd); od.addEventListener('input', upd); upd();
}
export function makeClockRounds(n = 8) {
  const R = [];
  for (let i = 0; i < n; i++) {
    const od = pick([114.3, 168.3, 219.1, 323.9]); const H = pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]);
    const s = Math.round((Math.PI * od * H) / 12);
    if (Math.random() < 0.5) {
      const o = shuffle([...new Set([s, Math.round(s / 2), Math.round(s * 1.5), Math.round((od * H) / 12)])]).map((x) => `${x} mm`);
      R.push({ q: `Temuan di posisi jam <b>${H}</b> pada pipa OD ${fx(od)} mm. Berapa jarak keliling dari titik 12 (searah jarum jam)?<div class="svg-panel" style="max-width:240px;margin-top:10px">${clockSVG(H, od)}</div>`, o, a: o.indexOf(`${s} mm`), why: `π × ${fx(od)} × ${H}/12 ≈ <b>${s} mm</b>. Jangan lupa π: memakai OD langsung adalah kesalahan umum.` });
    } else {
      const o = shuffle([...new Set([H, (H + 6) % 12 || 12, (12 - H) || 12, (H % 12) + 1])]).map((x) => `jam ${x}`);
      R.push({ q: `Meteran keliling menunjukkan <b>${s} mm</b> dari titik 12 (searah jarum jam) pada pipa OD ${fx(od)} mm. Temuan ada di posisi jam…`, o, a: o.indexOf(`jam ${H}`), why: `Jam = 12 × s ÷ (π × OD) = 12 × ${s} ÷ ${fx(Math.PI * od, 0)} ≈ <b>${H}</b>.` });
    }
  }
  return R;
}
