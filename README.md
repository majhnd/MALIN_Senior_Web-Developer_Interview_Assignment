# Senior_Web-Developer_Interview_Assignment_MALIN

This is my rebuild of the NŌTA landing page (https://nota.uprock.pro/) for the interview assignment.
Frontend is Next.js, CMS is Strapi, and everything on the page (copy, images, links, price, nav, SEO) is
coming from Strapi so nothing is hardcoded in the frontend.

Live site: _todo, will add after deploying_
CMS: _todo_ (`/admin`)

```
frontend/   Next.js 15 (app router, TypeScript)
cms/        Strapi 5
```

## How I built it

**Content model.** Two single types:

```
Global        header, footer, signupPopup, preloader, defaultSeo     (same on every page)
Home page     seo, hero, specifications, audience, paperScenes,      (one field per section,
              insideBox, details, colors                              in page order)
```

I first had the sections as a dynamic zone, but on desktop the page is one long scroll scene where the order is
fixed, so letting editors reorder or duplicate sections would only have changed mobile. A field per section is
more honest about how the page works and every section gets a clear name in the admin. Anything that's a list
(spec rows, cards, slides, nav links, team names) is a repeatable component, so an editor can add/remove/reorder
them without touching rich text. Menu links don't store an anchor string, they're a dropdown of sections
("Scrolls to: Who it's for") and the frontend looks up that section's link id, so a link can't point at
nothing.

**Editing screens.** Strapi keeps labels, help text and list titles in its database, not in the schema files,
so `cms/src/bootstrap/admin-layout.ts` sets them on every boot: field labels, a help line under the fields that
need one, repeatable items listed by their title instead of "#1, #2", and the Subscriber list sorted newest
first. The admin also has the NŌTA logo (`cms/src/admin/app.tsx`).

**Preview.** "Open preview" in the content manager opens the frontend's `/api/preview`, which checks
`PREVIEW_SECRET` and turns on Next's draft mode, so the page shows the unpublished draft (with a red bar to exit).

The original site uses a different image crop on almost every breakpoint, so I made a
`shared.responsive-image` component with a slot per screen size. Only desktop is required, the rest fall back
to the next size up.

**Publishing without a deploy.** The page is statically generated. In `cms/src/index.ts` I added a lifecycle
hook that calls the frontend's `/api/revalidate` (with a shared `REVALIDATE_SECRET`) whenever Global or the
home page is published/unpublished or a media file changes, and that clears the cached page. Saving a draft
doesn't call it, the live page hasn't changed then. I did it in code instead of a Strapi webhook so there's
nothing to configure in the admin after deploying. There's also a 5 minute revalidate in case the call fails.

**Media.** I kept Strapi's local upload provider and put `/app/public/uploads` on a Railway volume, so uploads
are still there after a redeploy.

**Form.** The "Stay ahead" popup posts to `/api/subscribe` on the Next side, which validates with zod and has a
honeypot, a same-origin check and a small rate limit. That forwards to a custom Strapi route that checks
`SUBSCRIBE_SECRET`. I didn't want the subscriber collection open on the public API, so it isn't. Duplicate
emails only get saved once.

**Animations.** On desktop it's GSAP ScrollTrigger + Lenis. I pulled the scroll timings from the original
site's animation config into `frontend/lib/motion/motion.json` so the scenes line up with the original. Under
992px the original switches to stacked sections and sliders, so mine does too. If reduced motion is on I keep
the scroll-scrubbed scenes (some content only shows through them) but drop the smoothing and the other
animations.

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
npm run dev
```

Checks (both apps): `npm run lint` (frontend), `npm run typecheck`, `npm test`. GitHub Actions runs the same
plus a production build on every push (`.github/workflows/ci.yml`).

## Deploying to Railway

It's one Railway project with three services: Postgres, cms and frontend. Both apps have a Dockerfile and a
`railway.json`.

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
     | `PUBLIC_URL` | `https://<cms domain>` |
     | `FRONTEND_URL` | `https://<frontend domain>` |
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
     | `NEXT_PUBLIC_STRAPI_URL` | `https://<cms domain>` (images, and what `next build` fetches through) |
     | `NEXT_PUBLIC_SITE_URL` | `https://<frontend domain>` |
     | `REVALIDATE_SECRET` | same as the cms |
     | `SUBSCRIBE_SECRET` | same as the cms |
     | `PREVIEW_SECRET` | same as the cms |

5. Once the frontend has its domain, set `FRONTEND_URL` on the cms.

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
