'use client';

import type Lenis from 'lenis';

declare global {
  interface Window { __lenis?: Lenis }
}

export const DESKTOP_QUERY = '(min-width: 992px)';
export const isDesktop = () => typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches;

// every anchor exists twice (desktop + mobile tree), use the visible one
export function scrollToAnchor(anchor: string) {
  const targets = Array.from(document.querySelectorAll<HTMLElement>(`[data-anchor="${CSS.escape(anchor)}"]`));
  const target = targets.find((el) => el.getClientRects().length > 0 && getComputedStyle(el).display !== 'none'
    && el.closest('[hidden]') === null && isRendered(el));
  if (!target) return false;

  const lenis = window.__lenis;
  lenis?.stop();
  const top = target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: 'instant' as ScrollBehavior });
  history.replaceState(null, '', `#${anchor}`);
  requestAnimationFrame(() =>
    requestAnimationFrame(async () => {
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      ScrollTrigger.refresh();
      lenis?.start();
    }),
  );
  return true;
}

function isRendered(el: HTMLElement): boolean {
  for (let n: HTMLElement | null = el; n; n = n.parentElement) {
    if (getComputedStyle(n).display === 'none') return false;
  }
  return true;
}
