# Senior_Web-Developer_Interview_Assignment_MALIN

Rebuild of the NŌTA landing page (https://nota.uprock.pro/) for the interview assignment.
All the content on the page (text, images, links, price, nav, SEO) comes from Strapi.

Live site: _todo, add after deploy_
CMS: _todo_ (`/admin`)

- `frontend/` - Next.js 15, app router, TypeScript. Page is statically generated and revalidated on publish.
- `cms/` - Strapi 5. Home page content + the "Stay ahead" signups.

## How it works

- **Content**: one `home-page` single type. `seo`, `header`, `preloader`, `signupPopup`, `footer` are components,
  and the sections are a dynamic zone (hero, specs, audience, paper scenes, inside the box, details, colours).
  Lists like spec rows, cards, slides and nav links are repeatable components. Images use a
  `shared.responsive-image` component with a crop per breakpoint, because the original site swaps crops a lot.
- **Publishing**: `cms/src/index.ts` has a lifecycle hook that calls the frontend's `/api/revalidate`
  (with `REVALIDATE_SECRET`) when the home page or a media file changes. That clears the cached page. There's
  also a 5 min revalidate as a fallback.
- **Media**: local upload provider, `/app/public/uploads` is a Railway volume so files survive redeploys.
- **Form**: the browser posts to `/api/subscribe` on the Next side (zod, honeypot, same-origin check, small rate
  limit). That forwards to a custom Strapi route that checks `SUBSCRIBE_SECRET`. The subscriber collection isn't
  exposed on the public API and duplicate emails aren't saved twice.
- **Animations**: GSAP ScrollTrigger + Lenis on desktop. The scroll timings are taken from the original site's
  animation config (`frontend/lib/motion/motion.json`). Below 992px it switches to the stacked/slider layouts like
  the original does. With reduced motion on, only the scroll-scrubbed stuff stays.

## Running locally

Node 20-24.

```bash
cd cms
cp .env.example .env        # fill in the secrets
npm install
npm run develop             # create an admin user at http://localhost:1337/admin
npm run seed                # loads the content + media (skips if the home page already exists)

cd frontend
cp .env.example .env.local  # REVALIDATE_SECRET / SUBSCRIBE_SECRET need to match the cms
npm install
npm run dev
```

## Deploying on Railway

One project, three services: Postgres, cms, frontend. Both apps have a Dockerfile and a `railway.json`.

1. New project -> Deploy from GitHub repo -> this repo.
2. Add a PostgreSQL database.
3. **cms** service
   - Root directory `cms`, config file `/cms/railway.json`
   - Add a volume mounted at `/app/public/uploads`
   - Generate a domain (port 1337)
   - Variables (`openssl rand -base64 32` for the secrets):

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

   First boot runs the seed, then starts Strapi. Go to `/admin` and create the admin user.
4. **frontend** service
   - Root directory `frontend`, config file `/frontend/railway.json`, generate a domain (port 3000)
   - Variables:

     | Variable | Value |
     | --- | --- |
     | `STRAPI_URL` | `https://<cms domain>` (used at build time too) |
     | `NEXT_PUBLIC_STRAPI_URL` | `https://<cms domain>` |
     | `NEXT_PUBLIC_SITE_URL` | `https://<frontend domain>` |
     | `REVALIDATE_SECRET` | same as cms |
     | `SUBSCRIBE_SECRET` | same as cms |

5. Set `FRONTEND_URL` on the cms once the frontend has a domain.

To check: change a heading in Strapi and publish, reload the site. Submit the form and it shows up under
Subscriber. Redeploy the cms and the images are still there.

## Editing content

Content Manager -> Home page. Change things, hit Publish, and the site updates within a few seconds.

- Header: logo, nav links (label + section anchor), order button (label, product, price, currency)
- Sections: in page order, each has an anchor id the nav uses. Lists can be reordered by dragging.
- Images: one crop per screen size. Only desktop is required, the others fall back to the next size up.
  Alt text is set on the image in the media library.
- Signup popup: all the copy including the error/success messages
- SEO: title, description, keywords, share image, canonical, indexing on/off
- Signups are under Collection types -> Subscriber

## npm audit

Some transitive deps are pinned with `overrides` in both package.json files (tar, glob, minimatch, koa-body,
@hono/node-server, css-what in the cms, postcss in the frontend). Frontend audit is clean.

The cms still shows warnings for two things I can't fix without breaking Strapi:
- `react-router` v6 - Strapi's admin is built on it and the fixes are only in v7. Admin-only, not the public site.
- `zod` 3 under `koa-session` - koa-session still uses the zod 3 API (tried forcing zod 4, the build breaks).
  It only validates its own config.
- plus `glob` 7 under `broadcast-channel` (react-query 3 in users-permissions), not used on the server.

All the other Strapi packages in the report are just flagged because they depend on those.
