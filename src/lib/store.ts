import { HISTORY_LIMIT } from "./questions/history";
import { scheduleProgressSync } from "./auth-client";
import type { Category } from "./questions/types";

export interface CategoryStats {
  answered: number;
  optimal: number;
  points: number;
  maxPoints: number;
}

export interface TryoutRecord {
  id: string;
  at: string;
  totalScore: number;
  maxTotalScore: number;
  allPassed: boolean;
  twk: number;
  tiu: number;
  tkp: number;
}

export interface UserProgress {
  xp: number;
  streak: number;
  streakFreezes: number;
  streakFrozenDate: string; // YYYY-MM-DD
  lastActiveDate: string; // YYYY-MM-DD
  lastScratchDate: string; // YYYY-MM-DD
  answeredToday: number;
  dailyGoal: number;
  dailyComboToday: number;
  dailySessionsToday: number;
  dailyChestClaimedDate: string; // YYYY-MM-DD
  sprintBestScore: number;
  sprintBestCount: number;
  weeklyXp: number;
  weeklyKey: string; // YYYY-Www
  sfxEnabled: boolean;
  vaultIds: string[];
  seenIds: string[];
  unlockedBadges: string[];
  stats: Record<Category, CategoryStats>;
  tryoutHistory: TryoutRecord[];
}

export type RankIconName =
  | "shirt"
  | "briefcase"
  | "star"
  | "award"
  | "landmark"
  | "crown";

export type BadgeIconName =
  | "footprints"
  | "flame"
  | "sparkles"
  | "zap"
  | "gift"
  | "shield"
  | "moon"
  | "timer"
  | "landmark"
  | "crown"
  | "award";

export interface RankGate {
  minPassedTryouts?: number;
  requireCleanVault?: boolean;
}

export interface RankInfo {
  level: number;
  title: string;
  minXp: number;
  nextXp: number;
  icon: RankIconName;
  gate?: RankGate;
}

export const RANKS: RankInfo[] = [
  { level: 1, title: "Pejuang Muda", minXp: 0, nextXp: 150, icon: "shirt" },
  {
    level: 2,
    title: "Lulus Administrasi",
    minXp: 150,
    nextXp: 400,
    icon: "briefcase",
  },
  {
    level: 3,
    title: "Peserta CAT",
    minXp: 400,
    nextXp: 800,
    icon: "briefcase",
  },
  {
    level: 4,
    title: "Tembus Passing Grade",
    minXp: 800,
    nextXp: 1400,
    icon: "star",
    gate: { minPassedTryouts: 1 },
  },
  { level: 5, title: "Top 10% SKD", minXp: 1400, nextXp: 2200, icon: "star" },
  {
    level: 6,
    title: "Kandidat SKB",
    minXp: 2200,
    nextXp: 3300,
    icon: "award",
    gate: { minPassedTryouts: 2 },
  },
  {
    level: 7,
    title: "Calon NIP",
    minXp: 3300,
    nextXp: 4800,
    icon: "award",
    gate: { minPassedTryouts: 3, requireCleanVault: true },
  },
  {
    level: 8,
    title: "CPNS Muda",
    minXp: 4800,
    nextXp: 6800,
    icon: "landmark",
  },
  {
    level: 9,
    title: "ASN Muda Korpri",
    minXp: 6800,
    nextXp: 9500,
    icon: "landmark",
    gate: { minPassedTryouts: 5 },
  },
  {
    level: 10,
    title: "Sultan NIP",
    minXp: 9500,
    nextXp: 9500,
    icon: "crown",
    gate: { minPassedTryouts: 7, requireCleanVault: true },
  },
];

export interface BadgeDef {
  id: string;
  title: string;
  desc: string;
  rarity: "COMMON" | "RARE" | "EPIC" | "LEGEND";
  icon: BadgeIconName;
}

