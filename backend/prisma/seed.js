// Seeds courses, lessons, quizzes, badges and scholarships. Safe to run more than once.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import bcrypt from 'bcrypt';
import 'dotenv/config';
import pg from 'pg';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

// Longer timeouts + IPv4 help when seeding a remote DB (e.g. Render) from a laptop.
const remote = /render\.com|sslmode=require/i.test(process.env.DATABASE_URL || '');
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 120_000,
  idleTimeoutMillis: 60_000,
  max: 2,
  ...(remote ? { ssl: { rejectUnauthorized: false }, family: 4 } : {}),
});
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });
const here = dirname(fileURLToPath(import.meta.url));
const load = (f) => JSON.parse(readFileSync(join(here, '..', 'seed', f), 'utf8'));

function placeholderContent(title, summary) {
  return `<p>In this lesson you will learn about <strong>${summary.charAt(0).toLowerCase() + summary.slice(1)}</strong>.</p>
<p><em>Full lesson content for “${title}” is being written. Admins can add it from the Admin Dashboard.</em></p>`;
}

async function seedCourses() {
  const courses = load('courses.json');
  const keep = courses.map((c) => c.slug);
  await prisma.course.deleteMany({ where: { slug: { notIn: keep } } });
  for (const [ci, c] of courses.entries()) {
    const course = await prisma.course.upsert({
      where: { slug: c.slug },
      update: { title: c.title, description: c.description, level: c.level, track: c.track, category: c.category, skills: c.skills ?? [], orderIndex: ci },
      create: { slug: c.slug, title: c.title, description: c.description, level: c.level, track: c.track, category: c.category, skills: c.skills ?? [], orderIndex: ci },
    });
    for (const [li, l] of c.lessons.entries()) {
      const data = { title: l.title, summary: l.summary, contentHtml: l.content ?? placeholderContent(l.title, l.summary) };
      const lesson = await prisma.lesson.upsert({
        where: { courseId_orderIndex: { courseId: course.id, orderIndex: li } },
        update: data,
        create: { ...data, courseId: course.id, orderIndex: li },
      });
      if (l.quiz) {
        await prisma.quiz.deleteMany({ where: { lessonId: lesson.id } });
        await prisma.quiz.createMany({
          data: l.quiz.map((q, qi) => ({
            lessonId: lesson.id, question: q.question, options: q.options,
            correctAnswer: q.answer, correctAnswers: [q.answer], explanation: q.explanation, orderIndex: qi,
          })),
        });
      }
    }
  }
  console.log(`✓ ${courses.length} courses, ${courses.reduce((n, c) => n + c.lessons.length, 0)} lessons`);
}

async function seedBadges() {
  const badges = load('badges.json');
  for (const b of badges) {
    await prisma.badge.upsert({ where: { key: b.key }, update: b, create: b });
  }
  console.log(`✓ ${badges.length} badges`);
}

async function seedScholarships() {
  const list = load('scholarships.json');
  const keep = list.map((s) => s.slug);
  await prisma.scholarship.deleteMany({ where: { slug: { notIn: keep } } });
  for (const s of list) {
    const data = { ...s, deadline: s.deadline ? new Date(s.deadline) : null };
    const row = await prisma.scholarship.upsert({ where: { slug: s.slug }, update: data, create: data });
    // Seeded scholarships count as already announced (no "new scholarship" alert emails for them).
    await prisma.sentReminder.upsert({ where: { key: `alert:scholarship:${row.id}` }, update: {}, create: { key: `alert:scholarship:${row.id}` } });
  }
  console.log(`✓ ${list.length} scholarships`);
}

// University directory (S6 results page). SAMPLE data: entry requirements must be checked against each
// institution's official page and confirmed in Admin → Universities (that marks them as real data).
// Universities are added once by slug; programmes only when the university has none (admin edits are never overwritten).
// Scholarship finder: news feeds suggested to follow (Admin → Scholarships → Find new scholarships).
// Added once; admins can switch any of them off, delete them or add others. Every lead is reviewed before it is published.
async function seedLeadSources() {
  const feeds = [
    ['Opportunities for Africans (scholarships)', 'https://www.opportunitiesforafricans.com/category/scholarships/feed/'],
    ['Scholarships for Africans', 'https://scholarshipsforafricans.com/feed/'],
    ['Scholars4Dev', 'https://www.scholars4dev.com/feed/'],
  ];
  if ((await prisma.leadSource.count()) > 0) return console.log('• scholarship feeds: already set, skipped');
  for (const [name, url] of feeds) await prisma.leadSource.create({ data: { name, url } });
  console.log(`✓ ${feeds.length} scholarship news feeds to follow`);
}

async function seedUniversities() {
  const list = load('universities.json');
  for (const { programmes, ...u } of list) {
    const row = await prisma.university.upsert({ where: { slug: u.slug }, update: {}, create: u });
    if (!(await prisma.programme.count({ where: { universityId: row.id } }))) {
      await prisma.programme.createMany({ data: programmes.map((p) => ({ ...p, universityId: row.id })) });
    }
  }
  console.log(`✓ ${list.length} universities (sample requirements: confirm them in Admin → Universities)`);
}

