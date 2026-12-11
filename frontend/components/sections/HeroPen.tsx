'use client';

import { useEffect, useRef } from 'react';

// lottie frames follow scroll through the hero (desktop only)
export function HeroPen({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container || !window.matchMedia('(min-width: 992px)').matches) return;
    let destroyed = false;
    let cleanup = () => {};

    (async () => {
      const [{ default: lottie }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('lottie-web/build/player/lottie_light'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (destroyed) return;
      gsap.registerPlugin(ScrollTrigger);
      const anim = lottie.loadAnimation({
        container,
        renderer: 'svg',
        loop: false,
        autoplay: false,
        path: src,
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: true },
      });
      const section = container.closest<HTMLElement>('[data-el="cover"]') ?? container;
      let trigger: ScrollTrigger | undefined;
      anim.addEventListener('DOMLoaded', () => {
        const last = anim.totalFrames - 1;
        trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(1, section.offsetHeight - window.innerHeight)}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => anim.goToAndStop(Math.round(last * self.progress), true),
        });
        // fade in after the preloader
        gsap.to(container, { opacity: 1, duration: 1, delay: Math.max(0, 2 - performance.now() / 1000), ease: 'power1.inOut' });
      });
      cleanup = () => {
        trigger?.kill();
        anim.destroy();
      };
    })();

    return () => {
      destroyed = true;
      cleanup();
    };
  }, [src]);

  return <div ref={ref} className="div cover__lottie-pen" data-el="cover__lottie-pen" aria-hidden="true" />;
}
