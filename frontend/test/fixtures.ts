import type { HomePage, Media, Site } from '@/lib/types';

export const media = (url: string): Media => ({
  id: 1, url, alternativeText: null, width: 100, height: 100, mime: 'image/png', name: 'x.png',
});

const seo = {
  metaTitle: 'NŌTA', metaDescription: 'A smart pen', keywords: null, canonicalUrl: null, ogImage: media('https://cms.test/og.png'), allowIndexing: true,
};

export const home = (overrides: Partial<HomePage> = {}): HomePage => ({
  seo,
  hero: null,
  specifications: { anchorId: 'specifications', titleLineOne: 'a', titleLineTwo: 'b', groups: [], image: null, bannerImage: null },
  audience: { anchorId: 'who-its-for', statement: '', label: '', intro: '', cards: [], video: null },
  paperScenes: null,
  insideBox: null,
  details: null,
  colors: { anchorId: 'colors', slides: [{ lineOne: 'Black', lineTwo: 'Pen', image: { desktop: media('https://cms.test/black.png'), desktopLarge: null, desktopXL: null, tablet: null, mobileLarge: null, mobile: null, alt: null }, thumbnail: null }] },
  updatedAt: '2026-12-12T10:00:00.000Z',
  ...overrides,
});

export const site = (): Site => ({
  home: home(),
  global: {
    header: {
      logo: media('https://cms.test/logo.svg'), logoAlt: 'NŌTA', navLinks: [], menuImage: null,
      orderButton: { label: 'Order', productName: 'Nota One', price: 300, currency: 'USD', currencySymbol: '$', icon: null },
    },
    footer: {
      statement: '', navTitle: '', navLinks: [], yearLabel: '', year: '2026', copyright: '@2026 NŌTA Team',
      designCredits: [], platformCredit: null, teamButtonLabel: '', teamMembers: [], divider: null,
    },
    signupPopup: {
      title: '', subtitleLineOne: '', subtitleLineTwo: null, emailPlaceholder: '', buttonLabel: '',
      requiredMessage: '', invalidMessage: '', successMessage: '', errorMessage: '', closeLabel: '',
    },
    preloader: null,
    defaultSeo: seo,
  },
});
