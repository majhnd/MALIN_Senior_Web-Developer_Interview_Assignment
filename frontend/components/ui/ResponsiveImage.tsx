import { getImageProps } from 'next/image';
import type { Media, ResponsiveImage as ResponsiveImageData } from '@/lib/types';

// first matching <source> wins
const BREAKPOINTS = [
  { media: '(min-width: 1920px)', pick: (i: ResponsiveImageData) => i.desktopXL ?? i.desktopLarge ?? i.desktop },
  { media: '(min-width: 1440px)', pick: (i: ResponsiveImageData) => i.desktopLarge ?? i.desktop },
  { media: '(min-width: 992px)', pick: (i: ResponsiveImageData) => i.desktop },
  { media: '(max-width: 479px)', pick: (i: ResponsiveImageData) => i.mobile ?? i.mobileLarge ?? i.tablet ?? i.desktop },
  { media: '(max-width: 767px)', pick: (i: ResponsiveImageData) => i.mobileLarge ?? i.tablet ?? i.desktop },
] as const;

interface Props {
  image: ResponsiveImageData | null | undefined;
  className?: string;
  sizes?: string;
  priority?: boolean;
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
  const sources = BREAKPOINTS.map(({ media, pick }) => {
    const m = pick(image);
    return m ? { media, ...propsFor(m, altText, sizes, false) } : null;
  }).filter(Boolean) as { media: string; srcSet?: string; sizes?: string }[];

  const { srcSet, ...imgProps } = propsFor(fallback, altText, sizes, priority);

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
