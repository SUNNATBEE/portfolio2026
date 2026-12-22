// Scroll motion for the home and projects pages. Everything here is an extra on
// top of finished HTML: elements are hidden only while still below the screen,
// and every change is undone by the returned cleanup function.
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

const all = (q: string) => Array.from(document.querySelectorAll<HTMLElement>(q));
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function startMotion(): () => void {
  gsap.registerPlugin(SplitText);
  const root = document.documentElement;
  const desktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
  const cleanups: (() => void)[] = [];
  const listen = <E extends Event>(el: EventTarget, type: string, fn: (e: E) => void) => {
    el.addEventListener(type, fn as EventListener, { passive: true });
    cleanups.push(() => el.removeEventListener(type, fn as EventListener));
  };

  // Smooth wheel scrolling on desktop only; keyboard and touch stay native.
  if (desktop.matches) {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.11,
      // The open mobile menu locks the body; do not scroll behind it.
      prevent: () => document.body.style.overflow === 'hidden',
    });
    cleanups.push(() => lenis.destroy());
  }

  // One observer for everything. The huge top margin means an element that was
  // jumped past (anchor, End key) is reported too, so nothing stays hidden.
  const pending = new Map<Element, (passed: boolean) => void>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) play(e.target, e.boundingClientRect.bottom < 0);
      });
    },
    { rootMargin: '1000000px 0px -8% 0px' },
  );
  const play = (el: Element, passed: boolean) => {
    const fn = pending.get(el);
    if (!fn) return;
    pending.delete(el);
    io.unobserve(el);
    fn(passed);
  };
  const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;
  const onEnter = (el: Element, fn: (passed: boolean) => void) => {
    pending.set(el, fn);
    io.observe(el);
  };
  cleanups.push(() => io.disconnect());

  const ctx = gsap.context(() => {});
  cleanups.push(() => ctx.revert());
  const tween = (passed: boolean, fn: () => gsap.core.Animation) =>
    ctx.add(() => {
      const t = fn();
      if (passed) t.progress(1);
    });

  // Blocks: fade up. Cards and photos: open with a clip.
  all('[data-reveal]').filter(below).forEach((el) => {
    // The observed block itself is never clipped (a fully clipped element is
    // not reported as visible), so the clip goes on the card inside it.
    const card = el.querySelector<HTMLElement>('[data-clip]');
    const target = card ?? el;
    const from = card ? { clipPath: 'inset(100% 0% 0% 0% round 20px)' } : { opacity: 0, y: 36 };
    const to = card ? { clipPath: 'inset(0% 0% 0% 0% round 20px)' } : { opacity: 1, y: 0 };
    ctx.add(() => gsap.set(target, from));
    onEnter(el, (passed) =>
      tween(passed, () =>
        gsap.to(target, {
          ...to,
          duration: card ? 1 : 0.7,
          delay: Number(el.dataset.reveal) || 0,
          ease: 'power3.out',
          clearProps: card ? 'clipPath' : 'all',
        }),
      ),
    );
  });

  // Headings: words rise from a mask, then the accent word sweeps to orange.
  all('[data-words]').filter(below).forEach((h) => {
    const accent = h.querySelector<HTMLElement>('.accent-word');
    accent?.classList.add('is-waiting');
    const height = h.offsetHeight;
    const split = SplitText.create(h, { type: 'words', mask: 'words' });
    // Word boxes cannot break at a hyphen. If that changes the wrapping, the
    // heading would move the page, so it rises as one block instead.
    if (Math.abs(h.offsetHeight - height) > 1) {
      split.revert();
      h.querySelector('.accent-word')?.classList.remove('is-waiting');
      ctx.add(() => gsap.set(h, { opacity: 0, y: 36 }));
      onEnter(h, (passed) =>
        tween(passed, () => gsap.to(h, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'all' })),
      );
      return;
    }
    ctx.add(() => gsap.set(split.words, { yPercent: 110 }));
    const done = () => {
      split.revert();
      // revert() rebuilds the heading, so look the accent up again.
      const word = h.querySelector<HTMLElement>('.accent-word');
      word?.classList.remove('is-waiting');
      word?.classList.add('is-sweeping');
      // Back to plain orange text once the sweep has played.
      word?.addEventListener('animationend', () => word.classList.remove('is-sweeping'), { once: true });
    };
    cleanups.push(() => split.revert());
    onEnter(h, (passed) =>
      tween(passed, () => gsap.to(split.words, { yPercent: 0, duration: 0.8, stagger: 0.07, ease: 'power4.out', onComplete: done })),
    );
  });

  // Numbers count up to the value already in the HTML.
  all('[data-count]').filter(below).forEach((el) => {
    const final = el.textContent ?? '';
    const match = final.match(/^(\d+)(.*)$/);
    if (!match) return;
    el.style.minWidth = `${el.offsetWidth}px`;
    el.textContent = `0${match[2]}`;
    const restore = () => {
      el.textContent = final;
      el.style.minWidth = '';
    };
    cleanups.push(restore);
    onEnter(el, (passed) => {
      const n = { v: 0 };
      tween(passed, () =>
        gsap.to(n, {
          v: Number(match[1]),
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: () => void (el.textContent = `${Math.round(n.v)}${match[2]}`),
          onComplete: restore,
        }),
      );
    });
  });

  // ── Values that follow the scroll position ──
  const stack = all('[data-stack]');
  const timeline = document.querySelector<HTMLElement>('[data-timeline]');
  const steps = all('[data-step]');
  const photos = desktop.matches ? all('[data-parallax]') : [];
  if (timeline) {
    timeline.dataset.live = '';
    cleanups.push(() => {
      delete timeline.dataset.live;
      timeline.style.removeProperty('--line');
      steps.forEach((s) => delete s.dataset.lit);
    });
  }
  cleanups.push(() => {
    stack.forEach((s) => (s.firstElementChild as HTMLElement).style.removeProperty('transform'));
    photos.forEach((p) => p.style.removeProperty('transform'));
  });

  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    const atEnd = window.scrollY + vh >= root.scrollHeight - 4;
    if (atEnd) Array.from(pending.keys()).forEach((el) => play(el, false));

    // Each card shrinks a little for every later card that slides over it.
    if (stack.length && getComputedStyle(stack[0]).position === 'sticky') {
      const covered = stack.map((card) => {
        const top = parseFloat(getComputedStyle(card).top);
        return clamp((vh - card.getBoundingClientRect().top) / (vh - top));
      });
      stack.forEach((card, i) => {
        const over = covered.slice(i + 1).reduce((a, b) => a + b, 0);
        (card.firstElementChild as HTMLElement).style.transform = `scale(${1 - over * 0.045})`;
      });
    } else {
      stack.forEach((card) => (card.firstElementChild as HTMLElement).style.removeProperty('transform'));
    }

    if (timeline) {
      const box = timeline.getBoundingClientRect();
      const mark = atEnd ? Infinity : vh * 0.66;
      timeline.style.setProperty('--line', String(clamp((mark - box.top) / box.height)));
      steps.forEach((s) => s.toggleAttribute('data-lit', s.getBoundingClientRect().top < mark));
    }

    photos.forEach((p) => {
      const box = (p.parentElement as HTMLElement).getBoundingClientRect();
      if (box.bottom < 0 || box.top > vh) return;
      const t = (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2);
      p.style.transform = `translate3d(0, ${(t * -7).toFixed(2)}%, 0) scale(1.16)`;
    });
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  listen(window, 'scroll', schedule);
  listen(window, 'resize', schedule);
  update();
  cleanups.push(() => cancelAnimationFrame(frame));

  // ── Pointer effects: magnetic buttons, tilting project cards ──
  if (desktop.matches) {
    all('.btn').forEach((btn) => {
      listen<PointerEvent>(btn, 'pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        btn.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      });
      listen(btn, 'pointerleave', () => (btn.style.translate = ''));
      cleanups.push(() => (btn.style.translate = ''));
    });

    all('[data-tilt]').forEach((card) => {
      listen<PointerEvent>(card, 'pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        // Smaller angle for wide cards, so the edges move by a similar amount.
        const max = Math.min(6, 3200 / r.width);
        card.style.transform = `perspective(1000px) rotateX(${((0.5 - y) * max).toFixed(2)}deg) rotateY(${((x - 0.5) * max).toFixed(2)}deg)`;
        card.style.setProperty('--sx', `${(x * r.width).toFixed(0)}px`);
        card.style.setProperty('--sy', `${(y * r.height).toFixed(0)}px`);
      });
      listen(card, 'pointerleave', () => (card.style.transform = ''));
      cleanups.push(() => (card.style.transform = ''));
    });
  }

  return () => cleanups.reverse().forEach((fn) => fn());
}
