import { NextRequest, NextResponse } from "next/server";
import type { DrillMode } from "@/lib/questions/types";
import {
  getDbStats,
  getDrillQuestionsFromDb,
  queryByIds,
} from "@/lib/server/questions";

const VALID_MODES = new Set<DrillMode>([
  "twk",
  "tiu-numerik",
  "tiu-figural",
  "tiu-verbal",
  "tkp",
  "campuran",
  "sprint",
  "vault",
]);

export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const idsParam = sp.get("ids");
    if (idsParam !== null) {
      const ids = idsParam
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 100);
      const questions = await queryByIds(ids);
      return NextResponse.json({ questions });
    }

    const rawMode = (sp.get("mode") || "campuran") as DrillMode;
    const mode: DrillMode = VALID_MODES.has(rawMode) ? rawMode : "campuran";
    const vaultIds = (sp.get("vaultIds") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 100);
    const excludeIds = (sp.get("excludeIds") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 300);

    const [questions, stats] = await Promise.all([
      getDrillQuestionsFromDb(mode, vaultIds, excludeIds),
      getDbStats(),
    ]);

    return NextResponse.json({ mode, questions, stats });
  } catch (err) {
    console.error("GET /api/questions error:", err);
    return NextResponse.json(
      { error: "Gagal memuat soal dari SQLite" },
      { status: 500 }
    );
  }
}
