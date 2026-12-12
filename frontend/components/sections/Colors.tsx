import type { ColorSlide, ColorsSection } from '@/lib/types';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Slider } from '@/components/ui/Slider';
import { el } from '@/lib/el';

// per-slide layout classes (each slide has its own text position, orange gets violet text).
// extra slides reuse these
const DESKTOP = [
  { wrapper: 'silver', tone: ['tc--main-white', 'tc--main-white'] },
  { wrapper: 'graphite', tone: ['tc--main-white', 'tc--main-white'] },
  { wrapper: 'blue', tone: ['tc--main-white', 'tc--main-white'] },
  { wrapper: 'red', tone: ['tc--main-white', 'tc--main-white'] },
  { wrapper: 'orange', tone: ['tc--violet', ''] },
];

const STATIC = [
  { wrapper: 'silver', content: ['section-colors__content-wrapper--static', 'section-colors__content-wrapper--static'], t1: ['section-colors__text-wrapper--static', 'section-colors__text-wrapper--static'], t2: ['section-colors__text-wrapper2--static', 'section-colors__text-wrapper2--static'], tone: 'tc--main-white' },
  { wrapper: 'grafit', content: ['section-colors__content-wrapper2--static', 'section-colors__content-wrapper2--static'], t1: ['section-colors__text-wrapper3--static', 'section-colors__text-wrapper3--static'], t2: ['section-colors__text-wrapper3--static', 'section-colors__text-wrapper3--static-2'], tone: 'tc--main-white' },
  { wrapper: 'blue', content: ['section-colors__content-wrapper--static', 'section-colors__content-wrapper--static-2'], t1: ['section-colors__text-wrapper--static', 'section-colors__text-wrapper--static-2'], t2: ['section-colors__text-wrapper2--static', 'section-colors__text-wrapper2--static-2'], tone: 'tc--main-white' },
  { wrapper: 'red', content: ['section-colors__content-wrapper2--static', 'section-colors__content-wrapper2--static-2'], t1: ['section-colors__text-wrapper3--static', 'section-colors__text-wrapper3--static-3'], t2: ['section-colors__text-wrapper4--static', 'section-colors__text-wrapper4--static'], tone: 'tc--main-white' },
  { wrapper: 'orange', content: ['section-colors__content-wrapper--static', 'section-colors__content-wrapper--static-3'], t1: ['section-colors__text-wrapper--static', 'section-colors__text-wrapper--static-3'], t2: ['section-colors__text-wrapper2--static', 'section-colors__text-wrapper2--static-3'], tone: 'tc--violet' },
];

export function ColorsDesktop({ data }: { data: ColorsSection }) {
  return (
    <section className="section section-colors" data-el="section-colors" aria-label="Colours">
      <div className="div section-colors__camera" data-el="section-colors__camera">
        <div className="div section-colors__content" data-el="section-colors__content">
          {data.slides.map((slide, i) => {
            const l = DESKTOP[i % DESKTOP.length];
            const n = i + 1;
            return (
              <div key={i} className={`div section-colors__wrapper-${l.wrapper}`} data-el={`section-colors__wrapper-${l.wrapper}`}>
                <div className="image section-colors__img-wrapper--static" data-el={`section-colors__img-wrapper--static-${6 + i}`}>
                  <ResponsiveImage image={slide.image} className="image__img" sizes="100vw" elAttr={`image__img-${27 + i}`} />
                </div>
                <div className="div section-colors__content-wrapper" data-el={el('section-colors__content-wrapper', n)}>
                  <div className="div section-colors__text-wrapper" data-el={el('section-colors__text-wrapper', n)}>
                    <p className={`text large-text--3 ${l.tone[0]}`}>{slide.lineOne}</p>
                  </div>
                  <div className="div section-colors__text-wrapper2" data-el={el('section-colors__text-wrapper2', n)}>
                    <p className={`text large-text--3 ${l.tone[1]}`}>{slide.lineTwo}</p>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="div section-colors__paginations-wrapper" data-el="section-colors__paginations-wrapper" aria-hidden="true">
            {data.slides.map((_, i) => (
              <div key={i} className={`div pagination-dot${i + 1} bc--white-40`} data-el={`pagination-dot${i + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StaticSlide({ slide, i }: { slide: ColorSlide; i: number }) {
  const l = STATIC[i % STATIC.length];
  return (
    <div className={`div section-colors__wrapper-${l.wrapper}--static`} data-el={`section-colors__wrapper-${l.wrapper}--static`}>
      <div className="image section-colors__img-wrapper--static" data-el={el('section-colors__img-wrapper--static', i + 1)}>
        <ResponsiveImage image={slide.image} className="image__img" sizes="100vw" elAttr={`image__img-${17 + i}`} />
      </div>
      <div className={`div ${l.content[0]}`} data-el={l.content[1]}>
        <div className={`div ${l.t1[0]}`} data-el={l.t1[1]}>
          <p className={`text large-text--3 ${l.tone}`}>{slide.lineOne}</p>
        </div>
        <div className={`div ${l.t2[0]}`} data-el={l.t2[1]}>
          <p className={`text large-text--3 ${l.tone}`}>{slide.lineTwo}</p>
        </div>
      </div>
    </div>
  );
}

export function ColorsStatic({ data }: { data: ColorsSection }) {
  return (
    <section className="section section-colors--static" data-el="section-colors--static" data-anchor={data.anchorId || undefined} data-header-theme="light">
      <Slider
        label="Colours"
        effect="fade"
        loop
        classes={{
          root: 'section-colors__slider',
          wrapper: 'section-colors__slider-wrapper',
          list: 'section-colors__slider-list',
          pagination: 'section-colors__paginations--static',
          bullets: 'section-colors__bullets--static',
          dot: 'section-colors__dot--static bc--white-40',
        }}
        els={{ root: 'section-colors__slider', slide: data.slides.map((_, i) => `slider__slide-${i + 2}`), dot: 'slider__dot-2', prev: 'slider__arrow-prev-2', next: 'slider__arrow-next-2' }}
      >
        {data.slides.map((slide, i) => (
          <StaticSlide key={i} slide={slide} i={i} />
        ))}
      </Slider>
    </section>
  );
}
