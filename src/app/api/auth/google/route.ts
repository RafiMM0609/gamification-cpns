import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  GOOGLE_STATE_COOKIE_NAME,
  isGoogleOAuthConfigured,
} from "@/lib/server/auth";
import { resolveSafeOrigin } from "@/lib/server/security";

export async function GET(req: NextRequest) {
  const origin = resolveSafeOrigin(req);

  if (!isGoogleOAuthConfigured()) {
    return NextResponse.redirect(
      new URL("/auth?error=google_not_configured", origin)
    );
  }

  const state = crypto.randomBytes(24).toString("hex");
  const cookieStore = await cookies();
  cookieStore.set(GOOGLE_STATE_COOKIE_NAME, state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.COOKIE_SECURE === "true" || origin.startsWith("https://"),
    path: "/",
    maxAge: 600,
  });

  const redirectUri = `${origin}/api/auth/google/callback`;
  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!.trim(),
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    prompt: "select_account",
  });

  return NextResponse.redirect(
    `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
  );
}
