"use server";

import { randomBytes } from "crypto";
import { db } from "@/lib/db";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateJoinCode(length = 7): string {
  const bytes = randomBytes(length);
  let code = "";
  for (let i = 0; i < length; i++) {
    code += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return code;
}

async function generateUniqueJoinCode(): Promise<string> {
  for (let attempt = 0; attempt < 10; attempt++) {
    const candidate = generateJoinCode(7);
    const existing = await db.classroom.findFirst({
      where: { code: { equals: candidate, mode: "insensitive" } },
      select: { id: true },
    });
    if (!existing) return candidate;
  }
  return generateJoinCode(9);
}

export async function createClassroom(data: {
  name: string;
  description?: string;
  section?: string;
  subject?: string;
  room?: string;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non autorisé");
  }

  const name = data.name?.trim();
  if (!name) {
    throw new Error("Le nom de la classe est obligatoire.");
  }

  const code = await generateUniqueJoinCode();

  const classroom = await db.classroom.create({
    data: {
      name,
      description: data.description?.trim() || null,
      section: data.section?.trim() || null,
      subject: data.subject?.trim() || "Mathématiques",
      room: data.room?.trim() || null,
      ownerId: session.user.id,
      code,
      members: {
        create: {
          userId: session.user.id,
          role: "TEACHER",
        },
      },
    },
  });

  revalidatePath("/classrooms");
  return classroom;
}

export async function updateClassroom(
  classroomId: string,
  data: {
    name: string;
    description?: string;
    section?: string;
    subject?: string;
    room?: string;
  }
) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non autorisé");
  }

  const membership = await db.classroomMember.findUnique({
    where: {
      userId_classroomId: {
        userId: session.user.id,
        classroomId,
      },
    },
  });

  if (!membership || membership.role !== "TEACHER") {
    throw new Error("Action réservée à l'enseignant.");
  }

  const name = data.name?.trim();
  if (!name) {
    throw new Error("Le nom de la classe est obligatoire.");
  }

  const updated = await db.classroom.update({
    where: { id: classroomId },
    data: {
      name,
      description: data.description?.trim() || null,
      section: data.section?.trim() || null,
      subject: data.subject?.trim() || null,
      room: data.room?.trim() || null,
    },
  });

  revalidatePath("/classrooms");
  revalidatePath(`/classrooms/${classroomId}`);
  revalidatePath(`/classrooms/${classroomId}/settings`);
  return updated;
}

export async function regenerateClassroomCode(classroomId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non autorisé");
  }

  const membership = await db.classroomMember.findUnique({
    where: {
      userId_classroomId: {
        userId: session.user.id,
        classroomId,
      },
    },
  });

  if (!membership || membership.role !== "TEACHER") {
    throw new Error("Action réservée à l'enseignant.");
  }

  const code = await generateUniqueJoinCode();
  const updated = await db.classroom.update({
    where: { id: classroomId },
    data: { code },
    select: { id: true, code: true },
  });

  revalidatePath("/classrooms");
  revalidatePath(`/classrooms/${classroomId}`);
  revalidatePath(`/classrooms/${classroomId}/settings`);
  return updated;
}

export async function removeClassroomMember(classroomId: string, memberId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non autorisé");
  }

  const caller = await db.classroomMember.findUnique({
    where: {
      userId_classroomId: {
        userId: session.user.id,
        classroomId,
      },
    },
  });

  if (!caller || caller.role !== "TEACHER") {
    throw new Error("Action réservée à l'enseignant.");
  }

  const target = await db.classroomMember.findUnique({
    where: { id: memberId },
    include: { classroom: { select: { ownerId: true } } },
  });

  if (!target || target.classroomId !== classroomId) {
    throw new Error("Membre introuvable.");
  }

  if (target.userId === target.classroom.ownerId) {
    throw new Error("Impossible de retirer le propriétaire de la classe.");
  }

  await db.classroomMember.delete({ where: { id: memberId } });

  revalidatePath(`/classrooms/${classroomId}/people`);
  revalidatePath("/classrooms");
  return { success: true };
}

export async function joinClassroom(code: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non autorisé");
  }

  const cleanCode = code.trim();
  if (!cleanCode) {
    throw new Error("Veuillez saisir un code de classe valide.");
  }

  const classroom = await db.classroom.findFirst({
    where: {
      OR: [
        { code: { equals: cleanCode, mode: "insensitive" } },
        { id: cleanCode },
      ],
    },
  });

  if (!classroom) {
    throw new Error("Classe introuvable. Vérifiez le code et réessayez.");
  }

  const existingMember = await db.classroomMember.findUnique({
    where: {
      userId_classroomId: {
        userId: session.user.id,
        classroomId: classroom.id,
      },
    },
  });

  if (existingMember) {
    return { message: "Vous êtes déjà membre de cette classe.", classroomId: classroom.id };
  }

  await db.classroomMember.create({
    data: {
      userId: session.user.id,
      classroomId: classroom.id,
      role: "STUDENT",
    },
  });

  revalidatePath("/classrooms");
  return { message: `Vous avez rejoint « ${classroom.name} » !`, classroomId: classroom.id };
}

