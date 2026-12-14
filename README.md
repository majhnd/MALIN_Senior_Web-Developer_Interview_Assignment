# Senior_Web-Developer_Interview_Assignment_MALIN

This is my rebuild of the NŌTA landing page (https://nota.uprock.pro/) for the interview assignment.
Frontend is Next.js, CMS is Strapi, hosting is Railway. Everything on the page (copy, images, links, price, nav,
SEO) comes from Strapi, so nothing is hardcoded in the frontend.

Live site: _todo, will add after deploying_
CMS: _todo_ (`/admin`)

```
frontend/   Next.js 15 (app router, TypeScript)
cms/        Strapi 5 (TypeScript)
```

## Why this stack

**Next.js.** The page has to rank and share well, so it needs real HTML from the server, not a client-rendered
shell. Next renders it on the server, and its cache does what this site needs: the page is built once and served
from the cache, and Strapi can tell it to rebuild the moment something is published (`revalidateTag`). So editors
get "publish and it's live" and visitors still get a static-fast page. The app router also gives me API routes
(revalidate, subscribe, preview) in the same app, so there's no separate backend for those.

**Strapi 5.** It's open source and self-hosted, so it runs next to the frontend on Railway instead of being
another SaaS account. Content types and components are JSON files in the repo, which means the content model is
versioned and reviewed like code. It has draft & publish, a media library and a preview button built in, and
components/repeatable components map well to a landing page made of sections and lists.

**REST, not GraphQL.** There's one page built from two documents, and the frontend always needs all of both. REST
with an explicit `populate` gets exactly that, plain GET requests cache cleanly in Next, and it's one less
plugin and public endpoint to secure.

**Railway.** One project holds Postgres, the CMS (with a volume for uploads) and the frontend, they talk over
Railway's private network, and both apps deploy from the same repo with their own Dockerfile.

## Running it locally

You need Node 24 (npm 11). The cms lockfile uses `overrides` that npm 10 reads differently, so `npm ci` on
Node 22 fails. The Docker images and CI use Node 24 too.

```bash
cd cms
cp .env.example .env        # fill in the secrets
npm install
npm run develop             # make an admin user at http://localhost:1337/admin
npm run seed                # loads all the content + media (skips what already exists, --force overwrites)

cd frontend
cp .env.example .env.local  # REVALIDATE_SECRET, SUBSCRIBE_SECRET and PREVIEW_SECRET have to match the cms
npm install
npm run dev                 # http://localhost:3000
```

Locally the CMS uses SQLite, so there's nothing else to install. Checks (both apps): `npm run lint` (frontend),
`npm run typecheck`, `npm test`. GitHub Actions runs the same plus a production build on every push
(`.github/workflows/ci.yml`).

## Content model

Two single types and one collection:

```
Global        header, footer, signupPopup, preloader, defaultSeo     (same on every page)
Home page     seo, hero, specifications, audience, paperScenes,      (one field per section,
              insideBox, details, colors                              in page order)
Subscriber    email, source, userAgent                               (filled by the sign-up form)
```

- **Global vs Home page.** Header, footer, popup and preloader would be shared by any future page, so they live
  in Global. The Home page only holds what belongs to that page.
- **One field per section.** I first had the sections as a dynamic zone, but on desktop the page is one long
  scroll scene where the order is fixed, so letting editors reorder or duplicate sections would only have changed
  mobile. A required field per section is more honest about how the page works, and every section gets a clear
  name in the admin ("2. Specifications").
- **Repeatable components for lists.** Spec rows, cards, slides, nav links and team names are repeatable
  components, so an editor can add, remove and drag to reorder them without rich text.
- **Menu links point at sections, not strings.** A nav link is a label plus a dropdown of sections ("Scrolls to:
  Who it's for"). The frontend looks up that section's link id, so a link can't point at nothing.
- **Responsive images.** The original uses a different crop on almost every breakpoint, so
  `shared.responsive-image` has a slot per screen size. Only desktop is required, the rest fall back to the next
  size up.
- **Editing screens.** Strapi keeps labels, help text and list titles in its database, not in the schema files,
  so `cms/src/bootstrap/admin-layout.ts` sets them on every boot: field labels, help lines, repeatable items
  listed by their title instead of "#1, #2", and the Subscriber list sorted newest first. The admin has the NŌTA
  logo (`cms/src/admin/app.tsx`).
- **Preview.** "Open preview" opens the frontend's `/api/preview`, which checks `PREVIEW_SECRET` and turns on
  Next's draft mode, so the page shows the unpublished draft (with a red bar to exit).

## How the main pieces work

**Publishing without a deploy.** The page is statically generated and cached under one tag. In
`cms/src/index.ts`, Strapi listens for publish/unpublish/delete and media changes on the site documents and calls
the frontend's `/api/revalidate` with a shared `REVALIDATE_SECRET`, which clears that tag. Saving a draft doesn't
call it, because the live page hasn't changed. There's also a 5 minute revalidate in case a call fails.

**Media.** Strapi's local upload provider, with `/app/public/uploads` on a Railway volume, so uploads survive a
redeploy.

**Form.** The "Stay ahead" popup posts to `/api/subscribe` on the Next side, which validates with zod and has a
honeypot, a same-origin check and a small rate limit. That forwards to a custom Strapi route that checks
`SUBSCRIBE_SECRET`. The Subscriber collection isn't open on the public API, and duplicate emails are only saved
once.

**Animations.** On desktop it's GSAP ScrollTrigger + Lenis. I pulled the scroll timings from the original site's
animation config into `frontend/lib/motion/motion.json` so the scenes line up with the original. Under 992px the
original switches to stacked sections and sliders, so mine does too. With reduced motion on I keep the
scroll-scrubbed scenes (some content only shows through them) but drop the smoothing and the other animations.

## Key trade-offs

- **Fixed sections over a dynamic zone.** Editors can't reorder or add sections, but they can't break the scroll
  scenes either, and the admin is easier to read. A second page with a free layout would get its own type.
- **Cached static page + on-demand revalidation over server rendering every request.** Fast and cheap to serve,
  at the cost of a moving part (Strapi has to reach the frontend). The 5 minute fallback covers a missed call.
- **Railway volume over S3/R2 for uploads.** No extra account or provider config, and it meets "media survives a
  redeploy". The cost: Strapi can only run one instance, images aren't on a CDN, and backups are on me.
- **Revalidation hook in code over a Strapi webhook.** Works on a fresh database with nothing to click in the
  admin, and the secret stays in env vars. The cost is that it's less visible to someone who only knows the admin.
- **Animation timings copied from the original over hand-tuned ones.** It matches the reference closely, but
  `motion.json` is data from another tool, not something an editor changes, and it's tied to the markup's
  `data-el` names.
- **Desktop and mobile layouts both rendered, CSS picks one.** Matches how the original works and keeps
  everything server-rendered, at the cost of a heavier HTML document. Background images in the hidden layout are
  lazy, so they don't download.
- **In-memory rate limit on the form.** Fine for one frontend instance. With several instances it would need a
  shared store like Redis.
- **`overrides` and one small patch to get `npm audit` to zero** instead of waiting for upstream fixes (details
  below). It's documented and easy to remove later.

## What I'd improve with more time

- Move uploads to Cloudflare R2 through Strapi's S3 provider, with a CDN in front, so the CMS can scale past one
  instance.
- Visual regression tests (Playwright screenshots against the reference at each breakpoint) and end-to-end tests
  for the form and the publish → live flow.
- A Redis-backed rate limit and a retry queue for the revalidate call.
- A performance pass: smaller Lottie and video files, and checking Core Web Vitals on real devices.
- An accessibility audit with a screen reader, beyond the focus handling and reduced motion already in.
- An "Editor" role in Strapi that can edit and publish but not change settings, plus database and volume backups.
- Make the model ready for more pages (a Page collection with its own sections) and translations.

## AI tools I used

**What I owned:** the stack, the content model and the trade-offs above, what got built and in what order,
reviewing every change, testing the site in the browser against the original, and setting up and deploying it
on Railway.

**Where I used AI tools:**

- **Google Stitch** for sample images and mockups, to plan the layout before writing code.
- **Claude Code** (Anthropic's coding agent) as my coding assistant. I gave it instructions task by task, and it
  generated much of the code to my spec: the project setup, Strapi content types and seed script, frontend
  sections and animations, the sign-up form, tests and CI, Dockerfiles and the `npm audit` fixes.
- Claude Code to explain parts of the code and the build, so I can walk through any of it.
- Claude Code to debug the errors I hit while deploying to Railway (the build picking the wrong folder, and a
  Strapi address that came out empty). Working through those taught me how Railway services, variables and
  networking fit together.

## Deploying to Railway

It's one Railway project with three services: Postgres, cms and frontend. Both apps have a Dockerfile and a
`railway.json`. Name the services exactly `cms` and `frontend`, the variables below refer to them by name.

1. New project -> Deploy from GitHub repo -> pick this repo.
2. Add a PostgreSQL database.
3. Set up the **cms** service:
   - Root directory `cms`, config file `/cms/railway.json`
   - Add a volume at `/app/public/uploads`
   - Generate a domain (port 1337)
   - Variables (I used `openssl rand -base64 32` for the secrets):

     | Variable | Value |
     | --- | --- |
     | `HOST` | `::` (listens on ipv6 too, so the private network can reach it) |
     | `DATABASE_CLIENT` | `postgres` |
     | `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` |
     | `APP_KEYS` | 4 random values, comma separated |
     | `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY` | random |
     | `PUBLIC_URL` | `https://${{RAILWAY_PUBLIC_DOMAIN}}` |
     | `FRONTEND_URL` | `https://${{frontend.RAILWAY_PUBLIC_DOMAIN}}` |
     | `REVALIDATE_SECRET` | random, same on the frontend |
     | `SUBSCRIBE_SECRET` | random, same on the frontend |
     | `PREVIEW_SECRET` | random, same on the frontend |

   On the first boot it runs the seed and then starts Strapi. Then go to `/admin` and create the admin user.
4. Set up the **frontend** service:
   - Root directory `frontend`, config file `/frontend/railway.json`, generate a domain (port 3000)
   - Variables:

     | Variable | Value |
     | --- | --- |
     | `STRAPI_URL` | `http://${{cms.RAILWAY_PRIVATE_DOMAIN}}:1337` (private network, runtime only) |
     | `NEXT_PUBLIC_STRAPI_URL` | `https://${{cms.RAILWAY_PUBLIC_DOMAIN}}` (images, and what `next build` fetches through) |
     | `NEXT_PUBLIC_SITE_URL` | `https://${{RAILWAY_PUBLIC_DOMAIN}}` |
     | `REVALIDATE_SECRET` | same as the cms |
     | `SUBSCRIBE_SECRET` | same as the cms |
     | `PREVIEW_SECRET` | same as the cms |

To check it's all working: change a heading in Strapi, publish, reload the site. Submit the form and it should
show up under Subscriber. Redeploy the cms and the images should still load.

## Editing the content

Content Manager -> Single types has **Global** (header, footer, popup, preloader, fallback SEO) and **Home page**
(SEO and the seven sections). Change what you need, check it with Open preview, then hit Publish. The site picks
it up within a few seconds.

- Header: logo, nav links (label + a dropdown of which section it scrolls to), order button (label, product, price, currency)
- Sections: numbered in page order, each has a link id used in the address bar. Lists can be dragged to reorder.
- Images: one crop per screen size, only desktop is required. Alt text is set on the image in the media library.
- Signup popup: all the text, including the error and success messages
- SEO: title, description, keywords, share image, canonical url and whether it can be indexed
- The signups themselves are under Collection types -> Subscriber

## About npm audit

Both apps come back with 0 vulnerabilities. Strapi and Next were already on their latest versions, all the
warnings were coming from sub-dependencies, so I pinned patched versions with `overrides` in the package.json
files instead of running `npm audit fix --force` (that one wants to downgrade Strapi to 5.40).

A couple of these needed a bit more than a version bump:
- Strapi's admin declares `react-router-dom` v6, but every v6 release is flagged. v7 kept the v6 api, so I moved
  it to v7 and clicked through the admin (content manager, media library, settings, content-type builder) to
  make sure nothing broke.
- `koa-session` is still written against zod 3, which is flagged too. I force zod 4 for it and
  `cms/scripts/patch-koa-session.js` (runs on postinstall) points it at `zod/v3`, the old api that ships inside
  zod 4. That script can go once koa-session moves to zod 4.
- `broadcast-channel` (from react-query in users-permissions) pulled in an old rimraf/glob. It only uses rimraf
  in its node code, which isn't part of the admin bundle, so a newer rimraf is fine there.
