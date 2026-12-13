import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/strapi';
import { SITE_URL } from '@/lib/site';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getSite().catch(() => null);
  if (site?.home.seo.allowIndexing === false) return [];
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: site ? new Date(site.home.updatedAt) : new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
