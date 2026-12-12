import type { PaperScenesSection } from '@/lib/types';
import { ResponsiveImage, StrapiImage } from '@/components/ui/ResponsiveImage';
import { Slider } from '@/components/ui/Slider';
import { Lines } from '@/components/ui/Lines';
import { el } from '@/lib/el';

// slides are stacked first-on-top, so they're rendered reversed
export function PaperDesktop({ data }: { data: PaperScenesSection }) {
  const n = data.slides.length;
  const stacked = data.slides.map((slide, k) => ({ slide, k })).reverse();
  return (
    <section className="section paper bc--main-black" data-el="paper">
      <div className="div paper__camera" data-el="paper__camera">
        {stacked.map(({ slide, k }, j) => {
          const d = j + 1;
          return (
            <article key={k} className={`div paper__slide paper__slide--${k + 1}`} data-el={el('paper__slide', d)} aria-label={`${k + 1} of ${n}`}>
              <div className="image paper__image" data-el={el('paper__image', d)}>
                <ResponsiveImage image={slide.image} className="image__img" sizes="100vw" elAttr={`image__img-${5 + d}`} />
              </div>
              <div className="div paper__slide-container" data-el={el('paper__slide-container', d)}>
                <div className="div paper__heading" data-el={el('paper__heading', d)}>
                  <p className="text large-text--1 tc--main-white"><Lines text={slide.heading} /></p>
                </div>
                <div className="div paper__description" data-el={el('paper__description', d)}>
                  <div className="div paper__plate bc--white-5" data-el={el('paper__plate', j * 2 + 1)}>
                    <h3 className="text headline--3 tc--main-white">{slide.title}</h3>
                  </div>
                  <div className="div paper__plate bc--white-5" data-el={el('paper__plate', j * 2 + 2)}>
                    <p className="text card-text tc--main-white">{slide.text}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
        <div className="div paper__pagination" data-el="paper__pagination" aria-hidden="true">
          {data.slides.map((_, i) => (
            <div key={i} className="div paper__pagination-item bc--main-white" data-el={el('paper__pagination-item', i + 1)} />
          ))}
        </div>
        <div className="div paper__cover bc--main-white" data-el="paper__cover">
          <h2 className="div page__heading" data-el="page__heading">
            <span className="text headline--2 tc--gray" data-el="page__heading__h2">{data.titleLineOne}</span>
            <span className="text headline--2 tc--main-black" data-el="page__heading__h2-2">{data.titleLineTwo}</span>
          </h2>
        </div>
        <div className="div paper__curtains" data-el="paper__curtains" aria-hidden="true">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={`div paper__curtain${i === 6 ? ' paper__curtain--last' : ''} bc--main-white`} data-el={el('paper__curtain', i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PaperStatic({ data }: { data: PaperScenesSection }) {
  return (
    <section className="section paper--static" data-el="paper--static" data-anchor={data.anchorId || undefined}>
      <div className="div paper__cover--static" data-el="paper__cover--static" data-header-theme="dark">
        <h2 className="div paper__heading--static" data-el="paper__heading--static">
          <span className="text headline--2 tc--gray" data-el="paper__heading--static__h2">{data.titleLineOne}</span>
          <span className="text headline--2 tc--main-black" data-el="paper__heading--static__h2-2">{data.titleLineTwo}</span>
        </h2>
      </div>
      <div data-header-theme="light">
        <Slider
          label={`${data.titleLineOne} ${data.titleLineTwo}`}
          loop
          classes={{
            root: 'paper__slider--static',
            wrapper: 'paper__slider-wrapper--static',
            list: 'paper__slider-list--static',
            slide: 'paper__slide--static',
            arrows: 'paper__slider-controls--static',
            prev: 'paper__slider-control--static',
            next: 'paper__slider-control--static',
            pagination: 'paper__pagination-container--static',
            bullets: 'paper__pagination--static',
            dot: 'paper__pagination-item--static',
          }}
          els={{ root: 'paper__slider--static', slide: 'slider__slide', dot: 'slider__dot', prev: 'slider__arrow-prev', next: 'slider__arrow-next' }}
        >
          {data.slides.map((slide, i) => {
            const img = slide.image;
            const tablet = img?.tablet ?? img?.desktop;
            const large = img?.mobileLarge ?? tablet;
            const small = img?.mobile ?? large;
            const alt = img?.alt ?? '';
            return (
              <div key={i} className="paper__slide-inner">
                <div className="image paper__image--static" data-el="paper__image--static">
                  <StrapiImage media={tablet} className="image__img" sizes="100vw" alt={alt} />
                </div>
                <div className="image paper__image-480--static">
                  <StrapiImage media={large} className="image__img" sizes="100vw" alt={alt} />
                </div>
                <div className="image paper__image-320--static">
                  <StrapiImage media={small} className="image__img" sizes="100vw" alt={alt} />
                </div>
                <div className="div paper__slide-container--static">
                  <div className="div paper__slider-heading--static">
                    <p className="text large-text--1 tc--main-white"><Lines text={slide.heading} /></p>
                  </div>
                  <div className="div paper__description--static">
                    <div className="div bc--white-5 paper__plate--static">
                      <h3 className="text headline--3 tc--main-white">{slide.title}</h3>
                    </div>
                    <div className="div bc--white-5 paper__plate--static">
                      <p className="text card-text tc--main-white">{slide.text}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </section>
  );
}
