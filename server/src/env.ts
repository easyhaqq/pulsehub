import 'dotenv/config';

// Reads a required setting from server/.env and stops with a clear message if it is missing.
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name}. Copy server/.env.example to server/.env and fill it in.`);
  }
  return value;
}
