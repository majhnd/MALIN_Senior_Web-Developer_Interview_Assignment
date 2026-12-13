import { describe, expect, it } from 'vitest';
import { formatPrice } from './format';
import { el } from './el';
import { secretMatches } from './secret';

describe('formatPrice', () => {
  it('drops decimals for whole numbers', () => expect(formatPrice(300)).toBe('$300'));
  it('keeps two decimals otherwise', () => expect(formatPrice('19.5', '€')).toBe('€19.50'));
});

describe('el', () => {
  it('leaves the first one unnumbered', () => expect(el('card', 1)).toBe('card'));
  it('numbers the rest', () => expect(el('card', 3)).toBe('card-3'));
});

describe('secretMatches', () => {
  it('needs both values', () => {
    expect(secretMatches('abc', undefined)).toBe(false);
    expect(secretMatches(null, 'abc')).toBe(false);
  });
  it('compares exactly', () => {
    expect(secretMatches('abc', 'abc')).toBe(true);
    expect(secretMatches('abd', 'abc')).toBe(false);
    expect(secretMatches('abcd', 'abc')).toBe(false);
  });
});
