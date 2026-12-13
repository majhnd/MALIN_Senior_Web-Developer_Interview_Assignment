import type { Core } from '@strapi/strapi';

// labels, help text and list titles for the admin edit screens.
// strapi keeps these in the core store, not in the schema files, so they're set here on every boot.
// only the keys below are written, anything else changed in the admin stays as it is.

type FieldMeta = { label?: string; description?: string; placeholder?: string };
type Layout = {
  mainField?: string;
  fields?: Record<string, FieldMeta>;
  list?: string[];
  sort?: [string, 'ASC' | 'DESC'];
};

const TITLE_LINES = {
  titleLineOne: { label: 'Title, line 1' },
  titleLineTwo: { label: 'Title, line 2' },
};
const ANCHOR = {
  anchorId: {
    label: 'Link id',
    description: 'Used in the page address (#id) and by menu links. Lowercase letters, numbers and dashes',
  },
};
const NEWLINES = 'Press Enter for a line break, it shows on the site the same way';

const CONTENT_TYPES: Record<string, Layout> = {
  'api::home-page.home-page': {
    fields: {
      seo: { label: 'SEO', description: 'Title and description for Google and link previews' },
      hero: { label: '1. Hero' },
      specifications: { label: '2. Specifications' },
      audience: { label: "3. Who it's for" },
      paperScenes: { label: '4. Smart paper scenes' },
      insideBox: { label: '5. Inside the box' },
      details: { label: '6. Pen details' },
      colors: { label: '7. Colours' },
    },
  },
  'api::global.global': {
    fields: {
      header: { label: 'Header' },
      footer: { label: 'Footer' },
      signupPopup: { label: 'Sign-up popup', description: 'Opens from the Order button' },
      preloader: { label: 'Preloader' },
      defaultSeo: { label: 'Fallback SEO', description: 'Used when a page has no SEO of its own' },
    },
  },
  'api::subscriber.subscriber': {
    mainField: 'email',
    list: ['email', 'source', 'createdAt'],
    sort: ['createdAt', 'DESC'],
    fields: {
      source: { description: 'Which form the email came from' },
      userAgent: { label: 'Browser', description: 'Saved with the sign-up, for spotting bots' },
    },
  },
};

