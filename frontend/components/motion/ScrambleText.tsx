'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const NARROW = ['i', 't', 'r', 'f', 'j', 'c', 'v', 'y', 's'];
const FIRST_SCREEN_DELAY = 2000; // starts as the preloader fades out
const STEP = 50;

// scramble effect on [data-scramble], desktop only. real text stays in aria-label
function animate(el: HTMLElement, delay: number) {
  const original = (el.textContent ?? '').trim();
  if (!original || el.dataset.scrambled) return;
  el.dataset.scrambled = 'true';
  el.setAttribute('aria-label', original);
  const letters = [...original];

  const mk = (cls: string) => {
    const layer = document.createElement('span');
    layer.className = cls;
    layer.setAttribute('aria-hidden', 'true');
    return layer;
  };
  const base = mk('scramble-base');
  const ghost1 = mk('scramble-ghost');
  const ghost2 = mk('scramble-ghost2');
  const baseSpans = letters.map((ch) => {
    const s = document.createElement('span');
    s.textContent = ch === ' ' ? ' ' : ch;
    s.style.opacity = '0';
    base.appendChild(s);
    return s;
  });
  const g1 = letters.map(() => ghost1.appendChild(Object.assign(document.createElement('span'), { textContent: ' ' })));
  const g2 = letters.map(() => ghost2.appendChild(Object.assign(document.createElement('span'), { textContent: ' ' })));
  el.replaceChildren(base, ghost1, ghost2);
  el.style.opacity = '1';

  const duration = Math.max(0.6, Math.min(1.6, letters.length * 0.04));
  const tl = gsap.timeline({
    paused: true,
    onComplete: () => {
      baseSpans.forEach((s) => (s.style.opacity = '1'));
      gsap.to([ghost1, ghost2], { opacity: 0, duration: 0.45, ease: 'power2.out' });
    },
  });
  tl.to({}, {
    duration,
    ease: 'none',
    onUpdate() {
      const p = this.progress();
      const windowStart = Math.floor(p * (letters.length + 1) * 0.93);
      for (let i = 0; i < letters.length; i++) {
        const inWindow = i >= windowStart && i < windowStart + 2;
        if (i < windowStart) baseSpans[i].style.opacity = '1';
        if (inWindow) {
          const pool = letters.slice(Math.max(0, i - 6));
          let ch = pool[Math.floor(Math.random() * pool.length)].toLowerCase();
          if (ch === ' ' || 'xmw'.includes(ch)) ch = NARROW[Math.floor(Math.random() * NARROW.length)];
          g1[i].textContent = ch;
          g2[i].textContent = ch;
          g1[i].style.opacity = '0.95';
          g2[i].style.opacity = '0.92';
        } else {
          g1[i].style.opacity = '0';
          g2[i].style.opacity = '0';
        }
      }
    },
  });
  window.setTimeout(() => tl.play(), delay);
}

export function ScrambleText() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-scramble]'));
    const desktop = window.matchMedia('(min-width: 992px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!desktop || reduced) {
      els.forEach((el) => (el.style.opacity = '1'));
      return;
    }
    let delay = FIRST_SCREEN_DELAY;
    const triggers: ScrollTrigger[] = [];
    for (const el of els) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        animate(el, delay);
        delay += STEP;
      } else {
        triggers.push(ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => animate(el, 0) }));
      }
    }
    return () => triggers.forEach((t) => t.kill());
  }, []);
  return null;
}
