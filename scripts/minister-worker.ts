import {
  evaluateLessonOPCompliance,
  getMinisterialCoverageReport,
  getSystemAdminUserId,
  inspectAndHealPlatformContent,
  ministerGenerateExam,
  ministerGenerateFiche,
  ministerGenerateLesson,
  ministerGenerateSeries,
  syncMoroccanCurriculum,
} from "@/lib/ai-minister";
import { prisma } from "@/lib/prisma";
import { getOfficialExamBlueprints } from "@/lib/moroccan-curriculum-op";
import { SUPERIEUR_EXAM_BLUEPRINTS } from "@/lib/moroccan-superieur-op";

function parseArgs(argv: string[]) {
  const args: Record<string, string> = {};
  const positional: string[] = [];
  for (const arg of argv) {
    if (arg.startsWith("--")) {
      const [k, v] = arg.slice(2).split("=");
      args[k] = v === undefined ? "true" : v;
    } else {
      positional.push(arg);
    }
  }
  return { command: positional[0] || "status", args };
}

export async function runCli(argv: string[]) {
  const { command, args } = parseArgs(argv);

  if (command === "status") {
    const report = await getMinisterialCoverageReport();
    console.log("=== MINISTRE IA — STATUT DE LA PLATEFORME ===");
    console.log(JSON.stringify(report.totals, null, 2));
    console.table(
      report.tracks.map((t) => ({
        Filière: t.label,
        Leçons: `${t.dbLessons}/${t.officialExpected}`,
        OP_OK: `${t.compliantCount}/${t.dbLessons}`,
        Publiées: `${t.publishedCount}/${t.dbLessons}`,
        Séries: `${t.withSeriesCount}/${t.dbLessons}`,
        Examens: `${t.actualExams}/${t.expectedExams}`,
        Fiches: `${t.withFicheCount}/${t.dbLessons}`,
      }))
    );
    return;
  }

  if (command === "sync") {
    console.log("Synchronisation du programme officiel MENPS...");
    const res = await syncMoroccanCurriculum({ publishExisting: true });
    console.log("Sync terminé :", res);
    return;
  }

  if (command === "run") {
    const mode = args.mode || "all"; // all | lessons | series | exams | fiches
    const level = args.level || "ALL";
    const stream = args.stream || "ALL";
    const force = args.force === "true";
    const emptyOnly = args.emptyOnly === "true";
    const limit = Number(args.limit || 20);

    if (args.sync === "true") {
      await syncMoroccanCurriculum({ publishExisting: true });
    }
    const adminId = await getSystemAdminUserId();

    const lessonWhere: any = {};
    if (level !== "ALL") lessonWhere.level = level;
    if (stream !== "ALL") lessonWhere.stream = stream;
    const concurrency = Math.min(8, Math.max(1, Number(args.concurrency || 3)));
    const staleAfterMinutes = args.resumeMinutes ? Number(args.resumeMinutes) : 0;
    const resumeCutoff = staleAfterMinutes > 0 ? new Date(Date.now() - staleAfterMinutes * 60_000) : null;

    let done = 0;

    async function runPool<T>(items: T[], workerFn: (item: T) => Promise<void>) {
      let idx = 0;
      const runners = Array.from({ length: concurrency }, async () => {
        while (idx < items.length) {
          const current = items[idx++];
          if (current !== undefined) await workerFn(current);
        }
      });
      await Promise.all(runners);
    }

    if (mode === "all" || mode === "lessons") {
      const metaList = await prisma.lesson.findMany({
        where: lessonWhere,
        select: { id: true, titleFr: true, level: true, stream: true, updatedAt: true },
        orderBy: [{ level: "asc" }, { stream: "asc" }, { semester: "asc" }, { order: "asc" }],
      });
      const pending: Array<{ id: string; titleFr: string; level: string; stream: string }> = [];
      for (let i = 0; i < metaList.length && pending.length < limit - done; i += 40) {
        const chunk = metaList.slice(i, i + 40);
        if (force && !emptyOnly) {
          for (const m of chunk) {
            if (resumeCutoff && m.updatedAt > resumeCutoff) continue;
            pending.push(m);
            if (pending.length >= limit - done) break;
          }
          continue;
        }
        const rows = await prisma.lesson.findMany({
          where: { id: { in: chunk.map((c) => c.id) } },
          select: { id: true, titleFr: true, level: true, stream: true, contentFr: true, updatedAt: true },
        });
        for (const m of chunk) {
          const l = rows.find((r) => r.id === m.id);
          if (!l) continue;
          if (emptyOnly && (l.contentFr || "").trim().length > 200) continue;
          if (resumeCutoff && l.updatedAt > resumeCutoff) continue;
          if (!force && evaluateLessonOPCompliance(l).compliant) continue;
          pending.push(l);
          if (pending.length >= limit - done) break;
        }
      }

      await runPool(pending, async (l) => {
        console.log(`📘 [Leçon] ${l.level} (${l.stream}) : ${l.titleFr}...`);
        try {
          const r = await ministerGenerateLesson(l.id, { force, publish: true });
          console.log(`   ✅ OK ${l.titleFr} (${r.providerUsed || r.reason})`);
        } catch (e: any) {
          console.error(`   ❌ Erreur ${l.titleFr} : ${e.message}`);
        }
      });
      done += pending.length;
    }

    if ((mode === "all" || mode === "series") && done < limit) {
      const lessons = await prisma.lesson.findMany({
        where: lessonWhere,
        select: {
          id: true,
          titleFr: true,
          level: true,
          stream: true,
          series: { select: { id: true, updatedAt: true } },
        },
        orderBy: [{ level: "asc" }, { stream: "asc" }, { semester: "asc" }, { order: "asc" }],
      });
      const pending = lessons
        .filter((l) => {
          if (!force && l.series.length > 0) return false;
          if (resumeCutoff && l.series[0]?.updatedAt && l.series[0].updatedAt > resumeCutoff) return false;
          return true;
        })
        .slice(0, Math.max(0, limit - done));

      await runPool(pending, async (l) => {
        console.log(`📝 [Série] ${l.level} (${l.stream}) : ${l.titleFr}...`);
        try {
          const r = await ministerGenerateSeries(l.id, { force });
          console.log(`   ✅ OK ${l.titleFr} (${r.exerciseCount || 0} exercices, ${r.providerUsed || r.reason})`);
        } catch (e: any) {
          console.error(`   ❌ Erreur ${l.titleFr} : ${e.message}`);
        }
      });
      done += pending.length;
    }

    if ((mode === "all" || mode === "exams") && done < limit) {
      const officialBps = getOfficialExamBlueprints().filter(
        (b) => (level === "ALL" || b.level === level) && (stream === "ALL" || b.stream === stream)
      );
      const uniStreams =
        level === "ALL" || level === "UNIVERSITY"
          ? await prisma.educationalStream.findMany({
              where: { level: "UNIVERSITY" },
              include: { modules: true },
            })
          : [];
      const supBps =
        level === "ALL" || level === "UNIVERSITY" ? SUPERIEUR_EXAM_BLUEPRINTS : [];

      const existingExams = await prisma.exam.findMany({
        select: { title: true, level: true, stream: true, semester: true, updatedAt: true },
      });

      const pendingBps: Array<{ label: string; run: () => Promise<any> }> = [];
      for (const bp of officialBps) {
        const match = existingExams.find(
          (e) => e.level === bp.level && e.stream === bp.stream && e.semester === bp.semester && e.title === bp.title
        );
        if (resumeCutoff && match && match.updatedAt > resumeCutoff) continue;
        if (!force && match) continue;
        pendingBps.push({
          label: `${bp.level} (${bp.stream}) : ${bp.title}`,
          run: () => ministerGenerateExam(bp, adminId, { force }),
        });
      }
      for (const bp of supBps) {
        const match = existingExams.find(
          (e) => e.level === bp.level && e.stream === bp.stream && e.semester === bp.semester && e.title === bp.title
        );
        if (resumeCutoff && match && match.updatedAt > resumeCutoff) continue;
        if (!force && match) continue;
        const stRow = uniStreams.find((s) => s.slug === bp.streamSlug);
        const modRow = stRow?.modules.find((m) => m.slug === bp.moduleSlug);
        pendingBps.push({
          label: `SUPÉRIEUR : ${bp.title}`,
          run: () =>
            ministerGenerateExam(bp, adminId, {
              force,
              educationalStreamId: stRow?.id,
              moduleId: modRow?.id,
            }),
        });
      }

      const slice = pendingBps.slice(0, Math.max(0, limit - done));
      await runPool(slice, async (item) => {
        console.log(`🎓 [Examen] ${item.label}...`);
        try {
          const r = await item.run();
          console.log(`   ✅ OK ${item.label} (${r.providerUsed || "skipped"})`);
        } catch (e: any) {
          console.error(`   ❌ Erreur ${item.label} : ${e.message}`);
        }
      });
      done += slice.length;
    }

    if ((mode === "all" || mode === "fiches") && done < limit) {
      const lessons = await prisma.lesson.findMany({
        where: lessonWhere,
        orderBy: [{ level: "asc" }, { stream: "asc" }, { semester: "asc" }, { order: "asc" }],
      });
      const existingFiches = await prisma.pedagogicalSheet.findMany({
        where: { isPublic: true },
        select: { gradeLevel: true, lessonTitle: true, updatedAt: true },
      });
      const pending = lessons
        .filter((l) => {
          const match = existingFiches.find(
            (f) => f.gradeLevel === l.level && f.lessonTitle === l.titleFr
          );
          if (resumeCutoff && match && match.updatedAt > resumeCutoff) return false;
          if (!force && match) return false;
          return true;
        })
        .slice(0, Math.max(0, limit - done));

      await runPool(pending, async (l) => {
        console.log(`📋 [Fiche] ${l.level} (${l.stream}) : ${l.titleFr}...`);
        try {
          const r = await ministerGenerateFiche(l.id, adminId, { force });
          console.log(`   ✅ OK ${l.titleFr} (${r.sessionsCount || 0} séances, ${r.providerUsed || r.reason})`);
        } catch (e: any) {
          console.error(`   ❌ Erreur ${l.titleFr} : ${e.message}`);
        }
      });
      done += pending.length;
    }

    console.log(`Terminé (${done} tâches traitées).`);
    return;
  }

  if (command === "inspect") {
    const skipAiRebuild = args.skipAi === "true";
    const maxAiRebuilds = args.maxRebuilds !== undefined ? Number(args.maxRebuilds) : 6;
    const aiReviewStaleSamples = args.stale !== undefined ? Number(args.stale) : 3;
    console.log("🔍 Inspection et auto-réparation complète de la plateforme...");
    const res = await inspectAndHealPlatformContent({
      trigger: "CLI",
      respectSchedule: false,
      skipAiRebuild,
      maxAiRebuilds,
      aiReviewStaleSamples,
    });
    console.log("=== RÉSULTAT INSPECTION ===");
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  console.error(`Commande inconnue: ${command}. Utilisez status | sync | run | inspect`);
}
