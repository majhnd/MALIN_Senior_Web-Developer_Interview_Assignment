import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { timingSafeEqual } from 'node:crypto';
import { HOME_TAG } from '@/lib/strapi';

function secretMatches(given: string | null): boolean {
  const expected = process.env.REVALIDATE_SECRET;
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

// called by strapi on publish (cms/src/index.ts)
export async function POST(req: NextRequest) {
  const secret = req.headers.get('x-revalidate-secret') ?? req.nextUrl.searchParams.get('secret');
  if (!secretMatches(secret)) {
    return NextResponse.json({ revalidated: false, message: 'Invalid secret' }, { status: 401 });
  }
  revalidateTag(HOME_TAG);
  revalidatePath('/');
  revalidatePath('/sitemap.xml');
  return NextResponse.json({ revalidated: true, now: Date.now() });
}
