import type { DetailCard, DetailsSection } from '@/lib/types';
import { AutoVideo } from '@/components/ui/AutoVideo';
import { bgArt } from '@/lib/bg';
import { el } from '@/lib/el';

// pill numbering runs across the whole page (text-wrapper, -2, -3...)
function counter() {
  let n = 0;
  return () => ++n;
}

function Card({ card, n, label, nextLabel, variant }: { card: DetailCard; n: number; label: string | null; nextLabel: () => number; variant: 'desktop' | 'static' }) {
  const s = variant === 'static' ? '--static' : '';
  const name = (base: string, i: number) => el(`${base}${s}`, i);
  const labelN = label ? nextLabel() : 0;
  return (
    <figure className={`div details__card${s}`} data-el={name('details__card', n)}>
      <div className={`div details__card-image${s} bg-art`} data-el={name('details__card-image', n)} style={bgArt(card.image)} role="img" aria-label={card.image?.alt ?? label ?? ''} />
      {label && (
        <figcaption
          className={variant === 'static' ? 'div border-radius--100 bc--black-30 details__text-wrapper--static' : 'div details__text-wrapper border-radius--100 bc--black-30'}
          data-el={name('details__text-wrapper', labelN)}
        >
          <p className="text tc--main-white headline--4">{label}</p>
        </figcaption>
      )}
    </figure>
  );
}

function Video({ data, variant, nextLabel }: { data: DetailsSection; variant: 'desktop' | 'static'; nextLabel: () => number }) {
  if (!data.video) return null;
  const s = variant === 'static' ? '--static' : '';
  const labelN = data.videoLabel ? nextLabel() : 0;
  return (
    <div className={`div details__video-wrapper${s}`} data-el={`details__video-wrapper${s}`}>
      <div className={`div details__video-content${s}`} data-el={`details__video-content${s}`}>
        <AutoVideo media={data.video} poster={data.videoPoster} loop className={`video details__video${s}`} elAttr={`details__video${s}`} label={data.videoLabel ?? undefined} />
        {data.videoLabel && (
          <div
            className={variant === 'static' ? 'div border-radius--100 bc--black-30 details__text-wrapper--static' : 'div details__text-wrapper border-radius--100 bc--black-30'}
            data-el={el(`details__text-wrapper${s}`, labelN)}
          >
            <p className="text tc--main-white headline--4">{data.videoLabel}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function DetailsDesktop({ data }: { data: DetailsSection }) {
  const next = counter();
  const [c1, c2, c3, c4, c5] = data.cards;
  const card = (c: DetailCard | undefined, n: number) => c && <Card card={c} n={n} label={c.label} nextLabel={next} variant="desktop" />;
  return (
    <section className="section details bc--main-black" data-el="details">
      <div className="container container--primary" data-el="container--primary-5">
        <div className="div details__wrapper" data-el="details__wrapper">
          <div className="div details__content-wrapper details__content-wrapper--center" data-el="details__content-wrapper">
            <div className="div details__cards-wrapper" data-el="details__cards-wrapper">
              {card(c1, 1)}
              {card(c2, 2)}
            </div>
            {card(c3, 3)}
          </div>
          <Video data={data} variant="desktop" nextLabel={next} />
          <div className="div details__content-wrapper details__content-wrapper--top" data-el="details__content-wrapper-2">
            {card(c4, 4)}
            {card(c5, 5)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DetailsStatic({ data }: { data: DetailsSection }) {
  const next = counter();
  const card = (c: DetailCard | undefined, n: number) => c && <Card key={n} card={c} n={n} label={c.labelMobile} nextLabel={next} variant="static" />;
  return (
    <section className="section details--static bc--main-black" data-el="details--static" data-anchor={data.anchorId || undefined} data-header-theme="light">
      <div className="container container--primary" data-el="container--primary-9">
        <div className="div details__wrapper--static" data-el="details__wrapper--static">
          {data.cards.slice(0, 3).map((c, i) => card(c, i + 1))}
          <Video data={data} variant="static" nextLabel={next} />
          {data.cards.slice(3).map((c, i) => card(c, i + 4))}
        </div>
      </div>
    </section>
  );
}
