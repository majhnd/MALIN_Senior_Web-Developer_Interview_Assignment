import type { HeroSection } from '@/lib/types';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { HeroPen } from './HeroPen';

export function HeroDesktop({ data }: { data: HeroSection }) {
  return (
    <section className="section cover bc--main-radial" data-el="cover" data-anchor={data.anchorId || undefined}>
      <div className="div cover__camera" data-el="cover__camera">
        {data.penAnimation && <HeroPen src={data.penAnimation.url} />}
        <div className="div cover__wrapper" data-el="cover__wrapper">
          <h1 className="div cover__headline-wrapper" data-el="cover__headline-wrapper">
            <span className="text tc--main-white headline--1" data-el="cover__headline-wrapper__h1" data-scramble="">{data.titleLineOne}</span>
            <span className="text tc--main-white headline--1" data-el="cover__headline-wrapper__h1-2" data-scramble="">{data.titleLineTwo}</span>
          </h1>
        </div>
      </div>
    </section>
  );
}

export function HeroStatic({ data }: { data: HeroSection }) {
  return (
    <section className="section cover--static bc--main-radial" data-el="cover--static" data-header-theme="light" data-anchor={data.anchorId || undefined}>
      <div className="container container--primary" data-el="container--primary-6">
        <div className="div cover__wrapper--static" data-el="cover__wrapper--static">
          {data.image && (
            <div className="image cover__img--static" data-el="cover__img--static">
              <ResponsiveImage image={data.image} className="image__img" sizes="(max-width: 479px) 70vw, 45vw" priority="mobile" elAttr="image__img-10" />
            </div>
          )}
          <div className="div cover__headline-wrapper--static" data-el="cover__headline-wrapper--static" role="heading" aria-level={1}>
            <span className="text headline--1 tc--main-white" data-el="cover__headline-wrapper--static__div">{data.titleLineOne}</span>
            <span className="text headline--1 tc--main-white" data-el="cover__headline-wrapper--static__div-2">{data.titleLineTwo}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
