// =========================================================
// GW2 Hari 2 · Putar pipa untuk meratakan hi-lo + borescope root
// =========================================================
import { award, badge, toast } from '../../js/xp.js';
import { $, $$, fx, pick, shuffle } from '../kit.js';

const LIM = 1.6;
const rad = (d) => (d * Math.PI) / 180;
function makeHilo(impossible) {
  const R = 154.1 / 2;
  const dA = +(0.5 + Math.random() * 0.6).toFixed(2); const dB = +(0.5 + Math.random() * 0.6).toFixed(2);
  const dR = impossible ? +(1.5 + Math.random() * 0.5).toFixed(2) : +(Math.random() * 0.3).toFixed(2);
  return { R, dA, dB, dR, th0: 50 + Math.random() * 80 };
}
const hiloAt = (P, th, phi) => Math.abs(P.dR + P.dB * Math.cos(2 * rad(phi - th)) - P.dA * Math.cos(2 * rad(phi)));
const maxHilo = (P, th) => { let m = 0; for (let f = 0; f < 360; f += 3) m = Math.max(m, hiloAt(P, th, f)); return m; };

export function initHilo(root) {
  if (!root) return;
  const view = $('.hl-view', root); const side = $('.hl-side', root);
  const PLAN = shuffle([false, false, false, true]); let r = 0; let P = null; let th = 0; let right = 0; let done = false;
  function draw() {
    const c = 150; const K = 26; const base = 95;
    const ring = (fn, col) => { let d = ''; for (let f = 0; f <= 360; f += 4) { const rr = base + fn(f) * K; const x = c + Math.sin(rad(f)) * rr; const y = c - Math.cos(rad(f)) * rr; d += `${f ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`; } return `<path d="${d}Z" fill="none" stroke="${col}" stroke-width="3"/>`; };
    let s = `<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Penampang dalam dua pipa">`;
    s += ring((f) => P.dA * Math.cos(2 * rad(f)), '#49c6f2') + ring((f) => P.dR + P.dB * Math.cos(2 * rad(f - th)), '#ff9a4a');
    [[0, '12'], [90, '3'], [180, '6'], [270, '9']].forEach(([f, l]) => { const x = c + Math.sin(rad(f)) * 140; const y = c - Math.cos(rad(f)) * 140 + 4; s += `<text x="${x}" y="${y}" fill="#9aa5b5" font-size="12" text-anchor="middle">${l}</text>`; });
    s += `<text x="${c}" y="${c - 6}" fill="#49c6f2" font-size="12" text-anchor="middle">pipa A (diam)</text><text x="${c}" y="${c + 12}" fill="#ff9a4a" font-size="12" text-anchor="middle">pipa B (diputar ${Math.round(th)}°)</text><text x="${c}" y="${c + 30}" fill="#9aa5b5" font-size="10" text-anchor="middle">simpangan diperbesar ×${K}</text></svg>`;
    view.innerHTML = s;
  }
  function panel(msg = '') {
    const m = maxHilo(P, th);
    const rd = [0, 90, 180, 270].map((f) => fx(hiloAt(P, th, f), 2));
    side.innerHTML = `<div class="sim-ctx"><b>Sambungan ${r + 1}/${PLAN.length}</b> · Pipa NPS 6 Sch 40 (ID ±154 mm), kedua ujung sedikit lonjong. WPS: hi-lo internal <b>≤ ${fx(LIM)} mm</b>.</div>
      <div class="slider-row"><label>Putar pipa B <output>${Math.round(th)}°</output></label><input type="range" min="0" max="180" step="1" value="${Math.round(th)}" ${done ? 'disabled' : ''}></div>
      <table class="readout"><tr><td>Hi-lo gauge di jam 12 / 3 / 6 / 9</td><td>${rd.join(' / ')} mm</td></tr><tr><td>Hi-lo maksimum sekeliling</td><td class="${m <= LIM ? 'good' : 'bad'}">${fx(m, 2)} mm</td></tr></table>
      <div class="btn-row" style="margin-top:8px">${done ? `<button class="btn small" type="button" data-next>${r + 1 < PLAN.length ? 'Sambungan berikutnya →' : 'Lihat hasil 🏁'}</button>` : '<button class="btn small ok-btn" type="button" data-v="lock">🔒 Kunci posisi & tack</button><button class="btn small bad-btn" type="button" data-v="no">⛔ Tidak bisa ≤ batas: perlu taper/counterbore atau pipa lain</button>'}</div><div class="hl-fb">${msg}</div>`;
    const rg = $('input[type="range"]', side);
    rg?.addEventListener('input', () => { th = +rg.value; draw(); const m2 = maxHilo(P, th); $('output', side).textContent = `${Math.round(th)}°`; const cells = $$('td', side); cells[1].textContent = `${[0, 90, 180, 270].map((f) => fx(hiloAt(P, th, f), 2)).join(' / ')} mm`; cells[3].textContent = `${fx(m2, 2)} mm`; cells[3].className = m2 <= LIM ? 'good' : 'bad'; });
    $$('[data-v]', side).forEach((b) => b.onclick = () => {
      const best = Math.min(...Array.from({ length: 181 }, (_, k) => maxHilo(P, k)));
      const possible = best <= LIM;
      let ok; let why;
      if (b.dataset.v === 'lock') { ok = maxHilo(P, th) <= LIM; why = ok ? `Hi-lo maksimum ${fx(maxHilo(P, th), 2)} mm ≤ ${fx(LIM)} mm. Tandai posisi (match mark) lalu tack.` : `Masih ${fx(maxHilo(P, th), 2)} mm di suatu titik. ${possible ? 'Coba putar lagi: sumbu panjang kedua pipa harus sejajar.' : 'Diputar ke mana pun tetap lewat batas.'}`; }
      else { ok = !possible; why = ok ? `Benar: minimum yang bisa dicapai ${fx(best, 2)} mm > ${fx(LIM)} mm (diameter dalam beda terlalu jauh). Perlu counterbore/taper sesuai kode atau pilih pipa lain.` : `Sebenarnya bisa: putaran terbaik memberi ${fx(best, 2)} mm.`; }
      if (ok) right++;
      done = true; panel(`<div class="callout ${ok ? 'ok' : 'red'}" style="margin-top:10px"><span class="ico">${ok ? '✅' : '❌'}</span><p>${why}</p></div>`);
    });
    $('[data-next]', side)?.addEventListener('click', () => { r++; if (r < PLAN.length) start(); else finish(); });
  }
  function start() { P = makeHilo(PLAN[r]); th = P.th0; done = false; draw(); panel(); }
  function finish() {
    view.innerHTML = '';
    side.innerHTML = `<div class="quiz-result"><div class="big grad">${right}/${PLAN.length}</div><p class="muted">keputusan benar</p><button class="btn small ghost" type="button">Main lagi ↻</button></div>`;
    award(`hilo-${right}`, right * 10, 'putar pipa'); if (right === PLAN.length) badge('hilo');
    $('button', side).onclick = () => { r = 0; right = 0; start(); };
  }
  start();
}