const COMPONENTS: Record<string, Layout> = {
  'shared.seo': {
    mainField: 'metaTitle',
    fields: {
      metaTitle: { label: 'Page title', description: 'Shown in the browser tab and on Google. Up to 70 characters' },
      metaDescription: { label: 'Description', description: 'Shown under the title on Google. Up to 320 characters' },
      keywords: { description: 'Comma separated', placeholder: 'smart pen, digital notebook' },
      canonicalUrl: { label: 'Canonical URL', description: 'Leave empty to use the site address', placeholder: 'https://example.com/' },
      ogImage: { label: 'Share image', description: 'Shown when the link is shared. 1200 x 630 works best' },
      allowIndexing: { label: 'Show in search engines' },
    },
  },
  'shared.responsive-image': {
    fields: {
      desktop: { label: 'Desktop (992px+)', description: 'Required. Smaller sizes fall back to this one' },
      desktopLarge: { label: 'Large desktop (1440px+)' },
      desktopXL: { label: 'XL desktop (1920px+)' },
      tablet: { label: 'Tablet (768-991px)' },
      mobileLarge: { label: 'Large phone (480-767px)' },
      mobile: { label: 'Phone (up to 479px)' },
      alt: { label: 'Alt text', description: 'Describes the picture for screen readers and Google' },
    },
  },
  'shared.nav-link': {
    mainField: 'label',
    fields: { section: { label: 'Scrolls to', description: 'The section this link jumps to' } },
  },
  'shared.link': { mainField: 'label', fields: { href: { label: 'URL', placeholder: 'https://' } } },
  'shared.team-member': { mainField: 'name', fields: { url: { label: 'Profile link', description: 'Optional' } } },
  'shared.spec-group': { mainField: 'title' },
  'shared.spec-line': {
    mainField: 'text',
    fields: { textMobile: { label: 'Text on phones', description: 'Shorter version for small screens. Leave empty to use the main text' } },
  },
  'shared.audience-card': { mainField: 'title', fields: { text: { description: NEWLINES } } },
  'shared.box-item': { mainField: 'title', fields: { hoverImage: { description: 'Shown on hover, desktop only' } } },
  'shared.color-slide': {
    mainField: 'lineOne',
    fields: { lineOne: { label: 'Name, line 1' }, lineTwo: { label: 'Name, line 2' }, thumbnail: { description: 'Small round swatch under the slider' } },
  },
  'shared.detail-card': {
    mainField: 'label',
    fields: { labelMobile: { label: 'Label on phones', description: 'Leave empty to use the main label' } },
  },
  'shared.scene-slide': {
    mainField: 'title',
    fields: { heading: { description: NEWLINES }, thumbnail: { description: 'Small picture in the slider controls' } },
  },
  'sections.hero': {
    fields: { ...ANCHOR, ...TITLE_LINES, penAnimation: { label: 'Pen animation', description: 'Lottie JSON file, plays as you scroll' } },
  },
  'sections.specifications': {
    fields: { ...ANCHOR, ...TITLE_LINES, groups: { label: 'Cards', description: 'Three cards fit the desktop layout' }, image: { label: 'Pen picture' }, bannerImage: { label: 'Banner picture' } },
  },
  'sections.audience': { fields: { ...ANCHOR, statement: { description: NEWLINES }, intro: { description: NEWLINES }, video: { description: 'MP4, plays muted in a loop' } } },
  'sections.paper-scenes': { fields: { ...ANCHOR, ...TITLE_LINES } },
  'sections.inside-box': { fields: { ...ANCHOR, ...TITLE_LINES, kit: { description: 'The big item shown first' }, statement: { description: NEWLINES } } },
  'sections.details': { fields: { ...ANCHOR, videoLabel: { label: 'Video caption' }, videoPoster: { label: 'Video poster', description: 'Shown before the video loads' } } },
  'sections.colors': { fields: { ...ANCHOR } },
  'layout.header': { fields: { logoAlt: { label: 'Logo text', description: 'Read out instead of the logo, also used as the brand name' }, menuImage: { label: 'Menu picture' } } },
  'layout.order-button': {
    fields: {
      productName: { description: 'Used for Google product data' },
      currencySymbol: { placeholder: '$' },
    },
  },
  'layout.footer': {
    fields: {
      statement: { description: NEWLINES },
      navTitle: { label: 'Links title' },
      platformCredit: { description: 'The "Built with" line' },
      teamButtonLabel: { label: 'Team button label' },
      divider: { description: 'Thin line picture between the footer rows' },
    },
  },
  'layout.preloader': { fields: { enabled: { label: 'Show preloader' }, durationMs: { label: 'Duration (ms)', description: 'How long the intro stays, 0 to 5000' } } },
  'layout.signup-popup': {
    fields: {
      subtitleLineOne: { label: 'Subtitle, line 1' },
      subtitleLineTwo: { label: 'Subtitle, line 2' },
      requiredMessage: { description: 'Shown when the field is empty' },
      invalidMessage: { description: 'Shown when the email looks wrong' },
      successMessage: { description: 'Shown after a successful sign-up' },
      errorMessage: { description: 'Shown when saving fails' },
      closeLabel: { description: 'Read out by screen readers for the close button' },
    },
  },
};

type StoredConfig = {
  settings: Record<string, unknown>;
  metadatas: Record<string, { edit: Record<string, unknown>; list: Record<string, unknown> }>;
  layouts: { list: string[]; edit: unknown[] };
};

async function apply(strapi: Core.Strapi, key: string, layout: Layout) {
  const store = strapi.store({ type: 'plugin', name: 'content_manager' });
  const config = (await store.get({ key })) as StoredConfig | null;
  if (!config) return; // content manager creates it on first boot, picked up next time

  if (layout.mainField) config.settings.mainField = layout.mainField;
  if (layout.sort) [config.settings.defaultSortBy, config.settings.defaultSortOrder] = layout.sort;
  if (layout.list) config.layouts.list = layout.list;

  for (const [field, meta] of Object.entries(layout.fields ?? {})) {
    const target = config.metadatas[field];
    if (!target) {
      strapi.log.warn(`[admin-layout] ${key} has no field "${field}"`);
      continue;
    }
    Object.assign(target.edit, meta);
    if (meta.label) target.list.label = meta.label;
  }
  await store.set({ key, value: config });
}

export async function applyAdminLayout(strapi: Core.Strapi) {
  for (const [uid, layout] of Object.entries(CONTENT_TYPES)) {
    await apply(strapi, `configuration_content_types::${uid}`, layout);
  }
  for (const [uid, layout] of Object.entries(COMPONENTS)) {
    await apply(strapi, `configuration_components::${uid}`, layout);
  }
}
