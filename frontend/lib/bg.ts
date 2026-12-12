import type { ResponsiveImage } from '@/lib/types';

// same as ResponsiveImage but for css backgrounds: one var per crop, .bg-art picks it
export function bgArt(image: ResponsiveImage | null | undefined): React.CSSProperties | undefined {
  if (!image?.desktop) return undefined;
  const v: Record<string, string> = {};
  const set = (name: string, url: string | undefined) => {
    if (url) v[name] = `url("${url}")`;
  };
  set('--bg-d', image.desktop.url);
  set('--bg-l', image.desktopLarge?.url);
  set('--bg-xl', image.desktopXL?.url);
  set('--bg-t', image.tablet?.url);
  set('--bg-ml', image.mobileLarge?.url);
  set('--bg-m', image.mobile?.url);
  return v as React.CSSProperties;
}
