// Modul MAT · ronde klasifikasi consumable & mill certificate
import { fx, pick, shuffle } from '../kit.js';
import { KLAS } from './data.js';

export function makeKlasRounds(n = 8) {
  return shuffle(KLAS).slice(0, n).map(([kode, q, ok, ...wrong]) => {
    const o = shuffle([ok, ...wrong]);
    return { q: `<span class="code-big">${kode}</span><br>${q}`, o, a: o.indexOf(ok), why: `${kode}: ${ok}.` };
  });
}

function makeCert() {
  const heat = `${pick(['A', 'B', 'K', 'T'])}${Math.floor(10000 + Math.random() * 89999)}`;
  const C = +(0.14 + Math.random() * 0.08).toFixed(2); const Mn = +(1.2 + Math.random() * 0.4).toFixed(2); const Cr = 0.05; const Mo = 0.02; const V = 0.01; const Ni = +(0.03 + Math.random() * 0.1).toFixed(2); const Cu = +(0.05 + Math.random() * 0.2).toFixed(2);
  const Re = 330 + Math.round(Math.random() * 90); const Rm = Re + 120 + Math.round(Math.random() * 60);
  const kv = Array.from({ length: 3 }, () => Math.round(14 + Math.random() * 60));
  const t = pick([10, 12, 16, 20]);
  const mark = Math.random() < 0.75 ? heat : heat.slice(0, -1) + ((+heat.slice(-1) + 3) % 10);
  const ce = C + Mn / 6 + (Cr + Mo + V) / 5 + (Ni + Cu) / 15;
  return { heat, mark, C, Mn, Cr, Mo, V, Ni, Cu, Re, Rm, kv, t, ce };
}
function certHTML(c) {
  return `<div class="cert-doc"><div class="cd-head"><b>INSPECTION CERTIFICATE EN 10204 3.1</b><span>PT Baja Contoh (fiktif)</span></div>
    <table class="worksheet"><tr><th>Produk</th><td>Pelat S355J2+N, ${c.t} × 2000 × 6000 mm</td><th>Heat No.</th><td><b>${c.heat}</b></td></tr></table>
    <table class="worksheet"><tr><th>C</th><th>Mn</th><th>Cr</th><th>Mo</th><th>V</th><th>Ni</th><th>Cu</th></tr><tr><td>${fx(c.C, 2)}</td><td>${fx(c.Mn, 2)}</td><td>${fx(c.Cr, 2)}</td><td>${fx(c.Mo, 2)}</td><td>${fx(c.V, 2)}</td><td>${fx(c.Ni, 2)}</td><td>${fx(c.Cu, 2)}</td></tr></table>
    <table class="worksheet"><tr><th>ReH (MPa)</th><th>Rm (MPa)</th><th>KV −20 °C (J)</th></tr><tr><td>${c.Re}</td><td>${c.Rm}</td><td>${c.kv.join(' / ')}</td></tr></table>
    <p class="muted" style="font-size:.8rem;margin:6px 0 0">Penandaan di pelat yang diterima: <b>${c.mark}</b> · Syarat latihan: ReH ≥ 355, Rm 470–630, KV rata-rata ≥ 27 J & tiap nilai ≥ 19 J, CEV ≤ 0,47.</p></div>`;
}
export function makeCertRounds(n = 6) {
  return Array.from({ length: n }, () => {
    const c = makeCert(); const t = pick(['heat', 're', 'kv', 'ce']);
    const doc = certHTML(c);
    if (t === 'heat') { const ok = c.mark === c.heat; return { q: `Apakah penandaan pelat cocok dengan sertifikat?${doc}`, o: ['Cocok, lanjut', 'Tidak cocok: tahan material & klarifikasi'], a: ok ? 0 : 1, why: `Heat no. sertifikat ${c.heat}, penandaan ${c.mark}. ${ok ? 'Sama.' : 'Berbeda satu digit: material belum terbukti sesuai sertifikat.'}` }; }
    if (t === 're') { const ok = c.Re >= 355 && c.Rm >= 470 && c.Rm <= 630; return { q: `Apakah sifat tarik memenuhi?${doc}`, o: ['Memenuhi', 'Tidak memenuhi'], a: ok ? 0 : 1, why: `ReH ${c.Re} ${c.Re >= 355 ? '≥' : '<'} 355; Rm ${c.Rm} ${c.Rm >= 470 && c.Rm <= 630 ? 'dalam' : 'di luar'} 470–630.` }; }
    if (t === 'kv') { const avg = c.kv.reduce((s, x) => s + x, 0) / 3; const ok = avg >= 27 && Math.min(...c.kv) >= 19; return { q: `Apakah uji impak memenuhi?${doc}`, o: ['Memenuhi', 'Tidak memenuhi'], a: ok ? 0 : 1, why: `Rata-rata ${fx(avg, 1)} J (${avg >= 27 ? '≥' : '<'} 27), minimum ${Math.min(...c.kv)} J (${Math.min(...c.kv) >= 19 ? '≥' : '<'} 19).` }; }
    const ok = c.ce <= 0.47; return { q: `Hitung CEV = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15. Memenuhi ≤ 0,47?${doc}`, o: ['Memenuhi', 'Tidak memenuhi'], a: ok ? 0 : 1, why: `CEV = ${fx(c.ce, 3)} ${ok ? '≤' : '>'} 0,47.` };
  });
}
