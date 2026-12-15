import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  createSession,
  GOOGLE_PKCE_COOKIE_NAME,
  GOOGLE_STATE_COOKIE_NAME,
  isGoogleOAuthConfigured,
  timingSafeEqualStr,
  upsertGoogleUser,
} from "@/lib/server/auth";
import {
  checkRateLimit,
  getClientIp,
  resolveSafeOrigin,
  securityLog,
} from "@/lib/server/security";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`google-cb:${ip}`, 25, 15 * 60_000);
  if (!rl.allowed) {
    securityLog("google_oauth_rate_limited", { ip, stage: "callback" });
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

  const cookieStore = await cookies();
  const expectedState = cookieStore.get(GOOGLE_STATE_COOKIE_NAME)?.value;
  const codeVerifier = cookieStore.get(GOOGLE_PKCE_COOKIE_NAME)?.value;
  cookieStore.delete(GOOGLE_STATE_COOKIE_NAME);
  cookieStore.delete(GOOGLE_PKCE_COOKIE_NAME);

  const sp = req.nextUrl.searchParams;
  if (sp.get("error")) {
    return NextResponse.redirect(new URL("/auth?error=google_denied", origin));
  }

  const code = sp.get("code");
  const state = sp.get("state");

  if (
    !code ||
    !state ||
    !expectedState ||
    !codeVerifier ||
    !timingSafeEqualStr(state, expectedState)
  ) {
    securityLog("google_oauth_invalid_state", {});
    return NextResponse.redirect(
      new URL("/auth?error=google_invalid_state", origin)
    );
  }

  try {
    const redirectUri = `${origin}/api/auth/google/callback`;
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!.trim(),
        client_secret: process.env.GOOGLE_CLIENT_SECRET!.trim(),
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
        code_verifier: codeVerifier,
      }),
    });

    if (!tokenRes.ok) {
      throw new Error(`Google token exchange failed: ${tokenRes.status}`);
    }

    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenData.access_token) {
      throw new Error("Missing access_token from Google");
    }

    const profileRes = await fetch(
      "https://www.googleapis.com/oauth2/v3/userinfo",
      {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      }
    );
    if (!profileRes.ok) {
      throw new Error(`Google userinfo failed: ${profileRes.status}`);
    }

    const profile = (await profileRes.json()) as {
      sub?: string;
      email?: string;
      email_verified?: boolean;
      name?: string;
      picture?: string;
    };

    // Security: strictly require verified Google email before account linking/creation
    if (!profile.sub || !profile.email || profile.email_verified !== true) {
      securityLog("google_oauth_unverified_email", {});
      return NextResponse.redirect(
        new URL("/auth?error=google_failed", origin)
      );
    }

    const { user } = await upsertGoogleUser({
      googleId: profile.sub,
      email: profile.email,
      name: profile.name || profile.email.split("@")[0],
      avatarUrl: profile.picture || "",
    });

    await createSession(user.id, origin.startsWith("https://"));
    securityLog("google_oauth_success", { userId: user.id });
    return NextResponse.redirect(new URL("/?auth=welcome", origin));
  } catch (err) {
    console.error("GET /api/auth/google/callback error:", err);
    securityLog("google_oauth_error", {});
    return NextResponse.redirect(new URL("/auth?error=google_failed", origin));
  }
}
