import type { Schema, Struct } from '@strapi/strapi';

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footer';
  info: {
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
    displayName: 'Order button';
    icon: 'shoppingCart';
  };
  attributes: {
    currency: Schema.Attribute.String &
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
    displayName: "Who it's for";
    icon: 'user';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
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
    displayName: 'Colours';
    icon: 'paint';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    slides: Schema.Attribute.Component<'shared.color-slide', true>;
  };
}

export interface SectionsDetails extends Struct.ComponentSchema {
  collectionName: 'components_sections_details';
  info: {
    displayName: 'Pen details';
    icon: 'search';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    cards: Schema.Attribute.Component<'shared.detail-card', true>;
    video: Schema.Attribute.Media<'videos'>;
    videoLabel: Schema.Attribute.String;
    videoPoster: Schema.Attribute.Media<'images'>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_hero';
  info: {
    displayName: 'Hero';
    icon: 'star';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    penAnimation: Schema.Attribute.Media<'files'>;
    titleLineOne: Schema.Attribute.String & Schema.Attribute.Required;
    titleLineTwo: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsInsideBox extends Struct.ComponentSchema {
  collectionName: 'components_sections_inside_box';
  info: {
    displayName: 'Inside the box';
    icon: 'cube';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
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
    displayName: 'Smart paper scenes';
    icon: 'layer';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    slides: Schema.Attribute.Component<'shared.scene-slide', true>;
    titleLineOne: Schema.Attribute.String & Schema.Attribute.Required;
    titleLineTwo: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsSpecifications extends Struct.ComponentSchema {
  collectionName: 'components_sections_specifications';
  info: {
    displayName: 'Specifications';
    icon: 'bulletList';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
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
    displayName: 'Nav link';
    icon: 'arrowRight';
  };
  attributes: {
    anchor: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedResponsiveImage extends Struct.ComponentSchema {
  collectionName: 'components_shared_responsive_image';
  info: {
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
