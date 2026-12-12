import { getImageProps } from 'next/image';
import { preload } from 'react-dom';
import type { Media, ResponsiveImage as ResponsiveImageData } from '@/lib/types';

// first matching <source> wins
const BREAKPOINTS = [
  // range is only used for the preload hints
  { media: '(min-width: 1920px)', range: '(min-width: 1920px)', pick: (i: ResponsiveImageData) => i.desktopXL ?? i.desktopLarge ?? i.desktop },
  { media: '(min-width: 1440px)', range: '(min-width: 1440px) and (max-width: 1919px)', pick: (i: ResponsiveImageData) => i.desktopLarge ?? i.desktop },
  { media: '(min-width: 992px)', range: '(min-width: 992px) and (max-width: 1439px)', pick: (i: ResponsiveImageData) => i.desktop },
  { media: '(max-width: 479px)', range: '(max-width: 479px)', pick: (i: ResponsiveImageData) => i.mobile ?? i.mobileLarge ?? i.tablet ?? i.desktop },
  { media: '(max-width: 767px)', range: '(min-width: 480px) and (max-width: 767px)', pick: (i: ResponsiveImageData) => i.mobileLarge ?? i.tablet ?? i.desktop },
] as const;

interface Props {
  image: ResponsiveImageData | null | undefined;
  className?: string;
  sizes?: string;
  // 'mobile' = only preload the <992 crops
  priority?: boolean | 'mobile';
  alt?: string;
  elAttr?: string;
}

function propsFor(media: Media, alt: string, sizes: string, priority: boolean) {
  const isSvg = media.mime === 'image/svg+xml';
  return getImageProps({
    src: media.url,
    alt,
    width: media.width ?? 1920,
    height: media.height ?? 1080,
    sizes,
    priority,
    unoptimized: isSvg,
    quality: 82,
  }).props;
}

// different crop per breakpoint, missing ones fall back to the next size up
export function ResponsiveImage({ image, className, sizes = '100vw', priority = false, alt, elAttr }: Props) {
  if (!image?.desktop) return null;
  const altText = alt ?? image.alt ?? image.desktop.alternativeText ?? '';
  const fallback = image.tablet ?? image.desktop;
  const sources = BREAKPOINTS.map(({ media, range, pick }) => {
    const m = pick(image);
    return m ? { media, range, ...propsFor(m, altText, sizes, false) } : null;
  }).filter(Boolean) as { media: string; range: string; src: string; srcSet?: string; sizes?: string }[];

  const { srcSet, ...imgProps } = propsFor(fallback, altText, sizes, !!priority);

  // preload the right crop per screen size so phones don't grab the desktop one
  if (priority) {
    // react dedupes same srcset, so merge the media queries
    const hints = new Map<string, { href: string; sizes?: string; media: string[] }>();
    const add = (href: string, media: string, set?: string, sz?: string) => {
      if (priority === 'mobile' && /min-width: (992|1440|1920)px/.test(media)) return;
      const key = set ?? href;
      const h = hints.get(key) ?? { href, sizes: sz, media: [] };
      h.media.push(media);
      hints.set(key, h);
    };
    for (const s of sources) add(s.src, s.range, s.srcSet, s.sizes);
    add(imgProps.src as string, '(min-width: 768px) and (max-width: 991px)', srcSet, imgProps.sizes);
    for (const [set, h] of hints) {
      preload(h.href, { as: 'image', fetchPriority: 'high', imageSrcSet: set === h.href ? undefined : set, imageSizes: h.sizes, media: h.media.join(', ') });
    }
  }

  return (
    <picture>
      {sources.map((s) => (
        <source key={s.media} media={s.media} srcSet={s.srcSet} sizes={s.sizes} />
      ))}
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...imgProps} srcSet={srcSet} className={className} data-el={elAttr} />
    </picture>
  );
}

export function StrapiImage({
  media,
  className,
  sizes = '100vw',
  alt,
  priority = false,
  elAttr,
}: {
  media: Media | null | undefined;
  className?: string;
  sizes?: string;
  alt?: string;
  priority?: boolean;
  elAttr?: string;
}) {
  if (!media) return null;
  const props = propsFor(media, alt ?? media.alternativeText ?? '', sizes, priority);
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...props} className={className} data-el={elAttr} />;
}