async function seedHomeContent() {
  const home = load('home.json');
  // Posts are updated by slug. Other content is only inserted into empty tables,
  // so anything you add or edit yourself (e.g. in Prisma Studio) is never overwritten.
  for (const p of home.posts) {
    const row = await prisma.post.upsert({ where: { slug: p.slug }, update: p, create: p });
    await prisma.sentReminder.upsert({ where: { key: `alert:post:${row.id}` }, update: {}, create: { key: `alert:post:${row.id}` } });
  }
  const fill = async (model, rows, label) => {
    if ((await prisma[model].count()) > 0) return console.log(`• ${label}: already has content, skipped`);
    await prisma[model].createMany({ data: rows.map((r, i) => ({ ...r, orderIndex: i })) });
    console.log(`✓ ${rows.length} ${label}`);
  };
  await fill('tip', home.tips, 'tips');
  await fill('faqItem', home.faq, 'FAQ items');
  // Questions added after launch: inserted once (matched by question), so existing websites get them too.
  let newFaq = 0;
  for (const f of home.faqAdditions || []) {
    if (await prisma.faqItem.findFirst({ where: { question: f.question } })) continue;
    const last = await prisma.faqItem.aggregate({ _max: { orderIndex: true } });
    await prisma.faqItem.create({ data: { ...f, orderIndex: (last._max.orderIndex ?? -1) + 1 } });
    newFaq += 1;
  }
  if (newFaq) console.log(`✓ ${newFaq} new FAQ items`);
  // Team: always replace with the current co-founders from home.json (so reseed updates the live site).
  await prisma.teamMember.deleteMany({});
  await prisma.teamMember.createMany({
    data: home.team.map((r, i) => ({ ...r, orderIndex: i, isPublished: true })),
  });
  console.log(`✓ ${home.team.length} team members (Kumi Yunis, Auxilio Onorio)`);
  // Testimonials: always replace with current stories from home.json.
  await prisma.testimonial.deleteMany({});
  await prisma.testimonial.createMany({
    data: home.testimonials.map((r, i) => ({ ...r, orderIndex: i, isPublished: true })),
  });
  console.log(`✓ ${home.testimonials.length} testimonials`);
  // Partners: only Elimisha Kakuma (and any others listed in home.json). Old logos are removed.
  await prisma.partner.deleteMany({});
  await prisma.partner.createMany({
    data: home.partnerOrganisations.map((org, i) => ({
      name: org.name,
      description: org.description || null,
      kind: org.kind || 'partner',
      websiteUrl: org.websiteUrl || null,
      logoUrl: org.logoUrl || null,
      orderIndex: i,
      isPublished: org.isPublished !== false,
      isSample: false,
    })),
  });
  console.log(`✓ ${home.partnerOrganisations.length} partner(s) published`);
  console.log(`✓ ${home.posts.length} news & guides`);
}

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@inuka.app';
  const password = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123';
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      firstName: 'InuaHub', lastName: 'Admin', email, role: 'admin', isVerified: true,
      passwordHash: await bcrypt.hash(password, 12),
    },
  });
  console.log(`✓ admin account: ${email}`);
}

// Test student account (development only), so all three dashboards can be tried.
async function seedTestStudent() {
  if (process.env.NODE_ENV === 'production') return;
  const email = process.env.SEED_STUDENT_EMAIL || 'student@inuka.app';
  const password = process.env.SEED_STUDENT_PASSWORD || 'ChangeMe123';
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      firstName: 'Test', lastName: 'Student', email, role: 'student', isVerified: true,
      countryOrigin: 'South Sudan', countryResidence: 'Kenya', refugeeStatus: 'yes', educationLevel: 'S6', language: 'English', age: 19,
      passwordHash: await bcrypt.hash(password, 12),
    },
  });
  console.log(`✓ test student account: ${email} (development only)`);
}

