import type { Core } from '@strapi/strapi';

// the site documents, both show up on the home page
const PREVIEWABLE = ['api::home-page.home-page', 'api::global.global'];

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Admin => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET')!,
  },
  apiToken: {
    salt: env('API_TOKEN_SALT')!,
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT')!,
    },
  },
  secrets: {
    encryptionKey: env('ENCRYPTION_KEY')!,
  },
  // "Open preview" in the content manager. the frontend checks the secret, turns on
  // next.js draft mode and shows the unpublished version (frontend/app/api/preview)
  preview: {
    enabled: Boolean(env('FRONTEND_URL') && env('PREVIEW_SECRET')),
    config: {
      allowedOrigins: [env('FRONTEND_URL', 'http://localhost:3000')],
      async handler(uid, { status }) {
        if (!PREVIEWABLE.includes(uid)) return null;
        const params = new URLSearchParams({ secret: env('PREVIEW_SECRET', ''), status: status ?? 'draft' });
        return `${env('FRONTEND_URL', 'http://localhost:3000').replace(/\/$/, '')}/api/preview?${params}`;
      },
    },
  },
  flags: {
    nps: env.bool('FLAG_NPS', true),
    promoteEE: env.bool('FLAG_PROMOTE_EE', true),
    docLinks: env.bool('FLAG_DOC_LINKS', true),
  },
});

export default config;
