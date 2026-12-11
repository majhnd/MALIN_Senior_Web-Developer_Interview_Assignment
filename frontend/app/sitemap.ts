import type { MetadataRoute } from 'next';
import { getHomePage } from '@/lib/strapi';
import { SITE_URL } from '@/lib/site';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const home = await getHomePage().catch(() => null);
  if (home && home.seo?.allowIndexing === false) return [];
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: home?.updatedAt ? new Date(home.updatedAt) : new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
