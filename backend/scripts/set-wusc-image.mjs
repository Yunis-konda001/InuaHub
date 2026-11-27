import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const imageUrl = '/scholarships/wusc.png';

const matches = await prisma.scholarship.findMany({
  where: {
    OR: [
      { name: { contains: 'WUSC', mode: 'insensitive' } },
      { orgName: { contains: 'WUSC', mode: 'insensitive' } },
      { slug: { contains: 'wusc', mode: 'insensitive' } },
    ],
  },
  select: { id: true, slug: true, name: true, orgName: true, imageUrl: true },
});

if (!matches.length) {
  console.log('No WUSC scholarship found. Listing recent scholarships:');
  console.log(await prisma.scholarship.findMany({ take: 20, orderBy: { createdAt: 'desc' }, select: { slug: true, name: true, orgName: true } }));
  await prisma.$disconnect();
  process.exit(1);
}

const updated = await prisma.scholarship.updateMany({
  where: { id: { in: matches.map((m) => m.id) } },
  data: { imageUrl },
});

console.log('Updated', updated.count, 'scholarship(s):');
for (const m of matches) console.log(`- ${m.name} (${m.slug}) → ${imageUrl}`);
await prisma.$disconnect();
