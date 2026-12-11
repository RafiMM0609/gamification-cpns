import { NextResponse } from "next/server";
import {
  getCurrentSession,
  isGoogleOAuthConfigured,
} from "@/lib/server/auth";

export async function GET() {
  try {
    const session = await getCurrentSession();
    let parsedProgress: unknown = null;
    if (session?.progressJson) {
      try {
        parsedProgress = JSON.parse(session.progressJson);
      } catch {
        parsedProgress = null;
      }
    }
    return NextResponse.json({
      user: session?.user ?? null,
      progress: parsedProgress,
      googleEnabled: isGoogleOAuthConfigured(),
    });
  } catch (err) {
    console.error("GET /api/auth/me error:", err);
    return NextResponse.json(
      { user: null, progress: null, googleEnabled: isGoogleOAuthConfigured() },
      { status: 200 }
    );
  }
}
