// =========================================================
// Modul KOR · sel korosi, deret galvanik, jenis korosi, titik rawan, DFT cat
// =========================================================
import { award, badge, toast } from '../../js/xp.js';
import { $, $$, fx, pick, shuffle } from '../kit.js';
import { GALV, JENIS, SKENARIO, HUNT } from './data.js';

// ---------------- sel korosi ----------------
export function initSel(root) {
  if (!root) return;
  const st = { an: true, ka: true, el: true, jl: true }; const cut = new Set();
  const view = $('.sl-view', root); const out = $('.sl-out', root);
  const LAB = { an: ['Anoda (logam yang larut)', 'Lapisi/isolasi anoda'], ka: ['Katoda', 'Isolasi katoda / cat katoda'], el: ['Elektrolit (air)', 'Jaga kering, coating, drain'], jl: ['Jalur logam (elektron)', 'Isolasi listrik antar logam'] };
  function draw() {
    const on = Object.values(st).every(Boolean);
    const t = performance.now() / 600;
    view.innerHTML = `<svg viewBox="0 0 440 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sel korosi">
      ${st.el ? '<rect x="20" y="120" width="400" height="100" rx="10" fill="#1d4e6b" opacity=".8"/><text x="220" y="210" fill="#9fd3ef" font-size="12" text-anchor="middle">elektrolit (air laut)</text>' : '<rect x="20" y="120" width="400" height="100" rx="10" fill="none" stroke="#2a3342" stroke-dasharray="6 4"/>'}
      ${st.an ? '<rect x="70" y="80" width="60" height="110" fill="#8b6b4a"/><text x="100" y="72" fill="#ff9a4a" font-size="13" text-anchor="middle">anoda (Fe)</text>' : ''}
      ${st.ka ? '<rect x="310" y="80" width="60" height="110" fill="#b87333"/><text x="340" y="72" fill="#49c6f2" font-size="13" text-anchor="middle">katoda (Cu)</text>' : ''}
      ${st.jl ? '<path d="M100,80 L100,30 L340,30 L340,80" stroke="#e9edf3" stroke-width="4" fill="none"/>' : ''}
      ${on ? [0, 1, 2, 3].map((k) => { const x = 100 + ((k * 60 + t * 40) % 240); return `<circle cx="${x}" cy="30" r="5" fill="#ffd166"/>`; }).join('') + [0, 1, 2].map((k) => `<circle cx="${140 + k * 12}" cy="${150 + ((k * 13 + t * 10) % 30)}" r="4" fill="#ff9a4a"/>`).join('') + '<text x="220" y="22" fill="#ffd166" font-size="12" text-anchor="middle">e⁻ mengalir → anoda larut</text>' : '<text x="220" y="22" fill="#3ddc97" font-size="14" text-anchor="middle">✅ sel terputus: korosi berhenti</text>'}
    </svg>`;
  }
  function panel() {
    out.innerHTML = Object.entries(LAB).map(([k, [t, fix]]) => `<div class="st ${st[k] ? 'bad' : 'ok'}"><div><b>${t}</b><span class="muted">${st[k] ? 'ada' : `diputus: ${fix}`}</span></div><button class="btn small ${st[k] ? '' : 'ghost'}" type="button" data-k="${k}">${st[k] ? 'Putus' : 'Kembalikan'}</button></div>`).join('');
    $$('[data-k]', out).forEach((b) => b.onclick = () => {
      const k = b.dataset.k; st[k] = !st[k];
      if (!st[k] && Object.keys(st).filter((x) => x !== k).every((x) => st[x])) { cut.add(k); award(`sel-${k}`, 4, '', true); }
      if (cut.size === 4 && !root.dataset.done) { root.dataset.done = 1; badge('sel'); toast('Empat cara memutus sel korosi 🔋'); }
      panel();
    });
  }
  let alive = true; const loop = () => { if (!alive) return; draw(); requestAnimationFrame(loop); };
  const io = new IntersectionObserver((e) => { const vis = e[0].isIntersecting; if (vis && !alive) { alive = true; loop(); } else if (!vis) alive = false; });
  io.observe(view); panel(); loop();
}

