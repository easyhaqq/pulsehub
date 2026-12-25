import { createHmac, timingSafeEqual } from 'crypto';
import { requireEnv } from './env';

export const SESSION_MAX_AGE_MS = 8 * 60 * 60 * 1000; // 8 hours

const secret = requireEnv('COOKIE_SECRET');
if (secret.length < 32) throw new Error('COOKIE_SECRET must be at least 32 characters.');

const sign = (data: string) => createHmac('sha256', secret).update(data).digest();

// Token format: base64url(JSON) + "." + base64url(HMAC-SHA256 signature)
export function createSession(userId: number, username: string): string {
  const data = Buffer.from(
    JSON.stringify({ userId, username, expires: Date.now() + SESSION_MAX_AGE_MS })
  ).toString('base64url');
  return `${data}.${sign(data).toString('base64url')}`;
}

// Returns the user, or null if the token was changed, forged or has expired.
export function readSession(token: unknown): { userId: number; username: string } | null {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const given = Buffer.from(parts[1], 'base64url');
  const expected = sign(parts[0]);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;

  const { userId, username, expires } = JSON.parse(Buffer.from(parts[0], 'base64url').toString());
  if (Date.now() > expires) return null;
  return { userId, username };
}
