'use client';

import { createElement, useEffect, useRef } from 'react';

type Mode = 'who' | 'inside';

const COLORS: Record<Mode, [string, string]> = {
  who: ['#666666', '#FFFFFF'],
  inside: ['#DDDDDD', '#000000'],
};

// Letters fill in on scroll.
// who = tied to the who section, inside = the paragraph itself (80% -> 30%)
// Split on the client only, aria-label keeps it readable.
export function CharReveal({
  as = 'p',
  text,
  mode,
  className,
  elAttr,
}: {
  as?: 'p' | 'div' | 'h2';
  text: string;
  mode: Mode;
  className?: string;
  elAttr?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const [from, to] = COLORS[mode];

    const chars: HTMLSpanElement[] = [];
    node.replaceChildren();
    text.split('\n').forEach((line, li) => {
      if (li) node.appendChild(document.createElement('br'));
      for (const ch of line) {
        const span = document.createElement('span');
        span.className = 'reveal-char';
        span.setAttribute('aria-hidden', 'true');
        span.textContent = ch;
        span.style.color = from;
        node.appendChild(span);
        chars.push(span);
      }
    });
    node.setAttribute('aria-label', text.replace(/\n/g, ' '));

    const progressOf = (): number => {
      const vh = window.innerHeight;
      if (mode === 'who') {
        const section = node.closest<HTMLElement>('[data-el="who"]') ?? node;
        const r = section.getBoundingClientRect();
        const p = ((vh - r.top) / r.height - 0.28) / (1 - 0.28);
        return Math.max(0, Math.min(1, p * 6));
      }
      const r = node.getBoundingClientRect();
      const start = 0.8 * vh;
      const end = 0.3 * vh;
      if ((window.scrollY === 0 && r.top >= 0) || r.top > start) return 0;
      if (r.top + r.height < end) return 1;
      return 1 - (r.top - end) / (start - end);
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      const p = progressOf();
      chars.forEach((c, i) => (c.style.color = p > i / chars.length ? to : from));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      node.removeAttribute('aria-label');
      node.textContent = text;
    };
  }, [text, mode]);

  const lines = text.split('\n');
  return createElement(
    as,
    { ref, className, 'data-el': elAttr, 'data-reveal': mode },
    lines.flatMap((l, i) => (i ? [<br key={`b${i}`} />, l] : [l])),
  );
}