export const BADGE_DEFS: BadgeDef[] = [
  {
    id: "first-drill",
    title: "Langkah Pertama",
    desc: "Selesaikan sesi latihan cepat pertama bersama Oyen.",
    rarity: "COMMON",
    icon: "footprints",
  },
  {
    id: "night-owl",
    title: "Pejuang Jalur Malam",
    desc: "Tetap gas latihan soal antara pukul 21.00 sampai 05.00.",
    rarity: "COMMON",
    icon: "moon",
  },
  {
    id: "combo-3",
    title: "Mode Barbar x3",
    desc: "Raih combo 3 jawaban optimal berturut-turut.",
    rarity: "RARE",
    icon: "flame",
  },
  {
    id: "daily-hero",
    title: "Pejuang Konsisten",
    desc: "Capai target harian 10 soal dalam sehari.",
    rarity: "RARE",
    icon: "zap",
  },
  {
    id: "daily-chest",
    title: "Pemburu Peti",
    desc: "Tuntaskan seluruh 3 Misi Harian dan klaim Peti Bonus.",
    rarity: "RARE",
    icon: "gift",
  },
  {
    id: "streak-3",
    title: "Api Menyala 3 Hari",
    desc: "Jaga streak belajar 3 hari berturut-turut tanpa putus.",
    rarity: "RARE",
    icon: "flame",
  },
  {
    id: "combo-5",
    title: "On Fire x5",
    desc: "Raih combo 5 jawaban optimal berturut-turut tanpa meleset.",
    rarity: "EPIC",
    icon: "sparkles",
  },
  {
    id: "streak-7",
    title: "Disiplin 7 Hari",
    desc: "Pertahankan streak belajar selama 7 hari penuh.",
    rarity: "EPIC",
    icon: "shield",
  },
  {
    id: "sprint-10",
    title: "Kilat 60 Detik",
    desc: "Jawab minimal 8 soal optimal dalam 1 sesi Sprint 60 Detik.",
    rarity: "EPIC",
    icon: "timer",
  },
  {
    id: "pass-tryout",
    title: "Lolos Passing Grade",
    desc: "Lulus seluruh subtes TWK, TIU, dan TKP pada Mini Tryout CAT.",
    rarity: "EPIC",
    icon: "landmark",
  },
  {
    id: "vault-cleaner",
    title: "Anti Jebakan Soal",
    desc: "Berhasil menaklukkan kembali soal dari Mistake Vault.",
    rarity: "LEGEND",
    icon: "crown",
  },
  {
    id: "master-skd",
    title: "Master 3 Subtes",
    desc: "Capai akurasi >= 80% di TWK, TIU, dan TKP (min. 5 soal tiap subtes).",
    rarity: "LEGEND",
    icon: "award",
  },
];

export interface CelebrationPayload {
  rankUp?: RankInfo;
  badges?: BadgeDef[];
  streakFreezeSaved?: boolean;
  chestReward?: { xp: number; freezeAdded: boolean };
}

export function emitCelebration(payload: CelebrationPayload): void {
  if (typeof window === "undefined") return;
  if (
    !payload.rankUp &&
    (!payload.badges || payload.badges.length === 0) &&
    !payload.streakFreezeSaved &&
    !payload.chestReward
  ) {
    return;
  }
  window.dispatchEvent(
    new CustomEvent<CelebrationPayload>("oyen-celebration", { detail: payload })
  );
}

const STORAGE_KEY = "cpns.oyen.progress.v1";

