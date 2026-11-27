import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

// Render / Neon remote Postgres needs SSL. Local Postgres usually does not.
const url = process.env.DATABASE_URL || '';
const remote = /render\.com|neon\.tech|sslmode=require/i.test(url);
const pool = new pg.Pool({
  connectionString: url,
  ...(remote ? { ssl: { rejectUnauthorized: false } } : {}),
});

const adapter = new PrismaPg(pool);
export const prisma = new PrismaClient({ adapter });
