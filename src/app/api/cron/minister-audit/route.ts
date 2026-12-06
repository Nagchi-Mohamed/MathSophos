import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { canAccessAdmin } from "@/lib/roles";
import { inspectAndHealPlatformContent } from "@/lib/ai-minister";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET;
    const isCronAuthorized = Boolean(cronSecret && authHeader === `Bearer ${cronSecret}`);

    let isAdmin = false;
    if (!isCronAuthorized) {
      const session = await auth();
      isAdmin = Boolean(session?.user && canAccessAdmin(session.user.role));
    }

    if (!isCronAuthorized && !isAdmin) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const force = searchParams.get("force") === "true";

    const result = await inspectAndHealPlatformContent({
      trigger: isCronAuthorized ? "CRON" : "MANUAL",
      respectSchedule: !force,
    });

    return NextResponse.json({ success: true, ...result });
  } catch (error: any) {
    console.error("[GET /api/cron/minister-audit] Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Erreur lors de l'audit périodique" },
      { status: 500 }
    );
  }
}
