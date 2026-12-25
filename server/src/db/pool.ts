import { Pool } from 'pg';
import { requireEnv } from '../env';

export const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'pulsehub',
  user: process.env.DB_USER || 'postgres',
  password: requireEnv('DB_PASSWORD'),
  max: 10,
  idleTimeoutMillis: 30000,
});

pool.on('error', (err) => {
  console.error('Unexpected DB error:', err);
  process.exit(-1);
});