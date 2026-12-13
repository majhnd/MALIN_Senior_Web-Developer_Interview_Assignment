#!/usr/bin/env node
// Seeds the global settings, the home page and the media library.
//   npm run seed            creates whichever of the two doesn't exist yet
//   npm run seed -- --force overwrites both from seed-data.json
// Files already in the media library (same name) are reused.
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { compileStrapi, createStrapi } = require('@strapi/strapi');

const DOCS = { global: 'api::global.global', homePage: 'api::home-page.home-page' };
const ASSET_ORIGIN = process.env.SEED_ASSET_ORIGIN || 'https://nota.uprock.pro';
const CACHE_DIR = path.join(__dirname, '..', '.seed-cache');
const LOCAL_DIR = path.join(__dirname, 'seed-assets');
const force = process.argv.includes('--force');

const MIME = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.json': 'application/json',
};

// library_image-14686-symbol-x-nota_scene_6_img_01.jpg -> nota_scene_6_img_01.jpg
function friendlyName(ref) {
  const base = path.basename(ref.replace(/^@(local:)?/, ''));
  const stripped = base.replace(/^library_image-\d+-symbol-[a-z0-9]+-/, '');
  if (/^[0-9a-f]{32}_1920\.mp4$/.test(stripped)) return `nota-video-${stripped.slice(0, 6)}.mp4`;
  if (stripped === '0_refinedcover_03_09.json') return 'nota-hero-pen.lottie.json';
  // two folders have the same file names
  const lib = base.match(/^library_image-\d+-symbol-([a-z0-9]+)-/);
  return lib ? `${lib[1].slice(0, 4)}-${stripped}` : stripped;
}

async function fetchToCache(ref) {
  if (ref.startsWith('@local:')) return path.join(LOCAL_DIR, ref.slice('@local:'.length));
  const urlPath = ref.slice(1);
  const file = path.join(CACHE_DIR, crypto.createHash('sha1').update(urlPath).digest('hex') + path.extname(urlPath));
  if (fs.existsSync(file)) return file;
  const res = await fetch(ASSET_ORIGIN + urlPath, { headers: { 'user-agent': 'nota-seed/1.0' } });
  if (!res.ok) throw new Error(`Download failed ${res.status}: ${urlPath}`);
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

function createUploader(strapi) {
  const memo = new Map();
  return async function upload(ref, alt) {
    if (memo.has(ref)) return memo.get(ref);
    const name = friendlyName(ref);
    const existing = await strapi.db.query('plugin::upload.file').findOne({ where: { name } });
    if (existing) {
      memo.set(ref, existing.id);
      return existing.id;
    }
    const filepath = await fetchToCache(ref);
    const ext = path.extname(name).toLowerCase();
    const [file] = await strapi.plugin('upload').service('upload').upload({
      data: { fileInfo: { name, alternativeText: alt || null, caption: null } },
      files: { filepath, originalFilename: name, mimetype: MIME[ext] || 'application/octet-stream', size: fs.statSync(filepath).size },
    });
    strapi.log.info(`[seed] uploaded ${name}`);
    memo.set(ref, file.id);
    return file.id;
  };
}

// swap every "@..." ref for an uploaded file id
async function resolveMedia(value, upload, alt) {
  if (typeof value === 'string' && /^@(\/|local:)/.test(value)) return upload(value, alt);
  if (Array.isArray(value)) {
    const out = [];
    for (const v of value) out.push(await resolveMedia(v, upload, alt));
    return out;
  }
  if (value && typeof value === 'object') {
    const out = {};
    const ownAlt = typeof value.alt === 'string' ? value.alt : alt;
    for (const [k, v] of Object.entries(value)) {
      if (k === '$comment') continue;
      out[k] = await resolveMedia(v, upload, ownAlt);
    }
    return out;
  }
  return value;
}

async function main() {
  const appContext = await compileStrapi();
  const strapi = await createStrapi(appContext).load();
  strapi.log.level = 'info';

  try {
    const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'seed-data.json'), 'utf8'));
    const upload = createUploader(strapi);

    for (const [key, uid] of Object.entries(DOCS)) {
      const existing = await strapi.documents(uid).findFirst({ status: 'draft' });
      if (existing && !force) {
        strapi.log.info(`[seed] ${key} already exists, skipped (use --force to overwrite)`);
        continue;
      }
      const data = await resolveMedia(raw[key], upload);
      const doc = existing
        ? await strapi.documents(uid).update({ documentId: existing.documentId, data })
        : await strapi.documents(uid).create({ data });
      await strapi.documents(uid).publish({ documentId: doc.documentId });
      strapi.log.info(`[seed] ${key} ${existing ? 'overwritten' : 'created'} and published`);
    }
  } finally {
    await strapi.destroy();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
