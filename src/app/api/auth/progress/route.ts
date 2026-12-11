import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession, saveUserProgressJson } from "@/lib/server/auth";
import {
  checkRateLimit,
  sanitizeProgressPayload,
  securityLog,
  verifySameOrigin,
} from "@/lib/server/security";

export async function PUT(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    securityLog("csrf_origin_blocked", { route: "/api/auth/progress" });
    return NextResponse.json({ error: "Origin tidak diizinkan." }, { status: 403 });
  }

  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rl = checkRateLimit(`progress:${session.user.id}`, 60, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak sinkronisasi." },
        { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
      );
    }

    const rawBody = await req.json();
    const clean = sanitizeProgressPayload(rawBody);
    if (!clean) {
      return NextResponse.json(
        { error: "Format payload progres tidak valid." },
        { status: 400 }
      );
    }

    await saveUserProgressJson(session.user.id, JSON.stringify(clean));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("PUT /api/auth/progress error:", err);
    return NextResponse.json(
      { error: "Gagal menyinkronkan progres." },
      { status: 500 }
    );
  }
}
