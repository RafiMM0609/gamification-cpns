import { NextRequest, NextResponse } from "next/server";
import {
  createSession,
  isValidEmail,
  loginEmailUser,
  normalizeEmail,
} from "@/lib/server/auth";
import {
  checkRateLimit,
  getClientIp,
  resolveSafeOrigin,
  securityLog,
  verifySameOrigin,
} from "@/lib/server/security";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    securityLog("csrf_origin_blocked", { route: "/api/auth/login" });
    return NextResponse.json({ error: "Origin tidak diizinkan." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const ipLimit = checkRateLimit(`login:ip:${ip}`, 15, 15 * 60_000);
  if (!ipLimit.allowed) {
    securityLog("rate_limited", { route: "/api/auth/login", ip });
    return NextResponse.json(
      {
        error: `Terlalu banyak percobaan login. Coba lagi dalam ${ipLimit.retryAfterSec} detik.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(ipLimit.retryAfterSec) },
      }
    );
  }

  try {
    const body = (await req.json()) as {
      email?: unknown;
      password?: unknown;
    };

    const email = typeof body.email === "string" ? normalizeEmail(body.email) : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!isValidEmail(email) || password.length === 0 || password.length > 128) {
      return NextResponse.json(
        { error: "Masukkan email dan password yang valid." },
        { status: 400 }
      );
    }

    const acctLimit = checkRateLimit(`login:acct:${ip}:${email}`, 8, 15 * 60_000);
    if (!acctLimit.allowed) {
      securityLog("login_bruteforce_blocked", { ip });
      return NextResponse.json(
        {
          error: `Terlalu banyak percobaan gagal. Coba lagi dalam ${acctLimit.retryAfterSec} detik.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(acctLimit.retryAfterSec) },
        }
      );
    }

    const result = await loginEmailUser({ email, password });
    if (!result) {
      securityLog("auth_login_failed", { ip });
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    const isHttps = resolveSafeOrigin(req).startsWith("https://");
    await createSession(result.user.id, isHttps);
    securityLog("auth_login_success", { userId: result.user.id, ip });

    return NextResponse.json({
      user: result.user,
      progress: result.progressJson ? JSON.parse(result.progressJson) : null,
    });
  } catch (err) {
    console.error("POST /api/auth/login error:", err);
    return NextResponse.json(
      { error: "Gagal masuk ke akun." },
      { status: 500 }
    );
  }
}
