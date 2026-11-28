import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const url = process.env.DATABASE_URL || '';

// Render External URLs (*.render.com) need SSL.
// Render Internal URLs (host like dpg-xxxx-a) usually do not.
const isLocal = /localhost|127\.0\.0\.1/i.test(url);
const needsSsl = !isLocal && (/render\.com|neon\.tech|sslmode=require|amazonaws\.com/i.test(url));

const pool = new pg.Pool({
  connectionString: url || undefined,
  connectionTimeoutMillis: 15_000,
  ...(needsSsl ? { ssl: { rejectUnauthorized: false } } : {}),
});

const adapter = new PrismaPg(pool);
export const prisma = new PrismaClient({ adapter });
