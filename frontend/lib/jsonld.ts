import type { Site } from './types';
import { SITE_URL } from './site';

// schema.org data for google: the site, the team behind it and the pen as a product
export function buildJsonLd({ global, home }: Site) {
  const { header, footer } = global;
  const seo = home.seo ?? global.defaultSeo;
  const brand = header.logoAlt || 'NŌTA';
  const order = header.orderButton;
  const images = [seo.ogImage?.url, ...(home.colors?.slides ?? []).map((s) => s.image?.desktop?.url)].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: brand,
        description: seo.metaDescription,
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        // copyright reads like "@2026 NŌTA Team"
        name: footer.copyright?.replace(/^@?\d{4}\s*/, '') || 'NŌTA Team',
        url: `${SITE_URL}/`,
        logo: header.logo?.url,
      },
      order && {
        '@type': 'Product',
        '@id': `${SITE_URL}/#product`,
        name: order.productName,
        brand: { '@type': 'Brand', name: brand },
        description: seo.metaDescription,
        image: images,
        offers: {
          '@type': 'Offer',
          price: Number(order.price).toFixed(2),
          priceCurrency: order.currency || 'USD',
          availability: 'https://schema.org/PreOrder',
          url: `${SITE_URL}/`,
        },
      },
    ].filter(Boolean),
  };
}
