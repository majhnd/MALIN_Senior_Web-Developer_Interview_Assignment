import type { AudienceSection } from '@/lib/types';
import { CharReveal } from '@/components/motion/CharReveal';
import { AutoVideo } from '@/components/ui/AutoVideo';
import { Lines } from '@/components/ui/Lines';
import { el } from '@/lib/el';

// black curtains over specs
export function AudienceTransition() {
  return (
    <section className="section who-transition" data-el="who-transition" aria-hidden="true">
      <div className="div who-transition__camera" data-el="who-transition__camera">
        <div className="div who-transition__curtains-wrapper" data-el="who-transition__curtains-wrapper">
          <div className="div bc--main-black who-transition__curtain--top" data-el="who-transition__curtain--top" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="div bc--main-black who-transition__curtain" data-el={el('who-transition__curtain', i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Cards({ data, variant }: { data: AudienceSection; variant: 'desktop' | 'static' }) {
  const s = variant === 'static' ? '--static' : '';
  return (
    <ul className={`div list tc--main-white who__theses-wrapper${s}`} data-el={`who__theses-wrapper${s}`}>
      {data.cards.map((card, i) => (
        <li
          key={i}
          className={`list__item thesis__content${s}`}
          data-el={variant === 'desktop' ? el('thesis__content', i + 1) : i ? undefined : 'thesis__content--static'}
        >
          <h3 className={`text headline--3 thesis__headline--width${variant === 'static' ? '-static' : ''}`}>{card.title}</h3>
          <p className={`text main-text thesis__text--width${variant === 'static' ? '-static' : ''}`}>{card.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function AudienceDesktop({ data }: { data: AudienceSection }) {
  const paragraphs = data.intro.split('\n').filter(Boolean);
  return (
    <section className="section who bc--main-black" data-el="who">
      <div className="container bc--main-black container--primary" data-el="container--primary-3">
        <div className="div who__text-content" data-el="who__text-content">
          <div className="div who__camera" data-el="who__camera">
            <div className="div who__content" data-el="who__content">
              <div className="div who__text-wrapper" data-el="who__text-wrapper">
                <div className="div who__text1-wrapper" data-el="who__text1-wrapper">
                  <CharReveal text={data.statement} mode="who" className="text large-text--1 tc--main-white-40 who__text1" elAttr="who__text1" />
                </div>
                <div className="div who__text2-wrapper" data-el="who__text2-wrapper">
                  <h2 className="text descriptor tc--main-white-40" data-el="descriptor">{data.label}</h2>
                  <div className="div descriptor__wrapper" data-el="descriptor__wrapper">
                    {paragraphs.map((p, i) => (
                      <p key={i} className="text large-text--2 tc--main-white" data-el={el('descriptor__wrapper__p', i * 2 + 1)}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Cards data={data} variant="desktop" />
        {data.video && (
          <div className="div who__video-content" data-el="who__video-content">
            <div className="div who__video-camera" data-el="who__video-camera">
              <div className="div who__video-wrapper" data-el="who__video-wrapper">
                <AutoVideo media={data.video} className="video who__video" elAttr="who__video" label={data.label} />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function AudienceStatic({ data }: { data: AudienceSection }) {
  return (
    <section className="section bc--main-black who--static" data-el="who--static" data-anchor={data.anchorId || undefined} data-header-theme="light">
      <div className="div who__camera--static" data-el="who__camera--static">
        <div className="div who__content--static" data-el="who__content--static">
          <div className="div who__text-wrapper--static" data-el="who__text-wrapper--static">
            <div className="div who__text1-wrapper--static" data-el="who__text1-wrapper--static">
              <p className="text large-text--1 tc--main-white" data-el="who__text1-wrapper--static__p"><Lines text={data.statement} /></p>
            </div>
            <div className="div who__text2-wrapper--static" data-el="who__text2-wrapper--static">
              <h2 className="text descriptor tc--main-white-40" data-el="descriptor-2">{data.label}</h2>
              <div className="div descriptor__wrapper--static" data-el="descriptor__wrapper--static">
                <p className="text large-text--2 tc--main-white" data-el="descriptor__wrapper--static__p"><Lines text={data.intro} /></p>
              </div>
            </div>
            <Cards data={data} variant="static" />
          </div>
          {data.video && (
            <div className="div who__video-wrapper-static" data-el="who__video-wrapper-static">
              <AutoVideo media={data.video} className="video who__video--static" elAttr="who__video--static" label={data.label} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
