import { initXpUi, award, badge, toast } from './xp.js';
import { initGlossary, initReveal, initChapters, initPresentation, initDraw } from './ui.js';
import { createHero, createLab, DEFECTS } from './weld3d.js';
import { initStory } from './story.js';
import { initSwipe, initOrg, initSorter, initHeat, initITP, initSpot, initMatch, initChat, initQuiz } from './games.js';
import { initBukuSaku } from './bukusaku.js';
import { initMisi2 } from './misi2.js';
import { initMisi3 } from './misi3.js';

const $ = (s) => document.querySelector(s);
const initMisi3NoLab = () => { try { initMisi3(); } catch (e) { console.warn(e); } };

function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

function initLab() {
  const stage = $('#lab-stage');
  if (!stage) return;
  const list = $('#defect-list');
  const info = $('#defect-info');
  const count = $('#found-count');
  const found = new Set();
  list.innerHTML = DEFECTS.map((d, i) => `
    <button type="button" class="defect-btn" data-id="${d.id}">
      <span class="num">${i + 1}</span>
      <span><b>${d.name}</b><br><small>${d.iso}</small></span>
      <span class="lock" aria-hidden="true">🔍</span>
    </button>`).join('');

  const lab = createLab(stage, {
    onSelect(d, byClick) {
      list.querySelectorAll('.defect-btn').forEach((b) => b.classList.toggle('active', b.dataset.id === d.id));
      const btn = list.querySelector(`[data-id="${d.id}"]`);
      if (!found.has(d.id)) {
        found.add(d.id);
        btn.classList.add('found');
        btn.querySelector('.lock').textContent = byClick ? '✅' : '👀';
        lab.markFound(d.id);
        count.textContent = `${found.size}/${DEFECTS.length}`;
        if (byClick) award(`lab-${d.id}`, 15, `ketemu: ${d.name}`);
        else toast('Dibuka dari daftar. Coba klik langsung di model buat dapat XP 😉');
        if (found.size === DEFECTS.length) badge('elang');
      }
      info.innerHTML = `<h4>${d.name}</h4><span class="iso">${d.iso} · EN: ${d.en}</span>
        <dl><dt>Apa itu?</dt><dd>${d.what}</dd><dt>Penyebab umum</dt><dd>${d.cause}</dd>
        <dt>Cara inspektur mengecek</dt><dd>${d.check}</dd><dt>Kenapa penting?</dt><dd>${d.why}</dd></dl>`;
    },
    onMiss() { /* klik area kosong */ },
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.defect-btn');
    if (b) lab.select(b.dataset.id, false);
  });
  document.querySelectorAll('[data-lab]').forEach((t) => t.addEventListener('click', () => {
    const on = t.getAttribute('aria-pressed') !== 'true';
    const kind = t.dataset.lab;
    if (kind === 'reset') { lab.reset(); return; }
    t.setAttribute('aria-pressed', on);
    if (kind === 'anatomy') lab.showAnatomy(on);
    if (kind === 'markers') lab.showAll(on);
    if (kind === 'rotate') lab.autoRotate(on);
  }));
}

function boot() {
  document.documentElement.classList.remove('no-js');
  initXpUi();
  initGlossary();
  initChapters();
  initPresentation();

  const has3d = webglOK();
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (has3d) initLab();
  else document.querySelectorAll('.needs-webgl').forEach((el) => { el.innerHTML = '<p class="muted" style="padding:20px">Perangkat ini tidak mendukung WebGL, jadi model 3D tidak bisa ditampilkan.</p>'; });

  initStory($('#story'));
  initSwipe($('#swipe'));
  initOrg($('#org'));
  initSorter($('#sorter'));
  initHeat($('#heat'));
  initITP($('#itp'));
  initSpot($('#spot'));
  initMatch($('#match'));
  initChat($('#chat'));
  initQuiz($('#quiz'));
  initBukuSaku();
  const page = document.body.dataset.page;
  if (page === 'misi-2') { initMisi2(); initMatch($('#konflik'), { key: 'tq', badge: 'tq' }); }
  if (page === 'misi-3' && has3d) initMisi3();
  else if (page === 'misi-3') initMisi3NoLab();

  // tab Before / During / After
  const tabs = document.querySelectorAll('.phase-tab');
  tabs.forEach((t) => t.addEventListener('click', () => {
    tabs.forEach((x) => x.setAttribute('aria-selected', x === t));
    document.querySelectorAll('.phase-panel').forEach((p) => p.classList.toggle('active', p.id === t.getAttribute('aria-controls')));
    award(`tab-${t.dataset.phase}`, 5, '');
  }));

  // kartu flip
  document.querySelectorAll('.flip').forEach((f) => {
    f.tabIndex = 0;
    const go = () => { f.classList.toggle('flipped'); award(`flip-${f.dataset.k}`, 3, ''); };
    f.addEventListener('click', go);
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });

  initReveal();
  initDraw();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
