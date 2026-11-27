import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const here = dirname(fileURLToPath(import.meta.url));
const home = JSON.parse(readFileSync(join(here, "..", "seed", "home.json"), "utf8"));

const replaceBrand = (s) => String(s || "")
  .replaceAll("INUKA", "InuaHub")
  .replaceAll("Inuka", "InuaHub")
  .replaceAll("welcome-to-inuka", "welcome-to-inuahub");

await prisma.teamMember.deleteMany({});
await prisma.teamMember.createMany({
  data: home.team.map((r, i) => ({ ...r, orderIndex: i, isPublished: true })),
});

await prisma.partner.deleteMany({});
await prisma.partner.createMany({
  data: home.partnerOrganisations.map((org, i) => ({
    name: org.name,
    description: org.description || null,
    kind: org.kind || "partner",
    websiteUrl: org.websiteUrl || null,
    logoUrl: org.logoUrl || null,
    orderIndex: i,
    isPublished: org.isPublished !== false,
    isSample: false,
  })),
});

for (const f of await prisma.faqItem.findMany()) {
  const question = replaceBrand(f.question);
  const answer = replaceBrand(f.answer);
  if (question !== f.question || answer !== f.answer) {
    await prisma.faqItem.update({ where: { id: f.id }, data: { question, answer } });
  }
}

for (const t of await prisma.tip.findMany()) {
  const title = replaceBrand(t.title);
  const body = replaceBrand(t.body);
  if (title !== t.title || body !== t.body) {
    await prisma.tip.update({ where: { id: t.id }, data: { title, body } });
  }
}

for (const p of await prisma.post.findMany()) {
  const data = {};
  for (const k of ["title", "excerpt", "contentHtml", "slug"]) {
    const next = replaceBrand(p[k]);
    if (next !== p[k]) data[k] = next;
  }
  if (Object.keys(data).length) await prisma.post.update({ where: { id: p.id }, data });
}

for (const t of await prisma.testimonial.findMany()) {
  const quote = replaceBrand(t.quote);
  if (quote !== t.quote) await prisma.testimonial.update({ where: { id: t.id }, data: { quote } });
}

const team = await prisma.teamMember.findMany({ orderBy: { orderIndex: "asc" } });
const partners = await prisma.partner.findMany({ orderBy: { orderIndex: "asc" } });
console.log("TEAM", team.map((t) => `${t.name} | ${t.role} | ${t.photoUrl}`));
console.log("PARTNERS", partners.map((p) => `${p.name} published=${p.isPublished} logo=${p.logoUrl}`));
await prisma.$disconnect();
