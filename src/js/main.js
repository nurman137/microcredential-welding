import { initXpUi, award, badge, toast } from './xp.js';
import { initGlossary, initReveal, initChapters, initPresentation, initDraw } from './ui.js';
import { createHero, createLab, DEFECTS, DEFECTS_BW } from './weld3d.js';
import { initStory } from './story.js';
import { initSwipe, initOrg, initSorter, initHeat, initITP, initSpot, initMatch, initChat, initQuiz } from './games.js';
import { initBukuSaku } from './bukusaku.js';
import { initMisi2 } from './misi2.js';
import { initMisi3 } from './misi3.js';
import { initArena } from './arena.js';
import { initMisi5 } from './misi5.js';
import { initMisi4 } from './misi4.js';
import { initStasiun } from './stasiun.js';
import { initKlasemen } from './klasemen.js';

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
  const SPECS = {
    fw07: { list: DEFECTS, stage: '#lab-stage', label: 'FW-07', badge: 'elang' },
    bw02: { list: DEFECTS_BW, stage: '#lab-stage-bw', label: 'BW-02', badge: 'elang2' },
  };
  const found = { fw07: new Set(), bw02: new Set() };
  const labs = {};
  let spec = 'fw07';
  function renderList() {
    const S = SPECS[spec];
    list.innerHTML = S.list.map((d, i) => `
      <button type="button" class="defect-btn ${found[spec].has(d.id) ? 'found' : ''}" data-id="${d.id}">
        <span class="num">${i + 1}</span>
        <span><b>${d.name}</b><br><small>${d.iso}</small></span>
        <span class="lock" aria-hidden="true">${found[spec].has(d.id) ? '✅' : '🔍'}</span>
      </button>`).join('');
    count.textContent = `${S.label} ${found[spec].size}/${S.list.length}`;
  }
  function onSelect(d, byClick) {
    const S = SPECS[spec];
    const lab = labs[spec];
    list.querySelectorAll('.defect-btn').forEach((b) => b.classList.toggle('active', b.dataset.id === d.id));
    if (!found[spec].has(d.id)) {
      found[spec].add(d.id);
      lab.markFound(d.id);
      if (byClick) award(`lab-${spec}-${d.id}`, 15, `ketemu: ${d.name}`);
      else toast('Dibuka dari daftar. Coba klik langsung di model buat dapat XP 😉');
      if (found[spec].size === S.list.length) badge(S.badge);
      renderList();
      list.querySelector(`[data-id="${d.id}"]`)?.classList.add('active');
    }
    info.innerHTML = `<h4>${d.name}</h4><span class="iso">${d.iso} · EN: ${d.en}</span>
      <dl><dt>Apa itu?</dt><dd>${d.what}</dd><dt>Penyebab umum</dt><dd>${d.cause}</dd>
      <dt>Cara inspektur mengecek</dt><dd>${d.check}</dd><dt>Kenapa penting?</dt><dd>${d.why}</dd></dl>`;
  }
  function show(k) {
    spec = k;
    Object.values(SPECS).forEach((S) => { const el = $(S.stage); if (el) el.hidden = S !== SPECS[k]; });
    document.querySelectorAll('[data-spec1]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.spec1 === k));
    document.querySelectorAll('[data-lab]').forEach((t) => { if (t.dataset.lab !== 'reset') t.setAttribute('aria-pressed', 'false'); });
    if (!labs[k]) labs[k] = createLab($(SPECS[k].stage), { onSelect }, { specimen: k });
    info.innerHTML = '<p class="muted" style="margin:0">Klik cacat di model atau di daftar untuk lihat penjelasannya.</p>';
    renderList();
  }
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.defect-btn');
    if (b) labs[spec].select(b.dataset.id, false);
  });
  document.querySelectorAll('[data-lab]').forEach((t) => t.addEventListener('click', () => {
    const lab = labs[spec];
    const on = t.getAttribute('aria-pressed') !== 'true';
    const kind = t.dataset.lab;
    if (kind === 'reset') { lab.reset(); return; }
    t.setAttribute('aria-pressed', on);
    if (kind === 'anatomy') lab.showAnatomy(on);
    if (kind === 'markers') lab.showAll(on);
    if (kind === 'rotate') lab.autoRotate(on);
  }));
  document.querySelectorAll('[data-spec1]').forEach((b) => b.addEventListener('click', () => show(b.dataset.spec1)));
  show('fw07');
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
  if (page === 'arena' && has3d) initArena();
  if (page === 'misi-5') initMisi5(has3d);
  if (page === 'misi-4') initMisi4(has3d);
  if (page === 'stasiun') initStasiun();
  if (page === 'klasemen') initKlasemen();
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
