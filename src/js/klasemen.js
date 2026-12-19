// Halaman instruktur: cek kode skor peserta & susun klasemen XP (tersimpan di perangkat instruktur)
import { verifyCode, rankOf, getConfig } from './xp.js';

const KEY = () => (getConfig().key === 'matalas-v1' ? 'matalas-klasemen' : `${getConfig().key}-klasemen`);
const $ = (s, r = document) => r.querySelector(s);
const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || []; } catch (e) { return []; } };
const save = (l) => { try { localStorage.setItem(KEY(), JSON.stringify(l)); } catch (e) { /* ignore */ } };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function initKlasemen() {
  const root = $('#klasemen'); if (!root) return;
  const out = $('.k-out', root); const tbody = $('tbody', root);
  let list = load();
  function render() {
    list.sort((a, b) => b.xp - a.xp);
    tbody.innerHTML = list.map((e, i) => { const r = rankOf(e.xp); return `<tr><td>${i + 1}</td><td>${esc(e.name)}</td><td>${e.xp}</td><td>${e.badges}</td><td>${r.ico} ${r.title}</td><td>${esc(e.date)}</td><td><button class="icon-btn" type="button" data-del="${i}">✕</button></td></tr>`; }).join('') || '<tr><td colspan="7" class="muted">Belum ada data.</td></tr>';
    tbody.querySelectorAll('[data-del]').forEach((b) => b.onclick = () => { list.splice(+b.dataset.del, 1); save(list); render(); });
  }
  $('[data-check]', root).onclick = () => {
    const name = $('[name="kname"]', root).value.trim(); const code = $('[name="kcode"]', root).value.trim();
    const v = verifyCode(name, code);
    if (!v.ok) { out.innerHTML = `<div class="callout red"><span class="ico">❌</span><p><b class="tag">Kode tidak valid</b>${v.why}</p></div>`; return; }
    const date = v.date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    out.innerHTML = `<div class="callout ok"><span class="ico">✅</span><p><b class="tag">Valid</b>${esc(name)} · <b>${v.xp} XP</b> · ${v.badges} badge · ${v.rank.ico} ${v.rank.title} · dibuat ${date}</p></div>`;
    const i = list.findIndex((e) => e.name.toLowerCase() === name.toLowerCase());
    const entry = { name, xp: v.xp, badges: v.badges, date };
    if (i >= 0) { if (v.xp >= list[i].xp) list[i] = entry; } else list.push(entry);
    save(list); render();
  };
  $('[data-csv]', root).onclick = async () => {
    const csv = ['Peringkat,Nama,XP,Badge,Pangkat,Tanggal kode', ...list.map((e, i) => `${i + 1},"${e.name.replace(/"/g, '""')}",${e.xp},${e.badges},${rankOf(e.xp).title},${e.date}`)].join('\n');
    try { await navigator.clipboard.writeText(csv); out.innerHTML = '<p class="muted">CSV disalin. Tempel ke Excel / Google Sheets.</p>'; } catch (e) { out.innerHTML = `<pre>${esc(csv)}</pre>`; }
  };
  $('[data-clear]', root).onclick = (e) => {
    if (e.target.dataset.armed) { list = []; save(list); render(); e.target.textContent = 'Kosongkan'; delete e.target.dataset.armed; } else { e.target.dataset.armed = '1'; e.target.textContent = 'Yakin? klik lagi'; }
  };
  render();
}
