'use client';

import { Children, useCallback, useEffect, useRef, useState } from 'react';

export interface SliderClasses {
  root?: string;
  wrapper?: string;
  list?: string;
  slide?: string;
  arrows?: string;
  prev?: string;
  next?: string;
  pagination?: string;
  bullets?: string;
  dot?: string;
}

interface Props {
  children: React.ReactNode;
  label: string;
  classes?: SliderClasses;
  // string = same data-el for all, function = one each
  els?: { root?: string; slide?: Naming; dot?: Naming; prev?: string; next?: string };
  effect?: 'slide' | 'fade';
  loop?: boolean;
  speedMs?: number;
  onChange?: (index: number) => void;
}

type Naming = string | ((i: number) => string);
const nameOf = (n: Naming | undefined, i: number) => (typeof n === 'function' ? n(i) : n);

// mobile slider (swipe/arrows/dots). markup matches the original so the ref css just works
export function Slider({ children, label, classes = {}, els = {}, effect = 'slide', loop = false, speedMs = 400, onChange }: Props) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const start = useRef<{ x: number; y: number; id: number; horizontal: boolean | null } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (to: number) => {
      const next = loop ? (to + count) % count : Math.max(0, Math.min(count - 1, to));
      setIndex(next);
      onChange?.(next);
    },
    [count, loop, onChange],
  );

  // arrow keys
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(index + 1);
    if (e.key === 'ArrowLeft') go(index - 1);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId, horizontal: null };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = start.current;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (s.horizontal === null && Math.abs(dx) + Math.abs(dy) > 8) {
      s.horizontal = Math.abs(dx) > Math.abs(dy);
      if (s.horizontal) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (s.horizontal) setDrag(dx);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s || !s.horizontal) return setDrag(0);
    const width = listRef.current?.offsetWidth || window.innerWidth;
    const dx = e.clientX - s.x;
    setDrag(0);
    if (Math.abs(dx) > Math.min(60, width * 0.15)) go(index + (dx < 0 ? 1 : -1));
  };

  useEffect(() => setDrag(0), [index]);

  const listStyle: React.CSSProperties =
    effect === 'slide'
      ? {
          transform: `translate3d(calc(${-index * 100}% + ${drag}px), 0, 0)`,
          transition: drag ? 'none' : `transform ${speedMs}ms ease`,
          touchAction: 'pan-y',
        }
      : { position: 'relative', touchAction: 'pan-y' };

  return (
    <div
      className={`slider ${classes.root ?? ''}`}
      data-el={els.root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className={`slider__wrapper ${classes.wrapper ?? ''}`}>
        <div
          ref={listRef}
          className={`slider__list ${classes.list ?? ''}`}
          style={listStyle}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          aria-live="polite"
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`slider__slide ${classes.slide ?? ''}${i === index ? ' is-active' : ''}`}
              data-el={nameOf(els.slide, i)}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
              inert={i !== index}
              style={
                effect === 'fade'
                  ? {
                      position: i ? 'absolute' : 'relative',
                      inset: 0,
                      opacity: i === index ? 1 : 0,
                      transition: `opacity ${speedMs}ms ease`,
                      zIndex: i === index ? 1 : 0,
                    }
                  : undefined
              }
            >
              {slide}
            </div>
          ))}
        </div>
        <div className={`slider__arrows ${classes.arrows ?? ''}`}>
          <button type="button" className={`slider__arrow-prev ${classes.prev ?? ''}`} data-el={els.prev} onClick={() => go(index - 1)} aria-label="Previous slide" disabled={!loop && index === 0} />
          <div className={`slider__pagination ${classes.pagination ?? ''}`}>
            <div className="slider__pages" aria-hidden="true">
              <span className="slider__current-page">{index + 1}</span>
              <span className="slider__page-delimiter">/</span>
              <span className="slider__page-count">{count}</span>
            </div>
            <div className={`slider__bullets ${classes.bullets ?? ''}`}>
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`slider__dot ${classes.dot ?? ''}${i === index ? ' is-current' : ''}`}
                  data-el={nameOf(els.dot, i)}
                  onClick={() => go(i)}
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={i === index}
                />
              ))}
            </div>
          </div>
          <button type="button" className={`slider__arrow-next ${classes.next ?? ''}`} data-el={els.next} onClick={() => go(index + 1)} aria-label="Next slide" disabled={!loop && index === count - 1} />
        </div>
      </div>
    </div>
  );
}
