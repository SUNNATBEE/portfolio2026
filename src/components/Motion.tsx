'use client';

import { useEffect } from 'react';

// Loads gsap and Lenis after the first paint. Nothing runs when motion is
// reduced; the page is then plain static HTML.
export default function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let destroy: (() => void) | undefined;
    let run = 0;

    const stop = () => {
      run++;
      destroy?.();
      destroy = undefined;
    };
    const start = () => {
      stop();
      if (reduce.matches) return;
      const mine = run;
      requestAnimationFrame(() =>
        setTimeout(async () => {
          const { startMotion } = await import('@/lib/motion');
          await document.fonts.ready;
          if (mine === run) destroy = startMotion();
        }),
      );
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
