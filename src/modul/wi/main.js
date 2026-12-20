// Modul WI · Welding Imperfection (review)
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initArena } from '../../js/arena.js';
import { initBukuSaku } from '../../js/bukusaku.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initBins, initRounds, mixOpts, shuffle, $ } from '../kit.js';
import { initFlash } from '../review.js';
import { initCatalog, makeDefectRounds } from '../gw1/cacat.js';
import { BADGES_WI, RANKS_WI, GLOSS_WI, ALL, GRUP_BINS, GRUP_ITEMS, FLASH, QUIZ_FINAL } from './data.js';

configure({ key: 'matalas-wi-v1', salt: 'matalas|polibatam|paket3|wi', prefix: 'WI', badges: BADGES_WI, ranks: RANKS_WI });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_WI);

const makeSebab = () => shuffle(ALL).slice(0, 8).map((d) => {
  const o = shuffle([d.name, ...shuffle(ALL.filter((x) => x.name !== d.name && x.iso !== d.iso)).slice(0, 3).map((x) => x.name)]);
  return { q: `Penyebab: <i>${d.cause}</i><br>Cacat apa yang paling mungkin?`, o, a: o.indexOf(d.name), why: `<b>${d.name}</b> (${d.iso}). ${d.check}` };
});

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'wi-review') {
    initBins($('#grup'), { items: GRUP_ITEMS, bins: GRUP_BINS, key: 'wi-grup', badge: 'grup', xp: 30 });
    initFlash($('#flash'), FLASH, { key: 'wi-f', badge: 'flash' });
    initCatalog($('#katalog'), ALL);
    initRounds($('#tebak'), { make: () => makeDefectRounds(10, ALL), key: 'wi-tebak', badge: 'pemburu', title: 'Cacat' });
    initRounds($('#sebab'), { make: makeSebab, key: 'wi-sebab', badge: 'sebab', title: 'Kasus' });
    if (has3d) initArena();
    initBukuSaku();
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'wi-final', badge: 'final', title: 'Siap Asesmen WI', mission: 'WI · simulasi asesmen', footer: 'MataLas · Welding Imperfection · Paket 3' });
  }
  if (page === 'klasemen') initKlasemen();
});
