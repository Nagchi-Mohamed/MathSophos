import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { EducationalLevel } from "@prisma/client";
import { ministerGenerateFiche } from "@/lib/ai-minister";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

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

        results.push({
          id: fiche.id,
          title: targetTitle,
          status: "failed",
          detail: "Aucune leçon correspondante trouvée pour cette fiche.",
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
