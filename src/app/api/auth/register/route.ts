import { NextRequest, NextResponse } from "next/server";
import {
  createSession,
  isValidEmail,
  normalizeEmail,
  registerEmailUser,
} from "@/lib/server/auth";
import {
  checkRateLimit,
  getClientIp,
  resolveSafeOrigin,
  sanitizeProgressPayload,
  securityLog,
  verifySameOrigin,
} from "@/lib/server/security";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    securityLog("csrf_origin_blocked", { route: "/api/auth/register" });
    return NextResponse.json({ error: "Origin tidak diizinkan." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rl = checkRateLimit(`register:ip:${ip}`, 6, 15 * 60_000);
  if (!rl.allowed) {
    securityLog("rate_limited", { route: "/api/auth/register", ip });
    return NextResponse.json(
      {
        error: `Terlalu banyak pendaftaran. Coba lagi dalam ${rl.retryAfterSec} detik.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rl.retryAfterSec) },
      }
    );
  }

  try {
    const body = (await req.json()) as {
      name?: unknown;
      email?: unknown;
      password?: unknown;
      localProgress?: unknown;
    };

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? normalizeEmail(body.email) : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (name.length < 2 || name.length > 60) {
      return NextResponse.json(
        { error: "Nama harus 2–60 karakter." },
        { status: 400 }
      );
    }
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Format email tidak valid." },
        { status: 400 }
      );
    }
    if (password.length < 6 || password.length > 128) {
      return NextResponse.json(
        { error: "Password minimal 6 karakter." },
        { status: 400 }
      );
    }

    let initialProgressJson = "";
    if (body.localProgress !== undefined) {
      const clean = sanitizeProgressPayload(body.localProgress);
      if (clean) {
        initialProgressJson = JSON.stringify(clean);
      }
    }

    const { user, progressJson } = await registerEmailUser({
      name,
      email,
      password,
      initialProgressJson,
    });
    const isHttps = resolveSafeOrigin(req).startsWith("https://");
    await createSession(user.id, isHttps);
    securityLog("auth_register_success", { userId: user.id, ip });

    return NextResponse.json(
      {
        user,
        progress: progressJson ? JSON.parse(progressJson) : null,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === "EMAIL_EXISTS") {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan masuk." },
        { status: 409 }
      );
    }
    console.error("POST /api/auth/register error:", err);
    return NextResponse.json(
      { error: "Gagal mendaftar akun." },
      { status: 500 }
    );
  }
}
