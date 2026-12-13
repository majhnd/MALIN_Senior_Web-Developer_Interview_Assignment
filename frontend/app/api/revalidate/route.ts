import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { SITE_TAG } from '@/lib/strapi';
import { secretMatches } from '@/lib/secret';

// called by strapi on publish (cms/src/index.ts). secret only in a header, urls end up in logs
export async function POST(req: NextRequest) {
  if (!secretMatches(req.headers.get('x-revalidate-secret'), process.env.REVALIDATE_SECRET)) {
    return NextResponse.json({ revalidated: false, message: 'Invalid secret' }, { status: 401 });
  }
  revalidateTag(SITE_TAG);
  revalidatePath('/');
  revalidatePath('/sitemap.xml');
  return NextResponse.json({ revalidated: true, now: Date.now() });
}