// ---------------- deret galvanik ----------------
export function initGalv(root) {
  if (!root) return;
  const a = $('[name="a"]', root); const b = $('[name="b"]', root); const ar = $('[name="ar"]', root); const view = $('.gv-view', root); const out = $('.gv-out', root);
  const opts = GALV.map(([n], i) => `<option value="${i}">${n}</option>`).join('');
  a.innerHTML = opts; b.innerHTML = opts; a.value = 3; b.value = 7;
  const tried = new Set();
  function upd() {
    const A = GALV[+a.value]; const B = GALV[+b.value]; const ratio = +ar.value;
    $('output', root).textContent = `1 : ${ratio}`;
    const X = (v) => 30 + ((v + 1.7) / 2.05) * 380;
    let s = `<svg viewBox="0 0 440 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Deret galvanik"><line x1="30" y1="70" x2="410" y2="70" stroke="#9aa5b5" stroke-width="2"/>
      <text x="30" y="20" fill="#ff9a4a" font-size="11">← lebih anodik (aktif, terkorosi)</text><text x="410" y="20" fill="#49c6f2" font-size="11" text-anchor="end">lebih katodik (mulia) →</text>`;
    GALV.forEach(([n, v], i) => { const sel = i === +a.value || i === +b.value; s += `<circle cx="${X(v)}" cy="70" r="${sel ? 8 : 4}" fill="${sel ? '#ffd166' : '#5a626d'}"/>${sel ? `<text x="${X(v)}" y="${i === +a.value ? 100 : 48}" fill="#e9edf3" font-size="11" text-anchor="middle">${n}</text>` : ''}`; });
    view.innerHTML = `${s}<text x="220" y="140" fill="#9aa5b5" font-size="10" text-anchor="middle">potensial di air laut (V vs SCE, perkiraan)</text></svg>`;
    if (A[0] === B[0]) { out.innerHTML = '<span class="muted">Pilih dua logam berbeda.</span>'; return; }
    const an = A[1] < B[1] ? A : B; const ka = an === A ? B : A; const dv = Math.abs(A[1] - B[1]);
    const sev = dv * (an === A ? ratio : 1 / ratio);
    const lvl = dv < 0.1 ? 'kecil' : sev > 1.5 ? 'sangat tinggi' : sev > 0.4 ? 'tinggi' : 'sedang';
    out.innerHTML = `<div class="st ${dv < 0.1 ? 'ok' : 'bad'}"><div><b>${an[0]} menjadi anoda</b><span class="muted">Beda potensial ±${fx(dv, 2)} V. ${an === A ? `Luas anoda : katoda = 1 : ${ratio}` : `Luas katoda : anoda = 1 : ${ratio} (anoda besar)`}. ${an === A && ratio >= 10 ? 'Anoda kecil + katoda besar = arus terkonsentrasi, anoda cepat habis!' : ''}</span></div><span class="v">risiko ${lvl}</span></div>`;
    tried.add(`${a.value}-${b.value}`); if (tried.size >= 6) badge('galvanik');
  }
  [a, b, ar].forEach((x) => x.addEventListener('input', upd)); upd();
}

export function makeJenisRounds() {
  return shuffle(SKENARIO).slice(0, 8).map(([t, k]) => {
    const o = shuffle([JENIS[k], ...shuffle(JENIS.filter((x) => x !== JENIS[k])).slice(0, 3)]);
    return { q: t, o, a: o.indexOf(JENIS[k]), why: `<b>${JENIS[k]}</b>.` };
  });
}

