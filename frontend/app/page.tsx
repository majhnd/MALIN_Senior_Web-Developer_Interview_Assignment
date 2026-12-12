import type { Metadata } from 'next';
import { getHomePage } from '@/lib/strapi';
import { SITE_URL } from '@/lib/site';
import { buildJsonLd } from '@/lib/jsonld';
import { SectionRenderer } from '@/components/SectionRenderer';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { Footer } from '@/components/layout/Footer';

// fallback, publish revalidates straight away
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomePage();
  const seo = home?.seo;
  if (!seo) return { title: 'NŌTA' };
  const canonical = seo.canonicalUrl || `${SITE_URL}/`;
  const og = seo.ogImage;
  return {
    metadataBase: new URL(SITE_URL),
    title: seo.metaTitle,
    description: seo.metaDescription,
    keywords: seo.keywords?.split(',').map((k) => k.trim()).filter(Boolean),
    alternates: { canonical },
    robots: seo.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: 'website',
      url: canonical,
      title: seo.metaTitle,
      description: seo.metaDescription,
      siteName: home.header?.logoAlt || 'NŌTA',
      images: og ? [{ url: og.url, width: og.width ?? undefined, height: og.height ?? undefined, alt: seo.metaTitle }] : [],
    },
    twitter: {
      card: og ? 'summary_large_image' : 'summary',
      title: seo.metaTitle,
      description: seo.metaDescription,
      images: og ? [og.url] : [],
    },
  };
}

export default async function HomePage() {
  const home = await getHomePage();

  if (!home) {
    return (
      <main className="empty-state">
        <p>Content is being prepared. Please check back shortly.</p>
      </main>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        // escape < so cms text can't close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(home)).replace(/</g, '\\u003c') }}
      />
      <SiteChrome home={home}>
        <SectionRenderer sections={home.sections} footer={<Footer data={home.footer} />} />
      </SiteChrome>
    </>
  );
}
