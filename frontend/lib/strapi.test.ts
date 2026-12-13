import { describe, expect, it } from 'vitest';
import { absolutizeMedia, MEDIA_URL, resolveNavLinks } from './strapi';
import { home } from '@/test/fixtures';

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
