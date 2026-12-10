import type { Core } from '@strapi/strapi';

const HOME_UID = 'api::home-page.home-page';

const REVALIDATE_EVENTS = [
  'entry.publish',
  'entry.unpublish',
  'entry.update',
  'entry.delete',
  'media.update',
  'media.delete',
];

// public role can read the home page, nothing else
async function grantPublicRead(strapi: Core.Strapi) {
  const role = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });
  if (!role) return;

  const actions = [`${HOME_UID}.find`];
  for (const action of actions) {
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
    // media events don't have a model
    if (event.startsWith('entry.') && info.uid !== HOME_UID && info.model !== 'home-page') return;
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
    registerRevalidationHook(strapi);
  },
};