export function todayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function currentWeekKey(date = new Date()): string {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(
    ((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  );
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

function dateDiffDays(fromISO: string, toISO: string): number {
  if (!fromISO || !toISO) return -1;
  const [fy, fm, fd] = fromISO.split("-").map(Number);
  const [ty, tm, td] = toISO.split("-").map(Number);
  if (!fy || !fm || !fd || !ty || !tm || !td) return -1;
  const fromUtc = Date.UTC(fy, fm - 1, fd);
  const toUtc = Date.UTC(ty, tm - 1, td);
  return Math.round((toUtc - fromUtc) / 86400000);
}

function addWeeklyXp(
  prev: UserProgress,
  deltaXp: number
): { weeklyXp: number; weeklyKey: string } {
  const wk = currentWeekKey();
  const base = prev.weeklyKey === wk ? prev.weeklyXp : 0;
  return {
    weeklyXp: Math.max(0, base + Math.max(0, deltaXp)),
    weeklyKey: wk,
  };
}

function computeNextStreak(
  prev: UserProgress,
  today: string
): {
  streak: number;
  streakFreezes: number;
  streakFrozenDate: string;
  freezeUsed: boolean;
} {
  if (!prev.lastActiveDate) {
    return {
      streak: 1,
      streakFreezes: prev.streakFreezes,
      streakFrozenDate: prev.streakFrozenDate,
      freezeUsed: false,
    };
  }
  const diff = dateDiffDays(prev.lastActiveDate, today);
  if (diff <= 0) {
    return {
      streak: Math.max(1, prev.streak),
      streakFreezes: prev.streakFreezes,
      streakFrozenDate: prev.streakFrozenDate,
      freezeUsed: false,
    };
  }
  if (diff === 1) {
    return {
      streak: Math.max(1, prev.streak) + 1,
      streakFreezes: prev.streakFreezes,
      streakFrozenDate: prev.streakFrozenDate,
      freezeUsed: false,
    };
  }
  if (diff === 2 && prev.streak > 0 && prev.streakFreezes > 0) {
    return {
      streak: prev.streak + 1,
      streakFreezes: Math.max(0, prev.streakFreezes - 1),
      streakFrozenDate: today,
      freezeUsed: true,
    };
  }
  // Missed more than 1 day without freeze -> streak resets to 1
  return {
    streak: 1,
    streakFreezes: prev.streakFreezes,
    streakFrozenDate: prev.streakFrozenDate,
    freezeUsed: false,
  };
}

function isMasterSkd(stats: Record<Category, CategoryStats>): boolean {
  const cats: Category[] = ["TWK", "TIU", "TKP"];
  return cats.every((c) => {
    const s = stats[c];
    return s.answered >= 5 && s.optimal / s.answered >= 0.8;
  });
}

function maybeEmitMilestones(
  prev: UserProgress,
  next: UserProgress,
  extra?: { streakFreezeSaved?: boolean; chestReward?: { xp: number; freezeAdded: boolean } }
): void {
  const prevRank = getRankProgress(prev).current;
  const nextRank = getRankProgress(next).current;
  const rankUp = nextRank.level > prevRank.level ? nextRank : undefined;

  const prevBadgeSet = new Set(prev.unlockedBadges);
  const newBadgeIds = next.unlockedBadges.filter((id) => !prevBadgeSet.has(id));
  const badges = BADGE_DEFS.filter((b) => newBadgeIds.includes(b.id));

  emitCelebration({
    rankUp,
    badges: badges.length > 0 ? badges : undefined,
    streakFreezeSaved: extra?.streakFreezeSaved,
    chestReward: extra?.chestReward,
  });
}

export function createDefaultProgress(): UserProgress {
  return {
    xp: 0,
    streak: 0,
    streakFreezes: 1,
    streakFrozenDate: "",
    lastActiveDate: "",
    lastScratchDate: "",
    answeredToday: 0,
    dailyGoal: 10,
    dailyComboToday: 0,
    dailySessionsToday: 0,
    dailyChestClaimedDate: "",
    sprintBestScore: 0,
    sprintBestCount: 0,
    weeklyXp: 0,
    weeklyKey: currentWeekKey(),
    sfxEnabled: true,
    vaultIds: [],
    seenIds: [],
    unlockedBadges: [],
    stats: {
      TWK: { answered: 0, optimal: 0, points: 0, maxPoints: 0 },
      TIU: { answered: 0, optimal: 0, points: 0, maxPoints: 0 },
      TKP: { answered: 0, optimal: 0, points: 0, maxPoints: 0 },
    },
    tryoutHistory: [],
  };
}

function normalizeDailyRollover(prog: UserProgress): UserProgress {
  const today = todayISO();
  const wk = currentWeekKey();
  const out = { ...prog };
  if (out.lastActiveDate && out.lastActiveDate !== today) {
    out.answeredToday = 0;
    out.dailyComboToday = 0;
    out.dailySessionsToday = 0;
  }
  if (out.weeklyKey !== wk) {
    out.weeklyKey = wk;
    out.weeklyXp = 0;
  }
  // Display live streak as 0 if user already missed > 1 day and has no freeze
  if (out.lastActiveDate && out.lastActiveDate !== today) {
    const diff = dateDiffDays(out.lastActiveDate, today);
    if (diff > 2 || (diff === 2 && out.streakFreezes <= 0)) {
      out.streak = 0;
    }
  }
  return out;
}

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const base = createDefaultProgress();
    const merged: UserProgress = {
      ...base,
      ...parsed,
      streakFreezes:
        typeof parsed.streakFreezes === "number"
          ? Math.max(0, Math.min(3, parsed.streakFreezes))
          : base.streakFreezes,
      stats: {
        TWK: { ...base.stats.TWK, ...parsed.stats?.TWK },
        TIU: { ...base.stats.TIU, ...parsed.stats?.TIU },
        TKP: { ...base.stats.TKP, ...parsed.stats?.TKP },
      },
      vaultIds: Array.isArray(parsed.vaultIds) ? parsed.vaultIds : [],
      seenIds: Array.isArray(parsed.seenIds) ? parsed.seenIds : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges)
        ? parsed.unlockedBadges
        : [],
      tryoutHistory: Array.isArray(parsed.tryoutHistory)
        ? parsed.tryoutHistory
        : [],
    };
    return normalizeDailyRollover(merged);
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(
  progress: UserProgress,
  opts?: { skipSync?: boolean }
): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
  if (!opts?.skipSync) {
    scheduleProgressSync(progress);
  }
}

export function hydrateServerProgress(
  serverProg: Partial<UserProgress>
): UserProgress {
  const local = loadProgress();
  const base = createDefaultProgress();
  const serverXp = typeof serverProg.xp === "number" ? serverProg.xp : 0;
  const localAnswered =
    local.stats.TWK.answered +
    local.stats.TIU.answered +
    local.stats.TKP.answered;
  const serverAnswered =
    (serverProg.stats?.TWK?.answered ?? 0) +
    (serverProg.stats?.TIU?.answered ?? 0) +
    (serverProg.stats?.TKP?.answered ?? 0);
  if (localAnswered > serverAnswered || (local.xp > serverXp && localAnswered >= serverAnswered)) {
    scheduleProgressSync(local);
    return local;
  }
  const merged: UserProgress = normalizeDailyRollover({
    ...base,
    ...serverProg,
    streakFreezes:
      typeof serverProg.streakFreezes === "number"
        ? Math.max(0, Math.min(3, serverProg.streakFreezes))
        : base.streakFreezes,
    stats: {
      TWK: { ...base.stats.TWK, ...serverProg.stats?.TWK },
      TIU: { ...base.stats.TIU, ...serverProg.stats?.TIU },
      TKP: { ...base.stats.TKP, ...serverProg.stats?.TKP },
    },
    vaultIds: Array.isArray(serverProg.vaultIds) ? serverProg.vaultIds : [],
    seenIds: Array.isArray(serverProg.seenIds) ? serverProg.seenIds : [],
    unlockedBadges: Array.isArray(serverProg.unlockedBadges)
      ? serverProg.unlockedBadges
      : [],
    tryoutHistory: Array.isArray(serverProg.tryoutHistory)
      ? serverProg.tryoutHistory
      : [],
  });
  saveProgress(merged, { skipSync: true });
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("oyen-progress-updated"));
  }
  return merged;
}

