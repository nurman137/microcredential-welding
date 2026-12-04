// Sistem XP & badge sederhana, disimpan di localStorage (per perangkat).
const KEY = 'matalas-v1';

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
};

let state = load();
const listeners = new Set();

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s.xp === 'number') return { xp: s.xp, badges: s.badges || [], keys: s.keys || [] };
  } catch (e) { /* ignore */ }
  return { xp: 0, badges: [], keys: [] };
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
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
  state = { xp: 0, badges: [], keys: [] };
  save();
}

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
