// Modul MAT · Materials and Welding Consumable Inspection (review)
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initRounds, mixOpts, shuffle, $ } from '../kit.js';
import { initFlash, initPairs } from '../review.js';
import { BADGES_MAT, RANKS_MAT, GLOSS_MAT, FLASH, PAIRS, SIMPAN, QUIZ_FINAL } from './data.js';
import { makeKlasRounds, makeCertRounds } from './mat.js';

configure({ key: 'matalas-mat-v1', salt: 'matalas|polibatam|paket3|mat', prefix: 'MAT', badges: BADGES_MAT, ranks: RANKS_MAT });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_MAT);

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'mat-review') {
    initFlash($('#flash'), FLASH, { key: 'mat-f', badge: 'flash' });
    initPairs($('#pairs'), PAIRS, { n: 6, key: 'mat-p', badge: 'pairs' });
    initRounds($('#klas'), { make: () => makeKlasRounds(8), key: 'mat-klas', badge: 'elektroda', title: 'Kode' });
    initRounds($('#cert'), { make: () => makeCertRounds(6), key: 'mat-cert', badge: 'sertifikat', title: 'Sertifikat' });
    initRounds($('#simpan'), { make: () => shuffle(SIMPAN), key: 'mat-simpan', badge: 'simpan', title: 'Kasus' });
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'mat-final', badge: 'final', title: 'Siap Asesmen MAT', mission: 'MAT · simulasi asesmen', footer: 'MataLas · Materials & Consumable Inspection · Paket 3' });
  }
  if (page === 'klasemen') initKlasemen();
});
