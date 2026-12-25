import bcrypt from 'bcrypt';
import { pool } from '../db/pool';
import { requireEnv } from '../env';

async function seed() {
  const password = requireEnv('ADMIN_PASSWORD');
  if (password.length < 12) throw new Error('ADMIN_PASSWORD must be at least 12 characters.');
  const hash = await bcrypt.hash(password, 12);

  await pool.query(
    `INSERT INTO users (username, password_hash) VALUES ($1, $2)
     ON CONFLICT (username) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
    ['admin', hash]
  );

  console.log('✅ Admin user seeded: admin');
  await pool.end();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});