import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const testimonials = [
  {
    name: 'Sebit Oburack',
    country: 'Kakuma, Kenya',
    role: 'The Mentor Gap',
    quote: "There are people from Kakuma who got scholarships and are now studying abroad. But they are hard to reach. You message them on Facebook and they don't reply, or they reply weeks later when the deadline has already passed. I don't blame them — they are busy with their own studies. But it means most of us are figuring out applications alone, making mistakes nobody corrects.",
    photoUrl: '/testimonials/sebit-oburack.jfif',
    isSample: false,
    orderIndex: 0,
    isPublished: true,
  },
  {
    name: 'Butrus Ibrahim',
    country: 'Kakuma, Kenya',
    role: 'The Preparation Gap',
    quote: "I had good grades, but I didn't know how to write a personal statement. I had never used Common App. I didn't know what a 'financial need statement' was. I applied to three scholarships and was rejected from all of them — not because I wasn't capable, but because I didn't know how to present myself. If someone had shown me how, even once, things might have been different.",
    photoUrl: '/testimonials/butrus-ibrahim.jpeg',
    isSample: false,
    orderIndex: 1,
    isPublished: true,
  },
];

await prisma.testimonial.deleteMany({});
await prisma.testimonial.createMany({ data: testimonials });

const elimisha = await prisma.scholarship.findMany({
  where: {
    OR: [
      { name: { contains: 'Elimisha', mode: 'insensitive' } },
      { orgName: { contains: 'Elimisha', mode: 'insensitive' } },
      { slug: { contains: 'elimisha', mode: 'insensitive' } },
    ],
  },
  select: { id: true, slug: true, name: true, orgName: true },
});
console.log('testimonials', await prisma.testimonial.findMany({ select: { name: true, role: true, photoUrl: true } }));
console.log('elimisha scholarships', elimisha);
await prisma.$disconnect();