function getPassedTryoutCount(progress: UserProgress): number {
  return progress.tryoutHistory.filter((t) => t.allPassed).length;
}

export function checkRankGate(
  rank: RankInfo,
  progress: UserProgress
): { ok: boolean; reason: string | null; href: string | null } {
  if (!rank.gate) return { ok: true, reason: null, href: null };
  const passedCount = getPassedTryoutCount(progress);
  if (
    rank.gate.minPassedTryouts &&
    passedCount < rank.gate.minPassedTryouts
  ) {
    return {
      ok: false,
      reason: `Syarat Lv.${rank.level}: Lulus ${rank.gate.minPassedTryouts}× Tryout CAT (${passedCount}/${rank.gate.minPassedTryouts})`,
      href: "/tryout",
    };
  }
  if (rank.gate.requireCleanVault && progress.vaultIds.length > 0) {
    return {
      ok: false,
      reason: `Syarat Lv.${rank.level}: Bersihkan Mistake Vault (${progress.vaultIds.length} tersisa)`,
      href: "/vault",
    };
  }
  return { ok: true, reason: null, href: null };
}

export interface RankProgress {
  current: RankInfo;
  next: RankInfo | null;
  isMax: boolean;
  xpInLevel: number;
  xpNeeded: number;
  pct: number;
  gateReason: string | null;
  gateHref: string | null;
}

