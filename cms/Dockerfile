# uploads go to a railway volume mounted at /app/public/uploads
FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
# postinstall needs this before npm ci
COPY scripts/patch-koa-session.js scripts/
RUN npm ci --include=dev
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app ./
RUN mkdir -p public/uploads .seed-cache
# no USER node here, the railway volume is owned by root
EXPOSE 1337
# seed is a no-op once the home page exists
CMD ["sh", "-c", "npm run seed && npm run start"]
