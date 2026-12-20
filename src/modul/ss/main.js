// =========================================================
// Modul SS · Stainless and Heat Resistant Steels
// =========================================================
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initBins, initRounds, mixOpts, shuffle, $ } from '../kit.js';
import { BADGES_SS, RANKS_SS, GLOSS_SS, FAM_BINS, FAM_ITEMS, MASALAH, CRMO, QUIZ_FINAL } from './data.js';
import { initSchaeffler, makeTintRounds } from './ss.js';

configure({ key: 'matalas-ss-v1', salt: 'matalas|polibatam|paket3|ss', prefix: 'SS', badges: BADGES_SS, ranks: RANKS_SS });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_SS);

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'ss-materi') {
    initBins($('#keluarga'), { items: FAM_ITEMS, bins: FAM_BINS, key: 'ss-fam', badge: 'keluarga', xp: 25 });
    initSchaeffler($('#schaeffler'));
    initRounds($('#masalah'), { make: () => shuffle(MASALAH), key: 'ss-masalah', badge: 'masalah', title: 'Kasus' });
    initRounds($('#tint'), { make: makeTintRounds, key: 'ss-tint', badge: 'tint', title: 'Warna' });
    initRounds($('#crmo'), { make: () => shuffle(CRMO), key: 'ss-crmo', badge: 'crmo', title: 'Soal' });
    initQuiz($('#quiz'), mixOpts(QUIZ_FINAL), { key: 'ss-final', badge: 'final', title: 'Stainless Inspector', mission: 'SS selesai · Stainless Inspector', footer: 'MataLas · Stainless & Heat Resistant Steels · Paket 3 Inspeksi Visual' });
  }
  if (page === 'klasemen') initKlasemen();
});
