import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import type { NextRequest } from 'next/server';
import { secretMatches } from '@/lib/secret';

// strapi's "Open preview" button lands here (handler in cms/config/admin.ts).
// draft mode is a cookie, while it's set the page fetches drafts and skips the cache
export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  if (!secretMatches(params.get('secret'), process.env.PREVIEW_SECRET)) {
    return new Response('Invalid preview secret', { status: 401 });
  }
  const draft = await draftMode();
  // the published tab of the preview shows the live page
  if (params.get('status') === 'published') draft.disable();
  else draft.enable();
  redirect('/');
}
