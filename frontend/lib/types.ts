// mirrors cms/src/components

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

interface SectionBase { id: number; anchorId: string | null }

export interface HeroSection extends SectionBase {
  __component: 'sections.hero';
  titleLineOne: string;
  titleLineTwo: string;
  penAnimation: Media | null;
  image: ResponsiveImage | null;
}

export interface SpecificationsSection extends SectionBase {
  __component: 'sections.specifications';
  titleLineOne: string;
  titleLineTwo: string;
  groups: { title: string; lines: { text: string; textMobile: string | null }[] }[];
  image: ResponsiveImage | null;
  bannerImage: ResponsiveImage | null;
}

export interface AudienceSection extends SectionBase {
  __component: 'sections.audience';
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
  __component: 'sections.paper-scenes';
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
  __component: 'sections.inside-box';
  titleLineOne: string;
  titleLineTwo: string;
  kit: BoxItem | null;
  statement: string;
  items: BoxItem[];
}

export interface DetailCard { label: string | null; labelMobile: string | null; image: ResponsiveImage | null }

export interface DetailsSection extends SectionBase {
  __component: 'sections.details';
  cards: DetailCard[];
  video: Media | null;
  videoLabel: string | null;
  videoPoster: Media | null;
}

export interface ColorSlide { lineOne: string; lineTwo: string; image: ResponsiveImage | null; thumbnail: Media | null }

export interface ColorsSection extends SectionBase {
  __component: 'sections.colors';
  slides: ColorSlide[];
}

export type Section =
  | HeroSection
  | SpecificationsSection
  | AudienceSection
  | PaperScenesSection
  | InsideBoxSection
  | DetailsSection
  | ColorsSection;

export interface HomePage {
  seo: Seo;
  header: Header;
  preloader: Preloader | null;
  sections: Section[];
  signupPopup: SignupPopup;
  footer: Footer;
  updatedAt: string;
}