// ---------------- cari titik rawan korosi ----------------
const SPOTS = { crevice: [150, 196], trap: [372, 96], galv: [555, 132], splash: [700, 230], edge: [336, 270], spatter: [80, 280] };
export function initHunt(root) {
  if (!root) return;
  const view = $('.hn-view', root); const info = $('.hn-info', root); const found = new Set(); let miss = 0;
  const seg = (x) => `<rect x="${x}" y="190" width="26" height="10" rx="3" fill="#a9afb7"/>`;
  view.innerHTML = `<svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Struktur dengan titik rawan korosi" style="cursor:crosshair">
    <rect x="20" y="200" width="320" height="16" fill="#6c7581"/><rect x="40" y="150" width="280" height="40" fill="#7b838d"/>${[50, 100, 140, 190, 240, 290].filter((x) => x !== 140).map(seg).join('')}
    <rect x="135" y="192" width="34" height="8" fill="#7a4b2a" opacity=".7"/>
    <path d="M330,100 L420,100 L420,110 L340,110 L340,140 L330,140 Z" fill="#7b838d"/><rect x="342" y="90" width="76" height="10" fill="#1d4e6b" opacity=".85"/>
    <rect x="480" y="110" width="140" height="44" fill="#a7b3c0"/><rect x="480" y="154" width="140" height="10" fill="#6c7581"/><circle cx="555" cy="132" r="7" fill="#d5dae0" stroke="#8b9199"/><text x="550" y="104" fill="#9aa5b5" font-size="10">aluminium</text><text x="563" y="128" fill="#9aa5b5" font-size="9">baut SS</text>
    <rect x="660" y="40" width="80" height="280" fill="#6c7581"/><rect x="600" y="240" width="160" height="80" fill="#1d4e6b" opacity=".7"/><path d="M600,240 q20,-12 40,0 t40,0 t40,0 t40,0" stroke="#9fd3ef" stroke-width="3" fill="none"/><rect x="660" y="208" width="80" height="36" fill="#7a4b2a" opacity=".6"/>
    <rect x="200" y="250" width="140" height="40" fill="#5d8a5d"/><path d="M200,250 L340,250" stroke="#a8c9a8" stroke-width="1"/><rect x="336" y="250" width="4" height="40" fill="#7a4b2a"/>
    <rect x="20" y="250" width="150" height="50" fill="#5d8a5d"/>${[[40, 265], [62, 280], [85, 270], [110, 285], [128, 262]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#6b7a6b" stroke="#3f4d3f"/>`).join('')}
    <text x="20" y="20" fill="#9aa5b5" font-size="12">Temukan 6 titik rawan korosi (klik langsung)</text><g class="hn-marks"></g></svg>`;
  const svg = view.querySelector('svg');
  svg.addEventListener('click', (e) => {
    const r = svg.getBoundingClientRect(); const x = ((e.clientX - r.left) / r.width) * 760; const y = ((e.clientY - r.top) / r.height) * 320;
    const hit = Object.entries(SPOTS).find(([k, [sx, sy]]) => !found.has(k) && Math.hypot(x - sx, y - sy) < 42);
    if (!hit) { miss++; return; }
    const [k, [sx, sy]] = hit; found.add(k);
    $('.hn-marks', svg).insertAdjacentHTML('beforeend', `<circle cx="${sx}" cy="${sy}" r="30" fill="none" stroke="#ffd166" stroke-width="3"/><text x="${sx}" y="${sy - 34}" fill="#ffd166" font-size="11" text-anchor="middle">${HUNT[k][0]}</text>`);
    info.innerHTML = `<h4 style="margin:0 0 4px">${HUNT[k][0]}</h4><p style="margin:0">${HUNT[k][1]}</p><p class="muted" style="margin:6px 0 0;font-size:.8rem">${found.size}/6 ditemukan · ${miss} klik meleset</p>`;
    award(`hunt-${k}`, 6, 'titik rawan');
    if (found.size === 6) badge('hunt');
  });
  info.innerHTML = '<p class="muted" style="margin:0">Klik bagian gambar yang menurutmu paling rawan korosi.</p>';
}

// ---------------- pengukuran DFT cat ----------------
function makeArea() {
  const N = pick([200, 250, 300]); const kind = pick(['ok', 'ok', 'lowmean', 'lowpoint', 'thick']);
  const base = { ok: 1.15, lowmean: 0.92, lowpoint: 1.12, thick: 1.4 }[kind];
  const r = Array.from({ length: 10 }, () => Math.round(N * (base + (Math.random() - 0.5) * 0.18)));
  if (kind === 'lowpoint') r[Math.floor(Math.random() * 10)] = Math.round(N * (0.6 + Math.random() * 0.12));
  if (kind === 'thick') r[Math.floor(Math.random() * 10)] = Math.round(N * (3.2 + Math.random() * 0.4));
  return { N, r };
}
function judgeDFT(A) {
  const mean = A.r.reduce((s, x) => s + x, 0) / A.r.length; const min = Math.min(...A.r); const max = Math.max(...A.r);
  if (mean < A.N) return { ok: false, why: `Rata-rata ${fx(mean, 0)} µm < nominal ${A.N} µm.` };
  if (min < 0.8 * A.N) return { ok: false, why: `Ada titik ${min} µm < 80% nominal (${fx(0.8 * A.N, 0)} µm).` };
  if (max > 3 * A.N) return { ok: false, why: `Ada titik ${max} µm > 3× nominal (${3 * A.N} µm): terlalu tebal, risiko retak cat.` };
  return { ok: true, why: `Rata-rata ${fx(mean, 0)} µm ≥ ${A.N}, minimum ${min} ≥ ${fx(0.8 * A.N, 0)}, maksimum ${max} ≤ ${3 * A.N}.` };
}
export function initDFT(root) {
  if (!root) return;
  const view = $('.df-view', root); const side = $('.df-side', root);
  const N = 5; let i = 0; let right = 0; let A = null; let seen = new Set(); let done = false;
  const pos = Array.from({ length: 10 }, (_, k) => [60 + (k % 5) * 75, 70 + Math.floor(k / 5) * 90]);
  function draw() {
    view.innerHTML = `<svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Panel bercat"><rect x="20" y="20" width="380" height="200" rx="6" fill="#5d8a5d"/>
      ${pos.map(([x, y], k) => `<g data-p="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="20" fill="${seen.has(k) ? '#2f4a2f' : '#6f9a6f'}" stroke="#a8c9a8"/><text x="${x}" y="${y + 4}" fill="#e9edf3" font-size="${seen.has(k) ? 12 : 11}" text-anchor="middle">${seen.has(k) ? A.r[k] : '📍'}</text></g>`).join('')}</svg>`;
  }
  function panel(msg = '') {
    side.innerHTML = `<div class="sim-ctx"><b>Area ${i + 1}/${N}</b> · Spesifikasi: DFT nominal <b>${A.N} µm</b>. Ukur minimal 5 titik (klik), lalu putuskan.</div>
      <p class="muted" style="font-size:.85rem;margin:6px 0">Aturan latihan: rata-rata ≥ nominal, tidak ada titik &lt; 80% nominal, tidak ada titik &gt; 3× nominal.</p>
      <p>${seen.size} titik diukur${seen.size ? ` · rata-rata ${fx([...seen].reduce((s, k) => s + A.r[k], 0) / seen.size, 0)} µm` : ''}</p>
      ${done ? `${msg}<button class="btn small" type="button" data-next>${i + 1 < N ? 'Area berikutnya →' : 'Lihat hasil 🏁'}</button>` : `<div class="sim-dec"><button class="btn small ok-btn" type="button" data-v="1" ${seen.size < 5 ? 'disabled' : ''}>✓ Accept</button><button class="btn small bad-btn" type="button" data-v="0" ${seen.size < 5 ? 'disabled' : ''}>✗ Reject</button></div>`}`;
    $$('[data-v]', side).forEach((b) => b.onclick = () => {
      seen = new Set(pos.map((_, k) => k)); draw();
      const j = judgeDFT(A); const ok = (b.dataset.v === '1') === j.ok; if (ok) right++; done = true;
      panel(`<div class="callout ${ok ? 'ok' : 'red'}"><span class="ico">${ok ? '✅' : '📌'}</span><p><b class="tag">Seharusnya ${j.ok ? 'ACCEPT' : 'REJECT'}</b>${j.why} Semua 10 titik kini ditampilkan.</p></div>`);
    });
    $('[data-next]', side)?.addEventListener('click', () => { i++; if (i < N) start(); else finish(); });
  }
  view.addEventListener('click', (e) => { const g = e.target.closest('[data-p]'); if (!g || done) return; seen.add(+g.dataset.p); draw(); panel(); });
  function start() { A = makeArea(); seen = new Set(); done = false; draw(); panel(); }
  function finish() { view.innerHTML = ''; side.innerHTML = `<div class="quiz-result"><div class="big grad">${right}/${N}</div><p class="muted">keputusan benar</p><button class="btn small ghost" type="button">Main lagi ↻</button></div>`; award(`dft-${right}`, right * 6, 'DFT'); if (right >= 4) badge('dft'); $('button', side).onclick = () => { i = 0; right = 0; start(); }; }
  start();
}