export function getRankProgress(progress: UserProgress): RankProgress {
  let unlockedIdx = 0;
  for (let i = 1; i < RANKS.length; i++) {
    const r = RANKS[i];
    if (progress.xp >= r.minXp && checkRankGate(r, progress).ok) {
      unlockedIdx = i;
    } else {
      break;
    }
  }

  const current = RANKS[unlockedIdx];
  const next = unlockedIdx + 1 < RANKS.length ? RANKS[unlockedIdx + 1] : null;

  if (!next) {
    return {
      current,
      next: null,
      isMax: true,
      xpInLevel: current.minXp,
      xpNeeded: current.minXp,
      pct: 100,
      gateReason: null,
      gateHref: null,
    };
  }

  const xpNeeded = Math.max(1, next.minXp - current.minXp);
  const rawInLevel = Math.max(0, progress.xp - current.minXp);
  const xpInLevel = Math.min(xpNeeded, rawInLevel);
  const pct = Math.min(100, Math.round((xpInLevel / xpNeeded) * 100));

  const gateCheck =
    progress.xp >= next.minXp
      ? checkRankGate(next, progress)
      : { ok: true, reason: null, href: null };

  return {
    current,
    next,
    isMax: false,
    xpInLevel,
    xpNeeded,
    pct,
    gateReason: gateCheck.ok ? null : gateCheck.reason,
    gateHref: gateCheck.ok ? null : gateCheck.href,
  };
}

export function getRank(progressOrXp: UserProgress | number): RankInfo {
  if (typeof progressOrXp === "number") {
    for (let i = RANKS.length - 1; i >= 0; i--) {
      if (progressOrXp >= RANKS[i].minXp) return RANKS[i];
    }
    return RANKS[0];
  }
  return getRankProgress(progressOrXp).current;
}

export interface DailyQuestItem {
  id: string;
  label: string;
  current: number;
  target: number;
  done: boolean;
}

export function getDailyQuests(progress: UserProgress): {
  items: DailyQuestItem[];
  doneCount: number;
  allDone: boolean;
  claimedToday: boolean;
} {
  const today = todayISO();
  const isToday = progress.lastActiveDate === today;
  const answered = isToday ? progress.answeredToday : 0;
  const combo = isToday ? progress.dailyComboToday : 0;
  const sessions = isToday ? progress.dailySessionsToday : 0;

  const items: DailyQuestItem[] = [
    {
      id: "q-answer",
      label: `Jawab ${progress.dailyGoal} soal hari ini`,
      current: Math.min(progress.dailyGoal, answered),
      target: progress.dailyGoal,
      done: answered >= progress.dailyGoal,
    },
    {
      id: "q-combo",
      label: "Raih Combo x3 dalam 1 sesi",
      current: Math.min(3, combo),
      target: 3,
      done: combo >= 3,
    },
    {
      id: "q-session",
      label: "Tuntaskan 1 sesi Latihan / Sprint / CAT",
      current: Math.min(1, sessions),
      target: 1,
      done: sessions >= 1,
    },
  ];

  const doneCount = items.filter((i) => i.done).length;
  return {
    items,
    doneCount,
    allDone: doneCount === items.length,
    claimedToday: progress.dailyChestClaimedDate === today,
  };
}

export function claimDailyChest(prev: UserProgress): UserProgress {
  const today = todayISO();
  const quests = getDailyQuests(prev);
  if (!quests.allDone || quests.claimedToday) return prev;

  const bonusXp = 60;
  const canAddFreeze = prev.streakFreezes < 3;
  const nextFreezes = canAddFreeze ? prev.streakFreezes + 1 : prev.streakFreezes;
  const badges = new Set(prev.unlockedBadges);
  badges.add("daily-chest");

  const next: UserProgress = {
    ...prev,
    xp: prev.xp + bonusXp,
    ...addWeeklyXp(prev, bonusXp),
    streakFreezes: nextFreezes,
    dailyChestClaimedDate: today,
    unlockedBadges: Array.from(badges),
  };

  saveProgress(next);
  maybeEmitMilestones(prev, next, {
    chestReward: { xp: bonusXp, freezeAdded: canAddFreeze },
  });
  return next;
}

