import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from './route';

let ip = 0;
// a new ip per request so the rate limit doesn't kick in between tests
const call = (body: unknown) =>
  POST(
    new NextRequest('http://localhost/api/subscribe', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.0.0.${++ip}` },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );

describe('POST /api/subscribe', () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    process.env.SUBSCRIBE_SECRET = 'sub-secret';
    fetchMock.mockReset().mockResolvedValue(new Response('{}', { status: 201 }));
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('rejects bad json and bad emails without calling strapi', async () => {
    expect((await call('{oops')).status).toBe(400);
    expect((await call({ email: 'not-an-email' })).status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('pretends to succeed for bots that fill the honeypot', async () => {
    const res = await call({ email: 'a@b.co', website: 'spam' });
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('sends a cleaned email to strapi with the shared secret', async () => {
    const res = await call({ email: '  Me@Example.COM ' });
    expect(res.status).toBe(200);
    const [, init] = fetchMock.mock.calls[0];
    expect(init.headers.authorization).toBe('Bearer sub-secret');
    expect(JSON.parse(init.body).email).toBe('me@example.com');
  });

  it('reports a strapi outage as 502', async () => {
    fetchMock.mockResolvedValue(new Response('', { status: 500 }));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect((await call({ email: 'a@b.co' })).status).toBe(502);
  });

  it('rate limits one ip after 5 tries a minute', async () => {
    const same = () =>
      POST(new NextRequest('http://localhost/api/subscribe', { method: 'POST', headers: { 'x-forwarded-for': '9.9.9.9' }, body: '{}' }));
    const codes = [];
    for (let i = 0; i < 6; i++) codes.push((await same()).status);
    expect(codes.at(-1)).toBe(429);
  });
});
