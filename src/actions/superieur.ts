"use server";

import { prisma } from "@/lib/prisma";
import {
  classifyDiscipline,
  estimateReadingMinutes,
  normalizeStreamShortLabel,
  type SuperieurDisciplineId,
} from "@/lib/superieur-catalog";

export interface SuperieurStreamDTO {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  description: string | null;
  completeLessonsCount: number;
  summaryLessonsCount: number;
  seriesCount: number;
  exercisesCount: number;
  examsCount: number;
}

export interface SuperieurLessonDTO {
  id: string;
  slug: string;
  titleFr: string;
  category: string | null;
  discipline: SuperieurDisciplineId;
  streamId: string | null;
  streamSlug: string;
  streamLabel: string;
  moduleName: string | null;
  contentLength: number;
  readingMinutes: number;
  tier: "complete" | "summary";
  rigorLevel: "Fondamental" | "Avancé" | "Recherche";
  linkedSeriesId: string | null;
  linkedSeriesExerciseCount: number;
  updatedAt: string;
}

export interface SuperieurSeriesDTO {
  id: string;
  title: string;
  description: string | null;
  streamId: string | null;
  streamSlug: string;
  streamLabel: string;
  lessonId: string | null;
  lessonTitle: string | null;
  lessonSlug: string | null;
  discipline: SuperieurDisciplineId;
  exerciseCount: number;
}

export interface SuperieurExamDTO {
  id: string;
  title: string;
  subtitle: string | null;
  type: string;
  examType: string | null;
  streamSlug: string;
  streamLabel: string;
  duration: string;
  totalPoints: number;
  exerciseCount: number;
  createdAt: string;
}

export interface SuperieurExerciseDTO {
  id: string;
  seriesId: string;
  seriesTitle: string;
  streamLabel: string;
  discipline: SuperieurDisciplineId;
  lessonTitle: string | null;
  lessonSlug: string | null;
  order: number;
  problemTextFr: string;
  hints: string[];
  solutionFr: string;
}

export interface SuperieurCatalogData {
  streams: SuperieurStreamDTO[];
  lessons: SuperieurLessonDTO[];
  series: SuperieurSeriesDTO[];
  exams: SuperieurExamDTO[];
  totals: {
    completeLessons: number;
    totalLessons: number;
    series: number;
    exercises: number;
    exams: number;
  };
}

function getRigorLevel(streamSlug: string, discipline: SuperieurDisciplineId): "Fondamental" | "Avancé" | "Recherche" {
  if (discipline === "complexe-mesure" || streamSlug.includes("sma")) return "Recherche";
  if (streamSlug === "cpge-mp" || discipline === "topologie" || discipline === "calcul-diff") return "Avancé";
  return "Fondamental";
}

