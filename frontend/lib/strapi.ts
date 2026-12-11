import 'server-only';
import qs from 'qs';
import type { HomePage } from './types';

const STRAPI_URL = (process.env.STRAPI_URL || 'http://localhost:1337').replace(/\/$/, '');

export const HOME_TAG = 'home';

const IMG = {
  populate: { desktop: true, desktopLarge: true, desktopXL: true, tablet: true, mobileLarge: true, mobile: true },
};

const HOME_QUERY = qs.stringify(
  {
    status: 'published',
    populate: {
      seo: { populate: { ogImage: true } },
      header: { populate: { logo: true, navLinks: true, orderButton: { populate: { icon: true } }, menuImage: IMG } },
      preloader: true,
      signupPopup: true,
      footer: {
        populate: { navLinks: true, designCredits: true, platformCredit: true, teamMembers: true, divider: true },
      },
      sections: {
        on: {
          'sections.hero': { populate: { penAnimation: true, image: IMG } },
          'sections.specifications': { populate: { groups: { populate: { lines: true } }, image: IMG, bannerImage: IMG } },
          'sections.audience': { populate: { cards: true, video: true } },
          'sections.paper-scenes': { populate: { slides: { populate: { image: IMG, thumbnail: true } } } },
          'sections.inside-box': {
            populate: { kit: { populate: { image: IMG, hoverImage: IMG } }, items: { populate: { image: IMG, hoverImage: IMG } } },
          },
          'sections.details': { populate: { cards: { populate: { image: IMG } }, video: true, videoPoster: true } },
          'sections.colors': { populate: { slides: { populate: { image: IMG, thumbnail: true } } } },
        },
      },
    },
  },
  { encodeValuesOnly: true },
);

const isBuild = process.env.NEXT_PHASE === 'phase-production-build';

// cached under the 'home' tag, /api/revalidate clears it
export async function getHomePage(): Promise<HomePage | null> {
  try {
    const res = await fetch(`${STRAPI_URL}/api/home-page?${HOME_QUERY}`, {
      next: { tags: [HOME_TAG], revalidate: 300 },
      headers: process.env.STRAPI_READ_TOKEN ? { Authorization: `Bearer ${process.env.STRAPI_READ_TOKEN}` } : undefined,
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`Strapi responded ${res.status}`);
    const json = (await res.json()) as { data: HomePage | null };
    return json.data ? absolutizeMedia(json.data) : null;
  } catch (err) {
    // strapi might not be up during the first build, don't fail the build for that.
    // at runtime throw so next keeps the last good page
    if (isBuild) {
      console.warn(`[strapi] home page unavailable at build time: ${(err as Error).message}`);
      return null;
    }
    throw err;
  }
}

export const MEDIA_URL = (process.env.NEXT_PUBLIC_STRAPI_URL || STRAPI_URL).replace(/\/$/, '');

// strapi gives /uploads/... urls, make them absolute
function absolutizeMedia<T>(value: T): T {
  if (Array.isArray(value)) return value.map(absolutizeMedia) as T;
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) out[k] = absolutizeMedia(v);
    if (typeof obj.url === 'string' && typeof obj.mime === 'string' && obj.url.startsWith('/')) {
      out.url = `${MEDIA_URL}${obj.url}`;
    }
    return out as T;
  }
  return value;
}
