import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';

const STRAPI_URL = (process.env.STRAPI_URL || 'http://localhost:1337').replace(/\/$/, '');

const Body = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  // honeypot
  website: z.string().max(200).optional(),
});

// simple in-memory rate limit, 5/min per ip
const WINDOW_MS = 60_000;
const LIMIT = 5;
const hits = new Map<string, number[]>();
function limited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

type Result = { ok: true } | { ok: false; code: 'invalid' | 'rate_limited' | 'error' };
const reply = (body: Result, status: number) => NextResponse.json(body, { status, headers: { 'cache-control': 'no-store' } });

export async function POST(req: NextRequest) {
  // same origin only
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== req.headers.get('host')) return reply({ ok: false, code: 'error' }, 403);

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (limited(ip)) return reply({ ok: false, code: 'rate_limited' }, 429);

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return reply({ ok: false, code: 'invalid' }, 400);
  }
  const parsed = Body.safeParse(json);
  if (!parsed.success) return reply({ ok: false, code: 'invalid' }, 400);
  if (parsed.data.website) return reply({ ok: true }, 200); // bot: pretend it worked

  const secret = process.env.SUBSCRIBE_SECRET;
  if (!secret) {
    console.error('[subscribe] SUBSCRIBE_SECRET is not set');
    return reply({ ok: false, code: 'error' }, 500);
  }

  try {
    const res = await fetch(`${STRAPI_URL}/api/subscribers/submit`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${secret}` },
      body: JSON.stringify({
        email: parsed.data.email,
        source: 'stay-ahead-popup',
        userAgent: req.headers.get('user-agent')?.slice(0, 255) ?? null,
      }),
      cache: 'no-store',
    });
    if (res.ok) return reply({ ok: true }, 200);
    if (res.status === 400) return reply({ ok: false, code: 'invalid' }, 400);
    console.error(`[subscribe] Strapi responded ${res.status}`);
  } catch (err) {
    console.error('[subscribe] could not reach Strapi:', (err as Error).message);
  }
  return reply({ ok: false, code: 'error' }, 502);
}
