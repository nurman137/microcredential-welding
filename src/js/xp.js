// Sistem XP & badge sederhana, disimpan di localStorage (per perangkat).
// Modul lain (FW1, GW1, ...) memanggil configure() supaya XP, badge, dan kode skornya terpisah.
const CFG = { key: 'matalas-v1', salt: 'matalas|polibatam|paket3', prefix: 'ML' };
export function getConfig() { return CFG; }

export const BADGES = {
  saksi: { ico: '🌊', name: 'Saksi Sejarah', desc: 'Menyimak kasus Alexander L. Kielland sampai habis.' },
  var: { ico: '🎥', name: 'Wasit VAR', desc: 'Benar ≥ 8 dari 10 di game "Tugas Inspektur atau Bukan?"' },
  peta: { ico: '🗺️', name: 'Paham Peta Proyek', desc: 'Membuka semua peran di peta organisasi.' },
  bda: { ico: '⏱️', name: 'BDA Master', desc: 'Menyortir semua tugas Before–During–After.' },
  heat: { ico: '🔥', name: 'Heat Input Hacker', desc: 'Mencoba kalkulator heat input sampai keluar dan masuk rentang WPS.' },
  elang: { ico: '🦅', name: 'Mata Elang', desc: 'Menemukan ke-7 cacat di benda uji fillet FW-07.' },
  elang2: { ico: '🔭', name: 'Mata Elang Butt', desc: 'Menemukan ke-7 cacat di benda uji butt BW-02.' },
  detektif: { ico: '🕵️', name: 'Detektif WPS', desc: 'Menemukan semua ketidaksesuaian di catatan lapangan.' },
  itp: { ico: '🚦', name: 'Penjaga Hold Point', desc: 'Menjalankan simulasi ITP sampai selesai.' },
  code: { ico: '📘', name: 'Melek Code', desc: 'Menjawab benar semua soal "Pakai code yang mana?"' },
  integritas: { ico: '🛡️', name: 'Integritas 100', desc: 'Menyelesaikan simulasi chat dengan pilihan profesional.' },
  trainee: { ico: '🏅', name: 'Inspector Trainee', desc: 'Skor kuis akhir Misi 1 ≥ 80.' },
  hierarki: { ico: '🔤', name: 'Melek Bahasa Code', desc: 'Menyortir semua kalimat shall / should / may.' },
  anatomi: { ico: '📖', name: 'Bedah Code', desc: 'Membuka semua bagian anatomi dokumen code.' },
  navigator: { ico: '🧭', name: 'Code Navigator', desc: 'Skor Code Scavenger Hunt ≥ 80.' },
  tq: { ico: '❓', name: 'Anti Asal Pilih', desc: 'Menjawab benar semua kasus konflik dokumen.' },
  reader: { ico: '📘', name: 'Code Reader', desc: 'Skor kuis akhir Misi 2 ≥ 80.' },
  ukur: { ico: '📏', name: 'Tangan Presisi', desc: 'Menyelesaikan semua simulasi pengukuran.' },
  hakim: { ico: '⚖️', name: 'Hakim Las', desc: 'Semua keputusan benar di inspeksi 3D FW-07.' },
  ar: { ico: '🃏', name: 'Accept/Reject Pro', desc: 'Benar ≥ 11 dari 14 di swipe Accept/Reject.' },
  reporter: { ico: '🗂️', name: 'Laporan Rapi', desc: 'Laporan inspeksi lengkap & konsisten.' },
  ready: { ico: '🎯', name: 'Acceptance Ready', desc: 'Skor kuis akhir Misi 3 ≥ 80.' },
  arena100: { ico: '💯', name: 'Sempurna di Arena', desc: 'Satu sesi Arena dengan akurasi 100% (min. 10 keputusan).' },
  arenapro: { ico: '🎲', name: 'Arena Pro', desc: 'Skor satu sesi Arena ≥ 2500.' },
  patroli: { ico: '🔦', name: 'Patroli Tanpa Celah', desc: 'Menemukan ke-10 temuan di blok B-07 tanpa petunjuk.' },
  qcblok: { ico: '🚢', name: 'QC Blok B-07', desc: 'Semua keputusan benar di patroli blok kapal.' },
  galangan: { ico: '⚓', name: 'QC Galangan', desc: 'Skor kuis Misi 5 ≥ 80.' },
  pipa: { ico: '🛢️', name: 'Inspektur Pipa', desc: 'Semua keputusan benar di coupon pipa PG-01 (satu acuan).' },
  vessel: { ico: '🧯', name: 'Inspektur Bejana', desc: 'Semua keputusan benar di bejana VN-01.' },
  multicode: { ico: '🌐', name: 'Lintas Code', desc: 'Menjawab benar semua soal "code mana yang dipakai?" di Misi 4.' },
  globalcode: { ico: '🗺️', name: 'Global Code Reader', desc: 'Skor kuis Misi 4 ≥ 80.' },
  twi: { ico: '🧪', name: 'Stasiun TWI Tuntas', desc: 'Membuat laporan untuk ke-6 coupon TWI.' },
};

