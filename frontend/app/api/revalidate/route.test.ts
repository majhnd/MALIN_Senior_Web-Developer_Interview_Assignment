import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const revalidateTag = vi.fn();
vi.mock('next/cache', () => ({ revalidateTag, revalidatePath: vi.fn() }));

const { POST } = await import('./route');
const call = (headers: Record<string, string> = {}, query = '') =>
  POST(new NextRequest(`http://localhost/api/revalidate${query}`, { method: 'POST', headers }));

describe('POST /api/revalidate', () => {
  beforeEach(() => {
    process.env.REVALIDATE_SECRET = 'top-secret';
    revalidateTag.mockClear();
  });

  it('rejects a missing or wrong secret', async () => {
    expect((await call()).status).toBe(401);
    expect((await call({ 'x-revalidate-secret': 'nope' })).status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it('ignores the secret in the query string', async () => {
    expect((await call({}, '?secret=top-secret')).status).toBe(401);
  });

  it('clears the site cache with the right secret', async () => {
    const res = await call({ 'x-revalidate-secret': 'top-secret' });
    expect(res.status).toBe(200);
    expect(revalidateTag).toHaveBeenCalledWith('home');
  });
});
