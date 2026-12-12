import { timingSafeEqual } from 'node:crypto';
import { factories } from '@strapi/strapi';

const UID = 'api::subscriber.subscriber';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function authorised(header: unknown): boolean {
  const expected = process.env.SUBSCRIBE_SECRET;
  if (!expected || typeof header !== 'string') return false;
  const given = header.replace(/^Bearer\s+/i, '');
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export default factories.createCoreController(UID, ({ strapi }) => ({
  // only called from the next server (/api/subscribe). duplicates just return 200
  async submit(ctx) {
    if (!authorised(ctx.request.headers.authorization)) return ctx.unauthorized();

    const body = (ctx.request.body ?? {}) as { email?: unknown; source?: unknown; userAgent?: unknown };
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!email || email.length > 254 || !EMAIL.test(email)) return ctx.badRequest('invalid email');

    const existing = await strapi.documents(UID).findFirst({ filters: { email: { $eqi: email } } });
    if (existing) {
      ctx.status = 200;
      ctx.body = { status: 'exists' };
      return;
    }

    await strapi.documents(UID).create({
      data: {
        email,
        source: typeof body.source === 'string' ? body.source.slice(0, 100) : 'stay-ahead-popup',
        userAgent: typeof body.userAgent === 'string' ? body.userAgent.slice(0, 255) : null,
      },
    });
    ctx.status = 201;
    ctx.body = { status: 'created' };
  },
}));
