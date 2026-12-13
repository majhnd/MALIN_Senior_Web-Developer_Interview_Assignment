import type { Schema, Struct } from '@strapi/strapi';

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footer';
  info: {
    description: 'Bottom of the page: statement, links, credits and the team popup';
    displayName: 'Footer';
    icon: 'apps';
  };
  attributes: {
    copyright: Schema.Attribute.String & Schema.Attribute.Required;
    designCredits: Schema.Attribute.Component<'shared.link', true>;
    divider: Schema.Attribute.Media<'images'>;
    navLinks: Schema.Attribute.Component<'shared.nav-link', true>;
    navTitle: Schema.Attribute.String & Schema.Attribute.Required;
    platformCredit: Schema.Attribute.Component<'shared.link', false>;
    statement: Schema.Attribute.Text & Schema.Attribute.Required;
    teamButtonLabel: Schema.Attribute.String & Schema.Attribute.Required;
    teamMembers: Schema.Attribute.Component<'shared.team-member', true>;
    year: Schema.Attribute.String & Schema.Attribute.Required;
    yearLabel: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutHeader extends Struct.ComponentSchema {
  collectionName: 'components_layout_header';
  info: {
    description: 'Top bar: logo, menu links, order button and the menu image';
    displayName: 'Header';
    icon: 'apps';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    logoAlt: Schema.Attribute.String & Schema.Attribute.Required;
    menuImage: Schema.Attribute.Component<'shared.responsive-image', false>;
    navLinks: Schema.Attribute.Component<'shared.nav-link', true>;
    orderButton: Schema.Attribute.Component<'layout.order-button', false>;
  };
}

export interface LayoutOrderButton extends Struct.ComponentSchema {
  collectionName: 'components_layout_order_button';
  info: {
    description: 'The Order button and the price shown next to it';
    displayName: 'Order button';
    icon: 'shoppingCart';
  };
  attributes: {
    currency: Schema.Attribute.Enumeration<['USD', 'EUR', 'GBP']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'USD'>;
    currencySymbol: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'$'>;
    icon: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    price: Schema.Attribute.Decimal & Schema.Attribute.Required;
    productName: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LayoutPreloader extends Struct.ComponentSchema {
  collectionName: 'components_layout_preloader';
  info: {
    description: 'Black intro screen shown while the page loads';
    displayName: 'Preloader';
    icon: 'clock';
  };
  attributes: {
    durationMs: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5000;
          min: 0;
        },
        number
      > &
      Schema.Attribute.DefaultTo<1400>;
    enabled: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface LayoutSignupPopup extends Struct.ComponentSchema {
  collectionName: 'components_layout_signup_popup';
  info: {
    description: 'The Stay ahead email popup and its messages';
    displayName: 'Sign-up popup';
    icon: 'envelop';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String & Schema.Attribute.Required;
    closeLabel: Schema.Attribute.String & Schema.Attribute.Required;
    emailPlaceholder: Schema.Attribute.String & Schema.Attribute.Required;
    errorMessage: Schema.Attribute.String & Schema.Attribute.Required;
    invalidMessage: Schema.Attribute.String & Schema.Attribute.Required;
    requiredMessage: Schema.Attribute.String & Schema.Attribute.Required;
    subtitleLineOne: Schema.Attribute.String & Schema.Attribute.Required;
    subtitleLineTwo: Schema.Attribute.String;
    successMessage: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsAudience extends Struct.ComponentSchema {
  collectionName: 'components_sections_audience';
  info: {
    description: 'Who it is for: statement, intro, cards and the background video';
    displayName: "Who it's for";
    icon: 'user';
  };
  attributes: {
    anchorId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'who-its-for'>;
    cards: Schema.Attribute.Component<'shared.audience-card', true>;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    statement: Schema.Attribute.Text & Schema.Attribute.Required;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface SectionsColors extends Struct.ComponentSchema {
  collectionName: 'components_sections_colors';
  info: {
    description: 'Colour picker slider at the end of the page';
    displayName: 'Colours';
    icon: 'paint';
  };
  attributes: {
    anchorId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'colors'>;
    slides: Schema.Attribute.Component<'shared.color-slide', true>;
  };
}

export interface SectionsDetails extends Struct.ComponentSchema {
  collectionName: 'components_sections_details';
  info: {
    description: 'Close-up detail cards and the pen video';
    displayName: 'Pen details';
    icon: 'search';
  };
  attributes: {
    anchorId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'details'>;
    cards: Schema.Attribute.Component<'shared.detail-card', true>;
    video: Schema.Attribute.Media<'videos'>;
    videoLabel: Schema.Attribute.String;
    videoPoster: Schema.Attribute.Media<'images'>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_hero';
  info: {
    description: 'First screen: two-line title and the scroll-driven pen';
    displayName: 'Hero';
    icon: 'star';
  };
  attributes: {
    anchorId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'top'>;
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    penAnimation: Schema.Attribute.Media<'files'>;
    titleLineOne: Schema.Attribute.String & Schema.Attribute.Required;
    titleLineTwo: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsInsideBox extends Struct.ComponentSchema {
  collectionName: 'components_sections_inside_box';
  info: {
    description: 'What comes in the box: kit plus the item list';
    displayName: 'Inside the box';
    icon: 'cube';
  };
  attributes: {
    anchorId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'inside-the-box'>;
    items: Schema.Attribute.Component<'shared.box-item', true>;
    kit: Schema.Attribute.Component<'shared.box-item', false>;
    statement: Schema.Attribute.Text & Schema.Attribute.Required;
    titleLineOne: Schema.Attribute.String & Schema.Attribute.Required;
    titleLineTwo: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsPaperScenes extends Struct.ComponentSchema {
  collectionName: 'components_sections_paper_scenes';
  info: {
    description: 'Smart paper slider with scene pictures';
    displayName: 'Smart paper scenes';
    icon: 'layer';
  };
  attributes: {
    anchorId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'about'>;
    slides: Schema.Attribute.Component<'shared.scene-slide', true>;
    titleLineOne: Schema.Attribute.String & Schema.Attribute.Required;
    titleLineTwo: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsSpecifications extends Struct.ComponentSchema {
  collectionName: 'components_sections_specifications';
  info: {
    description: 'Three glass cards with the pen behind them';
    displayName: 'Specifications';
    icon: 'bulletList';
  };
  attributes: {
    anchorId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'specifications'>;
    bannerImage: Schema.Attribute.Component<'shared.responsive-image', false>;
    groups: Schema.Attribute.Component<'shared.spec-group', true>;
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    titleLineOne: Schema.Attribute.String & Schema.Attribute.Required;
    titleLineTwo: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedAudienceCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_audience_card';
  info: {
    description: 'One card in Who it is for';
    displayName: 'Audience card';
    icon: 'user';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedBoxItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_box_item';
  info: {
    description: 'One thing in the box, with an optional hover picture';
    displayName: 'Box item';
    icon: 'cube';
  };
  attributes: {
    hoverImage: Schema.Attribute.Component<'shared.responsive-image', false>;
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedColorSlide extends Struct.ComponentSchema {
  collectionName: 'components_shared_color_slide';
  info: {
    description: 'One colour in the colour slider';
    displayName: 'Colour slide';
    icon: 'paint';
  };
  attributes: {
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    lineOne: Schema.Attribute.String & Schema.Attribute.Required;
    lineTwo: Schema.Attribute.String & Schema.Attribute.Required;
    thumbnail: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedDetailCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_detail_card';
  info: {
    description: 'One close-up picture with a label';
    displayName: 'Detail card';
    icon: 'search';
  };
  attributes: {
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    label: Schema.Attribute.String;
    labelMobile: Schema.Attribute.String;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_link';
  info: {
    description: 'A link to another site';
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface SharedNavLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_link';
  info: {
    description: 'A menu link that scrolls to a section of the page';
    displayName: 'Nav link';
    icon: 'arrowRight';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    section: Schema.Attribute.Enumeration<
      [
        'specifications',
        'audience',
        'paperScenes',
        'insideBox',
        'details',
        'colors',
        'hero',
      ]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'specifications'>;
  };
}

export interface SharedResponsiveImage extends Struct.ComponentSchema {
  collectionName: 'components_shared_responsive_image';
  info: {
    description: 'One picture per screen size. Only Desktop is required, smaller sizes fall back to the next bigger one';
    displayName: 'Responsive image';
    icon: 'picture';
  };
  attributes: {
    alt: Schema.Attribute.String;
    desktop: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    desktopLarge: Schema.Attribute.Media<'images'>;
    desktopXL: Schema.Attribute.Media<'images'>;
    mobile: Schema.Attribute.Media<'images'>;
    mobileLarge: Schema.Attribute.Media<'images'>;
    tablet: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSceneSlide extends Struct.ComponentSchema {
  collectionName: 'components_shared_scene_slide';
  info: {
    description: 'One slide in the smart paper slider';
    displayName: 'Scene slide';
    icon: 'picture';
  };
  attributes: {
    heading: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    thumbnail: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seo';
  info: {
    description: 'Search engine and social sharing details';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    allowIndexing: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    canonicalUrl: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 320;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    ogImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSpecGroup extends Struct.ComponentSchema {
  collectionName: 'components_shared_spec_group';
  info: {
    description: 'One specifications card';
    displayName: 'Specification group';
    icon: 'layer';
  };
  attributes: {
    lines: Schema.Attribute.Component<'shared.spec-line', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSpecLine extends Struct.ComponentSchema {
  collectionName: 'components_shared_spec_line';
  info: {
    description: 'One line inside a specifications card';
    displayName: 'Specification line';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
    textMobile: Schema.Attribute.String;
  };
}

export interface SharedTeamMember extends Struct.ComponentSchema {
  collectionName: 'components_shared_team_member';
  info: {
    description: 'A name in the team popup';
    displayName: 'Team member';
    icon: 'user';
  };
  attributes: {
    name: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'layout.footer': LayoutFooter;
      'layout.header': LayoutHeader;
      'layout.order-button': LayoutOrderButton;
      'layout.preloader': LayoutPreloader;
      'layout.signup-popup': LayoutSignupPopup;
      'sections.audience': SectionsAudience;
      'sections.colors': SectionsColors;
      'sections.details': SectionsDetails;
      'sections.hero': SectionsHero;
      'sections.inside-box': SectionsInsideBox;
      'sections.paper-scenes': SectionsPaperScenes;
      'sections.specifications': SectionsSpecifications;
      'shared.audience-card': SharedAudienceCard;
      'shared.box-item': SharedBoxItem;
      'shared.color-slide': SharedColorSlide;
      'shared.detail-card': SharedDetailCard;
      'shared.link': SharedLink;
      'shared.nav-link': SharedNavLink;
      'shared.responsive-image': SharedResponsiveImage;
      'shared.scene-slide': SharedSceneSlide;
      'shared.seo': SharedSeo;
      'shared.spec-group': SharedSpecGroup;
      'shared.spec-line': SharedSpecLine;
      'shared.team-member': SharedTeamMember;
    }
  }
}
