'use client';

import { useEffect } from 'react';
import { DESKTOP_QUERY, scrollToAnchor } from '@/lib/client/scroll';

// lenis on desktop, starts after the preloader. also handles anchor links
export function SmoothScroll({ lockMs = 2600 }: { lockMs?: number }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute('href')?.slice(1);
      if (!hash) return;
      if (scrollToAnchor(decodeURIComponent(hash))) e.preventDefault();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    if (!window.matchMedia(DESKTOP_QUERY).matches) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    const html = document.documentElement;
    const block = (e: Event) => e.preventDefault();
    if (!reduced && lockMs > 0) {
      html.classList.add('is-locked');
      window.addEventListener('wheel', block, { passive: false });
      window.addEventListener('touchmove', block, { passive: false });
    }

    let cancelled = false;
    let stopTicker: (() => void) | undefined;
    const unlock = window.setTimeout(async () => {
      html.classList.remove('is-locked');
      window.removeEventListener('wheel', block);
      window.removeEventListener('touchmove', block);
      if (reduced) return;

      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;
      const lenis = new Lenis({ duration: 1.2, lerp: 0.08, wheelMultiplier: 1, smoothWheel: true, touchMultiplier: 1 });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      stopTicker = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        delete window.__lenis;
      };
      // opened with a #hash
      const hash = decodeURIComponent(location.hash.slice(1));
      if (hash) scrollToAnchor(hash);
    }, reduced ? 0 : lockMs);

    return () => {
      cancelled = true;
      clearTimeout(unlock);
      html.classList.remove('is-locked');
      window.removeEventListener('wheel', block);
      window.removeEventListener('touchmove', block);
      stopTicker?.();
    };
  }, [lockMs]);

  return null;
}
