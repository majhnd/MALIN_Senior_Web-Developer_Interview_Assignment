import 'server-only';
import { timingSafeEqual } from 'node:crypto';

// constant-time compare so the response time doesn't leak how much of the secret was right
export function secretMatches(given: string | null | undefined, expected: string | undefined): boolean {
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
