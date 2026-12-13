import type { StrapiApp } from '@strapi/strapi/admin';
import logo from './extensions/logo.svg';

// brands the admin panel and hides the strapi marketing bits editors don't need
export default {
  config: {
    auth: { logo },
    menu: { logo },
    tutorials: false,
    notifications: { releases: false },
    translations: {
      en: {
        'Auth.form.welcome.title': 'NŌTA content',
        'Auth.form.welcome.subtitle': 'Log in to edit the landing page',
        'app.components.LeftMenu.navbrand.title': 'NŌTA',
        'app.components.LeftMenu.navbrand.workplace': 'Content',
      },
    },
  },
  bootstrap(_app: StrapiApp) {},
};
