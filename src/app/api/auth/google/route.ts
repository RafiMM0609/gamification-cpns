import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  GOOGLE_PKCE_COOKIE_NAME,
  GOOGLE_STATE_COOKIE_NAME,
  isGoogleOAuthConfigured,
} from "@/lib/server/auth";
import {
  checkRateLimit,
  getClientIp,
  resolveSafeOrigin,
  securityLog,
} from "@/lib/server/security";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`google-init:${ip}`, 20, 15 * 60_000);
  if (!rl.allowed) {
    securityLog("google_oauth_rate_limited", { ip, stage: "init" });
    return NextResponse.json(
      {
        error:
          "Terlalu banyak percobaan login Google. Coba lagi beberapa menit lagi.",
      },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const origin = resolveSafeOrigin(req);

  if (!isGoogleOAuthConfigured()) {
    return NextResponse.redirect(
      new URL("/auth?error=google_not_configured", origin)
    );
  }

  const state = crypto.randomBytes(24).toString("hex");
  const codeVerifier = crypto.randomBytes(32).toString("base64url");
  const codeChallenge = crypto
    .createHash("sha256")
    .update(codeVerifier)
    .digest("base64url");

  const secure =
    process.env.COOKIE_SECURE === "true" || origin.startsWith("https://");
  const cookieOpts = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: 600,
  };

  const cookieStore = await cookies();
  cookieStore.set(GOOGLE_STATE_COOKIE_NAME, state, cookieOpts);
  cookieStore.set(GOOGLE_PKCE_COOKIE_NAME, codeVerifier, cookieOpts);

  const redirectUri = `${origin}/api/auth/google/callback`;
  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!.trim(),
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
    prompt: "select_account",
  });

  return NextResponse.redirect(
    `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
  );
}
