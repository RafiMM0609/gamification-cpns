import { HISTORY_LIMIT } from "@/lib/questions/history";
import type { NextRequest } from "next/server";
import type { Category } from "@/lib/questions/types";
import type { CategoryStats, TryoutRecord, UserProgress } from "@/lib/store";

// =========================================================
// 1. Sliding-Window In-Memory Rate Limiter
// =========================================================
interface RateBucket {
  timestamps: number[];
}

const buckets = new Map<string, RateBucket>();
let lastPrune = Date.now();

function pruneBuckets(now: number) {
  if (now - lastPrune < 60_000) return;
  lastPrune = now;
  const maxAge = 30 * 60_000;
  for (const [key, bucket] of buckets.entries()) {
    const fresh = bucket.timestamps.filter((t) => now - t < maxAge);
    if (fresh.length === 0) buckets.delete(key);
    else bucket.timestamps = fresh;
  }
}

export function getClientIp(req: NextRequest): string {
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp.slice(0, 64);

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);

  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  return "local";
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number; remaining: number } {
  const now = Date.now();
  pruneBuckets(now);

  const bucket = buckets.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);

  if (bucket.timestamps.length >= limit) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(key, bucket);
    return { allowed: false, retryAfterSec, remaining: 0 };
  }

  bucket.timestamps.push(now);
  buckets.set(key, bucket);
  return {
    allowed: true,
    retryAfterSec: 0,
    remaining: Math.max(0, limit - bucket.timestamps.length),
  };
}

// =========================================================
// 2. Origin / CSRF Verification for Mutating Requests
// =========================================================
export function verifySameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // Non-browser clients / same-origin curl without Origin header
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!host) return false;

  try {
    const originHost = new URL(origin).host;
    if (originHost === host) return true;
    const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
    if (configured && new URL(configured).host === originHost) return true;
    return false;
  } catch {
    return false;
  }
}

export function resolveSafeOrigin(req: NextRequest): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");

  const rawHost =
    req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  // Strictly allow only safe hostname:port characters (prevents header injection)
  const safeHost = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost) ? rawHost : "";
  const protoHeader = req.headers.get("x-forwarded-proto");
  const proto =
    protoHeader === "https" || protoHeader === "http"
      ? protoHeader
      : req.nextUrl.protocol.replace(":", "") || "http";

  return safeHost ? `${proto}://${safeHost}` : req.nextUrl.origin;
}

// =========================================================
// 3. Strict Progress Payload Sanitizer (Input Validation)
// =========================================================
function clampInt(v: unknown, min: number, max: number, fallback = 0): number {
  if (typeof v !== "number" || !Number.isFinite(v)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(v)));
}

function cleanStringArray(
  v: unknown,
  maxItems: number,
  maxLen = 100
): string[] {
  if (!Array.isArray(v)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of v) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim().slice(0, maxLen);
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
    if (out.length >= maxItems) break;
  }
  return out;
}

function cleanDateStr(v: unknown): string {
  if (typeof v !== "string") return "";
  return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
}

function cleanWeekStr(v: unknown): string {
  if (typeof v !== "string") return "";
  return /^\d{4}-W\d{2}$/.test(v) ? v : "";
}

function cleanCategoryStats(raw: unknown): CategoryStats {
  const o = (raw && typeof raw === "object"
    ? raw
    : {}) as Record<string, unknown>;
  return {
    answered: clampInt(o.answered, 0, 1_000_000, 0),
    optimal: clampInt(o.optimal, 0, 1_000_000, 0),
    points: clampInt(o.points, 0, 5_000_000, 0),
    maxPoints: clampInt(o.maxPoints, 0, 5_000_000, 0),
  };
}

function cleanTryoutHistory(raw: unknown): TryoutRecord[] {
  if (!Array.isArray(raw)) return [];
  const out: TryoutRecord[] = [];
  for (const item of raw.slice(0, 20)) {
    if (!item || typeof item !== "object") continue;
    const o = item as Record<string, unknown>;
    const id = typeof o.id === "string" ? o.id.slice(0, 64) : "";
    const at = typeof o.at === "string" ? o.at.slice(0, 40) : "";
    if (!id || !at) continue;
    out.push({
      id,
      at,
      totalScore: clampInt(o.totalScore, 0, 600, 0),
      maxTotalScore: clampInt(o.maxTotalScore, 1, 600, 75),
      allPassed: Boolean(o.allPassed),
      twk: clampInt(o.twk, 0, 200, 0),
      tiu: clampInt(o.tiu, 0, 200, 0),
      tkp: clampInt(o.tkp, 0, 300, 0),
    });
  }
  return out;
}

export function sanitizeProgressPayload(raw: unknown): UserProgress | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const o = raw as Record<string, unknown>;
  const rawStats = (o.stats && typeof o.stats === "object"
    ? o.stats
    : {}) as Record<Category, unknown>;

  return {
    xp: clampInt(o.xp, 0, 1_000_000, 0),
    streak: clampInt(o.streak, 0, 10_000, 0),
    streakFreezes: clampInt(o.streakFreezes, 0, 3, 1),
    streakFrozenDate: cleanDateStr(o.streakFrozenDate),
    lastActiveDate: cleanDateStr(o.lastActiveDate),
    lastScratchDate: cleanDateStr(o.lastScratchDate),
    answeredToday: clampInt(o.answeredToday, 0, 5_000, 0),
    dailyGoal: clampInt(o.dailyGoal, 1, 200, 10),
    dailyComboToday: clampInt(o.dailyComboToday, 0, 500, 0),
    dailySessionsToday: clampInt(o.dailySessionsToday, 0, 500, 0),
    dailyChestClaimedDate: cleanDateStr(o.dailyChestClaimedDate),
    sprintBestScore: clampInt(o.sprintBestScore, 0, 10_000, 0),
    sprintBestCount: clampInt(o.sprintBestCount, 0, 1_000, 0),
    weeklyXp: clampInt(o.weeklyXp, 0, 1_000_000, 0),
    weeklyKey: cleanWeekStr(o.weeklyKey),
    sfxEnabled: typeof o.sfxEnabled === "boolean" ? o.sfxEnabled : true,
    vaultIds: cleanStringArray(o.vaultIds, 200, 100),
    seenIds: cleanStringArray(o.seenIds, HISTORY_LIMIT, 100),
    unlockedBadges: cleanStringArray(o.unlockedBadges, 50, 64),
    stats: {
      TWK: cleanCategoryStats(rawStats.TWK),
      TIU: cleanCategoryStats(rawStats.TIU),
      TKP: cleanCategoryStats(rawStats.TKP),
    },
    tryoutHistory: cleanTryoutHistory(o.tryoutHistory),
  };
}

// =========================================================
// 4. Structured Security Audit Logger (Never logs secrets)
// =========================================================
export function securityLog(
  event: string,
  meta: Record<string, string | number | boolean>
): void {
  const entry = {
    ts: new Date().toISOString(),
    scope: "security",
    event,
    ...meta,
  };
  console.info(JSON.stringify(entry));
}
