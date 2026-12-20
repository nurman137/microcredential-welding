// =========================================================
// Modul WEAR · ronde mekanisme & solusi, kalkulator Archard, lab dilusi hardfacing, temuan inspeksi
// =========================================================
import { award, badge } from '../../js/xp.js';
import { $, $$, fx, shuffle } from '../kit.js';
import { MEK, MEK_KASUS, SOL, SOL_KASUS, TEMUAN } from './data.js';

const mcq = (list, names, n, pre = '') => shuffle(list).slice(0, n).map(([t, k]) => {
  const o = shuffle([names[k], ...shuffle(names.filter((x) => x !== names[k])).slice(0, 3)]);
  return { q: pre + t, o, a: o.indexOf(names[k]), why: `<b>${names[k]}</b>.` };
});
export const makeMekRounds = () => mcq(MEK_KASUS, MEK, 8);
export const makeSolRounds = () => mcq(SOL_KASUS, SOL, 7, 'Pilih solusi paling cocok: ');
export const makeTemuanRounds = () => shuffle(TEMUAN).map(([t, ok, why]) => ({ q: `Temuan: ${t}`, o: ['Accept', 'Reject / perbaiki'], a: ok ? 0 : 1, why }));

// ---------------- kalkulator Archard ----------------
const MATS = { s275: ['Baja lunak S275', 150], q400: ['Pelat Q&T 400 HB', 420], q500: ['Pelat Q&T 500 HB', 530], crc: ['Hardfacing kromium karbida', 750], wc: ['HVOF karbida tungsten', 1200] };
export function initArchard(root) {
  if (!root) return;
  const v = (n) => $(`[name="${n}"]`, root); const out = $('.ar-out', root); const used = new Set();
  v('mat').innerHTML = Object.entries(MATS).map(([k, [n, h]]) => `<option value="${k}">${n} (±${h} HV)</option>`).join('');
  function calc() {
    const F = +v('F').value; const s = +v('s').value * 1e6; const K = +v('K').value;
    $$('output', root).forEach((o) => { const n = o.dataset.for; o.textContent = n === 'F' ? `${v('F').value} N` : n === 's' ? `${v('s').value} km` : v('K').selectedOptions?.[0]?.text || ''; });
    const vol = (h) => (K * F * s) / (h * 9.81); // mm³
    const area = 5000; // mm² (100 × 50)
    const rows = Object.entries(MATS).map(([k, [n, h]]) => ({ k, n, h, V: vol(h), d: vol(h) / area }));
    const max = Math.max(...rows.map((r) => r.d));
    const cur = rows.find((r) => r.k === v('mat').value);
    out.innerHTML = `<div class="st na"><div><b>${cur.n}</b><span class="muted">Volume aus ≈ ${fx(cur.V, 0)} mm³ → kedalaman ±${fx(cur.d, 2)} mm pada bidang 100 × 50 mm</span></div><span class="v">${fx(cur.d, 2)} mm</span></div>
      <div class="bars">${rows.map((r) => `<div class="bar-row ${r.k === cur.k ? 'on' : ''}"><span>${r.n}</span><i style="width:${(100 * r.d) / max}%"></i><b>${fx(r.d, 2)} mm</b></div>`).join('')}</div>
      <p class="muted" style="font-size:.8rem;margin:6px 0 0">V = K·F·s/H. Model sederhana; K sangat bergantung pada pasangan material & kondisi. Kekerasan bukan satu-satunya faktor (ketangguhan, struktur mikro, tumbukan).</p>`;
    used.add(cur.k); if (used.size >= 4) badge('archard');
  }
  $$('input, select', root).forEach((x) => x.addEventListener('input', calc)); calc();
}

// ---------------- lab dilusi hardfacing ----------------
const PROC = { PTA: 8, GTAW: 15, FCAW: 25, SMAW: 30, SAW: 40 };
export function initDilusi(root) {
  if (!root) return;
  const v = (n) => $(`[name="${n}"]`, root); const view = $('.dl-view', root); const out = $('.dl-out', root);
  v('proc').innerHTML = Object.entries(PROC).map(([k, d]) => `<option value="${k}" ${k === 'SMAW' ? 'selected' : ''}>${k} (dilusi ±${d}%)</option>`).join('');
  const Hf = 750; const Hb = 160; const target = 600; const found = new Set();
  function calc() {
    const D = PROC[v('proc').value] / 100; const n = +v('n').value;
    $('output', root).textContent = `${n} lapis`;
    const H = Array.from({ length: n }, (_, i) => Hf - (Hf - Hb) * D ** (i + 1));
    const minN = (() => { for (let k = 1; k <= 6; k++) if (Hf - (Hf - Hb) * D ** k >= target) return k; return null; })();
    const W = 420; const lay = 26;
    let s = `<svg viewBox="0 0 ${W} 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lapisan hardfacing"><rect x="20" y="${200 - 0}" width="${W - 40}" height="26" fill="#5a626d"/><text x="26" y="218" fill="#e9edf3" font-size="11">logam induk ±${Hb} HV</text>`;
    H.forEach((h, i) => { const y = 200 - (i + 1) * lay; const c = Math.round(120 + (h - Hb) / (Hf - Hb) * 110); s += `<rect x="20" y="${y}" width="${W - 40}" height="${lay - 2}" rx="4" fill="rgb(${c},${Math.round(c * 0.75)},${Math.round(c * 0.45)})"/><text x="30" y="${y + 17}" fill="#0c0f14" font-size="12">lapis ${i + 1}: ±${fx(h, 0)} HV · logam induk ${fx(100 * D ** (i + 1), 1)}%</text>`; });
    s += `<text x="${W - 22}" y="20" fill="#ffd166" font-size="11" text-anchor="end">target permukaan ≥ ${target} HV</text></svg>`;
    view.innerHTML = s;
    const top = H[H.length - 1]; const ok = top >= target;
    out.innerHTML = `<div class="st ${ok ? 'ok' : 'bad'}"><div><b>Kekerasan permukaan ±${fx(top, 0)} HV</b><span class="muted">${ok ? 'Memenuhi target.' : 'Belum mencapai target: lapisan masih terdilusi.'} Dengan ${v('proc').value}, minimum <strong>${minN ?? '> 6'}</strong> lapis.</span></div><span class="v">${ok ? 'OK' : 'kurang'}</span></div>
      <p class="muted" style="font-size:.8rem;margin:6px 0 0">Model kasar: kekerasan dicampur linear menurut fraksi logam induk (Dⁿ). Logam las murni ±${Hf} HV. Tambah lapisan juga menambah risiko retak & biaya: ikuti prosedur.</p>`;
    if (ok && n === minN) { found.add(v('proc').value); if (found.size >= 2) badge('dilusi'); award(`dl-${v('proc').value}`, 6, 'lapisan minimum', true); }
  }
  $$('input, select', root).forEach((x) => x.addEventListener('input', calc)); calc();
}
