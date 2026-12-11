import type { HomePage } from './types';
import { SITE_URL } from './site';

export function buildJsonLd(home: HomePage) {
  const order = home.header?.orderButton;
  const hero = home.sections.find((s) => s.__component === 'sections.colors');
  const images = [
    home.seo?.ogImage?.url,
    ...(hero && 'slides' in hero ? hero.slides.map((s) => s.image?.desktop?.url) : []),
  ].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: home.header?.logoAlt || 'NŌTA',
        description: home.seo?.metaDescription,
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: home.footer?.copyright?.replace(/^@?\d{4}\s*/, '') || 'NŌTA Team',
        url: `${SITE_URL}/`,
        logo: home.header?.logo?.url,
      },
      order && {
        '@type': 'Product',
        '@id': `${SITE_URL}/#product`,
        name: order.productName,
        brand: { '@type': 'Brand', name: home.header?.logoAlt || 'NŌTA' },
        description: home.seo?.metaDescription,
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
