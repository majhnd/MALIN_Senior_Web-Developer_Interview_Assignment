// kept out of the controller so it can be tested on its own
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// trimmed + lowercased email, or null when it isn't one
export function normaliseEmail(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const email = value.trim().toLowerCase();
  return email.length > 0 && email.length <= 254 && EMAIL.test(email) ? email : null;
}
