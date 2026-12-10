import type { Schema, Struct } from '@strapi/strapi';

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footer';
  info: {
    displayName: 'Footer';
    icon: 'apps';
  };
  attributes: {
    builtCredit: Schema.Attribute.String;
    copyright: Schema.Attribute.String & Schema.Attribute.Required;
    designCredit: Schema.Attribute.String;
    navLinks: Schema.Attribute.Component<'shared.nav-link', true>;
    navTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Navigation'>;
    platformCredit: Schema.Attribute.Component<'shared.link', false>;
    statement: Schema.Attribute.Text;
    teamMembers: Schema.Attribute.Component<'shared.team-member', true>;
    year: Schema.Attribute.String & Schema.Attribute.Required;
    yearLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Year'>;
  };
}

export interface LayoutHeader extends Struct.ComponentSchema {
  collectionName: 'components_layout_header';
  info: {
    displayName: 'Header';
    icon: 'apps';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images'>;
    logoAlt: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'N\u014CTA'>;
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
    durationMs: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<1400>;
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
    closeLabel: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Close'>;
    emailPlaceholder: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'E-mail'>;
    errorMessage: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    invalidMessage: Schema.Attribute.String & Schema.Attribute.Required;
    requiredMessage: Schema.Attribute.String & Schema.Attribute.Required;
    subtitle: Schema.Attribute.Text & Schema.Attribute.Required;
    successMessage: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsAbout extends Struct.ComponentSchema {
  collectionName: 'components_sections_about';
  info: {
    displayName: 'About';
    icon: 'information';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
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
    introPrimary: Schema.Attribute.Text & Schema.Attribute.Required;
    introSecondary: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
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
    title: Schema.Attribute.String & Schema.Attribute.Required;
    variants: Schema.Attribute.Component<'shared.color-variant', true>;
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
    callouts: Schema.Attribute.Component<'shared.callout', true>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface SectionsFeatureScenes extends Struct.ComponentSchema {
  collectionName: 'components_sections_feature_scenes';
  info: {
    displayName: 'Feature scenes';
    icon: 'layer';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    badge: Schema.Attribute.String;
    slides: Schema.Attribute.Component<'shared.slide', true>;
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
    lottie: Schema.Attribute.Media<'files'>;
    subtitle: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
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
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    items: Schema.Attribute.Component<'shared.box-item', true>;
    subtitle: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsManifesto extends Struct.ComponentSchema {
  collectionName: 'components_sections_manifesto';
  info: {
    displayName: 'Manifesto';
    icon: 'quote';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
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
    groups: Schema.Attribute.Component<'shared.spec-group', true>;
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    productName: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedAudienceCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_audience_card';
  info: {
    displayName: 'Audience card';
    icon: 'user';
  };
  attributes: {
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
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
    image: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCallout extends Struct.ComponentSchema {
  collectionName: 'components_shared_callout';
  info: {
    displayName: 'Callout';
    icon: 'message';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedColorVariant extends Struct.ComponentSchema {
  collectionName: 'components_shared_color_variant';
  info: {
    displayName: 'Colour variant';
    icon: 'paint';
  };
  attributes: {
    image: Schema.Attribute.Component<'shared.responsive-image', false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    swatchHex: Schema.Attribute.String & Schema.Attribute.Required;
    tagline: Schema.Attribute.String & Schema.Attribute.Required;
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
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedNavLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_link';
  info: {
    displayName: 'Nav link';
    icon: 'arrow-right';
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
    mobile: Schema.Attribute.Media<'images'>;
    tablet: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seo';
  info: {
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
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

export interface SharedSlide extends Struct.ComponentSchema {
  collectionName: 'components_shared_slide';
  info: {
    displayName: 'Slide';
    icon: 'picture';
  };
  attributes: {
    media: Schema.Attribute.Component<'shared.responsive-image', false>;
    subtitle: Schema.Attribute.String;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface SharedSpecGroup extends Struct.ComponentSchema {
  collectionName: 'components_shared_spec_group';
  info: {
    displayName: 'Specification group';
    icon: 'layer';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.text-line', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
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

export interface SharedTextLine extends Struct.ComponentSchema {
  collectionName: 'components_shared_text_line';
  info: {
    displayName: 'Text line';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
    textMobile: Schema.Attribute.String;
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
      'sections.about': SectionsAbout;
      'sections.audience': SectionsAudience;
      'sections.colors': SectionsColors;
      'sections.details': SectionsDetails;
      'sections.feature-scenes': SectionsFeatureScenes;
      'sections.hero': SectionsHero;
      'sections.inside-box': SectionsInsideBox;
      'sections.manifesto': SectionsManifesto;
      'sections.specifications': SectionsSpecifications;
      'shared.audience-card': SharedAudienceCard;
      'shared.box-item': SharedBoxItem;
      'shared.callout': SharedCallout;
      'shared.color-variant': SharedColorVariant;
      'shared.link': SharedLink;
      'shared.nav-link': SharedNavLink;
      'shared.responsive-image': SharedResponsiveImage;
      'shared.seo': SharedSeo;
      'shared.slide': SharedSlide;
      'shared.spec-group': SharedSpecGroup;
      'shared.team-member': SharedTeamMember;
      'shared.text-line': SharedTextLine;
    }
  }
}