export async function getUserClassrooms() {
  const session = await auth();
  if (!session?.user?.id) {
    return [];
  }

  const memberships = await db.classroomMember.findMany({
    where: { userId: session.user.id },
    orderBy: { joinedAt: "desc" },
    include: {
      classroom: {
        include: {
          owner: {
            select: { name: true, image: true },
          },
          _count: {
            select: { members: true, assignments: true, announcements: true },
          },
        },
      },
    },
  });

  return memberships.map((m) => ({
    ...m.classroom,
    role: m.role,
  }));
}

export async function getClassroom(id: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }

  const membership = await db.classroomMember.findUnique({
    where: {
      userId_classroomId: {
        userId: session.user.id,
        classroomId: id,
      },
    },
  });

  if (!membership) {
    return null;
  }

  const classroom = await db.classroom.findUnique({
    where: { id },
    include: {
      owner: { select: { name: true, image: true, email: true } },
      announcements: {
        orderBy: { createdAt: "desc" },
        include: {
          author: { select: { id: true, name: true, image: true } },
        },
      },
      assignments: {
        orderBy: [{ dueDate: "asc" }, { createdAt: "desc" }],
        take: 5,
        select: {
          id: true,
          title: true,
          dueDate: true,
          points: true,
        },
      },
      members: {
        orderBy: [{ role: "desc" }, { joinedAt: "asc" }],
        include: {
          user: { select: { id: true, name: true, image: true, email: true } },
        },
      },
    },
  });

  if (!classroom) {
    return null;
  }

  return { ...classroom, currentUserRole: membership.role };
}

export async function getClassroomPublicPreview(idOrCode: string) {
  const clean = idOrCode.trim();
  if (!clean) return null;

  const classroom = await db.classroom.findFirst({
    where: {
      OR: [
        { id: clean },
        { code: { equals: clean, mode: "insensitive" } },
      ],
    },
    select: {
      id: true,
      name: true,
      description: true,
      section: true,
      subject: true,
      code: true,
      isActive: true,
      ownerId: true,
      owner: {
        select: { name: true, image: true },
      },
      _count: {
        select: { members: true },
      },
    },
  });

  if (!classroom) return null;

  const session = await auth();
  let isMember = false;
  let currentUserRole: string | null = null;

  if (session?.user?.id) {
    const membership = await db.classroomMember.findUnique({
      where: {
        userId_classroomId: {
          userId: session.user.id,
          classroomId: classroom.id,
        },
      },
      select: { role: true },
    });
    if (membership) {
      isMember = true;
      currentUserRole =
        membership.role === "TEACHER" || classroom.ownerId === session.user.id
          ? "TEACHER"
          : membership.role;
    } else if (classroom.ownerId === session.user.id) {
      isMember = true;
      currentUserRole = "TEACHER";
    }
  }

  return {
    id: classroom.id,
    name: classroom.name,
    description: classroom.description,
    section: classroom.section,
    subject: classroom.subject,
    code: classroom.code,
    isActive: classroom.isActive,
    owner: classroom.owner,
    memberCount: classroom._count.members,
    isMember,
    currentUserRole,
    isAuthenticated: !!session?.user?.id,
  };
}

export async function createAnnouncement(classroomId: string, content: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non autorisé");
  }

  const text = content.trim();
  if (!text) {
    throw new Error("Le message ne peut pas être vide.");
  }

  const membership = await db.classroomMember.findUnique({
    where: {
      userId_classroomId: {
        userId: session.user.id,
        classroomId,
      },
    },
  });

  if (!membership) {
    throw new Error("Accès refusé");
  }

  const announcement = await db.classroomAnnouncement.create({
    data: {
      content: text,
      classroomId,
      authorId: session.user.id,
    },
  });

  revalidatePath(`/classrooms/${classroomId}`);
  return announcement;
}

export async function deleteAnnouncement(announcementId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Non autorisé");
  }

  const announcement = await db.classroomAnnouncement.findUnique({
    where: { id: announcementId },
    include: {
      classroom: {
        include: {
          members: { where: { userId: session.user.id } },
        },
      },
    },
  });

  if (!announcement) {
    throw new Error("Annonce introuvable.");
  }

  const membership = announcement.classroom.members[0];
  const isOwnerOrTeacher =
    announcement.authorId === session.user.id || membership?.role === "TEACHER";

  if (!isOwnerOrTeacher) {
    throw new Error("Accès refusé");
  }

  await db.classroomAnnouncement.delete({ where: { id: announcementId } });
  revalidatePath(`/classrooms/${announcement.classroomId}`);
  return { success: true };
}

