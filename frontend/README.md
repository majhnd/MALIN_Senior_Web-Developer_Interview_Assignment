# frontend

Next.js app for the NŌTA page. Content comes from the Strapi app in `../cms`.

```bash
cp .env.example .env.local
npm install
npm run dev      # needs strapi running on :1337
npm run build    # strapi should be up for this too, the page is prerendered
```
