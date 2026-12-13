import type { Metadata } from 'next';
import { draftMode } from 'next/headers';
import { getSite } from '@/lib/strapi';
import { SITE_URL } from '@/lib/site';
import { buildJsonLd } from '@/lib/jsonld';
import { SectionRenderer } from '@/components/SectionRenderer';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { Footer } from '@/components/layout/Footer';
import { PreviewBar } from '@/components/layout/PreviewBar';

// fallback, publish revalidates straight away
export const revalidate = 300;

// draft mode is on only after /api/preview, then the page shows unpublished content
async function loadSite() {
  const { isEnabled } = await draftMode();
  return { site: await getSite({ draft: isEnabled }), draft: isEnabled };
}

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await loadSite();
  if (!site) return { title: 'NŌTA' };
  const seo = site.home.seo ?? site.global.defaultSeo;
  const canonical = seo.canonicalUrl || `${SITE_URL}/`;
  const og = seo.ogImage ?? site.global.defaultSeo.ogImage;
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
      siteName: site.global.header.logoAlt || 'NŌTA',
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
  const { site, draft } = await loadSite();

  if (!site) {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(site)).replace(/</g, '\\u003c') }}
      />
      {draft && <PreviewBar />}
      <SiteChrome global={site.global}>
        <SectionRenderer home={site.home} footer={<Footer data={site.global.footer} />} />
      </SiteChrome>
    </>
  );
}