export function recordQuestionResult(
  prev: UserProgress,
  params: {
    questionId: string;
    category: Category;
    points: number;
    isOptimal: boolean;
    xpGained: number;
    combo: number;
    procedural?: boolean;
    fromVault?: boolean;
    silentCelebration?: boolean;
  }
): UserProgress {
  const today = todayISO();
  const isNewDay = prev.lastActiveDate !== today;
  const streakRes = computeNextStreak(prev, today);
  const nextAnsweredToday = (isNewDay ? 0 : prev.answeredToday) + 1;
  const nextDailyCombo = Math.max(
    isNewDay ? 0 : prev.dailyComboToday,
    params.combo
  );
  const nextDailySessions = isNewDay ? 0 : prev.dailySessionsToday;

  const prevCat = prev.stats[params.category];
  const nextCat: CategoryStats = {
    answered: prevCat.answered + 1,
    optimal: prevCat.optimal + (params.isOptimal ? 1 : 0),
    points: prevCat.points + params.points,
    maxPoints: prevCat.maxPoints + 5,
  };

  const nextStats: Record<Category, CategoryStats> = {
    ...prev.stats,
    [params.category]: nextCat,
  };

  let nextVault = prev.vaultIds.slice();
  if (!params.procedural) {
    if (!params.isOptimal && !nextVault.includes(params.questionId)) {
      nextVault.push(params.questionId);
    } else if (params.isOptimal && nextVault.includes(params.questionId)) {
      nextVault = nextVault.filter((id) => id !== params.questionId);
    }
  }

  const badges = new Set(prev.unlockedBadges);
  if (params.combo >= 3) badges.add("combo-3");
  if (params.combo >= 5) badges.add("combo-5");
  if (nextAnsweredToday >= prev.dailyGoal) badges.add("daily-hero");
  if (params.fromVault && params.isOptimal) badges.add("vault-cleaner");
  if (streakRes.streak >= 3) badges.add("streak-3");
  if (streakRes.streak >= 7) badges.add("streak-7");
  if (isMasterSkd(nextStats)) badges.add("master-skd");

  const hour = new Date().getHours();
  if (hour >= 21 || hour < 5) badges.add("night-owl");

  const next: UserProgress = {
    ...prev,
    xp: Math.max(0, prev.xp + params.xpGained),
    ...addWeeklyXp(prev, params.xpGained),
    streak: streakRes.streak,
    streakFreezes: streakRes.streakFreezes,
    streakFrozenDate: streakRes.streakFrozenDate,
    lastActiveDate: today,
    answeredToday: nextAnsweredToday,
    dailyComboToday: nextDailyCombo,
    dailySessionsToday: nextDailySessions,
    vaultIds: nextVault,
    unlockedBadges: Array.from(badges),
    stats: nextStats,
  };

  saveProgress(next);
  if (!params.silentCelebration) {
    maybeEmitMilestones(prev, next, {
      streakFreezeSaved: streakRes.freezeUsed,
    });
  }
  return next;
}

export function recordSeenQuestions(
  prev: UserProgress,
  ids: string[]
): UserProgress {
  const staticIds = ids.filter(
    (id) => id && !id.startsWith("tiu-num-") && !id.startsWith("tiu-fig-")
  );
  if (staticIds.length === 0) return prev;
  const filtered = prev.seenIds.filter((id) => !staticIds.includes(id));
  const merged = [...filtered, ...staticIds].slice(-HISTORY_LIMIT);
  const next: UserProgress = {
    ...prev,
    seenIds: merged,
  };
  saveProgress(next);
  return next;
}

export function recordDrillComplete(
  prev: UserProgress,
  bonusXp: number
): UserProgress {
  const today = todayISO();
  const isNewDay = prev.lastActiveDate !== today;
  const badges = new Set(prev.unlockedBadges);
  badges.add("first-drill");
  const next: UserProgress = {
    ...prev,
    xp: prev.xp + bonusXp,
    ...addWeeklyXp(prev, bonusXp),
    lastActiveDate: today,
    dailySessionsToday: (isNewDay ? 0 : prev.dailySessionsToday) + 1,
    unlockedBadges: Array.from(badges),
  };
  saveProgress(next);
  maybeEmitMilestones(prev, next);
  return next;
}

