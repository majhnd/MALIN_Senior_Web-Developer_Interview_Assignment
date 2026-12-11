import type { MetadataRoute } from 'next';
import { getHomePage } from '@/lib/strapi';
import { SITE_URL } from '@/lib/site';

export const revalidate = 300;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const home = await getHomePage().catch(() => null);
  const allow = home?.seo?.allowIndexing !== false;
  return {
    rules: allow ? { userAgent: '*', allow: '/', disallow: '/api/' } : { userAgent: '*', disallow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
