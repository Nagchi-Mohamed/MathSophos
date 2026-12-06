import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { canAccessAdmin } from "@/lib/roles";
import { getMinisterialCoverageReport } from "@/lib/ai-minister";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user || !canAccessAdmin(session.user.role)) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
    }

    const report = await getMinisterialCoverageReport();
    return NextResponse.json({ success: true, data: report });
  } catch (error: any) {
    console.error("[GET /api/admin/minister/status] Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Erreur serveur" },
      { status: 500 }
    );
  }
}
