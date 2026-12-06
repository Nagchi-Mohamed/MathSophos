import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { canAccessAdmin } from "@/lib/roles";
import { syncMoroccanCurriculum } from "@/lib/ai-minister";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user || !canAccessAdmin(session.user.role)) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
    }

    const body = await req.json().catch(() => ({}));
    const result = await syncMoroccanCurriculum({
      publishExisting: body?.publishExisting !== false,
    });

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error("[POST /api/admin/minister/sync] Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Erreur serveur" },
      { status: 500 }
    );
  }
}
