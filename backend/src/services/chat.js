// Student–mentor messages: one conversation per pair. InuaHub also writes short "system" lines into it
// (session requested, confirmed, moved, cancelled…) so both people see the history in one place.
import { prisma } from '../lib/prisma.js';

export async function conversationFor(studentId, mentorUserId) {
  return prisma.conversation.upsert({
    where: { studentId_mentorUserId: { studentId, mentorUserId } },
    update: {},
    create: { studentId, mentorUserId },
  });
}

// A line from InuaHub in the conversation of this booking. Never breaks the action that caused it.
export async function systemMessage(booking, text) {
  try {
    const mentor = booking.mentor?.userId ? booking.mentor : await prisma.mentor.findUnique({ where: { id: booking.mentorId }, select: { userId: true } });
    const c = await conversationFor(booking.studentId, mentor.userId);
    const now = new Date();
    await prisma.$transaction([
      prisma.message.create({ data: { conversationId: c.id, kind: 'system', text, createdAt: now } }),
      prisma.conversation.update({ where: { id: c.id }, data: { lastMessageAt: now } }),
    ]);
  } catch (e) { console.error('Chat system message failed:', e.message); }
}

// Students may message any approved mentor (mentor-centred support). Mentors may reply once
// a conversation already exists, or after a booking request.
export async function canChat(studentId, mentorUserId, { asMentor = false } = {}) {
  const mentor = await prisma.mentor.findFirst({
    where: { userId: mentorUserId, isApproved: true, user: { isActive: true } },
    select: { id: true },
  });
  if (!mentor) return false;
  if (!asMentor) return true;
  const existing = await prisma.conversation.findUnique({
    where: { studentId_mentorUserId: { studentId, mentorUserId } },
    select: { id: true },
  });
  if (existing) return true;
  const booking = await prisma.booking.findFirst({
    where: { studentId, mentorId: mentor.id },
    select: { id: true },
  });
  return !!booking;
}
