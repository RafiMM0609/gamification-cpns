import { NextRequest, NextResponse } from "next/server";
import { saveQuestionReport } from "@/lib/server/questions";
import {
  checkRateLimit,
  getClientIp,
  securityLog,
  verifySameOrigin,
} from "@/lib/server/security";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    securityLog("csrf_origin_blocked", { route: "/api/questions/report" });
    return NextResponse.json({ error: "Origin tidak diizinkan." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rl = checkRateLimit(`report:ip:${ip}`, 10, 10 * 60_000);
  if (!rl.allowed) {
    securityLog("rate_limited", { route: "/api/questions/report", ip });
    return NextResponse.json(
      { error: "Terlalu banyak laporan. Coba beberapa menit lagi." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = (await req.json()) as {
      questionId?: unknown;
      reason?: unknown;
    };
    const questionId =
      typeof body.questionId === "string" ? body.questionId.trim() : "";
    const reason =
      typeof body.reason === "string" && body.reason.trim().length > 0
        ? body.reason.trim()
        : "Perlu dicek ulang";

    if (!questionId || questionId.length > 100) {
      return NextResponse.json(
        { error: "questionId tidak valid" },
        { status: 400 }
      );
    }
    if (reason.length > 500) {
      return NextResponse.json(
        { error: "Alasan maksimal 500 karakter" },
        { status: 400 }
      );
    }

    const saved = await saveQuestionReport(questionId, reason);
    return NextResponse.json({ ok: true, reportId: saved.id });
  } catch (err) {
    console.error("POST /api/questions/report error:", err);
    return NextResponse.json(
      { error: "Gagal menyimpan laporan soal" },
      { status: 500 }
    );
  }
}
