'use client';

import { useEffect } from 'react';

// How the portrait and lights look when each section reaches the screen:
// shift (vw), zoom, left light, right light. Phones use only the lights.
const SCENES: Record<string, [number, number, number, number]> = {
  top: [0, 1, 1, 0.7],
  about: [8, 1.14, 0.3, 1],
  services: [-8, 1.22, 1, 0.2],
  teaching: [7, 1.08, 0.2, 1],
  experience: [-7, 1.2, 1, 0.4],
  aidevix: [0, 1.3, 1, 1],
  'ceo-ai': [8, 1.12, 0.15, 1],
  highlights: [-6, 1.04, 0.9, 0.2],
  skills: [7, 1.22, 0.4, 1],
  projects: [-8, 1.1, 1, 0.3],
  faq: [6, 1.16, 0.2, 1],
  contact: [0, 1.24, 1, 1],
};

// Writes the stage variables from the scroll position. Each value depends only
// on where the page is now, so jumps and resizes always land correctly.
export default function StageMotion() {
  useEffect(() => {
    const stage = document.getElementById('stage');
    const hero = document.getElementById('top');
    if (!stage || !hero) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 1024px) and (min-aspect-ratio: 5/4)');
    const fine = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const sections = Object.keys(SCENES)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    let frame = 0;
    let mx = 0;
    let my = 0;

    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    const set = (name: string, v: number) => stage.style.setProperty(name, v.toFixed(4));
    const write = () => {
      frame = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const h = clamp(y / vh);

      // Find the two sections we are between and blend their scenes.
      const tops = sections.map((s, i) => (i ? s.getBoundingClientRect().top + y - vh * 0.25 : 0));
      let i = 0;
      while (i < tops.length - 2 && y >= tops[i + 1]) i++;
      let t = clamp((y - tops[i]) / Math.max(1, tops[i + 1] - tops[i]));
      // Hold each scene, then travel. The first move waits for the hero text to leave.
      t = clamp((t - (i ? 0.45 : 0.4)) / (i ? 0.55 : 0.6));
      t = t * t * (3 - 2 * t);
      const a = SCENES[sections[i].id];
      const b = SCENES[sections[i + 1].id];
      const [x, scale, left, right] = a.map((v, k) => v + (b[k] - v) * t);

      const move = wide.matches;
      set('--h', h);
      set('--x', move ? x : 0);
      set('--s', move ? scale : 1);
      set('--l', left);
      set('--r', right);
      set('--mx', mx);
      set('--my', my);
      hero.style.setProperty('--h', h.toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };
    const onMouse = (e: PointerEvent) => {
      if (!fine.matches) return;
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
      schedule();
    };

    const stop = () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pointermove', onMouse);
      cancelAnimationFrame(frame);
      frame = 0;
      ['--h', '--x', '--s', '--l', '--r', '--mx', '--my'].forEach((v) => stage.style.removeProperty(v));
      hero.style.removeProperty('--h');
      delete document.documentElement.dataset.motion;
    };
    const start = () => {
      stop();
      if (reduce.matches) return;
      document.documentElement.dataset.motion = '';
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      window.addEventListener('pointermove', onMouse, { passive: true });
      write();
    };

    start();
    reduce.addEventListener('change', start);
    return () => {
      reduce.removeEventListener('change', start);
      stop();
    };
  }, []);

  return null;
}