export async function createAssignment(
  classroomId: string,
  data: {
    title: string;
    description?: string;
    dueDate?: Date;
    points?: number;
  }
) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Non autorisé");

  const membership = await db.classroomMember.findUnique({
    where: { userId_classroomId: { userId: session.user.id, classroomId } },
  });

  if (!membership || membership.role !== "TEACHER") throw new Error("Accès refusé");

  const assignment = await db.classroomAssignment.create({
    data: {
      title: data.title.trim(),
      description: data.description?.trim() || null,
      dueDate: data.dueDate,
      points: typeof data.points === "number" && Number.isFinite(data.points) ? Math.max(0, Math.round(data.points)) : 20,
      classroomId,
    },
  });

  revalidatePath(`/classrooms/${classroomId}`);
  revalidatePath(`/classrooms/${classroomId}/assignments`);
  return assignment;
}

export async function getAssignment(id: string) {
  const session = await auth();
  if (!session?.user?.id) return null;

  const assignment = await db.classroomAssignment.findUnique({
    where: { id },
    include: {
      classroom: {
        include: {
          members: { where: { userId: session.user.id } },
        },
      },
      submissions: {
        where: { studentId: session.user.id },
      },
    },
  });

  if (!assignment || !assignment.classroom.members.length) return null;

  return {
    ...assignment,
    currentUserSubmission: assignment.submissions[0] || null,
    currentUserRole: assignment.classroom.members[0].role,
  };
}

export async function submitAssignment(assignmentId: string, content: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Non autorisé");

  const assignment = await db.classroomAssignment.findUnique({
    where: { id: assignmentId },
    include: {
      classroom: {
        include: {
          members: { where: { userId: session.user.id } },
        },
      },
    },
  });

  if (!assignment || !assignment.classroom.members.length) {
    throw new Error("Accès refusé");
  }

  const trimmed = content.trim();
  if (!trimmed) {
    throw new Error("Veuillez saisir votre réponse avant de rendre le devoir.");
  }

  const submission = await db.classroomSubmission.upsert({
    where: {
      assignmentId_studentId: {
        assignmentId,
        studentId: session.user.id,
      },
    },
    update: {
      content: trimmed,
      status: "SUBMITTED",
      submittedAt: new Date(),
    },
    create: {
      assignmentId,
      studentId: session.user.id,
      content: trimmed,
      status: "SUBMITTED",
    },
  });

  revalidatePath(`/classrooms/${assignment.classroomId}/assignments/${assignmentId}`);
  return submission;
}

export async function getAssignmentSubmissions(assignmentId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Non autorisé");

  const assignment = await db.classroomAssignment.findUnique({
    where: { id: assignmentId },
    include: {
      classroom: {
        include: {
          members: { where: { userId: session.user.id } },
        },
      },
    },
  });

  if (!assignment || assignment.classroom.members[0]?.role !== "TEACHER") {
    throw new Error("Accès refusé");
  }

  const submissions = await db.classroomSubmission.findMany({
    where: { assignmentId },
    include: {
      student: { select: { name: true, image: true, email: true } },
    },
    orderBy: { submittedAt: "desc" },
  });

  return submissions;
}

export async function gradeSubmission(
  submissionId: string,
  grade: number,
  feedback: string
) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Non autorisé");

  const existing = await db.classroomSubmission.findUnique({
    where: { id: submissionId },
    include: {
      assignment: {
        include: {
          classroom: {
            include: {
              members: { where: { userId: session.user.id } },
            },
          },
        },
      },
    },
  });

  if (!existing) {
    throw new Error("Rendu introuvable.");
  }

  if (existing.assignment.classroom.members[0]?.role !== "TEACHER") {
    throw new Error("Action réservée à l'enseignant.");
  }

  const maxPoints = existing.assignment.points ?? 100;
  if (!Number.isFinite(grade) || grade < 0 || grade > maxPoints) {
    throw new Error(`La note doit être comprise entre 0 et ${maxPoints}.`);
  }

  const submission = await db.classroomSubmission.update({
    where: { id: submissionId },
    data: {
      grade: Math.round(grade),
      feedback: feedback.trim(),
      status: "GRADED",
    },
  });

  revalidatePath(
    `/classrooms/${existing.assignment.classroomId}/assignments/${existing.assignmentId}`
  );
  return submission;
}

export async function deleteClassroom(classroomId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Non autorisé");

  const classroom = await db.classroom.findUnique({
    where: { id: classroomId },
    select: { ownerId: true },
  });

  if (!classroom) throw new Error("Classe introuvable");
  if (classroom.ownerId !== session.user.id) throw new Error("Accès refusé");

  await db.classroom.delete({
    where: { id: classroomId },
  });

  revalidatePath("/classrooms");
}

export async function leaveClassroom(classroomId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Non autorisé");

  const classroom = await db.classroom.findUnique({
    where: { id: classroomId },
    select: { ownerId: true },
  });

  if (!classroom) throw new Error("Classe introuvable");
  if (classroom.ownerId === session.user.id) {
    throw new Error("Le propriétaire ne peut pas quitter sa classe. Supprimez-la plutôt.");
  }

  await db.classroomMember.delete({
    where: {
      userId_classroomId: {
        userId: session.user.id,
        classroomId,
      },
    },
  });

  revalidatePath("/classrooms");
}
