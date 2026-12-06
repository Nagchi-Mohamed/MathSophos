import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { canAccessAdmin } from "@/lib/roles";
import {
  getAuditScheduleConfig,
  inspectAndHealPlatformContent,
  updateAuditScheduleConfig,
} from "@/lib/ai-minister";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user || !canAccessAdmin(session.user.role)) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
    }

    const data = await getAuditScheduleConfig();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error("[GET /api/admin/minister/audit] Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Erreur serveur" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || !canAccessAdmin(session.user.role)) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
    }

    const body = await req.json();
    const updated = await updateAuditScheduleConfig({
      enabled: typeof body.enabled === "boolean" ? body.enabled : undefined,
      intervalDays: body.intervalDays !== undefined ? Number(body.intervalDays) : undefined,
      maxAiRebuildsPerRun:
        body.maxAiRebuildsPerRun !== undefined ? Number(body.maxAiRebuildsPerRun) : undefined,
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    console.error("[PATCH /api/admin/minister/audit] Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Erreur lors de la mise à jour" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || !canAccessAdmin(session.user.role)) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const result = await inspectAndHealPlatformContent({
      trigger: "MANUAL",
      respectSchedule: false,
      skipAiRebuild: Boolean(body.skipAiRebuild),
      maxAiRebuilds:
        typeof body.maxAiRebuilds === "number" ? Math.min(25, Math.max(0, body.maxAiRebuilds)) : undefined,
    });

    return NextResponse.json({ success: true, ...result });
  } catch (error: any) {
    console.error("[POST /api/admin/minister/audit] Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Erreur lors de l'inspection" },
      { status: 500 }
    );
  }
}
