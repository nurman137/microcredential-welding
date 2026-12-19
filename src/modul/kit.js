// =========================================================
// Kit bersama untuk modul-modul MataLas (FW1, FW2, GW1, ...)
// =========================================================
import { initXpUi, award, badge, toast } from '../js/xp.js';
import { initGlossary, initReveal, initChapters, initPresentation, initDraw } from '../js/ui.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const fx = (v, d = 1) => String(+(+v).toFixed(d)).replace('.', ',');
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
// acak urutan opsi soal pilihan ganda (kunci ikut dipetakan ulang)
export const mixOpts = (Q) => Q.map((it) => {
  const idx = shuffle(it.o.map((_, i) => i));
  return { ...it, o: idx.map((i) => it.o[i]), a: idx.indexOf(it.a) };
});

export function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

// kerangka halaman: XP, glosarium, navigasi bab, presentasi
export function bootPage(fn) {
  const go = () => {
    document.documentElement.classList.remove('no-js');
    initXpUi(); initGlossary(); initChapters(); initPresentation();
    const has3d = webglOK();
    if (!has3d) $$('.needs-webgl').forEach((el) => { el.innerHTML = '<p class="muted" style="padding:20px">Perangkat ini tidak mendukung WebGL, jadi model 3D tidak bisa ditampilkan.</p>'; });
    try { fn({ has3d, page: document.body.dataset.page }); } catch (e) { console.error(e); }
    initFlips();
    initReveal(); initDraw();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
}

// kartu bolak-balik
export function initFlips(scope = document) {
  $$('.flip', scope).forEach((f) => {
    if (f.dataset.bound) return; f.dataset.bound = '1';
    f.tabIndex = 0;
    const go = () => { f.classList.toggle('flipped'); if (f.dataset.k) award(`flip-${f.dataset.k}`, 3, ''); };
    f.addEventListener('click', go);
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
}

// ---------------------------------------------------------
// Sortir ke beberapa kotak (klik/tap atau drag)
// items: [{ t: html, k: 'kunciKotak', why?: 'penjelasan' }]
// bins:  [{ k, label, emoji }]
// ---------------------------------------------------------
export function initBins(root, { items, bins, key, badge: bid, xp = 30, hint = (b) => `Coba kotak lain. Petunjuk: <b>${b.label}</b>` }) {
  if (!root) return;
  root.classList.add('bins');
  root.innerHTML = `<div class="sort-pool bin-pool"></div><div class="sort-zones bin-zones" style="grid-template-columns:repeat(auto-fit,minmax(${bins.length > 4 ? 150 : 190}px,1fr))">${bins.map((b) => `<div class="sort-zone" data-ph="${b.k}" tabindex="0"><h4>${b.emoji || ''} ${b.label}<span class="cnt">0</span></h4></div>`).join('')}</div><div class="bin-why muted" aria-live="polite"></div>`;
  const pool = $('.bin-pool', root); const zones = $$('.sort-zone', root); const why = $('.bin-why', root);
  let picked = null; let done = 0; let mistakes = 0;
  shuffle(items).forEach((it, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sort-item'; b.innerHTML = it.t; b.dataset.ph = it.k; b.dataset.i = i; b.draggable = true;
    b._it = it;
    pool.appendChild(b);
  });
  const arm = (on) => zones.forEach((z) => z.classList.toggle('armed', on));
  pool.addEventListener('click', (e) => {
    const it = e.target.closest('.sort-item'); if (!it || it.classList.contains('right')) return;
    if (picked) picked.classList.remove('picked');
    picked = picked === it ? null : it;
    if (picked) picked.classList.add('picked');
    arm(!!picked);
  });
  pool.addEventListener('dragstart', (e) => { const it = e.target.closest('.sort-item'); if (!it) return; picked = it; e.dataTransfer.setData('text/plain', 'x'); arm(true); });
  function drop(zone) {
    if (!picked) return;
    const it = picked; picked = null; arm(false); it.classList.remove('picked');
    if (it.dataset.ph === zone.dataset.ph) {
      it.classList.add('right'); it.draggable = false; zone.appendChild(it); done++;
      $('.cnt', zone).textContent = $$('.sort-item', zone).length;
      if (it._it.why) why.innerHTML = `✅ ${it._it.why}`;
      if (done === items.length) {
        toast(mistakes === 0 ? 'Perfect! Tanpa salah 🔥' : `Selesai! Salah ${mistakes}x`);
        if (key) award(key, mistakes === 0 ? xp : Math.round(xp * 0.6), 'sortir selesai');
        if (bid && mistakes <= 2) badge(bid);
      }
    } else {
      mistakes++;
      it.classList.add('wrong'); setTimeout(() => it.classList.remove('wrong'), 450);
      const b = bins.find((x) => x.k === it.dataset.ph);
      toast(hint(b));
    }
  }
  zones.forEach((z) => {
    z.addEventListener('click', () => drop(z));
    z.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); drop(z); } });
    z.addEventListener('dragover', (e) => { e.preventDefault(); z.classList.add('hover'); });
    z.addEventListener('dragleave', () => z.classList.remove('hover'));
    z.addEventListener('drop', (e) => { e.preventDefault(); z.classList.remove('hover'); drop(z); });
  });
}

