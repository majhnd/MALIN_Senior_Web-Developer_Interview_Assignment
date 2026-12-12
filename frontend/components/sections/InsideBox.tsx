import type { InsideBoxSection } from '@/lib/types';
import { CharReveal } from '@/components/motion/CharReveal';
import { Lines } from '@/components/ui/Lines';
import { bgArt } from '@/lib/bg';
import { el } from '@/lib/el';

type Item = InsideBoxSection['items'][number];
const BLINDS = 25;

export function InsideTransition({ data }: { data: InsideBoxSection }) {
  return (
    <section className="section inside__transition" data-el="inside__transition">
      <div className="div inside__transition-camera" data-el="inside__transition-camera">
        <div className="div inside__transition-circle bc--main-white" data-el="inside__transition-circle" aria-hidden="true" />
        <div className="div inside__title-wrapper tc--main-black" data-el="inside__title-wrapper">
          <h2 className="text headline--2 text-align--center" data-el="inside__title-wrapper__h2">
            {data.titleLineOne}
            <br />
            {data.titleLineTwo}
          </h2>
        </div>
      </div>
    </section>
  );
}

// 25 blinds per image
function BlindsItem({ item, n, hover }: { item: Item; n: number; hover?: boolean }) {
  const first = (n - 1) * BLINDS;
  return (
    <div className="div inside__blinds-item" data-el={el('inside__blinds-item', n)}>
      <div className="div inside__blinds-image bg-art" data-el={el('inside__blinds-image', n)} style={bgArt(item.image)} role="img" aria-label={item.image?.alt ?? item.title} />
      {hover && item.hoverImage && (
        <div className="div inside__blinds-image--hover bg-art" data-el="inside__blinds-image--hover" style={bgArt(item.hoverImage)} aria-hidden="true" />
      )}
      <div className="div inside__blinds-blinds" data-el={el('inside__blinds-blinds', n)} aria-hidden="true">
        {Array.from({ length: BLINDS }, (_, i) => (
          <div key={i} className="div inside__blind" data-el={el('inside__blind', first + i + 1)} />
        ))}
      </div>
      <div className="div inside__blinds-content" data-el={el('inside__blinds-content', n)}>
        <h3 className="text tc--main-black headline--3">{item.title}</h3>
        <p className="text tc--main-black main-text inside__blinds-text" data-el={el('inside__blinds-text', n)}><Lines text={item.text} /></p>
      </div>
    </div>
  );
}

export function InsideDesktop({ data }: { data: InsideBoxSection }) {
  return (
    <section className="section inside" data-el="inside">
      <div className="div" data-el="inside__div" data-anchor={data.anchorId || undefined} />
      <div className="container container--primary bc--main-white" data-el="container--primary-4">
        <div className="div inside__content" data-el="inside__content">
          {data.kit && (
            <div className="div inside__complete-wrapper" data-el="inside__complete-wrapper">
              <BlindsItem item={data.kit} n={1} />
            </div>
          )}
          <div className="div inside__text-wrapper" data-el="inside__text-wrapper">
            <CharReveal text={data.statement} mode="inside" className="text large-text--1 text-align--center inside__text--animation" elAttr="inside__text--animation" />
          </div>
          <div className="div inside__device-wrapper" data-el="inside__device-wrapper">
            {data.items.map((item, i) => (
              <BlindsItem key={i} item={item} n={i + 2} hover={!!item.hoverImage} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function InsideStatic({ data }: { data: InsideBoxSection }) {
  return (
    <section className="section inside--static" data-el="inside--static" data-anchor={data.anchorId || undefined} data-header-theme="dark">
      <div className="container container--primary" data-el="container--primary-8">
        <div className="div inside__content--static" data-el="inside__content--static">
          <div className="div tc--main-black inside__title-wrapper--static bc--main-white" data-el="inside__title-wrapper--static">
            <h2 className="text headline--2 text-align--center" data-el="inside__title-wrapper--static__h2">
              {data.titleLineOne}
              <br />
              {data.titleLineTwo}
            </h2>
          </div>
          {data.kit && (
            <div className="div inside__complete-wrapper--static" data-el="inside__complete-wrapper--static">
              <div className="div inside__blinds-item--static" data-el="inside__blinds-item--static">
                <div className="div inside__blinds-image--static bg-art" data-el="inside__blinds-image--static" style={bgArt(data.kit.image)} role="img" aria-label={data.kit.image?.alt ?? data.kit.title} />
                <div className="div inside__blinds-content--static" data-el="inside__blinds-content--static">
                  <h3 className="text tc--main-black headline--3">{data.kit.title}</h3>
                  <p className="text tc--main-black main-text inside__blinds-text" data-el="inside__blinds-text-4"><Lines text={data.kit.text} /></p>
                </div>
              </div>
            </div>
          )}
          <div className="div inside__text-wrapper--static" data-el="inside__text-wrapper--static">
            <p className="text large-text--1 text-align--center inside__text--static" data-el="inside__text--static">{data.statement}</p>
          </div>
          <div className="div inside__device-wrapper--static" data-el="inside__device-wrapper--static">
            {data.items.map((item, i) => (
              <div key={i} className="div inside__blinds-item--static inside__blinds-item--device" data-el={el('inside__blinds-item--static', i + 2)}>
                <div className="div inside__blinds-image--static bg-art" data-el={el('inside__blinds-image--static', i + 2)} style={bgArt(item.image)} role="img" aria-label={item.image?.alt ?? item.title} />
                <div className="div inside__blinds-content--static inside__blinds-content--device" data-el={el('inside__blinds-content--static', i + 2)}>
                  <h3 className="text tc--main-black headline--3">{item.title}</h3>
                  <p className="text tc--main-black main-text inside__blinds-text--device" data-el={el('inside__blinds-text--device', i + 1)}><Lines text={item.text} /></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
