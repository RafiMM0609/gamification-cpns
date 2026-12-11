import { NextRequest, NextResponse } from "next/server";
import { clearSession } from "@/lib/server/auth";
import { securityLog, verifySameOrigin } from "@/lib/server/security";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    securityLog("csrf_origin_blocked", { route: "/api/auth/logout" });
    return NextResponse.json({ error: "Origin tidak diizinkan." }, { status: 403 });
  }
  try {
    await clearSession();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("POST /api/auth/logout error:", err);
    return NextResponse.json({ error: "Gagal keluar." }, { status: 500 });
  }
}
