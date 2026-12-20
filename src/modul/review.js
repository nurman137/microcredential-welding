// =========================================================
// Komponen review: kartu hafalan (flashcard) & permainan pasangan (memory)
// =========================================================
import { award, badge, toast } from '../js/xp.js';
import { $, $$, shuffle } from './kit.js';

// cards: [{ f: depan (html), b: belakang (html), tag?: kategori }]
export function initFlash(root, cards, { key = 'flash', badge: bid } = {}) {
  if (!root) return;
  root.classList.add('flash-deck');
  const known = new Set(); let order = shuffle(cards.map((_, i) => i)); let pos = 0; let back = false; let filter = 'all';
  const tags = [...new Set(cards.map((c) => c.tag).filter(Boolean))];
  function list() { return order.filter((i) => (filter === 'all' || cards[i].tag === filter) && !(filter === 'belum' && known.has(i))); }
  function render() {
    const L = filter === 'belum' ? order.filter((i) => !known.has(i)) : list();
    if (!L.length) { root.innerHTML = `<div class="quiz-result"><div class="big grad">🎉</div><p>Semua kartu di kelompok ini sudah ditandai hafal.</p><button class="btn small ghost" type="button" data-reset>Ulangi semua ↻</button></div>`; $('[data-reset]', root).onclick = () => { known.clear(); filter = 'all'; pos = 0; render(); }; return; }
    pos = Math.min(pos, L.length - 1); const c = cards[L[pos]];
    root.innerHTML = `<div class="fd-top"><select class="fd-filter"><option value="all">Semua (${cards.length})</option><option value="belum">Belum hafal (${cards.length - known.size})</option>${tags.map((t) => `<option value="${t}">${t}</option>`).join('')}</select><span class="muted">kartu ${pos + 1}/${L.length} · hafal ${known.size}/${cards.length}</span></div>
      <button type="button" class="fd-card ${back ? 'back' : ''}" aria-label="Balik kartu">${back ? `<div class="fd-b">${c.b}</div>` : `<div class="fd-f">${c.f}</div>${c.tag ? `<span class="fd-tag">${c.tag}</span>` : ''}`}<span class="fd-hint">${back ? 'klik untuk depan' : 'klik untuk balik ↻'}</span></button>
      <div class="btn-row" style="justify-content:center"><button class="btn small ghost" type="button" data-p>← Sebelumnya</button><button class="btn small ${known.has(L[pos]) ? 'ghost' : 'ok-btn'}" type="button" data-k>${known.has(L[pos]) ? 'Batal hafal' : '✓ Sudah hafal'}</button><button class="btn small ghost" type="button" data-n>Berikutnya →</button><button class="btn small ghost" type="button" data-s>🔀 Acak</button></div>`;
    $('.fd-filter', root).value = filter;
    $('.fd-filter', root).onchange = (e) => { filter = e.target.value; pos = 0; back = false; render(); };
    $('.fd-card', root).onclick = () => { back = !back; render(); };
    $('[data-p]', root).onclick = () => { pos = (pos - 1 + L.length) % L.length; back = false; render(); };
    $('[data-n]', root).onclick = () => { pos = (pos + 1) % L.length; back = false; render(); };
    $('[data-s]', root).onclick = () => { order = shuffle(order); pos = 0; back = false; render(); };
    $('[data-k]', root).onclick = () => {
      const id = L[pos]; if (known.has(id)) known.delete(id); else { known.add(id); award(`${key}-${id}`, 2, '', true); }
      if (known.size === cards.length && bid) { badge(bid); toast('Semua kartu hafal! 🧠'); }
      back = false; if (filter !== 'belum') pos = (pos + 1) % L.length; render();
    };
  }
  root.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') $('[data-n]', root)?.click(); if (e.key === 'ArrowLeft') $('[data-p]', root)?.click(); });
  render();
}

// pairs: [[istilah, pasangan], ...] → pilih n pasangan acak
export function initPairs(root, pairs, { n = 6, key = 'pairs', badge: bid, maxMoves = 14 } = {}) {
  if (!root) return;
  root.classList.add('pairs');
  let tiles = []; let open = []; let moves = 0; let matched = 0; let t0 = 0;
  function start() {
    const sel = shuffle(pairs).slice(0, n);
    tiles = shuffle(sel.flatMap(([a, b], i) => [{ id: i, txt: a, side: 'a' }, { id: i, txt: b, side: 'b' }]));
    open = []; moves = 0; matched = 0; t0 = Date.now(); render();
  }
  function render(msg = '') {
    root.innerHTML = `<div class="pr-top"><span>Langkah: <b>${moves}</b></span><span>Pasangan: <b>${matched}/${n}</b></span><button class="btn small ghost" type="button" data-new>🔀 Main baru</button></div>
      <div class="pr-grid">${tiles.map((t, k) => `<button type="button" class="pr-tile ${t.done ? 'done' : ''} ${open.includes(k) ? 'open' : ''} ${t.side}" data-k="${k}" ${t.done ? 'disabled' : ''}>${t.done || open.includes(k) ? t.txt : '❔'}</button>`).join('')}</div>${msg}`;
    $('[data-new]', root).onclick = start;
    $$('.pr-tile', root).forEach((b) => b.onclick = () => {
      const k = +b.dataset.k; if (open.includes(k) || tiles[k].done || open.length === 2) return;
      open.push(k); render();
      if (open.length === 2) {
        moves++; const [x, y] = open;
        if (tiles[x].id === tiles[y].id && tiles[x].side !== tiles[y].side) {
          tiles[x].done = true; tiles[y].done = true; matched++; open = [];
          if (matched === n) {
            const s = Math.round((Date.now() - t0) / 1000);
            award(`${key}-${Math.min(moves, 30)}`, Math.max(5, 30 - moves), 'pasangan lengkap');
            if (bid && moves <= maxMoves) badge(bid);
            render(`<div class="callout ok" style="margin-top:12px"><span class="ico">🧩</span><p><b class="tag">Selesai</b>${moves} langkah, ${s} detik. ${moves <= maxMoves ? 'Ingatanmu tajam!' : `Coba lagi dengan ≤ ${maxMoves} langkah.`}</p></div>`);
          } else render();
        } else setTimeout(() => { open = []; render(); }, 900);
      }
    });
  }
  start();
}
