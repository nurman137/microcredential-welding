// Modul TD · Terms and Definitions (review)
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initRounds, mixOpts, $ } from '../kit.js';
import { initFlash, initPairs } from '../review.js';
import { BADGES_TD, RANKS_TD, GLOSS_TD, FLASH, PAIRS, PROC, QUIZ_FINAL } from './data.js';
import { makePosRounds, makePartRounds } from './td.js';

configure({ key: 'matalas-td-v1', salt: 'matalas|polibatam|paket3|td', prefix: 'TD', badges: BADGES_TD, ranks: RANKS_TD });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_TD);

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'td-review') {
    initFlash($('#flash'), FLASH, { key: 'td-f', badge: 'flash' });
    initPairs($('#pairs'), PAIRS, { n: 6, key: 'td-p', badge: 'pairs' });
    initPairs($('#proses'), PROC, { n: 6, key: 'td-proc', badge: 'proses', maxMoves: 12 });
    initRounds($('#posisi'), { make: () => makePosRounds(8), key: 'td-pos', badge: 'posisi', title: 'Posisi' });
    initRounds($('#bagian'), { make: () => makePartRounds(8), key: 'td-part', badge: 'bagian', title: 'Bagian' });
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'td-final', badge: 'final', title: 'Siap Asesmen TD', mission: 'TD · simulasi asesmen', footer: 'MataLas · Terms & Definitions · Paket 3' });
  }
  if (page === 'klasemen') initKlasemen();
});