let state = load();
const listeners = new Set();

// ganti identitas modul: kunci penyimpanan, salt & awalan kode skor, daftar badge, pangkat
export function configure({ key, salt, prefix, badges, ranks } = {}) {
  if (key) CFG.key = key;
  if (salt) CFG.salt = salt;
  if (prefix) CFG.prefix = prefix;
  if (badges) { Object.keys(BADGES).forEach((k) => delete BADGES[k]); Object.assign(BADGES, badges); }
  if (ranks) RANKS.splice(0, RANKS.length, ...ranks);
  state = load();
  listeners.forEach((fn) => fn(state));
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(CFG.key));
    if (s && typeof s.xp === 'number') return { xp: s.xp, badges: s.badges || [], keys: s.keys || [], name: s.name || '', best: s.best || {}, plays: s.plays || 0 };
  } catch (e) { /* ignore */ }
  return { xp: 0, badges: [], keys: [], name: '', best: {}, plays: 0 };
}
function save() {
  try { localStorage.setItem(CFG.key, JSON.stringify(state)); } catch (e) { /* ignore */ }
  listeners.forEach((fn) => fn(state));
}

export function onChange(fn) { listeners.add(fn); fn(state); }
export function getState() { return state; }

// key unik supaya XP tidak dobel saat halaman di-refresh
export function award(key, amount, label, silent = false) {
  if (state.keys.includes(key)) return false;
  state.keys.push(key);
  state.xp += amount;
  save();
  if (!silent) toast(`<span class="x">+${amount} XP</span> ${label || ''}`);
  return true;
}

export function badge(id) {
  if (!BADGES[id] || state.badges.includes(id)) return;
  state.badges.push(id);
  save();
  const b = BADGES[id];
  toast(`<span style="font-size:1.5rem">${b.ico}</span><span>Badge baru: <b>${b.name}</b></span>`, 'badge', 3800);
}

export function reset() {
  state = { xp: 0, badges: [], keys: [], name: state.name || '', best: {}, plays: 0 };
  save();
}

// XP yang boleh didapat berulang (Arena, patroli): dipakai untuk aktivitas acak
export function gain(amount, label, silent = false) {
  if (!(amount > 0)) return;
  state.xp += Math.round(amount);
  state.plays = (state.plays || 0) + 1;
  save();
  if (!silent) toast(`<span class="x">+${Math.round(amount)} XP</span> ${label || ''}`);
}
// skor terbaik per mode; kembalikan true kalau rekor baru
export function best(mode, score) {
  const prev = state.best[mode] || 0;
  if (score > prev) { state.best[mode] = score; save(); return prev > 0; }
  return false;
}

// ---------- pangkat ----------
export const RANKS = [
  [0, 'Trainee', '🔰'], [800, 'Inspector', '🔍'], [2000, 'Senior Inspector', '🎖️'], [3500, 'Lead Inspector', '🏅'], [5500, 'Chief Inspector', '👑'],
];
export function rankOf(xp) {
  let r = RANKS[0];
  RANKS.forEach((x) => { if (xp >= x[0]) r = x; });
  const next = RANKS.find((x) => x[0] > xp);
  return { title: r[1], ico: r[2], next: next ? next[0] : null, nextTitle: next ? next[1] : null };
}

