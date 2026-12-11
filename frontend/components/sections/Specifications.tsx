import type { SpecificationsSection } from '@/lib/types';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { el } from '@/lib/el';

type Group = SpecificationsSection['groups'][number];

export function SpecsTransition() {
  return (
    <section className="section transition-specs negative-margin--100-vh" data-el="transition-specs" aria-hidden="true">
      <div className="div transition-specs__camera" data-el="transition-specs__camera">
        <div className="div transition-specs__black-bg bc--main-black" data-el="transition-specs__black-bg" />
        <div className="div transition-specs__curtains-wrapper" data-el="transition-specs__curtains-wrapper">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="div transition-specs__curtain bc--main-white" data-el={el('transition-specs__curtain', i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

// numbering runs across all cards (lines 1-12, rows 1-9) because each one has its own animation
function DesktopCard({ group, index, lineOffset, rowOffset, adaptive }: { group: Group; index: number; lineOffset: number; rowOffset: number; adaptive: () => number }) {
  const card = index + 1;
  const last = group.lines.length - 1;
  return (
    <div className="div specs-list__card" data-el={el('specs-list__card', card)}>
      <div className="div specs-card__top-content bc--black-2 effect--glass" data-el={el('specs-card__top-content', card)}>
        <h3 className="text headline--3" data-el={`${el('specs-card__top-content', card)}__h3`}>{group.title}</h3>
      </div>
      <ul className="div list specs-card__bottom-content bc--black-2 effect--glass" data-el={el('specs-card__bottom-content', card)}>
        {group.lines.map((line, i) => {
          const n = lineOffset + i + 1;
          const isLast = i === last;
          return (
            <li
              key={i}
              className={isLast ? 'div specs-card__bottom-info--last' : 'div specs-card__bottom-info bc--black-10'}
              data-el={isLast ? el('specs-card__bottom-info--last', card) : el('specs-card__bottom-info', rowOffset + i + 1)}
            >
              <div className="div specs-card__bottom-wrapper" data-el={el('specs-card__bottom-wrapper', n)}>
                <p className="text card-text specs-card__bottom-text" data-el={el('specs-card__bottom-text', n)}>{line.text}</p>
                {line.textMobile && (
                  <p className="text card-text specs-card__bottom-adaptive-text" data-el={el('specs-card__bottom-adaptive-text', adaptive())} aria-hidden="true">
                    {line.textMobile}
                  </p>
                )}
                <div className="div specs-card__bottom-dot bc--black-20" data-el={el('specs-card__bottom-dot', n)} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function offsets(groups: Group[]) {
  let lines = 0;
  let rows = 0;
  return groups.map((g) => {
    const o = { lineOffset: lines, rowOffset: rows };
    lines += g.lines.length;
    rows += Math.max(0, g.lines.length - 1);
    return o;
  });
}

export function SpecsDesktop({ data }: { data: SpecificationsSection }) {
  const offs = offsets(data.groups);
  let adaptiveCount = 0;
  const adaptive = () => ++adaptiveCount;
  return (
    <section className="section specs" data-el="specs">
      <div className="div" data-el="specs__div" data-anchor={data.anchorId || undefined} />
      <div className="div specs__camera" data-el="specs__camera">
        <div className="div specs__content bc--main-white" data-el="specs__content">
          <h2 className="div specs__content-text-wrapper" data-el="specs__content-text-wrapper">
            <span className="text headline--1 tc--gray" data-el="specs__content-text-wrapper__h2" data-scramble="">{data.titleLineOne}</span>
            <span className="text headline--1 tc--main-black" data-el="specs__content-text-wrapper__h2-2" data-scramble="">{data.titleLineTwo}</span>
          </h2>
          {data.image && (
            <div className="div specs-content__img-wrapper" data-el="specs-content__img-wrapper">
              <div className="image specs__content--img" data-el="specs__content--img">
                <ResponsiveImage image={data.image} className="image__img" sizes="20vw" elAttr="image__img-5" />
              </div>
            </div>
          )}
          <div className="div specs-pack__list" data-el="specs-pack__list">
            {data.groups.map((g, i) => (
              <DesktopCard key={i} group={g} index={i} {...offs[i]} adaptive={adaptive} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SpecsStatic({ data }: { data: SpecificationsSection }) {
  let n = 0;
  return (
    <section className="section specs--static" data-el="specs--static" data-anchor={data.anchorId || undefined} data-header-theme="dark">
      <div className="container container--primary" data-el="container--primary-7">
        <div className="div specs__content--static" data-el="specs__content--static">
          <h2 className="div specs-content__text-wrapper--static" data-el="specs-content__text-wrapper--static">
            <span className="text headline--1 tc--gray" data-el="specs-content__text-wrapper--static__h2">{data.titleLineOne}</span>
            <span className="text headline--1 tc--main-black" data-el="specs-content__text-wrapper--static__h2-2">{data.titleLineTwo}</span>
          </h2>
          {data.bannerImage && (
            <div className="image specs-content__mobile-img--static" data-el="specs-content__mobile-img--static">
              <ResponsiveImage image={data.bannerImage} className="image__img" sizes="100vw" elAttr="image__img-11" />
            </div>
          )}
          <div className="div specs-bottom-content--static" data-el="specs-bottom-content--static">
            <div className="div specs__pack-list--static" data-el="specs__pack-list--static">
              {data.groups.map((g, gi) => {
                const card = gi + 1;
                const last = g.lines.length - 1;
                return (
                  <div key={gi} className="div specs-list__card--static" data-el={el('specs-list__card--static', card)}>
                    <div className="div specs-card__top-content--static effect--glass" data-el={el('specs-card__top-content--static', card)}>
                      <h3 className="text headline--3" data-el={`${el('specs-card__top-content--static', card)}__h3`}>{g.title}</h3>
                    </div>
                    <ul className="div list specs-card__bottom-content--static effect--glass" data-el={el('specs-card__bottom-content--static', card)}>
                      {g.lines.map((line, i) => {
                        n += 1;
                        return (
                          <li
                            key={i}
                            className={i === last ? 'div bc--black-10 specs-card__bottom-info-last--static' : 'div specs-card__bottom-info--static bc--black-10'}
                            data-el={i === last ? el('specs-card__bottom-info-last--static', card) : el('specs-card__bottom-info--static', n - gi)}
                          >
                            <div className="div specs-card__bottom-wrapper--static" data-el={el('specs-card__bottom-wrapper--static', n)}>
                              <p className="text specs-card-__bottom-text--static card-text" data-el={el('specs-card-__bottom-text--static', n)}>
                                {line.textMobile || line.text}
                              </p>
                              <div className="div specs-card__bottom-dot--static bc--black-20" data-el={el('specs-card__bottom-dot--static', n)} />
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
            {data.image && (
              <div className="div specs-content--static__img-wrapper" data-el="specs-content--static__img-wrapper">
                <div className="image specs-content--static__img" data-el="specs-content--static__img">
                  <ResponsiveImage image={data.image} className="image__img" sizes="40vw" elAttr="image__img-12" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
