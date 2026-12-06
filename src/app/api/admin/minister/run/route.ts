import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { canAccessAdmin } from "@/lib/roles";
import { prisma } from "@/lib/prisma";
import {
  evaluateLessonOPCompliance,
  getSystemAdminUserId,
  ministerGenerateExam,
  ministerGenerateFiche,
  ministerGenerateLesson,
  ministerGenerateSeries,
  syncMoroccanCurriculum,
} from "@/lib/ai-minister";
import { getOfficialExamBlueprints } from "@/lib/moroccan-curriculum-op";
import { SUPERIEUR_EXAM_BLUEPRINTS } from "@/lib/moroccan-superieur-op";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

function sse(event: string, data: object): string {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user || !canAccessAdmin(session.user.role)) {
    return new Response(sse("error", { message: "Non autorisé" }), {
      status: 403,
      headers: { "Content-Type": "text/event-stream" },
    });
  }

  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("mode") || "all"; // all | lessons | series | exams | fiches
  const level = searchParams.get("level") || "ALL";
  const stream = searchParams.get("stream") || "ALL";
  const force = searchParams.get("force") === "true";
  const limit = Math.min(200, Math.max(1, Number(searchParams.get("limit") || 50)));

  const encoder = new TextEncoder();

  const readable = new ReadableStream({
    async start(controller) {
      const send = (event: string, data: object) => {
        try {
          controller.enqueue(encoder.encode(sse(event, data)));
        } catch {
          // client disconnected
        }
      };

      try {
        const adminId = await getSystemAdminUserId();

        // Always sync official curriculum first
        send("status", { message: "Synchronisation du programme officiel MENPS..." });
        const syncRes = await syncMoroccanCurriculum({ publishExisting: true });
        send("synced", syncRes);

        const lessonWhere: any = {};
        if (level !== "ALL") lessonWhere.level = level;
        if (stream !== "ALL") lessonWhere.stream = stream;

        const tasks: Array<{
          kind: "lesson" | "series" | "exam" | "fiche";
          id: string;
          label: string;
          run: () => Promise<any>;
        }> = [];

        if (mode === "all" || mode === "lessons") {
          const lessons = await prisma.lesson.findMany({
            where: lessonWhere,
            select: { id: true, titleFr: true, level: true, stream: true, contentFr: !force },
            orderBy: [{ level: "asc" }, { stream: "asc" }, { semester: "asc" }, { order: "asc" }],
          });
          for (const l of lessons) {
            if (force || !evaluateLessonOPCompliance(l).compliant) {
              tasks.push({
                kind: "lesson",
                id: l.id,
                label: `[Leçon] ${l.level} • ${l.stream} — ${l.titleFr}`,
                run: () => ministerGenerateLesson(l.id, { force, publish: true }),
              });
            }
          }
        }

        if (mode === "all" || mode === "series") {
          const lessonsWithSeries = await prisma.lesson.findMany({
            where: lessonWhere,
            select: {
              id: true,
              titleFr: true,
              level: true,
              stream: true,
              series: { select: { id: true } },
            },
            orderBy: [{ level: "asc" }, { stream: "asc" }, { semester: "asc" }, { order: "asc" }],
          });
          for (const l of lessonsWithSeries) {
            if (force || l.series.length === 0) {
              tasks.push({
                kind: "series",
                id: l.id,
                label: `[Série d'Exercices] ${l.level} • ${l.stream} — ${l.titleFr}`,
                run: () => ministerGenerateSeries(l.id, { force }),
              });
            }
          }
        }

        if (mode === "all" || mode === "exams") {
          const officialBps = getOfficialExamBlueprints()
            .filter(
              (b) =>
                (level === "ALL" || b.level === level) &&
                (stream === "ALL" || b.stream === stream)
            )
            .map((bp) => ({
              id: bp.code,
              title: bp.title,
              level: bp.level,
              stream: bp.stream,
              semester: bp.semester,
              run: () => ministerGenerateExam(bp, adminId, { force }),
            }));

          const supBps =
            level === "ALL" || level === "UNIVERSITY"
              ? await (async () => {
                  const uniStreams = await prisma.educationalStream.findMany({
                    where: { level: "UNIVERSITY" },
                    include: { modules: true },
                  });
                  return SUPERIEUR_EXAM_BLUEPRINTS.map((bp, idx) => {
                    const stRow = uniStreams.find((s) => s.slug === bp.streamSlug);
                    const modRow = stRow?.modules.find((m) => m.slug === bp.moduleSlug);
                    return {
                      id: `SUP-EXAM-${idx + 1}`,
                      title: bp.title,
                      level: bp.level,
                      stream: bp.stream,
                      semester: bp.semester,
                      run: () =>
                        ministerGenerateExam(bp, adminId, {
                          force,
                          educationalStreamId: stRow?.id,
                          moduleId: modRow?.id,
                        }),
                    };
                  });
                })()
              : [];

          const allBlueprints = [...officialBps, ...supBps];
          const existingExams = await prisma.exam.findMany({
            select: { title: true, level: true, stream: true, semester: true },
          });
          for (const bp of allBlueprints) {
            const exists = existingExams.some(
              (e) =>
                e.level === bp.level &&
                e.stream === bp.stream &&
                e.semester === bp.semester &&
                e.title === bp.title
            );
            if (force || !exists) {
              tasks.push({
                kind: "exam",
                id: bp.id,
                label: `[Examen/Contrôle] ${bp.level} • ${bp.stream} — ${bp.title}`,
                run: bp.run,
              });
            }
          }
        }

        if (mode === "all" || mode === "fiches") {
          const lessons = await prisma.lesson.findMany({
            where: lessonWhere,
            select: { id: true, titleFr: true, level: true, stream: true },
            orderBy: [{ level: "asc" }, { stream: "asc" }, { semester: "asc" }, { order: "asc" }],
          });
          const existingFiches = await prisma.pedagogicalSheet.findMany({
            where: { isPublic: true },
            select: { gradeLevel: true, lessonTitle: true },
          });
          for (const l of lessons) {
            const exists = existingFiches.some(
              (f) => f.gradeLevel === l.level && f.lessonTitle === l.titleFr
            );
            if (force || !exists) {
              tasks.push({
                kind: "fiche",
                id: l.id,
                label: `[Fiche Pédagogique] ${l.level} • ${l.stream} — ${l.titleFr}`,
                run: () => ministerGenerateFiche(l.id, adminId, { force }),
              });
            }
          }
        }

        const boundedTasks = tasks.slice(0, limit);
        send("start", {
          totalPending: tasks.length,
          batchCount: boundedTasks.length,
        });

        let completed = 0;
        let succeeded = 0;
        let failed = 0;

        for (const task of boundedTasks) {
          completed++;
          send("processing", {
            index: completed,
            total: boundedTasks.length,
            kind: task.kind,
            label: task.label,
          });

          try {
            const res = await task.run();
            succeeded++;
            send("progress", {
              index: completed,
              total: boundedTasks.length,
              kind: task.kind,
              label: task.label,
              success: true,
              detail: res?.skipped ? res.reason : res?.providerUsed || "OK",
              succeeded,
              failed,
            });
          } catch (err: any) {
            failed++;
            send("progress", {
              index: completed,
              total: boundedTasks.length,
              kind: task.kind,
              label: task.label,
              success: false,
              error: err?.message || "Erreur IA",
              succeeded,
              failed,
            });
          }

          await new Promise((r) => setTimeout(r, 500));
        }

        send("done", {
          totalPending: tasks.length,
          processed: boundedTasks.length,
          succeeded,
          failed,
        });
      } catch (err: any) {
        send("error", { message: err?.message || "Erreur inattendue" });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
