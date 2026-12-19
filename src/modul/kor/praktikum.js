// =========================================================
// Modul KOR · Praktikum laju korosi (metode kehilangan berat)
// CR (mm/tahun) = 8,76×10⁴ × W / (A × T × D)  · W gram, A cm², T jam, D g/cm³ (ringkasan ASTM G1/G31)
// =========================================================
import { award, badge } from '../../js/xp.js';
import { $, $$, fx } from '../kit.js';
import { DENS } from './data.js';

export function area(p, l, t, d = 0) { // mm → cm²
  const a = 2 * (p * l + p * t + l * t) - 2 * Math.PI * (d / 2) ** 2 + Math.PI * d * t;
  return a / 100;
}
export function rate(W, A, T, D) { return (8.76e4 * W) / (A * T * D); }
export function kelas(cr) {
  if (cr < 0.02) return ['sangat baik', 'ok'];
  if (cr < 0.1) return ['baik', 'ok'];
  if (cr < 0.5) return ['sedang', 'na'];
  if (cr < 1) return ['buruk', 'bad'];
  return ['sangat buruk', 'bad'];
}

export function initCalc(root) {
  if (!root) return;
  const v = (n) => $(`[name="${n}"]`, root); const out = $('.lk-out', root);
  v('mat').innerHTML = Object.keys(DENS).map((k) => `<option>${k}</option>`).join('');
  function calc() {
    const A = area(+v('p').value, +v('l').value, +v('t').value, +v('d').value);
    const W = +v('w0').value - +v('w1').value; const T = +v('jam').value; const D = DENS[v('mat').value];
    if (!(A > 0 && T > 0 && W >= 0)) { out.innerHTML = '<span class="muted">Lengkapi data.</span>'; return; }
    const cr = rate(W, A, T, D); const [k, c] = kelas(cr);
    out.innerHTML = `<table class="readout"><tr><td>Luas permukaan A</td><td>${fx(A, 2)} cm²</td></tr><tr><td>Kehilangan berat W</td><td>${fx(W * 1000, 1)} mg</td></tr><tr><td>Densitas D</td><td>${fx(D, 2)} g/cm³</td></tr>
      <tr><td>Laju korosi</td><td>${fx(cr, 3)} mm/tahun</td></tr><tr><td>(dalam mpy)</td><td>${fx(cr / 0.0254, 1)} mpy</td></tr></table>
      <div class="st ${c}" style="margin-top:8px"><div><b>Kategori ${k}</b><span class="muted">Kategori kasar untuk diskusi; batas sebenarnya tergantung aplikasi & standar.</span></div><span class="v">${fx(cr, 3)}</span></div>`;
  }
  $$('input, select', root).forEach((x) => x.addEventListener('input', calc)); calc();
}

// lembar data praktikum
export function initLembar(root) {
  if (!root) return;
  const tbody = $('tbody', root); let n = 0;
  const mats = Object.keys(DENS).map((k) => `<option>${k}</option>`).join('');
  function addRow(code = '') {
    n++;
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><input value="${code || `K-${String(n).padStart(2, '0')}`}"></td><td><select>${mats}</select></td>${['p', 'l', 't', 'd', 'w0', 'w1', 'jam'].map((k) => `<td><input type="number" step="any" data-k="${k}" ${k === 'd' ? 'placeholder="0"' : ''}></td>`).join('')}<td class="c-a">–</td><td class="c-w">–</td><td class="c-cr">–</td><td class="c-k">–</td>`;
    tbody.appendChild(tr);
    $$('input, select', tr).forEach((x) => x.addEventListener('input', compute));
  }
  function compute() {
    let ok = 0;
    $$('tr', tbody).forEach((tr) => {
      const g = (k) => parseFloat(($(`[data-k="${k}"]`, tr) || {}).value);
      const A = area(g('p'), g('l'), g('t'), g('d') || 0); const W = g('w0') - g('w1'); const T = g('jam'); const D = DENS[$('select', tr).value];
      if ([A, W, T].every((x) => Number.isFinite(x)) && A > 0 && T > 0) {
        const cr = rate(W, A, T, D); const [k, c] = kelas(cr); ok++;
        $('.c-a', tr).textContent = fx(A, 2); $('.c-w', tr).textContent = fx(W * 1000, 1); $('.c-cr', tr).textContent = fx(cr, 3); const ck = $('.c-k', tr); ck.textContent = k; ck.className = `c-k ${c === 'ok' ? 'good' : c === 'bad' ? 'bad' : ''}`;
      } else ['.c-a', '.c-w', '.c-cr', '.c-k'].forEach((s) => { $(s, tr).textContent = '–'; });
    });
    if (ok >= 3) badge('laju');
    if (ok) award(`lembar-${Math.min(ok, 6)}`, 4, '', true);
  }
  for (let i = 0; i < 4; i++) addRow();
  $('[data-add]', root).addEventListener('click', () => addRow());
  $('[data-csv]', root).addEventListener('click', async () => {
    const head = ['Kode', 'Material', 'p (mm)', 'l (mm)', 't (mm)', 'Ø lubang (mm)', 'W0 (g)', 'W1 (g)', 'Waktu (jam)', 'A (cm2)', 'W (mg)', 'Laju (mm/th)', 'Kategori'];
    const rows = $$('tr', tbody).map((tr) => [...$$('input, select', tr).map((x) => x.value), ...['.c-a', '.c-w', '.c-cr', '.c-k'].map((s) => $(s, tr).textContent)]);
    const csv = [head, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\n');
    try { await navigator.clipboard.writeText(csv); $('.lb-msg', root).textContent = 'CSV disalin. Tempel ke Excel / Google Sheets.'; } catch (e) { $('.lb-msg', root).textContent = csv; }
  });
  $('[data-print]', root).addEventListener('click', () => { document.querySelectorAll('.chapter').forEach((c) => c.classList.toggle('print-me', c.id === 'lembar')); window.print(); });
}
