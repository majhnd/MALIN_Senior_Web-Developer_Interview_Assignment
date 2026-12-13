import type { Core } from '@strapi/strapi';
import { applyAdminLayout } from './bootstrap/admin-layout';

// the two documents the site is built from
const SITE_UIDS = ['api::global.global', 'api::home-page.home-page'];

// no entry.update: with draft & publish that's a draft save, the live site doesn't change
const REVALIDATE_EVENTS = ['entry.publish', 'entry.unpublish', 'entry.delete', 'media.update', 'media.delete'];

// public role can read the site documents, nothing else
async function grantPublicRead(strapi: Core.Strapi) {
  const role = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!role) return;

  for (const action of SITE_UIDS.map((uid) => `${uid}.find`)) {
    const exists = await strapi.db
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: role.id } });
    if (!exists) {
      await strapi.db
        .query('plugin::users-permissions.permission')
        .create({ data: { action, role: role.id } });
      strapi.log.info(`[bootstrap] granted public ${action}`);
    }
  }
}

// ping the frontend so it drops its cached page. did this here instead of a webhook
// so there's nothing to set up in the admin
function registerRevalidationHook(strapi: Core.Strapi) {
  const frontendUrl = process.env.FRONTEND_URL;
  const secret = process.env.REVALIDATE_SECRET;
  if (!frontendUrl || !secret) {
    strapi.log.warn('[revalidate] FRONTEND_URL or REVALIDATE_SECRET missing: live revalidation is off');
    return;
  }

  let timer: NodeJS.Timeout | undefined;
  const trigger = (event: string, info: { model?: string; uid?: string } = {}) => {
    // media events don't have a uid, entry events only matter for the site documents
    if (event.startsWith('entry.') && !SITE_UIDS.includes(info.uid ?? '')) return;
    // publishing both documents at once only needs one ping
    clearTimeout(timer);
    timer = setTimeout(async () => {
      try {
        const res = await fetch(`${frontendUrl.replace(/\/$/, '')}/api/revalidate`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-revalidate-secret': secret },
          body: JSON.stringify({ event, model: info.model ?? null }),
        });
        strapi.log.info(`[revalidate] ${event} -> frontend responded ${res.status}`);
      } catch (err) {
        strapi.log.error(`[revalidate] failed to reach frontend: ${(err as Error).message}`);
      }
    }, 300);
  };

  for (const event of REVALIDATE_EVENTS) {
    strapi.eventHub.on(event, async (payload: { model?: string; uid?: string }) => {
      trigger(event, payload);
    });
  }
}

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await grantPublicRead(strapi);
    await applyAdminLayout(strapi);
    registerRevalidationHook(strapi);
  },
};
