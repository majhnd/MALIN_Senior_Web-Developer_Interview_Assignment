'use client';

import { useEffect, useRef, useState } from 'react';

const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

// 0-100 counter, desktop only
export function Preloader({ durationMs }: { durationMs: number }) {
  const [value, setValue] = useState(0);
  const [done, setDone] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(100);
      setDone(true);
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      setValue(Math.round(easeInOutQuart(t) * 100));
      if (t < 1) raf.current = requestAnimationFrame(step);
      else setDone(true);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [durationMs]);

  return (
    <section className={`section preload bc--main-radial${done ? ' is-done' : ''}`} data-el="preload" aria-hidden="true">
      <div className="container container--primary" data-el="container--primary-2">
        <div className="div preload__wrapper" data-el="preload__wrapper">
          <div className="text counter headline--1 tc--main-white" data-el="counter">{value} %</div>
        </div>
      </div>
    </section>
  );
}
