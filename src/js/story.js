// Scrollytelling kasus Alexander L. Kielland (1980)
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { award, badge } from './xp.js';

export function initStory(root) {
  if (!root) return;
  const svg = root.querySelector('.story-figure svg');
  const steps = [...root.querySelectorAll('.story-step')];
  const q = (s) => svg.querySelector(s);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ombak & rig bergoyang terus
  if (!reduced) {
    gsap.to(q('#waves'), { x: -120, duration: 6, ease: 'none', repeat: -1 });
    gsap.to(q('#waves2'), { x: 120, duration: 9, ease: 'none', repeat: -1 });
    gsap.to(q('#bob'), { y: 4, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }

  const crack = q('#crackPath');
  const crack2 = q('#crackPath2');
  [crack, crack2].forEach((c) => {
    const L = c.getTotalLength();
    c.style.strokeDasharray = L;
    c.style.strokeDashoffset = L;
    c.dataset.len = L;
  });

  const tl = gsap.timeline({ paused: true, defaults: { duration: 1, ease: 'power2.inOut' } });
  tl.addLabel('s1', 0)
    .to(q('#braceGlow'), { opacity: 1 }, 's1+=0.2')
    .to(q('#rigDim'), { opacity: 0.55 }, 's1+=0.2')
    .fromTo(q('#inset'), { opacity: 0, scale: 0.4, svgOrigin: '376 420' }, { opacity: 1, scale: 1, svgOrigin: '376 420' }, 's1+=0.4')
    .addLabel('s2')
    .to(crack, { strokeDashoffset: +crack.dataset.len * 0.72 }, 's2')
    .to(q('#paint'), { opacity: 1 }, 's2+=0.4')
    .addLabel('s3')
    .to(crack, { strokeDashoffset: 0 }, 's3')
    .to(crack2, { strokeDashoffset: 0 }, 's3+=0.3')
    .to(q('#loadArrows'), { opacity: 1 }, 's3')
    .to(q('#paint'), { opacity: 0.3 }, 's3')
    .addLabel('s4')
    .to(q('#inset'), { opacity: 0, scale: 0.4, svgOrigin: '376 420' }, 's4')
    .to(q('#loadArrows'), { opacity: 0 }, 's4')
    .to(q('#rigDim'), { opacity: 0 }, 's4')
    .to(q('#braceA'), { rotation: 14, svgOrigin: '316 420' }, 's4+=0.5')
    .to(q('#braceB'), { rotation: -18, svgOrigin: '436 420' }, 's4+=0.5')
    .to(q('#colD'), { x: 60, y: 70, rotation: 24, svgOrigin: '452 470' }, 's4+=0.7')
    .to(q('#rigMain'), { rotation: 14, y: 30, svgOrigin: '300 470' }, 's4+=0.9')
    .to(q('#warn'), { opacity: 1 }, 's4+=0.9')
    .addLabel('s5')
    .to(q('#rigMain'), { rotation: 100, y: 120, x: 20, svgOrigin: '300 470', duration: 1.6 }, 's5')
    .to(q('#colD'), { y: 260, opacity: 0.2, duration: 1.6 }, 's5')
    .to(q('#warn'), { opacity: 0 }, 's5')
    .to(q('#memorial'), { opacity: 1 }, 's5+=1')
    .addLabel('s6');

  const labels = ['s1', 's2', 's3', 's4', 's5', 's6'];
  steps.forEach((st, i) => {
    ScrollTrigger.create({
      trigger: st, start: 'top 60%', end: 'bottom 60%',
      onToggle: (self) => {
        if (!self.isActive) return;
        steps.forEach((s) => s.classList.toggle('is-active', s === st));
        const lab = labels[Math.min(i, labels.length - 1)];
        if (reduced) tl.seek(lab); else tl.tweenTo(lab, { duration: 1.4 });
        if (i === steps.length - 1) {
          award('story-done', 20, 'kasus Kielland');
          badge('saksi');
        }
      },
    });
  });
}
