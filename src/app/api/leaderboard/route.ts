import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/server/auth";
import { ensureDbReady } from "@/lib/server/db";
import {
  checkRateLimit,
  getClientIp,
  sanitizeProgressPayload,
} from "@/lib/server/security";
import {
  createDefaultProgress,
  currentWeekKey,
  getRankProgress,
  type RankIconName,
} from "@/lib/store";

export interface LeaderboardEntry {
  pos: number;
  name: string;
  level: number;
  rankTitle: string;
  rankIcon: RankIconName;
  weeklyXp: number;
  xp: number;
  streak: number;
  isSelf: boolean;
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rl = checkRateLimit(`leaderboard:${ip}`, 60, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  try {
    const [db, session] = await Promise.all([
      ensureDbReady(),
      getCurrentSession(),
    ]);
    const currentUser = session?.user ?? null;
    const wk = currentWeekKey();

    const res = await db.execute({
      sql: `SELECT id, name, progress_json FROM users LIMIT 500`,
      args: [],
    });

    interface RawRow {
      id: string;
      name: string;
      level: number;
      rankTitle: string;
      rankIcon: RankIconName;
      weeklyXp: number;
      xp: number;
      streak: number;
      isSelf: boolean;
    }

    const rawEntries: RawRow[] = res.rows.map((row) => {
      const r = row as unknown as Record<string, unknown>;
      const id = String(r.id);
      const rawName = String(r.name || "Pejuang NIP").trim();
      let prog = createDefaultProgress();
      if (r.progress_json && typeof r.progress_json === "string") {
        try {
          const parsed = sanitizeProgressPayload(JSON.parse(r.progress_json));
          if (parsed) prog = parsed;
        } catch {
          // fallback to default
        }
      }
      const rank = getRankProgress(prog).current;
      const weeklyXp = prog.weeklyKey === wk ? prog.weeklyXp : 0;
      return {
        id,
        name: rawName.slice(0, 32) || "Pejuang NIP",
        level: rank.level,
        rankTitle: rank.title,
        rankIcon: rank.icon,
        weeklyXp,
        xp: prog.xp,
        streak: prog.streak,
        isSelf: Boolean(currentUser && currentUser.id === id),
      };
    });

    rawEntries.sort((a, b) => {
      if (b.weeklyXp !== a.weeklyXp) return b.weeklyXp - a.weeklyXp;
      if (b.xp !== a.xp) return b.xp - a.xp;
      return b.streak - a.streak;
    });

    const ranked: LeaderboardEntry[] = rawEntries.map((item, idx) => ({
      pos: idx + 1,
      name: item.name,
      level: item.level,
      rankTitle: item.rankTitle,
      rankIcon: item.rankIcon,
      weeklyXp: item.weeklyXp,
      xp: item.xp,
      streak: item.streak,
      isSelf: item.isSelf,
    }));

    const top = ranked.slice(0, 10);
    const myEntry = ranked.find((r) => r.isSelf) ?? null;

    return NextResponse.json({
      weekKey: wk,
      totalPlayers: ranked.length,
      entries: top,
      myEntry,
    });
  } catch (err) {
    console.error("GET /api/leaderboard error:", err);
    return NextResponse.json(
      { error: "Gagal memuat papan peringkat." },
      { status: 500 }
    );
  }
}
