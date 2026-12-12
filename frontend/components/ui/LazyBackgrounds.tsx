'use client';

import { useEffect } from 'react';

// lazy load .bg-art backgrounds. the hidden layout never intersects so its images never load
export function LazyBackgrounds() {
  useEffect(() => {
    const mark = (el: Element) => el.setAttribute('data-bg-ready', '');
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.bg-art').forEach(mark);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            mark(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '150% 0px' },
    );
    document.querySelectorAll('.bg-art:not([data-bg-ready])').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
