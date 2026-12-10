import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { EducationalLevel } from "@prisma/client";
import { generateFicheInternal } from "@/actions/ai-fiche";
import { ministerGenerateFiche } from "@/lib/ai-minister";
import {
  healInvalidFiguresInTextWithAI,
  resolveFigureTriggersInText,
} from "@/lib/ai-figure-architect";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

async function processContentFigures(
  content: any[],
  title: string,
): Promise<any[]> {
  if (!Array.isArray(content)) return [];

  return Promise.all(
    content.map(async (session: any) => {
      const fields = ["demarche", "traceEcrite", "evaluation"] as const;
      const processed: Record<string, string> = {};

      for (const field of fields) {
        const original = String(session[field] || "");
        const resolved = await resolveFigureTriggersInText(original, title);
        const healed = await healInvalidFiguresInTextWithAI(
          resolved.text,
          title,
        );
        processed[field] = healed.text;
      }

      return {
        id: session.id || `session-${Math.random().toString(36).slice(2)}`,
        title: session.title || "Séance",
        duration: session.duration || "",
        demarche: processed.demarche || "",
        traceEcrite: processed.traceEcrite || "",
        evaluation: processed.evaluation || "",
      };
    }),
  );
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json(
        { success: false, error: "Non autorisé" },
        { status: 403 },
      );
    }

    const limit = Math.min(
      10,
      Math.max(1, Number(req.nextUrl.searchParams.get("limit") || 5)),
    );

    const fiches = await prisma.pedagogicalSheet.findMany({
      where: { gradeLevel: { not: "UNIVERSITY" } },
      orderBy: [
        { gradeLevel: "asc" },
        { semester: "asc" },
        { createdAt: "asc" },
      ],
    });

    const results: Array<{
      id: string;
      title: string;
      status: "rewritten" | "skipped" | "failed";
      detail?: string;
    }> = [];

    const batch = fiches.slice(0, limit);

    for (const fiche of batch) {
      const targetTitle = fiche.lessonTitle || "Fiche pédagogique";
      try {
        const lesson = await prisma.lesson.findFirst({
          where: {
            level: fiche.gradeLevel,
            OR: [
              { titleFr: targetTitle },
              { titleFr: { contains: targetTitle, mode: "insensitive" } },
            ],
          },
          select: { id: true },
        });

        if (lesson) {
          await ministerGenerateFiche(lesson.id, session.user?.id || "", {
            force: true,
          });
          results.push({
            id: fiche.id,
            title: targetTitle,
            status: "rewritten",
            detail: "Génération ministérielle",
          });
          continue;
        }

        const generated = await generateFicheInternal(
          `Réécris complètement cette fiche pédagogique avec un niveau officiel marocain, une démarche progressive, des exercices précis et une trace écrite rigoureuse. Titre cible: ${targetTitle}. Niveau: ${fiche.gradeLevel}. Filière: ${fiche.stream || ""}. Semestre: ${fiche.semester}.`,
          `Référence générale: https://dyrassa.com/fiches-pedagogiques/ (parcours Collège/Lycée). Reproduis une structure pédagogique claire inspirée des fiches de référence, sans copier leur contenu protégé. Utilise obligatoirement des déclencheurs GeoGebra pour chaque figure, graphique, transformation ou construction utile.`,
        );

        if (!generated?.content) {
          throw new Error("La génération IA n'a retourné aucun contenu.");
        }

        const processedContent = await processContentFigures(
          generated.content,
          generated.lessonTitle || targetTitle,
        );

        await prisma.pedagogicalSheet.update({
          where: { id: fiche.id },
          data: {
            lessonTitle: generated.lessonTitle || targetTitle,
            duration: generated.duration || fiche.duration,
            capacities: generated.capacities || fiche.capacities,
            programContents: generated.programContents || fiche.programContents,
            pedagogicalGuidelines:
              generated.pedagogicalGuidelines || fiche.pedagogicalGuidelines,
            prerequisites: generated.prerequisites || fiche.prerequisites,
            extensions: generated.extensions || fiche.extensions,
            didacticTools: generated.didacticTools || fiche.didacticTools,
            bilanSequence: generated.bilanSequence || fiche.bilanSequence,
            difficultiesObserved:
              generated.difficultiesObserved || fiche.difficultiesObserved,
            remediationProposed:
              generated.remediationProposed || fiche.remediationProposed,
            observations: generated.observations || fiche.observations,
            content: processedContent,
            status: "PUBLISHED",
            isPublic: true,
          },
        });

        results.push({
          id: fiche.id,
          title: targetTitle,
          status: "rewritten",
          detail: "Génération autonome",
        });
      } catch (error: any) {
        results.push({
          id: fiche.id,
          title: targetTitle,
          status: "failed",
          detail: error?.message || "Erreur inconnue",
        });
      }
    }

    return NextResponse.json({
      success: true,
      total: fiches.length,
      processed: batch.length,
      remaining: Math.max(0, fiches.length - batch.length),
      rewritten: results.filter((result) => result.status === "rewritten")
        .length,
      failed: results.filter((result) => result.status === "failed").length,
      results,
    });
  } catch (error: any) {
    console.error("[rewrite-all] fatal:", error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Erreur serveur inconnue",
        stack:
          process.env.NODE_ENV === "development"
            ? String(error?.stack || "")
            : undefined,
      },
      { status: 500 },
    );
  }
}
