# Senior_Web-Developer_Interview_Assignment_MALIN

Rebuild of https://nota.uprock.pro/ for the interview assignment.

- `frontend/` - Next.js 15 (app router, TS)
- `cms/` - Strapi 5

## Running it

```bash
cd cms
cp .env.example .env
npm install
npm run develop     # http://localhost:1337/admin

cd frontend
cp .env.example .env.local
npm install
npm run dev         # http://localhost:3000
```
