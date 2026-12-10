import pg from 'pg';

const { Pool } = pg;

export const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || 'postgresql://localhost:5432/homebless',
});

export function query(text, params) {
  return pool.query(text, params);
}