export async function getSuperieurCatalogData(): Promise<SuperieurCatalogData> {
  try {
    const [rawStreams, rawLessons, rawSeries, rawExams] = await Promise.all([
      prisma.educationalStream.findMany({
        where: { level: "UNIVERSITY" },
        orderBy: { name: "asc" },
      }),
      prisma.lesson.findMany({
        where: { level: "UNIVERSITY", status: "PUBLISHED" },
        select: {
          id: true,
          slug: true,
          titleFr: true,
          category: true,
          educationalStreamId: true,
          contentFr: true,
          updatedAt: true,
          module: { select: { name: true, order: true } },
          educationalStream: { select: { id: true, slug: true, name: true } },
          series: {
            where: { public: true },
            select: {
              id: true,
              _count: { select: { exercises: true } },
            },
            take: 1,
          },
        },
        orderBy: [{ titleFr: "asc" }],
      }),
      prisma.series.findMany({
        where: { level: "UNIVERSITY", public: true },
        select: {
          id: true,
          title: true,
          description: true,
          educationalStreamId: true,
          lessonId: true,
          educationalStream: { select: { id: true, slug: true, name: true } },
          lesson: {
            select: {
              id: true,
              titleFr: true,
              slug: true,
              category: true,
              module: { select: { name: true } },
            },
          },
          _count: { select: { exercises: true } },
        },
        orderBy: { title: "asc" },
      }),
      prisma.exam.findMany({
        where: { OR: [{ cycle: "SUPERIEUR" }, { level: "UNIVERSITY" }] },
        select: {
          id: true,
          title: true,
          subtitle: true,
          type: true,
          examType: true,
          educationalStreamId: true,
          content: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    const streamById = new Map(rawStreams.map((s) => [s.id, s]));

    const lessons: SuperieurLessonDTO[] = rawLessons.map((l) => {
      const contentLength = (l.contentFr || "").length;
      const streamSlug = l.educationalStream?.slug || "superieur";
      const streamLabel = l.educationalStream
        ? normalizeStreamShortLabel(l.educationalStream.slug, l.educationalStream.name)
        : "Supérieur";
      const discipline = classifyDiscipline(l.titleFr, l.module?.name, l.category);
      const linked = l.series?.[0] || null;
      const linkedCount = linked?._count?.exercises || 0;
      const tier: "complete" | "summary" =
        contentLength >= 6000 || linkedCount > 0 ? "complete" : "summary";

      return {
        id: l.id,
        slug: l.slug,
        titleFr: l.titleFr,
        category: l.category,
        discipline,
        streamId: l.educationalStreamId,
        streamSlug,
        streamLabel,
        moduleName: l.module?.name || null,
        contentLength,
        readingMinutes: estimateReadingMinutes(contentLength),
        tier,
        rigorLevel: getRigorLevel(streamSlug, discipline),
        linkedSeriesId: linked?.id || null,
        linkedSeriesExerciseCount: linkedCount,
        updatedAt: l.updatedAt.toISOString(),
      };
    });

    // Sort complete courses first, then by discipline order, then alphabetically
    lessons.sort((a, b) => {
      if (a.tier !== b.tier) return a.tier === "complete" ? -1 : 1;
      return a.titleFr.localeCompare(b.titleFr, "fr");
    });

    const series: SuperieurSeriesDTO[] = rawSeries.map((s) => {
      const st = s.educationalStream || (s.educationalStreamId ? streamById.get(s.educationalStreamId) : null);
      const streamSlug = st?.slug || "superieur";
      const streamLabel = st ? normalizeStreamShortLabel(st.slug, st.name) : "Supérieur";
      const discipline = classifyDiscipline(
        s.lesson?.titleFr || s.title,
        s.lesson?.module?.name,
        s.lesson?.category,
      );
      return {
        id: s.id,
        title: s.title.replace(/^Série d'Exercices Corrigés\s*:\s*/i, "").trim(),
        description: s.description,
        streamId: s.educationalStreamId,
        streamSlug,
        streamLabel,
        lessonId: s.lessonId,
        lessonTitle: s.lesson?.titleFr || null,
        lessonSlug: s.lesson?.slug || null,
        discipline,
        exerciseCount: s._count.exercises,
      };
    });

    const exams: SuperieurExamDTO[] = rawExams.map((e) => {
      const st = e.educationalStreamId ? streamById.get(e.educationalStreamId) : null;
      const inferredSlug = st?.slug
        || (/cnc|mp\b/i.test(e.title) ? "cpge-mp" : /mpsi/i.test(e.title) ? "cpge-mpsi" : /mip/i.test(e.title) ? "mip" : /sma|licence/i.test(e.title) ? "licence-sma" : "superieur");
      const inferredLabel = st
        ? normalizeStreamShortLabel(st.slug, st.name)
        : normalizeStreamShortLabel(inferredSlug, "Supérieur");
      const content = (e.content || {}) as { duration?: string; totalPoints?: number; exercises?: unknown[] };
      return {
        id: e.id,
        title: e.title,
        subtitle: e.subtitle,
        type: e.type,
        examType: e.examType,
        streamSlug: inferredSlug,
        streamLabel: inferredLabel,
        duration: content.duration || "3h",
        totalPoints: content.totalPoints || 20,
        exerciseCount: Array.isArray(content.exercises) ? content.exercises.length : 0,
        createdAt: e.createdAt.toISOString(),
      };
    });

    const streams: SuperieurStreamDTO[] = rawStreams
      .map((st) => {
        const sLessons = lessons.filter((l) => l.streamId === st.id);
        const sSeries = series.filter((s) => s.streamId === st.id);
        const sExams = exams.filter((e) => e.streamSlug === st.slug);
        return {
          id: st.id,
          slug: st.slug,
          name: st.name,
          shortLabel: normalizeStreamShortLabel(st.slug, st.name),
          description: st.description,
          completeLessonsCount: sLessons.filter((l) => l.tier === "complete").length,
          summaryLessonsCount: sLessons.filter((l) => l.tier === "summary").length,
          seriesCount: sSeries.length,
          exercisesCount: sSeries.reduce((acc, s) => acc + s.exerciseCount, 0),
          examsCount: sExams.length,
        };
      })
      .sort((a, b) => {
        const rank = (slug: string) =>
          slug.includes("mpsi") ? 1 : slug === "cpge-mp" ? 2 : slug.includes("mip") ? 3 : slug.includes("sma") ? 4 : 5;
        return rank(a.slug) - rank(b.slug);
      });

    return {
      streams,
      lessons,
      series,
      exams,
      totals: {
        completeLessons: lessons.filter((l) => l.tier === "complete").length,
        totalLessons: lessons.length,
        series: series.length,
        exercises: series.reduce((acc, s) => acc + s.exerciseCount, 0),
        exams: exams.length,
      },
    };
  } catch (error) {
    console.error("[getSuperieurCatalogData] Error:", error);
    return {
      streams: [],
      lessons: [],
      series: [],
      exams: [],
      totals: { completeLessons: 0, totalLessons: 0, series: 0, exercises: 0, exams: 0 },
    };
  }
}

export async function getRandomSuperieurExercise(params?: {
  streamSlug?: string;
  discipline?: SuperieurDisciplineId;
  excludeIds?: string[];
}): Promise<SuperieurExerciseDTO | null> {
  try {
    const candidates = await prisma.exercise.findMany({
      where: {
        series: {
          level: "UNIVERSITY",
          public: true,
          ...(params?.streamSlug && params.streamSlug !== "all"
            ? { educationalStream: { slug: params.streamSlug } }
            : {}),
        },
        ...(params?.excludeIds?.length ? { id: { notIn: params.excludeIds } } : {}),
      },
      select: {
        id: true,
        order: true,
        problemTextFr: true,
        hints: true,
        solutionFr: true,
        series: {
          select: {
            id: true,
            title: true,
            educationalStream: { select: { slug: true, name: true } },
            lesson: {
              select: {
                titleFr: true,
                slug: true,
                category: true,
                module: { select: { name: true } },
              },
            },
          },
        },
      },
      take: 120,
    });

    const filtered = candidates.filter((ex) => {
      if (!ex.series) return false;
      if (!params?.discipline) return true;
      const d = classifyDiscipline(
        ex.series.lesson?.titleFr || ex.series.title,
        ex.series.lesson?.module?.name,
        ex.series.lesson?.category,
      );
      return d === params.discipline;
    });

    const pool = filtered.length > 0 ? filtered : candidates;
    if (pool.length === 0) return null;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (!chosen.series) return null;

    const st = chosen.series.educationalStream;
    return {
      id: chosen.id,
      seriesId: chosen.series.id,
      seriesTitle: chosen.series.title.replace(/^Série d'Exercices Corrigés\s*:\s*/i, "").trim(),
      streamLabel: st ? normalizeStreamShortLabel(st.slug, st.name) : "Supérieur",
      discipline: classifyDiscipline(
        chosen.series.lesson?.titleFr || chosen.series.title,
        chosen.series.lesson?.module?.name,
        chosen.series.lesson?.category,
      ),
      lessonTitle: chosen.series.lesson?.titleFr || null,
      lessonSlug: chosen.series.lesson?.slug || null,
      order: chosen.order,
      problemTextFr: chosen.problemTextFr,
      hints: Array.isArray(chosen.hints) ? chosen.hints : [],
      solutionFr: chosen.solutionFr,
    };
  } catch (error) {
    console.error("[getRandomSuperieurExercise] Error:", error);
    return null;
  }
}

export async function getSuperieurExercisesBySeries(seriesId: string): Promise<SuperieurExerciseDTO[]> {
  try {
    const series = await prisma.series.findFirst({
      where: { id: seriesId, level: "UNIVERSITY", public: true },
      include: {
        educationalStream: { select: { slug: true, name: true } },
        lesson: {
          select: {
            titleFr: true,
            slug: true,
            category: true,
            module: { select: { name: true } },
          },
        },
        exercises: { orderBy: { order: "asc" } },
      },
    });
    if (!series) return [];
    const discipline = classifyDiscipline(
      series.lesson?.titleFr || series.title,
      series.lesson?.module?.name,
      series.lesson?.category,
    );
    const streamLabel = series.educationalStream
      ? normalizeStreamShortLabel(series.educationalStream.slug, series.educationalStream.name)
      : "Supérieur";
    const cleanTitle = series.title.replace(/^Série d'Exercices Corrigés\s*:\s*/i, "").trim();

    return series.exercises.map((ex) => ({
      id: ex.id,
      seriesId: series.id,
      seriesTitle: cleanTitle,
      streamLabel,
      discipline,
      lessonTitle: series.lesson?.titleFr || null,
      lessonSlug: series.lesson?.slug || null,
      order: ex.order,
      problemTextFr: ex.problemTextFr,
      hints: Array.isArray(ex.hints) ? ex.hints : [],
      solutionFr: ex.solutionFr,
    }));
  } catch (error) {
    console.error("[getSuperieurExercisesBySeries] Error:", error);
    return [];
  }
}