// ---------- kode skor untuk klasemen ----------
const DAY0 = Date.UTC(2026, 0, 1);
function fnv(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
}
const norm = (n) => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ');
function check(name, xp, b, day) { return fnv(`${norm(name)}|${xp}|${b}|${day}|${CFG.salt}`).toString(36).toUpperCase().padStart(7, '0').slice(-5); }
export function scoreCode(name = state.name) {
  const d = new Date();
  const day = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - DAY0) / 864e5);
  const xp = state.xp; const b = state.badges.length;
  return `${CFG.prefix}-${xp.toString(36).toUpperCase()}-${b.toString(36).toUpperCase()}-${day.toString(36).toUpperCase()}-${check(name, xp, b, day)}`;
}
export function verifyCode(name, code) {
  const m = String(code || '').trim().toUpperCase().match(new RegExp(`^${CFG.prefix}-([0-9A-Z]+)-([0-9A-Z]+)-([0-9A-Z]+)-([0-9A-Z]{5})$`));
  if (!m) return { ok: false, why: 'Format kode tidak dikenali.' };
  const xp = parseInt(m[1], 36); const b = parseInt(m[2], 36); const day = parseInt(m[3], 36);
  const ok = check(name, xp, b, day) === m[4];
  const date = new Date(DAY0 + day * 864e5);
  return { ok, xp, badges: b, date, rank: rankOf(xp), why: ok ? '' : 'Kode tidak cocok dengan nama ini (nama salah ketik, atau kode diubah).' };
}
export function setName(n) { state.name = String(n || '').slice(0, 40); save(); }

let stack;
export function toast(html, cls = '', ms = 2400) {
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('aria-live', 'polite');
    document.body.appendChild(stack);
  }
  const t = document.createElement('div');
  t.className = `toast ${cls}`;
  t.innerHTML = html;
  stack.appendChild(t);
  while (stack.children.length > 3) stack.firstElementChild.remove();
  t.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 250, easing: 'ease-out' });
  setTimeout(() => {
    const a = t.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-10px)' }], { duration: 300 });
    a.onfinish = () => t.remove();
  }, ms);
}

export function initXpUi() {
  const pill = document.querySelector('.xp-pill');
  const drawer = document.querySelector('#badge-drawer');
  if (pill) {
    const num = pill.querySelector('.xp-num');
    let shown = state.xp;
    onChange((s) => {
      const from = shown; const to = s.xp; shown = to;
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 600);
        num.textContent = Math.round(from + (to - from) * k);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      const bc = pill.querySelector('.b-count');
      if (bc) bc.textContent = s.badges.length;
    });
  }
  if (!drawer) return;
  const grid = drawer.querySelector('.badge-grid');
  const render = () => {
    grid.innerHTML = Object.entries(BADGES).map(([id, b]) => `
      <div class="badge-item ${state.badges.includes(id) ? 'got' : ''}">
        <span class="b-ico">${b.ico}</span><b>${b.name}</b><span class="muted">${b.desc}</span>
      </div>`).join('');
    drawer.querySelector('.d-xp').textContent = state.xp;
    let box = drawer.querySelector('.score-box');
    if (!box) {
      box = document.createElement('div');
      box.className = 'score-box';
      drawer.querySelector('.badge-grid').before(box);
    }
    const r = rankOf(state.xp);
    box.innerHTML = `<div class="rank-line"><span class="rank-ico">${r.ico}</span><div><b>${r.title}</b><small>${r.next ? `${r.next - state.xp} XP lagi menuju ${r.nextTitle}` : 'Pangkat tertinggi!'}</small></div></div>
      <label class="score-label">Nama untuk klasemen<input type="text" class="score-name" maxlength="40" placeholder="nama lengkap kamu" value="${(state.name || '').replace(/"/g, '&quot;')}"></label>
      <button class="btn small" type="button" data-code>🎟️ Buat kode skor</button>
      <div class="score-code" aria-live="polite"></div>
      <p class="muted" style="font-size:.78rem;margin:6px 0 0">Tunjukkan kode ini ke instruktur untuk papan klasemen XP. Kode berisi XP, jumlah badge, dan tanggal.</p>`;
    box.querySelector('[data-code]').onclick = () => {
      const n = box.querySelector('.score-name').value.trim();
      if (n.length < 3) { box.querySelector('.score-code').textContent = 'Isi nama dulu (minimal 3 huruf).'; return; }
      setName(n);
      const code = scoreCode(n);
      box.querySelector('.score-code').innerHTML = `<code>${code}</code><span class="muted">${n} · ${state.xp} XP · ${state.badges.length} badge</span>`;
    };
  };
  pill?.addEventListener('click', () => { render(); drawer.classList.add('open'); });
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer || e.target.closest('[data-close]')) drawer.classList.remove('open');
    const rb = e.target.closest('[data-reset]');
    if (rb) {
      if (rb.dataset.armed) { reset(); render(); rb.textContent = 'reset'; delete rb.dataset.armed; }
      else { rb.dataset.armed = '1'; rb.textContent = 'yakin? klik lagi'; }
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') drawer.classList.remove('open'); });
}
