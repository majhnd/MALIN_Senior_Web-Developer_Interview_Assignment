import 'server-only';
import qs from 'qs';
import type { Global, HomePage, NavLink, SectionKey, Site, StoredNavLink } from './types';

// STRAPI_URL can be the private address (cms.railway.internal), which doesn't exist while the docker
// image builds, so the build fetches through the public one instead
export function strapiBaseUrl(env: Record<string, string | undefined> = process.env): string {
  const building = env.NEXT_PHASE === 'phase-production-build';
  const url = (building && env.NEXT_PUBLIC_STRAPI_URL) || env.STRAPI_URL || 'http://localhost:1337';
  return url.replace(/\/$/, '');
}

const STRAPI_URL = strapiBaseUrl();
export const MEDIA_URL = (process.env.NEXT_PUBLIC_STRAPI_URL || STRAPI_URL).replace(/\/$/, '');

// every cached strapi fetch has this tag, /api/revalidate clears it
export const SITE_TAG = 'home';

// strapi 5 doesn't populate relations/media unless asked, so every field is listed
const IMG = {
  populate: { desktop: true, desktopLarge: true, desktopXL: true, tablet: true, mobileLarge: true, mobile: true },
};

const GLOBAL_POPULATE = {
  header: { populate: { logo: true, navLinks: true, orderButton: { populate: { icon: true } }, menuImage: IMG } },
  footer: { populate: { navLinks: true, designCredits: true, platformCredit: true, teamMembers: true, divider: true } },
  signupPopup: true,
  preloader: true,
  defaultSeo: { populate: { ogImage: true } },
};

const HOME_POPULATE = {
  seo: { populate: { ogImage: true } },
  hero: { populate: { penAnimation: true, image: IMG } },
  specifications: { populate: { groups: { populate: { lines: true } }, image: IMG, bannerImage: IMG } },
  audience: { populate: { cards: true, video: true } },
  paperScenes: { populate: { slides: { populate: { image: IMG, thumbnail: true } } } },
  insideBox: { populate: { kit: { populate: { image: IMG, hoverImage: IMG } }, items: { populate: { image: IMG, hoverImage: IMG } } } },
  details: { populate: { cards: { populate: { image: IMG } }, video: true, videoPoster: true } },
  colors: { populate: { slides: { populate: { image: IMG, thumbnail: true } } } },
};

const isBuild = process.env.NEXT_PHASE === 'phase-production-build';

async function fetchSingle<T>(path: string, populate: object, draft: boolean): Promise<T | null> {
  const query = qs.stringify({ status: draft ? 'draft' : 'published', populate }, { encodeValuesOnly: true });
  const res = await fetch(`${STRAPI_URL}/api/${path}?${query}`, {
    // drafts are never cached, the published page is cached until strapi says it changed
    ...(draft ? { cache: 'no-store' as const } : { next: { tags: [SITE_TAG], revalidate: 300 } }),
    headers: process.env.STRAPI_READ_TOKEN ? { Authorization: `Bearer ${process.env.STRAPI_READ_TOKEN}` } : undefined,
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Strapi responded ${res.status} for /api/${path}`);
  const json = (await res.json()) as { data: T | null };
  return json.data ? absolutizeMedia(json.data) : null;
}

// menu links are stored as "which section", the page needs that section's anchor id
export function resolveNavLinks(links: StoredNavLink[], home: HomePage): NavLink[] {
  return links.flatMap(({ label, section }) => {
    const anchor = home[section as SectionKey]?.anchorId;
    return anchor ? [{ label, anchor }] : [];
  });
}

export async function getSite({ draft = false } = {}): Promise<Site | null> {
  try {
    const [global, home] = await Promise.all([
      fetchSingle<Global<StoredNavLink>>('global', GLOBAL_POPULATE, draft),
      fetchSingle<HomePage>('home-page', HOME_POPULATE, draft),
    ]);
    if (!global || !home) return null;
    return {
      home,
      global: {
        ...global,
        header: { ...global.header, navLinks: resolveNavLinks(global.header.navLinks, home) },
        footer: { ...global.footer, navLinks: resolveNavLinks(global.footer.navLinks, home) },
      },
    };
  } catch (err) {
    // strapi might not be up during the first build, don't fail the build for that.
    // at runtime throw so next keeps the last good page
    if (isBuild) {
      console.warn(`[strapi] content unavailable at build time: ${(err as Error).message}`);
      return null;
    }
    throw err;
  }
}

// strapi gives /uploads/... urls, make them absolute
export function absolutizeMedia<T>(value: T): T {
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