export function recordSprintComplete(
  prev: UserProgress,
  params: {
    correctCount: number;
    totalAnswered: number;
    maxCombo: number;
    bonusXp: number;
  }
): { next: UserProgress; isNewRecord: boolean } {
  const today = todayISO();
  const isNewDay = prev.lastActiveDate !== today;
  const isNewRecord =
    params.correctCount > 0 && params.correctCount > prev.sprintBestCount;

  const badges = new Set(prev.unlockedBadges);
  badges.add("first-drill");
  if (params.correctCount >= 8) badges.add("sprint-10");
  if (params.maxCombo >= 3) badges.add("combo-3");
  if (params.maxCombo >= 5) badges.add("combo-5");

  const next: UserProgress = {
    ...prev,
    xp: prev.xp + params.bonusXp,
    ...addWeeklyXp(prev, params.bonusXp),
    lastActiveDate: today,
    dailySessionsToday: (isNewDay ? 0 : prev.dailySessionsToday) + 1,
    dailyComboToday: Math.max(
      isNewDay ? 0 : prev.dailyComboToday,
      params.maxCombo
    ),
    sprintBestCount: Math.max(prev.sprintBestCount, params.correctCount),
    sprintBestScore: Math.max(prev.sprintBestScore, params.correctCount * 5),
    unlockedBadges: Array.from(badges),
  };

  saveProgress(next);
  maybeEmitMilestones(prev, next);
  return { next, isNewRecord };
}

export function recordScratchClaim(
  prev: UserProgress,
  bonusXp = 25
): UserProgress {
  const today = todayISO();
  if (prev.lastScratchDate === today) return prev;
  const next: UserProgress = {
    ...prev,
    xp: prev.xp + bonusXp,
    ...addWeeklyXp(prev, bonusXp),
    lastScratchDate: today,
  };
  saveProgress(next);
  maybeEmitMilestones(prev, next);
  return next;
}

export function isScratchClaimedToday(progress: UserProgress): boolean {
  return progress.lastScratchDate === todayISO();
}

export function recordTryoutComplete(
  prev: UserProgress,
  record: TryoutRecord,
  bonusXp: number,
  outcomes?: Array<{
    questionId: string;
    category: Category;
    points: number;
    isOptimal: boolean;
    procedural?: boolean;
  }>
): UserProgress {
  const today = todayISO();
  const isNewDay = prev.lastActiveDate !== today;
  const streakRes = computeNextStreak(prev, today);

  const nextStats: Record<Category, CategoryStats> = {
    TWK: { ...prev.stats.TWK },
    TIU: { ...prev.stats.TIU },
    TKP: { ...prev.stats.TKP },
  };
  let nextVault = prev.vaultIds.slice();
  let answeredDelta = 0;

  if (outcomes && outcomes.length > 0) {
    for (const o of outcomes) {
      answeredDelta += 1;
      const c = nextStats[o.category];
      c.answered += 1;
      if (o.isOptimal) c.optimal += 1;
      c.points += o.points;
      c.maxPoints += 5;

      if (!o.procedural) {
        if (!o.isOptimal && !nextVault.includes(o.questionId)) {
          nextVault.push(o.questionId);
        } else if (o.isOptimal && nextVault.includes(o.questionId)) {
          nextVault = nextVault.filter((id) => id !== o.questionId);
        }
      }
    }
  }

  const nextAnsweredToday =
    (isNewDay ? 0 : prev.answeredToday) + answeredDelta;
  const badges = new Set(prev.unlockedBadges);
  badges.add("first-drill");
  if (record.allPassed) badges.add("pass-tryout");
  if (nextAnsweredToday >= prev.dailyGoal) badges.add("daily-hero");
  if (streakRes.streak >= 3) badges.add("streak-3");
  if (streakRes.streak >= 7) badges.add("streak-7");
  if (isMasterSkd(nextStats)) badges.add("master-skd");
  const hour = new Date().getHours();
  if (hour >= 21 || hour < 5) badges.add("night-owl");

  const next: UserProgress = {
    ...prev,
    xp: prev.xp + bonusXp,
    ...addWeeklyXp(prev, bonusXp),
    streak: streakRes.streak,
    streakFreezes: streakRes.streakFreezes,
    streakFrozenDate: streakRes.streakFrozenDate,
    lastActiveDate: today,
    answeredToday: nextAnsweredToday,
    dailySessionsToday: (isNewDay ? 0 : prev.dailySessionsToday) + 1,
    vaultIds: nextVault,
    stats: nextStats,
    unlockedBadges: Array.from(badges),
    tryoutHistory: [record, ...prev.tryoutHistory].slice(0, 10),
  };

  saveProgress(next);
  maybeEmitMilestones(prev, next, {
    streakFreezeSaved: streakRes.freezeUsed,
  });
  return next;
}