// ---------------------------------------------------------
// Borescope: lihat root dari dalam, cari & namai cacat
// ---------------------------------------------------------
const TYPES = { cekung: 'Root cekung (suck-back)', tonjol: 'Penetrasi berlebih (icicles)', jebol: 'Burn-through', ip: 'Root tidak tembus', oks: 'Oksidasi root (sugaring)' };
const PX = 4; // px per derajat di panorama
function drawDefect(d) {
  const x = d.ang * PX;
  switch (d.type) {
    case 'cekung': return `<ellipse cx="${x}" cy="60" rx="34" ry="9" fill="#0b0e13" opacity=".75"/>`;
    case 'tonjol': return [0, 1, 2, 3].map((k) => `<path d="M${x - 24 + k * 15},64 l5,${16 + (k % 2) * 8} l5,-${16 + (k % 2) * 8} Z" fill="#c9ced5"/>`).join('');
    case 'jebol': return `<ellipse cx="${x}" cy="60" rx="15" ry="11" fill="#000"/><ellipse cx="${x}" cy="60" rx="20" ry="14" fill="none" stroke="#6b5a45" stroke-width="3"/>`;
    case 'ip': return `<rect x="${x - 40}" y="57" width="80" height="6" fill="#000"/>`;
    case 'oks': return `<rect x="${x - 45}" y="49" width="90" height="22" rx="8" fill="#2a2018"/><rect x="${x - 40}" y="52" width="80" height="16" rx="6" fill="#4a3420" opacity=".8"/>`;
    default: return '';
  }
}
function panorama(defs, stainless) {
  let s = `<rect x="0" y="0" width="${360 * PX}" height="120" fill="${stainless ? '#7c828a' : '#4c535c'}"/>`;
  s += `<rect x="0" y="49" width="${360 * PX}" height="22" fill="${stainless ? '#b8bec6' : '#8b9199'}"/>`;
  for (let a = 0; a < 360; a += 3) s += `<path d="M${a * PX},50 q4,10 0,20" stroke="#ffffff22" fill="none"/>`;
  for (let h = 0; h < 12; h++) s += `<text x="${h * 30 * PX + 4}" y="14" fill="#ffd166aa" font-size="9">${h === 0 ? 12 : h}</text>`;
  defs.forEach((d) => { s += `<g data-d="${d.id}" style="cursor:pointer">${drawDefect(d)}<rect x="${d.ang * PX - 46}" y="40" width="92" height="44" fill="transparent"/></g>`; });
  return s;
}
export function initBorescope(root) {
  if (!root) return;
  const view = $('.bs-view', root); const side = $('.bs-side', root);
  const N = 3; let r = 0; let defs = []; let cur = 0; let ask = null; let perfect = 0; let stainless = false;
  function start() {
    stainless = r === N - 1;
    const pool = stainless ? ['oks', 'cekung', 'tonjol', 'ip', 'jebol'] : ['cekung', 'tonjol', 'jebol', 'ip'];
    const types = shuffle(pool).slice(0, 3);
    const base = Math.random() * 360;
    defs = types.map((type, i) => ({ id: `b${i}`, type, ang: (base + i * 110 + Math.random() * 40) % 360, found: false, named: null }));
    cur = 0; ask = null; render();
  }
  function render() {
    const X = cur * PX; const pano = panorama(defs, stainless);
    view.innerHTML = `<svg viewBox="0 0 440 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tampilan borescope"><defs><clipPath id="bsc"><circle cx="220" cy="140" r="125"/></clipPath><radialGradient id="vig"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
      <rect width="440" height="280" fill="#05070a"/><g clip-path="url(#bsc)"><g transform="translate(${220 - X * 2},20) scale(2)">${[-1, 0, 1].map((k) => `<g transform="translate(${k * 360 * PX},0)">${pano}</g>`).join('')}</g><circle cx="220" cy="140" r="125" fill="url(#vig)" pointer-events="none"/></g>
      <circle cx="220" cy="140" r="125" fill="none" stroke="#2a3342" stroke-width="4" pointer-events="none"/><text class="bs-lab" x="220" y="272" fill="#ffd166" font-size="13" text-anchor="middle">posisi kamera: jam ${fx(((cur / 30) % 12) || 12)}</text></svg>`;
    const found = defs.filter((d) => d.found).length;
    side.innerHTML = `<div class="sim-ctx"><b>Ronde ${r + 1}/${N}</b> · ${stainless ? 'Pipa <b>stainless</b> (TIG, dengan purging)' : 'Pipa baja karbon'} · ada <b>3</b> temuan di root.</div>
      <div class="slider-row"><label>Putar kamera borescope <output>${Math.round(cur)}°</output></label><input type="range" min="0" max="359" step="1" value="${Math.round(cur)}"></div>
      <p class="muted" style="margin:0">Klik temuan di layar borescope, lalu beri nama.</p>
      ${ask ? `<div class="defect-info" style="margin-top:8px"><b>Temuan di jam ${fx(((defs.find((d) => d.id === ask).ang / 30) % 12) || 12)}</b><div class="btn-row" style="margin:6px 0 0">${Object.entries(TYPES).filter(([k]) => stainless || k !== 'oks').map(([k, t]) => `<button class="btn small ghost" type="button" data-t="${k}">${t}</button>`).join('')}</div></div>` : ''}
      <ul class="challenge-list" style="margin-top:8px">${defs.map((d) => `<li class="${d.named && d.named === d.type ? 'done' : ''}">${d.found ? `${d.named === d.type ? '✅' : '❌'} jam ${fx(((d.ang / 30) % 12) || 12)} · ${TYPES[d.type]}` : '🔍 belum ditemukan'}</li>`).join('')}</ul>
      <div class="btn-row">${found === defs.length ? `<button class="btn small" type="button" data-next>${r + 1 < N ? 'Ronde berikutnya →' : 'Lihat hasil 🏁'}</button>` : ''}</div>`;
    const rg = $('input[type="range"]', side);
    rg.addEventListener('input', () => { cur = +rg.value; const g = view.querySelector('g[transform^="translate"]'); g.setAttribute('transform', `translate(${220 - cur * PX * 2},20) scale(2)`); $('output', side).textContent = `${Math.round(cur)}°`; view.querySelector('.bs-lab').textContent = `posisi kamera: jam ${fx(((cur / 30) % 12) || 12)}`; });
    $$('[data-t]', side).forEach((b) => b.onclick = () => {
      const d = defs.find((x) => x.id === ask); d.found = true; d.named = b.dataset.t;
      if (d.named === d.type) { award(`bs-${r}-${d.id}`, 8, 'temuan root', true); toast('✅ Tepat!', '', 1000); } else toast(`❌ Itu ${TYPES[d.type]}`, '', 1600);
      ask = null; render();
    });
    $('[data-next]', side)?.addEventListener('click', () => { if (defs.every((d) => d.named === d.type)) perfect++; r++; if (r < N) start(); else finish(); });
  }
  view.addEventListener('click', (e) => { const g = e.target.closest('[data-d]'); if (!g) return; const d = defs.find((x) => x.id === g.dataset.d); if (d.found) return; ask = d.id; render(); });
  view.addEventListener('wheel', (e) => { e.preventDefault(); cur = (cur + (e.deltaY > 0 ? 6 : -6) + 360) % 360; render(); }, { passive: false });
  function finish() {
    view.innerHTML = '';
    side.innerHTML = `<div class="quiz-result"><div class="big grad">${perfect}/${N}</div><p class="muted">ronde sempurna</p><button class="btn small ghost" type="button">Main lagi ↻</button></div>`;
    if (perfect === N) badge('borescope'); award(`bs-done-${perfect}`, perfect * 10, 'borescope');
    $('button', side).onclick = () => { r = 0; perfect = 0; start(); };
  }
  start();
}
