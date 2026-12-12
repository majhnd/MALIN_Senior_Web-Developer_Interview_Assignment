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

**Content model.** I made one `home-page` single type. The bits that only appear once (`seo`, `header`,
`preloader`, `signupPopup`, `footer`) are components, and the page sections are a dynamic zone: hero, specs,
who it's for, paper scenes, inside the box, details and colours. Anything that's a list (spec rows, cards,
slides, nav links, team names) is a repeatable component, so an editor can add/remove/reorder them without
touching rich text.

The original site uses a different image crop on almost every breakpoint, so I made a
`shared.responsive-image` component with a slot per screen size. Only desktop is required, the rest fall back
to the next size up.

**Publishing without a deploy.** The page is statically generated. In `cms/src/index.ts` I added a lifecycle
hook that calls the frontend's `/api/revalidate` (with a shared `REVALIDATE_SECRET`) whenever the home page or
a media file changes, and that clears the cached page. I did it in code instead of a Strapi webhook so there's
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

You need Node 20-24.

```bash
cd cms
cp .env.example .env        # fill in the secrets
npm install
npm run develop             # make an admin user at http://localhost:1337/admin
npm run seed                # loads all the content + media (does nothing if the home page exists)

cd frontend
cp .env.example .env.local  # REVALIDATE_SECRET and SUBSCRIBE_SECRET have to match the cms
npm install
npm run dev
```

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
     | `DATABASE_CLIENT` | `postgres` |
     | `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` |
     | `APP_KEYS` | 4 random values, comma separated |
     | `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY` | random |
     | `PUBLIC_URL` | `https://<cms domain>` |
     | `FRONTEND_URL` | `https://<frontend domain>` |
     | `REVALIDATE_SECRET` | random, same on the frontend |
     | `SUBSCRIBE_SECRET` | random, same on the frontend |

   On the first boot it runs the seed and then starts Strapi. Then go to `/admin` and create the admin user.
4. Set up the **frontend** service:
   - Root directory `frontend`, config file `/frontend/railway.json`, generate a domain (port 3000)
   - Variables:

     | Variable | Value |
     | --- | --- |
     | `STRAPI_URL` | `https://<cms domain>` (also used during the build) |
     | `NEXT_PUBLIC_STRAPI_URL` | `https://<cms domain>` |
     | `NEXT_PUBLIC_SITE_URL` | `https://<frontend domain>` |
     | `REVALIDATE_SECRET` | same as the cms |
     | `SUBSCRIBE_SECRET` | same as the cms |

5. Once the frontend has its domain, set `FRONTEND_URL` on the cms.

To check it's all working: change a heading in Strapi, publish, reload the site. Submit the form and it should
show up under Subscriber. Redeploy the cms and the images should still load.

## Editing the content

Everything is under Content Manager -> Home page. Change what you need and hit Publish, the site picks it up
within a few seconds.

- Header: logo, nav links (label + which section it scrolls to), order button (label, product, price, currency)
- Sections: they're in page order and each one has an anchor id that the nav uses. Lists can be dragged to reorder.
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
