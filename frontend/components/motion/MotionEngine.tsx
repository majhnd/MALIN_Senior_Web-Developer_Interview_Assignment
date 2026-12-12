'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import motion from '@/lib/motion/motion.json';

// Desktop scroll animations, driven by lib/motion/motion.json (keyed by data-el).
// scroll_transform = scrubbed, appear_on_screen = plays once.
// 1440 / 1920 configs override the base one like css.

type Keyframe = Record<string, string | number>;
interface Effect {
  name: 'SIZE' | 'MOVE' | 'OPACITY' | 'SCALE' | 'BACKGROUND_COLOR';
  keyframes: Keyframe[];
  options: { ease?: string; startKeyframe?: number; endKeyframe?: number; delay?: number; duration?: number };
  disabled?: boolean;
  overrides?: Record<string, Partial<Effect>>;
}
interface MediaParams {
  disabled?: boolean;
  triggerElement?: string | null;
  startPosition?: string;
  endPosition?: string;
  startOffset?: string;
  endOffset?: string;
  scrollerStartOffset?: string;
  scrollerEndOffset?: string;
  smoothing?: number;
  effects?: Effect[];
}
interface Animation {
  target: string;
  trigger: 'scroll_transform' | 'appear_on_screen';
  media: Record<string, MediaParams>;
}

const ANIMATIONS = motion as unknown as Animation[];

const LAYERS: Record<string, string[]> = {
  base: ['screen'],
  large: ['screen', '(min-width: 1440px)'],
  xl: ['screen', '(min-width: 1440px)', '(min-width: 1920px)'],
};

function mergeMedia(anim: Animation, layers: string[]): MediaParams | null {
  let merged: MediaParams = {};
  for (const layer of layers) {
    const v = anim.media[layer];
    if (v) merged = { ...merged, ...v, effects: v.effects ?? merged.effects };
  }
  return merged.disabled ? null : merged;
}

function mergeEffect(effect: Effect, layers: string[]): Effect | null {
  let e: Effect = { ...effect, options: { ...effect.options } };
  for (const layer of layers) {
    const o = effect.overrides?.[layer];
    if (!o) continue;
    e = {
      ...e,
      ...o,
      keyframes: (o.keyframes ?? e.keyframes).map((k, i) => ({ ...e.keyframes[i], ...k })),
      options: { ...e.options, ...o.options },
    };
  }
  return e.disabled ? null : e;
}

// easings are gsap names or "x1,y1,x2,y2"
function ease(name?: string): string | gsap.EaseFunction {
  if (!name) return 'none';
  if (/^[\d.]+,[\d.]+,[\d.]+,[\d.]+$/.test(name)) {
    const [x1, y1, x2, y2] = name.split(',').map(Number);
    return bezier(x1, y1, x2, y2);
  }
  return name;
}

function bezier(x1: number, y1: number, x2: number, y2: number): gsap.EaseFunction {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  return (x: number) => {
    let t = x;
    for (let i = 0; i < 6; i++) {
      const d = 3 * ax * t * t + 2 * bx * t + cx;
      if (Math.abs(d) < 1e-6) break;
      t -= (sx(t) - x) / d;
    }
    return sy(Math.min(1, Math.max(0, t)));
  };
}

function vars(effect: Effect, kf: Keyframe): gsap.TweenVars {
  switch (effect.name) {
    case 'MOVE':
      return { x: kf.x ?? 0, y: kf.y ?? 0, z: kf.z ?? 0 };
    case 'SCALE':
      return 'scale' in kf ? { scale: kf.scale } : { scaleX: kf.scaleX ?? 1, scaleY: kf.scaleY ?? 1 };
    case 'SIZE':
      return { ...(kf.width !== undefined && { width: kf.width }), ...(kf.height !== undefined && { height: kf.height }) };
    case 'OPACITY':
      return { opacity: kf.opacity };
    case 'BACKGROUND_COLOR':
      return { backgroundColor: kf.backgroundColor as string };
  }
}

const $all = (name: string) => Array.from(document.querySelectorAll<HTMLElement>(`[data-el="${name}"]`));

function buildScroll(anim: Animation, cfg: MediaParams, layers: string[], reduced = false) {
  const targets = $all(anim.target);
  const trigger = cfg.triggerElement ? $all(cfg.triggerElement)[0] : targets[0];
  if (!targets.length || !trigger) return;

  const at = (pos = 'top', offset = '0%') => (offset && offset !== '0%' ? `${pos}+=${offset}` : pos);
  const tl = gsap.timeline({
    defaults: { overwrite: false },
    scrollTrigger: {
      trigger,
      start: `${at(cfg.startPosition, cfg.startOffset)} ${cfg.scrollerStartOffset ?? '0%'}`,
      end: `${at(cfg.endPosition, cfg.endOffset)} ${cfg.scrollerEndOffset ?? '0%'}`,
      scrub: cfg.smoothing && !reduced ? cfg.smoothing : true,
      invalidateOnRefresh: true,
    },
  });

  // only the first tween on a prop renders its start state, otherwise it overrides the others
  const seen = new Set<string>();
  const effects = (cfg.effects ?? [])
    .map((e) => mergeEffect(e, layers))
    .filter((e): e is Effect => !!e && e.keyframes.length >= 2)
    .sort((a, b) => (a.options.startKeyframe ?? 0) - (b.options.startKeyframe ?? 0));

  for (const e of effects) {
    const start = e.options.startKeyframe ?? 0;
    const end = e.options.endKeyframe ?? 100;
    const from = vars(e, e.keyframes[0]);
    const to = vars(e, e.keyframes[e.keyframes.length - 1]);
    const props = Object.keys(to).join(',');
    tl.fromTo(
      targets,
      from,
      { ...to, ease: ease(e.options.ease), duration: Math.max(end - start, 0.0001), immediateRender: !seen.has(props) },
      start,
    );
    seen.add(props);
  }
  tl.set({}, {}, 100); // keyframes are percentages: the timeline always spans 0–100
}

function buildAppear(anim: Animation, cfg: MediaParams, layers: string[]) {
  const targets = $all(anim.target);
  if (!targets.length) return;
  for (const raw of cfg.effects ?? []) {
    const e = mergeEffect(raw, layers);
    if (!e) continue;
    gsap.fromTo(targets, vars(e, e.keyframes[0]), {
      ...vars(e, e.keyframes[e.keyframes.length - 1]),
      ease: ease(e.options.ease),
      delay: e.options.delay ?? 0,
      duration: e.options.duration ?? 1,
      scrollTrigger: { trigger: targets[0], start: 'top bottom', once: true },
    });
  }
}

export function MotionEngine() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // reduced motion: keep scrubbed scenes (content depends on them) but no smoothing, skip appear anims
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const mm = gsap.matchMedia();
    const setup = (layers: string[]) => () => {
      for (const anim of ANIMATIONS) {
        const cfg = mergeMedia(anim, layers);
        if (!cfg) continue;
        if (anim.trigger === 'scroll_transform') buildScroll(anim, cfg, layers, reduced);
        else if (!reduced) buildAppear(anim, cfg, layers);
      }
      // heights change once images/fonts load
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      return () => window.removeEventListener('load', refresh);
    };
    mm.add('(min-width: 992px) and (max-width: 1439px)', setup(LAYERS.base));
    mm.add('(min-width: 1440px) and (max-width: 1919px)', setup(LAYERS.large));
    mm.add('(min-width: 1920px)', setup(LAYERS.xl));
    return () => mm.revert();
  }, []);

  return null;
}
