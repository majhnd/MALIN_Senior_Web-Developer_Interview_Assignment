import { describe, expect, it } from 'vitest';
import { normaliseEmail } from './email';

describe('normaliseEmail', () => {
  it('trims and lowercases', () => {
    expect(normaliseEmail('  Me@Example.COM ')).toBe('me@example.com');
  });

  it('rejects things that are not emails', () => {
    for (const bad of ['', 'me', 'me@', 'me@host', 'me@host.c', 'a b@c.co', 42, null, undefined]) {
      expect(normaliseEmail(bad)).toBeNull();
    }
  });

  it('rejects anything longer than 254 characters', () => {
    expect(normaliseEmail(`${'a'.repeat(250)}@b.co`)).toBeNull();
  });
});