// A test mentor account so the mentor dashboard can be tried in development.
// Skipped when NODE_ENV=production. Real mentors will apply through the website (Phase 2).
async function seedTestMentor() {
  if (process.env.NODE_ENV === 'production') return;
  const email = process.env.SEED_MENTOR_EMAIL || 'mentor@inuka.app';
  const password = process.env.SEED_MENTOR_PASSWORD || 'ChangeMe123';
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      firstName: 'Test', lastName: 'Mentor', email, role: 'mentor', isVerified: true,
      passwordHash: await bcrypt.hash(password, 12),
    },
  });
  // Weekly hours (UTC): Monday–Friday 07:00–10:00 and 12:00–16:00, Saturday 08:00–11:00 (10:00… in Nairobi / Kakuma time).
  const hours = [1, 2, 3, 4, 5].flatMap((d) => [{ dayOfWeek: d, startTime: '07:00', endTime: '10:00' }, { dayOfWeek: d, startTime: '12:00', endTime: '16:00' }])
    .concat([{ dayOfWeek: 6, startTime: '08:00', endTime: '11:00' }]);
  const existing = await prisma.mentor.findUnique({ where: { userId: user.id }, include: { _count: { select: { slots: true } } } });
  if (existing && existing._count.slots <= 2) { // older test data had only two 1-hour slots a week
    await prisma.mentorSlot.deleteMany({ where: { mentorId: existing.id } });
    await prisma.mentorSlot.createMany({ data: hours.map((h) => ({ ...h, mentorId: existing.id })) });
  }
  await prisma.mentor.upsert({
    where: { userId: user.id },
    update: {
      expertise: ['Scholarship applications', 'Personal statement / essays', 'Document preparation'],
      pathways: ['WUSC Student Refugee Program', 'Kenyan university & TVET admissions'],
    },
    create: {
      userId: user.id,
      title: 'WUSC scholar · essay & applications',
      org: 'WUSC',
      bio: 'I left Kakuma through WUSC. I help students with personal statements, document checklists and application timelines for WUSC and similar programmes.',
      expertise: ['Scholarship applications', 'Personal statement / essays', 'Document preparation'],
      pathways: ['WUSC Student Refugee Program', 'Kenyan university & TVET admissions'],
      languages: ['English', 'Kiswahili'],
      isApproved: true,
      slots: { create: hours },
    },
  });
  console.log(`✓ test mentor account: ${email} (development only)`);
}

// Extra Kakuma scholarship mentors for the directory demo (development only).
async function seedKakumaMentors() {
  if (process.env.NODE_ENV === 'production') return;
  const hours = [1, 2, 3, 4, 5].flatMap((d) => [{ dayOfWeek: d, startTime: '14:00', endTime: '17:00' }]);
  const mentors = [
    {
      email: 'dafi.mentor@inuka.app',
      firstName: 'Amina', lastName: 'Hassan',
      title: 'DAFI scholar · interviews & essays',
      org: 'DAFI',
      bio: 'DAFI scholar from Kakuma. I can walk you through DAFI eligibility questions, essay drafts and interview practice.',
      expertise: ['Scholarship applications', 'Personal statement / essays', 'Interview preparation'],
      pathways: ['DAFI Scholarship', 'Other refugee scholarships'],
      languages: ['English', 'Somali', 'Kiswahili'],
    },
    {
      email: 'elimu.mentor@inuka.app',
      firstName: 'John', lastName: 'Deng',
      title: 'Elimu mentor · secondary to campus',
      org: 'Elimu',
      bio: 'I support Kakuma and Kalobeyei students applying for Elimu and similar secondary/transition scholarships. Ask me about documents and deadlines.',
      expertise: ['Scholarship applications', 'Document preparation', 'Choosing a programme'],
      pathways: ['Elimu Scholarship', 'Kenyan university & TVET admissions'],
      languages: ['English', 'Dinka', 'Juba Arabic'],
    },
    {
      email: 'teacher.mentor@inuka.app',
      firstName: 'Grace', lastName: 'Nyibol',
      title: 'Kakuma secondary teacher',
      org: 'Kakuma Secondary',
      bio: 'I teach in Kakuma and help Form 4 leavers with English writing, scam messages and choosing realistic next steps after KCSE.',
      expertise: ['English writing', 'Scam / fake offer questions', 'Choosing a programme', 'Refugee rights & education'],
      pathways: ['Kenyan university & TVET admissions', 'Connected / online learning programmes', 'Other refugee scholarships'],
      languages: ['English', 'Kiswahili', 'Arabic'],
    },
  ];
  const password = process.env.SEED_MENTOR_PASSWORD || 'ChangeMe123';
  const passwordHash = await bcrypt.hash(password, 12);
  for (const m of mentors) {
    const user = await prisma.user.upsert({
      where: { email: m.email },
      update: {},
      create: {
        firstName: m.firstName, lastName: m.lastName, email: m.email, role: 'mentor', isVerified: true,
        countryOrigin: 'South Sudan', countryResidence: 'Kenya', refugeeStatus: 'yes', passwordHash,
      },
    });
    await prisma.mentor.upsert({
      where: { userId: user.id },
      update: { title: m.title, org: m.org, bio: m.bio, expertise: m.expertise, pathways: m.pathways, languages: m.languages, isApproved: true },
      create: {
        userId: user.id, title: m.title, org: m.org, bio: m.bio, expertise: m.expertise, pathways: m.pathways,
        languages: m.languages, isApproved: true, slots: { create: hours },
      },
    });
    console.log(`✓ Kakuma mentor: ${m.email} / ${password}`);
  }
}

try {
  await seedCourses();
  await seedBadges();
  await seedScholarships();
  await seedUniversities();
  await seedLeadSources();
  await seedHomeContent();
  await seedAdmin();
  await seedTestStudent();
  await seedTestMentor();
  await seedKakumaMentors();
} catch (e) {
  console.error(e);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
  await pool.end().catch(() => {});
}
