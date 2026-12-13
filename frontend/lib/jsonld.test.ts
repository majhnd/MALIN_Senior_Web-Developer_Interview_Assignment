import { describe, expect, it } from 'vitest';
import { buildJsonLd } from './jsonld';
import { site } from '@/test/fixtures';

describe('buildJsonLd', () => {
  const graph = buildJsonLd(site())['@graph'] as Record<string, unknown>[];
  const byType = (t: string) => graph.find((n) => n['@type'] === t)!;

  it('describes the pen as a product with a two-decimal price', () => {
    const product = byType('Product');
    expect(product.name).toBe('Nota One');
    expect(product.offers).toMatchObject({ price: '300.00', priceCurrency: 'USD' });
    expect(product.image).toEqual(['https://cms.test/og.png', 'https://cms.test/black.png']);
  });

  it('takes the organisation name from the copyright line', () => {
    expect(byType('Organization').name).toBe('NŌTA Team');
  });

  it('leaves the product out when there is no order button', () => {
    const s = site();
    s.global.header.orderButton = null;
    const types = (buildJsonLd(s)['@graph'] as { '@type': string }[]).map((n) => n['@type']);
    expect(types).toEqual(['WebSite', 'Organization']);
  });
});
