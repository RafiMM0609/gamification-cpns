import { readHistory } from "@/lib/questions/history";
import { NextRequest, NextResponse } from "next/server";
import { generateMiniTryoutFromDb } from "@/lib/server/questions";

export async function GET(req: NextRequest) {
  try {
    const excludeIds = readHistory(req.nextUrl.searchParams);

    const questions = await generateMiniTryoutFromDb(excludeIds);
    return NextResponse.json({ questions });
  } catch (err) {
    console.error("GET /api/tryout error:", err);
    return NextResponse.json(
      { error: "Gagal menyiapkan simulasi CAT dari SQLite" },
      { status: 500 }
    );
  }
}