// ---------------------------------------------------------
// Ronde pilihan cepat (soal bisa dibuat acak oleh generator)
// make(): [{ q: html, o: [html...], a: index, why: html }]
// ---------------------------------------------------------
export function initRounds(root, { make, key, badge: bid, pass = 0.8, title = 'Ronde', xpPer = 3 }) {
  if (!root) return;
  root.classList.add('rounds');
  let R = []; let i = 0; let score = 0; let streak = 0;
  function start() { R = mixOpts(make()); i = 0; score = 0; streak = 0; render(); }
  function render() {
    if (i >= R.length) return result();
    const it = R[i];
    root.innerHTML = `<div class="quiz-top"><span>${title} ${i + 1} / ${R.length}</span><span>Benar: ${score}${streak > 1 ? ` · 🔥${streak}` : ''}</span></div>
      <div class="quiz-bar"><i style="width:${(i / R.length) * 100}%"></i></div>
      <div class="quiz-q">${it.q}</div>
      <div class="quiz-opts">${it.o.map((o, k) => `<button type="button" data-k="${k}"><b>${'ABCDE'[k]}</b><span>${o}</span></button>`).join('')}</div>
      <div class="quiz-why"></div>`;
    $$('.quiz-opts button', root).forEach((b) => b.onclick = () => {
      const k = +b.dataset.k; const ok = k === it.a;
      $$('.quiz-opts button', root).forEach((x) => { x.disabled = true; });
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) $(`.quiz-opts button[data-k="${it.a}"]`, root).classList.add('right');
      if (ok) { score++; streak++; } else streak = 0;
      const w = $('.quiz-why', root);
      w.className = `quiz-why show callout ${ok ? 'ok' : 'red'}`;
      w.innerHTML = `<span class="ico">${ok ? '✅' : '📌'}</span><p><b class="tag">${ok ? 'Benar' : 'Belum tepat'}</b>${it.why || ''}</p>`;
      const nx = document.createElement('button');
      nx.className = 'btn small'; nx.type = 'button'; nx.style.marginTop = '14px';
      nx.textContent = i + 1 < R.length ? 'Lanjut →' : 'Lihat hasil 🏁';
      nx.onclick = () => { i++; render(); };
      root.appendChild(nx); nx.focus({ preventScroll: true });
    });
  }
  function result() {
    const pct = Math.round((100 * score) / R.length);
    root.innerHTML = `<div class="quiz-result"><div class="big grad">${score}/${R.length}</div><p class="muted">${pct >= pass * 100 ? 'Mantap! 🔥' : 'Lumayan. Main lagi, soalnya diacak ulang 💪'}</p>
      <div class="btn-row" style="justify-content:center"><button class="btn ghost small" type="button">Main lagi ↻</button></div></div>`;
    $('.btn', root).onclick = start;
    if (key && score) award(`${key}-${score}`, score * xpPer, title);
    if (bid && pct >= pass * 100) badge(bid);
  }
  start();
}

// tab sederhana: tombol [data-tab="id"] → panel #id
export function initTabs(root) {
  if (!root) return;
  const btns = $$('[data-tab]', root);
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-selected', x === b));
    btns.forEach((x) => { const p = document.getElementById(x.dataset.tab); if (p) p.hidden = x !== b; });
  }));
}

// ---------------------------------------------------------
// Susun langkah dengan urutan benar (klik langkah berikutnya)
// ---------------------------------------------------------
export function initOrder(root, steps, { key, badge: bid, maxMiss = 2, done: doneText = 'Urutan lengkap.' } = {}) {
  if (!root) return;
  root.classList.add('order-game');
  let pos = 0; let miss = 0;
  function render() {
    root.innerHTML = `<ol class="urut-done">${steps.slice(0, pos).map((t) => `<li>✅ ${t}</li>`).join('')}</ol>
      ${pos < steps.length ? `<p class="muted" style="margin:8px 0">Klik langkah ke-${pos + 1}:</p><div class="urut-pool">${shuffle(steps.slice(pos)).map((t) => `<button type="button" class="sort-item">${t}</button>`).join('')}</div>`
    : `<div class="callout ${miss <= maxMiss ? 'ok' : 'red'}"><span class="ico">🧾</span><p><b class="tag">Selesai dengan ${miss} salah</b>${doneText}</p></div><button class="btn small ghost" type="button" data-again>Ulangi ↻</button>`}`;
    $$('.urut-pool .sort-item', root).forEach((b) => b.onclick = () => {
      if (b.textContent === steps[pos]) { pos++; if (pos === steps.length) { if (key) award(key, miss <= maxMiss ? 25 : 10, 'urutan langkah'); if (bid && miss <= maxMiss) badge(bid); } render(); } else { miss++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 450); }
    });
    $('[data-again]', root)?.addEventListener('click', () => { pos = 0; miss = 0; render(); });
  }
  render();
}
