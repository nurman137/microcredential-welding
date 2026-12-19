// =========================================================
// Modul KOR · Introduction to Corrosion + Praktikum Laju Korosi
// =========================================================
import { configure } from '../../js/xp.js';
import { GLOSSARY } from '../../js/ui.js';
import { initQuiz } from '../../js/games.js';
import { createHero } from '../../js/weld3d.js';
import { initKlasemen } from '../../js/klasemen.js';
import { bootPage, initRounds, initOrder, mixOpts, $ } from '../kit.js';
import { BADGES_KOR, RANKS_KOR, GLOSS_KOR, QUIZ_H1, QUIZ_H2, QUIZ_PRAK, PRAK_STEPS } from './data.js';
import { initSel, initGalv, makeJenisRounds, initHunt, initDFT } from './korosi.js';
import { initCalc, initLembar } from './praktikum.js';

configure({ key: 'matalas-kor-v1', salt: 'matalas|polibatam|paket3|kor', prefix: 'KOR', badges: BADGES_KOR, ranks: RANKS_KOR });
Object.keys(GLOSSARY).forEach((k) => delete GLOSSARY[k]);
Object.assign(GLOSSARY, GLOSS_KOR);
const FOOT = 'MataLas · Korosi · Paket 3 Inspeksi Visual';

bootPage(({ has3d, page }) => {
  const hero = $('#hero-3d');
  if (hero && has3d) createHero(hero, { offset: true });
  if (page === 'kor-hari-1') {
    initSel($('#sel'));
    initGalv($('#galv'));
    initRounds($('#jenis-rounds'), { make: makeJenisRounds, key: 'kor-jenis', badge: 'jenis', title: 'Kasus' });
    initQuiz($('#quiz'), mixOpts(QUIZ_H1), { key: 'kor-q1', badge: 'h1', title: 'Lulus Hari 1', mission: 'KOR · Hari 1: Dasar Korosi', footer: FOOT });
  }
  if (page === 'kor-hari-2') {
    initHunt($('#hunt'));
    initDFT($('#dft'));
    initQuiz($('#quiz'), mixOpts(QUIZ_H2), { key: 'kor-q2', badge: 'h2', title: 'Lulus Hari 2', mission: 'KOR · Hari 2: Korosi, Las & Perlindungan', footer: FOOT });
  }
  if (page === 'kor-praktikum') {
    initOrder($('#prosedur'), PRAK_STEPS, { key: 'kor-prosedur', badge: 'prosedur', done: 'Prosedur praktikum tersusun. Simpan urutan ini untuk di lab W1.' });
    initCalc($('#kalk'));
    initLembar($('#lembar-data'));
    initQuiz($('#quiz'), mixOpts(QUIZ_PRAK), { key: 'kor-prak', badge: 'final', title: 'Corrosion Aware', mission: 'KOR selesai · Corrosion Aware', footer: FOOT });
  }
  if (page === 'klasemen') initKlasemen();
});
