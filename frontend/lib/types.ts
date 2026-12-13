// mirrors cms/src/components and cms/src/api/*/content-types

export interface Media {
  id: number;
  url: string;
  alternativeText: string | null;
  width: number | null;
  height: number | null;
  mime: string;
  name: string;
}

export interface ResponsiveImage {
  desktop: Media | null;
  desktopLarge: Media | null;
  desktopXL: Media | null;
  tablet: Media | null;
  mobileLarge: Media | null;
  mobile: Media | null;
  alt: string | null;
}

// what strapi stores: which section the link scrolls to
export type SectionKey = 'hero' | 'specifications' | 'audience' | 'paperScenes' | 'insideBox' | 'details' | 'colors';
export interface StoredNavLink { label: string; section: SectionKey }
// what the components get: getSite() swaps the section for its anchor id
export interface NavLink { label: string; anchor: string }
export interface Link { label: string; href: string; openInNewTab: boolean }

export interface Seo {
  metaTitle: string;
  metaDescription: string;
  keywords: string | null;
  canonicalUrl: string | null;
  ogImage: Media | null;
  allowIndexing: boolean;
}

export interface OrderButton {
  label: string;
  productName: string;
  price: number;
  currency: string;
  currencySymbol: string;
  icon: Media | null;
}

export interface Header {
  logo: Media | null;
  logoAlt: string;
  navLinks: NavLink[];
  orderButton: OrderButton | null;
  menuImage: ResponsiveImage | null;
}

export interface Footer {
  statement: string;
  navTitle: string;
  navLinks: NavLink[];
  yearLabel: string;
  year: string;
  copyright: string;
  designCredits: Link[];
  platformCredit: Link | null;
  teamButtonLabel: string;
  teamMembers: { name: string; url: string | null }[];
  divider: Media | null;
}

export interface SignupPopup {
  title: string;
  subtitleLineOne: string;
  subtitleLineTwo: string | null;
  emailPlaceholder: string;
  buttonLabel: string;
  requiredMessage: string;
  invalidMessage: string;
  successMessage: string;
  errorMessage: string;
  closeLabel: string;
}

export interface Preloader { enabled: boolean; durationMs: number }

interface SectionBase { anchorId: string }

export interface HeroSection extends SectionBase {
  titleLineOne: string;
  titleLineTwo: string;
  penAnimation: Media | null;
  image: ResponsiveImage | null;
}

export interface SpecificationsSection extends SectionBase {
  titleLineOne: string;
  titleLineTwo: string;
  groups: { title: string; lines: { text: string; textMobile: string | null }[] }[];
  image: ResponsiveImage | null;
  bannerImage: ResponsiveImage | null;
}

export interface AudienceSection extends SectionBase {
  statement: string;
  label: string;
  intro: string;
  cards: { title: string; text: string }[];
  video: Media | null;
}

export interface SceneSlide {
  heading: string;
  title: string;
  text: string;
  image: ResponsiveImage | null;
  thumbnail: Media | null;
}

export interface PaperScenesSection extends SectionBase {
  titleLineOne: string;
  titleLineTwo: string;
  slides: SceneSlide[];
}

export interface BoxItem {
  title: string;
  text: string;
  image: ResponsiveImage | null;
  hoverImage: ResponsiveImage | null;
}

export interface InsideBoxSection extends SectionBase {
  titleLineOne: string;
  titleLineTwo: string;
  kit: BoxItem | null;
  statement: string;
  items: BoxItem[];
}

export interface DetailCard { label: string | null; labelMobile: string | null; image: ResponsiveImage | null }

export interface DetailsSection extends SectionBase {
  cards: DetailCard[];
  video: Media | null;
  videoLabel: string | null;
  videoPoster: Media | null;
}

export interface ColorSlide { lineOne: string; lineTwo: string; image: ResponsiveImage | null; thumbnail: Media | null }

export interface ColorsSection extends SectionBase {
  slides: ColorSlide[];
}

export interface HomePage {
  seo: Seo;
  hero: HeroSection | null;
  specifications: SpecificationsSection | null;
  audience: AudienceSection | null;
  paperScenes: PaperScenesSection | null;
  insideBox: InsideBoxSection | null;
  details: DetailsSection | null;
  colors: ColorsSection | null;
  updatedAt: string;
}

export interface Global<Link = NavLink> {
  header: Omit<Header, 'navLinks'> & { navLinks: Link[] };
  footer: Omit<Footer, 'navLinks'> & { navLinks: Link[] };
  signupPopup: SignupPopup;
  preloader: Preloader | null;
  defaultSeo: Seo;
}

export interface Site {
  global: Global;
  home: HomePage;
}
