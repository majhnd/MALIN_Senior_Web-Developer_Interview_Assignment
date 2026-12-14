import { describe, expect, it } from 'vitest';
import { absolutizeMedia, MEDIA_URL, resolveNavLinks, strapiBaseUrl } from './strapi';
import { home } from '@/test/fixtures';

describe('strapiBaseUrl', () => {
  const env = { STRAPI_URL: 'http://cms.railway.internal:1337', NEXT_PUBLIC_STRAPI_URL: 'https://cms.example.com/' };

  it('uses the private url at runtime', () => {
    expect(strapiBaseUrl(env)).toBe('http://cms.railway.internal:1337');
  });

  it('uses the public url during next build', () => {
    expect(strapiBaseUrl({ ...env, NEXT_PHASE: 'phase-production-build' })).toBe('https://cms.example.com');
  });

  it('falls back to localhost', () => {
    expect(strapiBaseUrl({})).toBe('http://localhost:1337');
  });
});

describe('absolutizeMedia', () => {
  it('prefixes relative media urls, deep inside the tree', () => {
    const out = absolutizeMedia({ a: [{ img: { url: '/uploads/x.png', mime: 'image/png' } }] });
    expect(out.a[0].img.url).toBe(`${MEDIA_URL}/uploads/x.png`);
  });

  it('leaves absolute urls and non-media objects alone', () => {
    const input = { img: { url: 'https://cdn.test/x.png', mime: 'image/png' }, link: { url: '/about' } };
    expect(absolutizeMedia(input)).toEqual(input);
  });
});

describe('resolveNavLinks', () => {
  it('swaps the section for its anchor id', () => {
    const links = resolveNavLinks([{ label: 'Specs', section: 'specifications' }], home());
    expect(links).toEqual([{ label: 'Specs', anchor: 'specifications' }]);
  });

  it('drops links to sections that are empty', () => {
    expect(resolveNavLinks([{ label: 'Hero', section: 'hero' }], home())).toEqual([]);
  });
});
